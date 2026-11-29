import { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { assessmentSummary, Draft } from '@/lib/writing';
import { deleteSpeech, duplicateSpeech, exportSpeeches, importSpeeches, loadSpeeches } from '@/lib/speechLibrary';
import ExportActions from '@/components/writing/ExportActions';
import styles from '@/components/writing/WritingStudio.module.css';

export default function MySpeeches() {
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const fileInput = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function refresh() {
      try { setDrafts(loadSpeeches(localStorage).drafts); setError(''); }
      catch { setError('Não foi possível abrir os textos. Os dados existentes foram preservados. Verifique se o armazenamento do navegador está disponível.'); }
      setReady(true);
    }
    refresh(); window.addEventListener('storage', refresh);
    return () => window.removeEventListener('storage', refresh);
  }, []);

  function change(id: string, action: 'duplicate' | 'delete') {
    if (action === 'delete' && !window.confirm('Excluir este texto deste navegador? Esta ação não pode ser desfeita. Baixe o PDF antes se quiser guardar o texto.')) return;
    try { setDrafts((action === 'delete' ? deleteSpeech(localStorage, id) : duplicateSpeech(localStorage, id)).drafts); setError(''); }
    catch { setError('Não foi possível salvar a alteração. Seus textos não foram removidos desta lista.'); }
  }

  function downloadBackup() {
    try {
      const url = URL.createObjectURL(new Blob([exportSpeeches(localStorage)], { type: 'application/json' }));
      const anchor = document.createElement('a');
      anchor.href = url; anchor.download = `structflow-textos-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(anchor); anchor.click(); anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
      setNotice('Cópia de segurança baixada. Guarde o arquivo em um lugar seguro.');
    } catch { setNotice('Não foi possível gerar a cópia de segurança.'); }
  }
  async function restoreBackup(file: File | undefined) {
    if (!file) return;
    try {
      const result = importSpeeches(localStorage, await file.text());
      setDrafts(result.collection.drafts); setError('');
      setNotice(result.added ? `${result.added} texto(s) restaurado(s).${result.skipped ? ` ${result.skipped} já estava(m) aqui.` : ''} Nenhum texto existente foi alterado.` : 'Todos os textos deste arquivo já estão aqui.');
    } catch { setNotice('Não foi possível ler este arquivo. Use uma cópia de segurança baixada do StructFlow. Seus textos não foram alterados.'); }
  }

  return <div className={styles.studio}>
    <Head><title>Meus textos | StructFlow</title></Head>
    <header className={styles.topbar}><Link href="/" aria-label="StructFlow — início"><Image src="/logoMain.png" alt="StructFlow" width={160} height={60} /></Link><Link href="/preparar">Começar um texto</Link></header>
    <main className={styles.speechLibrary}>
      <span className={styles.eyebrow}>SEU ESPAÇO DE ESCRITA</span><h1>Meus textos</h1>
      <p className={styles.lead}>Guarde suas ideias e continue quando quiser. Os textos ficam apenas neste navegador, inclusive em dispositivos compartilhados. Exporte uma cópia antes de limpar os dados do navegador.</p>
      <div className={styles.actions}><Link href="/preparar?escolher=1">Criar novo texto →</Link><button disabled={!!error || drafts.length === 0} onClick={downloadBackup}>Baixar cópia de segurança</button><button disabled={!!error} onClick={() => fileInput.current?.click()}>Restaurar cópia</button><input ref={fileInput} type="file" accept="application/json,.json" hidden aria-label="Arquivo de cópia de segurança" onChange={event => { void restoreBackup(event.target.files?.[0]); event.target.value = ''; }} /></div>
      {notice && <p className={styles.notice} role="status">{notice}</p>}
      {error && <p className={styles.notice} role="alert">{error}</p>}
      {!ready ? <p role="status">Carregando textos…</p> : !error && drafts.length === 0 ? <div className={styles.empty}><h2>Seu próximo texto começa aqui.</h2><p>Crie um texto para vê-lo nesta lista.</p></div> : null}
      <div className={styles.speechCards}>{[...drafts].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).map(draft => {
        const body = draft.imported ?? draft.sections.filter(section => section.text.trim()).map(section => section.text).join('\n\n');
        const assessment = assessmentSummary(draft);
        return <article className={styles.section} key={draft.id}>
          <span className={styles.eyebrow}>{draft.model.name}</span>
          <h2>{draft.title.trim() || draft.topic.trim() || 'Sem título'}</h2>
          <p>{draft.topic.trim() || 'Tema ainda não escolhido'}</p>
          <small>Última edição: {Number.isNaN(Date.parse(draft.updatedAt)) ? 'Data indisponível' : new Date(draft.updatedAt).toLocaleString('pt-BR')}</small>
          {assessment && assessment.answered > 0 && <small>Autoavaliação: {assessment.scored ? `${assessment.points} de ${assessment.max} pontos` : `${assessment.answered} de ${assessment.total} critérios conferidos`}</small>}
          <div className={styles.actions}><Link href={`/preparar?id=${encodeURIComponent(draft.id)}`}>Continuar escrevendo →</Link><button disabled={!!error} onClick={() => change(draft.id, 'duplicate')}>Duplicar</button><button disabled={!!error} onClick={() => change(draft.id, 'delete')}>Excluir</button><ExportActions title={draft.title} body={body} print={false} /></div>
        </article>;
      })}</div>
    </main>
  </div>;
}
