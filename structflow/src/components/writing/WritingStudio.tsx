import { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, ChevronUp, Copy, Eye, Feather, FileText, Lightbulb, ListChecks, Mic, Plus, Printer, RotateCcw, Trash2 } from 'lucide-react';
import { createDraft, Draft, draftText, exampleDraft, library, newId, safeUrl, wordCount, sectionStep, appendToSection, formatDuration, transitionHelp, cueCard, firstSentence, estimateSeconds, rehearsalFeedback, models, modelText, modelRubric, assessmentSummary, speechModel, WritingModel } from '@/lib/writing';
import StructureSuggestion from './StructureSuggestion';
import OpeningCompanion from './OpeningCompanion';
import PartTiming from './PartTiming';
import ExportActions from './ExportActions';
import { useWritingDraft } from '@/hooks/useWritingDraft';
import styles from './WritingStudio.module.css';

const prepareItems = ['Discurso, mensagem breve, testemunho e aula', 'Redação do ENEM', 'Redação de concurso e de vestibular', 'Dissertação expositiva e artigo de opinião'];
const exampleHelp: Record<string, { question: string; answer: string; purpose: string }> = {
  opening: { question: 'Como apresentar a oração a quem vai ouvir?', answer: 'Em um dia cheio de atividades, quando encontramos espaço para pensar no que realmente importa? A oração pode ser um desses momentos de pausa e reflexão.', purpose: 'A pergunta aproxima o tema da rotina de quem ouve. A segunda frase apresenta o assunto. Essas duas frases já são a abertura.' },
  'point-1': { question: 'O que a referência ensina e como isso se conecta ao tema?', answer: 'Em Alma 37:37, Alma aconselha seu filho a buscar orientação do Senhor e a agradecer. Essa passagem nos convida a pensar na oração como parte das decisões e dos acontecimentos de cada dia.', purpose: 'O parágrafo identifica a fonte e explica a relação com o tema. É uma paráfrase editorial, não uma citação literal.' },
  story: { question: 'Que situação ajuda a entender essa ideia?', answer: 'Imagine um jovem que precisa resolver uma discussão com um amigo. Antes de conversar, ele reserva um momento para orar e pensar em como ouvir o outro com respeito. Nesse exemplo, a oração acompanha uma decisão do dia a dia: buscar a reconciliação e agir com cuidado.', purpose: 'A situação é hipotética e está identificada assim. Depois de contar o exemplo, o parágrafo explica sua ligação com o tema da oração. Você também pode usar uma experiência real que tenha permissão para compartilhar.' },
  'point-2': { question: 'Que outra referência ajuda a aprofundar a ideia?', answer: 'Tiago 1:5 ensina que podemos pedir sabedoria a Deus. Essa orientação complementa o conselho de Alma sobre buscar o Senhor em nossas decisões. Ao orar, podemos apresentar nossas dúvidas e buscar sabedoria para escolher como agir.', purpose: 'O parágrafo apresenta uma segunda referência, explica o que ela acrescenta e faz a ligação com a primeira. É uma paráfrase editorial, não uma citação literal.' },
  application: { question: 'Como praticar esse ensinamento e que bênção a referência apresenta?', answer: 'Podemos escolher um momento do dia para conversar com Deus sobre nossas decisões e agradecer. Em Alma 37:37, o conselho de buscar o Senhor vem acompanhado do ensinamento de que Ele nos orientará para o bem. Isso nos convida a buscar Sua orientação e pensar em como agir de acordo com ela.', purpose: 'O parágrafo propõe uma ação concreta e relaciona a bênção à referência usada. É uma paráfrase editorial; não promete que toda dificuldade desaparecerá ou que todo pedido será atendido como esperamos.' },
  closing: { question: 'Para terminar, qual ideia do discurso quero reforçar?', answer: 'Nesta semana, podemos reservar um momento para conversar com Deus. Que esse espaço nos ajude a refletir sobre nossas escolhas e sobre como cuidar das pessoas ao nosso redor.', purpose: 'O fechamento retoma uma ideia desenvolvida no texto e deixa um convite. Não é necessário inventar uma experiência ou um testemunho.' },
};

function Field({ label, value, onChange, hint, multiline = false, rows = 4, type = 'text' }: { label: string; value: string; onChange: (value: string) => void; hint?: string; multiline?: boolean; rows?: number; type?: string }) {
  return <label className={styles.field}><span>{label}</span>{hint && <small>{hint}</small>}{multiline ? <textarea rows={rows} value={value} onChange={e => onChange(e.target.value)} /> : <input type={type} min={type === 'number' ? 1 : undefined} max={type === 'number' ? 120 : undefined} value={value} onChange={e => onChange(e.target.value)} />}</label>;
}

function Reorder({ index, count, onMove }: { index: number; count: number; onMove: (direction: number) => void }) {
  return <span className={styles.inline}><button type="button" aria-label="Mover para cima" disabled={index === 0} onClick={() => onMove(-1)}><ChevronUp size={17} /></button><button type="button" aria-label="Mover para baixo" disabled={index === count - 1} onClick={() => onMove(1)}><ChevronDown size={17} /></button></span>;
}
function move<T>(items: T[], index: number, direction: number) { const next = [...items]; [next[index], next[index + direction]] = [next[index + direction], next[index]]; return next; }

function Rehearsal({ draft, pace, onPace, onClose }: { draft: Draft; pace: number; onPace: (value: number) => void; onClose: () => void }) {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [fontSize, setFontSize] = useState(24);
  const [autoScroll, setAutoScroll] = useState(false);
  const started = useRef(0);
  const article = useRef<HTMLElement>(null);
  const spoken = draft.imported ?? draft.sections.map(section => section.text).join(' ');
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setElapsed(Date.now() - started.current), 200);
    return () => window.clearInterval(timer);
  }, [running]);
  // Rolagem no ritmo de fala: o texto inteiro passa no tempo estimado de leitura.
  // Rolar à mão continua funcionando; a rolagem segue de onde a pessoa parou.
  useEffect(() => {
    if (!running || !autoScroll) return;
    const total = estimateSeconds(spoken, pace);
    let frame = 0, last = performance.now(), carry = 0;
    const step = (now: number) => {
      if (article.current && total > 0) {
        carry += article.current.scrollHeight / total * Math.min(now - last, 1000) / 1000;
        const whole = Math.floor(carry);
        if (whole > 0) { window.scrollBy(0, whole); carry -= whole; }
      }
      last = now; frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [running, autoScroll, pace, spoken]);
  function toggle() { if (!running) started.current = Date.now() - elapsed; setRunning(!running); }
  const seconds = Math.floor(elapsed / 1000);
  return <section className={styles.rehearsal} aria-label="Modo de ensaio">
    <div className={styles.rehearsalBar}><button onClick={onClose}><ArrowLeft size={17} /> Voltar à preparação</button><span className={styles.timer} aria-label="Tempo de ensaio">{Math.floor(seconds / 60).toString().padStart(2, '0')}:{(seconds % 60).toString().padStart(2, '0')}</span><button className={styles.primary} onClick={toggle}>{running ? 'Pausar' : 'Iniciar ensaio'}</button><button onClick={() => { setRunning(false); setElapsed(0); window.scrollTo({ top: 0 }); }} aria-label="Reiniciar cronômetro"><RotateCcw size={18} /></button><label>Tamanho do texto <input aria-label="Tamanho do texto" type="range" min="18" max="36" value={fontSize} onChange={e => setFontSize(Number(e.target.value))} /></label><label><input type="checkbox" checked={autoScroll} onChange={e => setAutoScroll(e.target.checked)} /> Rolar o texto sozinho</label>{autoScroll && <label>Ritmo: {pace} palavras/min <input aria-label="Ritmo da rolagem" type="range" min="80" max="180" step="10" value={pace} onChange={e => onPace(Number(e.target.value))} /></label>}
      {!running && seconds > 0 && <p role="status" className={styles.rehearsalResult}>{rehearsalFeedback(seconds, draft.minutes)}</p>}</div>
    <article ref={article} style={{ fontSize }} className={styles.reading}>{draftText(draft) || 'Seu texto aparecerá aqui depois que você escrever.'}</article>
  </section>;
}

export default function WritingStudio() {
  const { draft, ready, demo, status, update, open, closeDemo } = useWritingDraft();
  const [editing, setEditing] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importText, setImportText] = useState('');
  const [importModel, setImportModel] = useState(speechModel.id);
  const [choosing, setChoosing] = useState(false);
  const [preview, setPreview] = useState(false);
  const [rehearsing, setRehearsing] = useState(false);
  const [card, setCard] = useState(false);
  const [query, setQuery] = useState('');
  const [ownTitle, setOwnTitle] = useState('');
  const [ownUrl, setOwnUrl] = useState('');
  const [notice, setNotice] = useState('');
  const [targetSection, setTargetSection] = useState('');
  const [pace, setPace] = useState(120);
  const heading = useRef<HTMLHeadingElement>(null);
  const chooser = useRef<HTMLElement>(null);
  const text = draft ? draftText(draft) : '';
  const body = draft ? draft.imported ?? draft.sections.filter(section => section.text.trim()).map(section => section.text).join('\n\n') : '';
  const words = wordCount(body);
  const cues = draft ? cueCard(draft) : [];
  const currentSections = draft?.sections.filter(section => sectionStep(draft, section.id) === draft.step) ?? [];
  const target = currentSections.find(section => section.id === targetSection)?.id ?? currentSections[0]?.id ?? '';
  const hasBody = !!draft && (draft.imported !== null ? !!draft.imported.trim() : draft.sections.some(section => section.text.trim()));
  // Rótulos do tipo de texto em edição (discurso, aula, redação…).
  const t = modelText(draft?.model ?? speechModel);
  const church = t.group === 'Igreja';
  const rubric = draft ? modelRubric(draft.model) : null;
  const summary = draft ? assessmentSummary(draft) : null;
  const capital = (value: string) => value.charAt(0).toLocaleUpperCase() + value.slice(1);

  useEffect(() => { if (editing) heading.current?.focus(); }, [editing, draft?.step, preview, card]);
  // A escolha abre abaixo da apresentação; leva a tela e o foco até ela.
  useEffect(() => { if (choosing && ready && !editing) { chooser.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); chooser.current?.focus({ preventScroll: true }); } }, [choosing, ready, editing]);
  useEffect(() => {
    if (!ready) return;
    const params = new URLSearchParams(window.location.search);
    if (params.has('id')) setEditing(true);
    if (params.has('escolher')) setChoosing(true);
  }, [ready]);

  function start(model: WritingModel = speechModel, imported: string | null = null) {
    if (!open(createDraft(model, imported))) return;
    setEditing(true); setImporting(false); setChoosing(false); setPreview(false); setCard(false); setNotice('');
  }
  function set(key: keyof Draft, value: string) { update(d => ({ ...d, [key]: value })); }
  function navigate(step: number) { update(d => ({ ...d, step, flowVersion: 2 })); setPreview(false); setCard(false); setNotice(''); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  async function copy() {
    try { await navigator.clipboard.writeText(text); setNotice('Texto copiado.'); }
    catch { setPreview(true); setNotice('Não foi possível copiar automaticamente. Selecione o texto na prévia e copie manualmente.'); }
  }
  function removeSection(id: string) {
    const section = draft?.sections.find(s => s.id === id);
    if (section?.text && !window.confirm('Remover esta parte e o texto que ela contém?')) return;
    update(d => ({ ...d, sections: d.sections.filter(s => s.id !== id) }));
  }
  function addOwnReference() {
    if (!ownTitle.trim()) { setNotice('Informe a identificação da referência.'); return; }
    if (ownUrl && !safeUrl(ownUrl)) { setNotice('Use um endereço começando com https:// ou http://.'); return; }
    update(d => ({ ...d, references: [...d.references, { id: newId(), title: ownTitle.trim(), url: ownUrl, theme: 'Sua referência', source: 'Adicionada por você', description: '', comment: '' }] }));
    setOwnTitle(''); setOwnUrl(''); setNotice('Referência adicionada às suas anotações.');
  }

  function addParagraph(paragraph: string) {
    update(d => appendToSection(d, target, paragraph));
    setNotice('Trecho acrescentado ao texto. Você pode editá-lo no campo de escrita.');
  }
  function addPart() {
    update(d => {
      const initial = d.step === 1 ? d.model.sections[0] : d.step === 3 ? d.model.sections[d.model.sections.length - 1] : modelText(d.model).spoken ? { id: newId(), title: 'Outra ideia', prompt: 'O que você quer explicar e como isso se conecta à sua mensagem?' } : { id: newId(), title: 'Outro parágrafo', prompt: 'Que outro argumento sustenta a sua tese? Apresente a ideia central e o fundamento.' };
      const part = { ...initial, text: '' };
      const sections = [...d.sections];
      if (d.step === 1) sections.unshift(part);
      else if (d.step === 3) sections.push(part);
      else {
        const closing = sections.findIndex(section => sectionStep(d, section.id) === 3);
        sections.splice(closing < 0 ? sections.length : closing, 0, part);
      }
      return { ...d, sections };
    });
  }

  const writingFields = draft && <>
    {t.spoken && <details className={styles.details}>
      <summary>Tempo e ritmo de fala</summary>
      <p><strong>Texto completo: {formatDuration(Math.ceil(words * 60 / pace))} de leitura estimada</strong>{draft.minutes && ` · Tempo disponível: ${draft.minutes} min`}</p>
      <label className={styles.field}><span>Ritmo estimado: {pace} palavras por minuto</span><input type="range" min="80" max="180" step="10" value={pace} onChange={e => setPace(Number(e.target.value))} /></label>
      <p>As estimativas acompanham o texto e o ritmo escolhido. Pausas e a forma de falar mudam a duração; confirme no ensaio. O título não entra na contagem.</p>
      {draft.structureMinutes !== undefined && String(draft.structureMinutes) !== draft.minutes && <p>Os tempos por parte seguem a estrutura de {draft.structureMinutes} minutos aplicada anteriormente. Para redistribuí-los, volte a Tema e tempo e aplique a nova sugestão.</p>}
      {draft.imported !== null ? <PartTiming text={draft.imported} pace={pace} /> : <ul className={styles.timingList}>{draft.sections.map(section => <li key={section.id}><h3>{section.title || 'Parte sem nome'}</h3><PartTiming text={section.text} pace={pace} suggestedSeconds={section.suggestedSeconds} /></li>)}</ul>}
    </details>}
    <div className={styles.destination}><Feather size={18} /><div><strong>Este trecho entra {t.inYour}</strong><p>{t.writeTip}</p></div></div>
    {draft.step === 1 && draft.imported !== null && draft.model.id === speechModel.id && <details className={styles.details}><summary>Uma sugestão para começar (opcional)</summary><p>Você pode explicar por que escolheu esse assunto. Revise o início do seu texto no campo abaixo.</p><blockquote>Exemplo sobre oração: “Hoje quero falar sobre oração e como ela pode fazer parte do nosso dia a dia.”</blockquote></details>}
    {draft.imported !== null ? <>
      <p className={styles.muted}>Seu rascunho permanece inteiro. {draft.step === 1 ? 'Revise o começo para apresentar o assunto.' : draft.step === 2 ? 'Desenvolva os argumentos no corpo do texto.' : t.spoken ? 'Revise o fechamento e prepare-se para ensaiar.' : 'Revise o fechamento.'}</p>
      <Field label="Meu texto completo" value={draft.imported} onChange={v => set('imported', v)} multiline rows={16} hint={`Tudo que você escreve aqui aparece ${t.inYour}.`} />
    </> : <>
      {currentSections.map(section => {
        const index = draft.sections.findIndex(item => item.id === section.id);
        const help = draft.model.id === 'discurso-guiado' ? exampleHelp[section.id] : undefined;
        const transition = transitionHelp(draft, section.id);
        return <section className={styles.section} key={section.id} aria-label={section.title}>
          <div className={styles.row}><h2>{section.title}</h2><button aria-label={`Remover ${section.title}`} onClick={() => removeSection(section.id)}><Trash2 size={16} /></button></div>
          {section.suggestedSeconds !== undefined && <span className={styles.timeHint}>Tempo sugerido para esta parte: {formatDuration(section.suggestedSeconds)}</span>}
          <p className={styles.writingQuestion}>{draft.structureMinutes ? section.prompt : draft.model.sections.find(part => part.id === section.id)?.prompt ?? section.prompt}</p>
          {help && <details className={styles.details} open={demo ? true : undefined}><summary>Veja como uma resposta vira texto</summary><span className={styles.eyebrow}>1 · PERGUNTA DE APOIO</span><p>{help.question}</p><span className={styles.eyebrow}>2 · RESPOSTA JÁ ESCRITA COMO PARÁGRAFO</span><blockquote>{help.answer}</blockquote><span className={styles.eyebrow}>3 · ONDE ENTRA</span><p>Esse parágrafo forma a parte “{section.title}” do discurso. {help.purpose}</p><small>Exemplo editorial sobre oração. Escreva abaixo a sua própria versão.</small></details>}
          <Field label={`Texto de ${section.title || 'esta parte'}`} value={section.text} onChange={v => update(d => ({ ...d, sections: d.sections.map(item => item.id === section.id ? { ...item, text: v } : item) }))} multiline rows={7} hint={`Este campo já é ${t.your}. A prévia acompanha o que você escrever.`} />
          {t.spoken ? <><PartTiming text={section.text} pace={pace} suggestedSeconds={section.suggestedSeconds} />
          <small>Estimativa a {pace} palavras/min. Ajuste em “Tempo e ritmo de fala”. Pausas podem aumentar a duração.</small></> : <small>{wordCount(section.text)} palavras neste parágrafo.</small>}
          {transition && <details className={styles.details}>
            <summary>Como conectar com a próxima parte?</summary>
            <p><strong>{section.title || 'Esta parte'} → {transition.nextTitle}</strong></p>
            <p>{transition.tip}</p>
            <small>Exemplo sobre oração — adapte ao seu tema e ao que escreveu:</small>
            <blockquote>{transition.example}</blockquote>
            <p>Se fizer sentido, escreva uma ligação no final deste trecho ou no começo do próximo. Não precisa repetir a frase nos dois lugares.</p>
            <small>A sugestão segue a ordem atual das partes. Ela não é inserida automaticamente no discurso.</small>
          </details>}
          <details className={styles.details}><summary>Ajustar nome e posição desta parte</summary><Field label="Nome da parte" value={section.title} onChange={v => update(d => ({ ...d, sections: d.sections.map(item => item.id === section.id ? { ...item, title: v } : item) }))} /><Reorder index={index} count={draft.sections.length} onMove={direction => update(d => ({ ...d, sections: move(d.sections, index, direction) }))} /><small>A prévia respeita a ordem escolhida. A parte continua na mesma etapa de edição.</small></details>
        </section>;
      })}
      {(draft.step === 2 || currentSections.length === 0) && <button onClick={addPart}><Plus size={17} />{draft.step === 1 ? `Adicionar ${draft.model.sections[0].title}` : draft.step === 3 ? `Adicionar ${draft.model.sections[draft.model.sections.length - 1].title}` : t.spoken ? 'Adicionar outra parte' : 'Adicionar outro parágrafo'}</button>}
    </>}
  </>;

  const content = draft && <>
    {draft.step === 0 && <>
      <div className={styles.destination}><Lightbulb size={18} /><div><strong>Vamos começar pelo tema</strong><p>Depois vêm as etapas: {t.steps.slice(1).join(', ')}.</p></div></div>
      <Field label={t.topicLabel} value={draft.topic} onChange={v => set('topic', v)} hint={t.topicHint} />
      {t.topics.length > 0 && <div className={styles.chips}>{t.topics.map(topic => <button key={topic} onClick={() => set('topic', topic)}>{topic}</button>)}</div>}
      {t.spoken && <Field label="Quantos minutos você tem? (opcional)" type="number" value={draft.minutes} onChange={v => set('minutes', v)} hint="Se ainda não souber, pode deixar em branco." />}
      {t.guide.length > 0 && <div className={styles.note}><h3>Antes de começar</h3><ul className={styles.checks}>{t.guide.map(item => <li key={item}>{item}</li>)}</ul></div>}
      <StructureSuggestion draft={draft} onApply={next => { update(() => next); setNotice('Estrutura aplicada. Continue para escrever a abertura. As partes já estão no editor.'); }} />
      {demo && <div className={styles.tip}><Lightbulb size={20} /><p>Neste exemplo, o tema é oração. Clique em “Escrever meu primeiro parágrafo” para ver como apresentar esse assunto na abertura.</p></div>}
    </>}
    {draft.step > 0 && <>
      {draft.step === 1 && <Field label={t.titleLabel} value={draft.title} onChange={v => set('title', v)} hint={t.titleHint} />}
      {writingFields}
      {draft.step === 2 && <>
        <details className={styles.details}><summary>Buscar apoio: referências e minhas anotações</summary>
          <p>Use estes apoios quando precisar. Você pode escrever diretamente nos campos acima.</p>
          {(draft.message || draft.reason || draft.audience || draft.guidance) && <details className={styles.details}><summary>Anotações preservadas do rascunho anterior</summary><small>Estes campos foram retirados da entrada. O que você já escreveu continua disponível aqui como apoio.</small>{draft.message && <Field label="Mensagem anotada anteriormente" value={draft.message} onChange={v => set('message', v)} multiline />}{draft.reason && <Field label="Reflexão pessoal anotada anteriormente" value={draft.reason} onChange={v => set('reason', v)} multiline />}{draft.audience && <Field label="Público anotado anteriormente" value={draft.audience} onChange={v => set('audience', v)} />}{draft.guidance && <Field label="Orientação anotada anteriormente" value={draft.guidance} onChange={v => set('guidance', v)} multiline />}</details>}
          {draft.imported === null && <label className={styles.field}><span>Acrescentar material em qual trecho?</span><select value={target} onChange={e => setTargetSection(e.target.value)}>{!currentSections.length && <option value="">Adicione uma parte ao texto primeiro</option>}{currentSections.map(section => <option key={section.id} value={section.id}>{section.title}</option>)}</select></label>}
          {draft.imported !== null && <p>O material escolhido será acrescentado ao final do seu texto completo.</p>}
          <details className={styles.details}><summary>{church ? 'Biblioteca de referências' : 'Minhas referências e repertório'}</summary>

      {church && <><Field label="Buscar na biblioteca" value={query} onChange={setQuery} hint="Busque por tema ou passagem. As descrições são orientações editoriais, não citações." />
      <div className={styles.library}>{library.filter(r => `${r.title} ${r.theme}`.toLocaleLowerCase().includes(query.toLocaleLowerCase())).map(ref => {
        const selected = draft.references.some(r => r.id === ref.id);
        return <article className={styles.reference} key={ref.id}><span className={styles.eyebrow}>{ref.theme}</span><h3>{ref.title}</h3><p>{ref.description}</p><small>{ref.source}</small><small>Fonte conferida em 16/10/2026</small><div className={styles.row}><a href={ref.url} target="_blank" rel="noopener noreferrer">Ler na fonte ↗</a><button disabled={selected} onClick={() => update(d => ({ ...d, references: [...d.references, { ...ref, comment: '' }] }))}>{selected ? <><Check size={15} /> Selecionada</> : <><Plus size={15} /> Selecionar</>}</button></div></article>;
      })}</div>
      {!library.some(r => `${r.title} ${r.theme}`.toLocaleLowerCase().includes(query.toLocaleLowerCase())) && <p>Nenhuma referência encontrada. Tente outro tema ou adicione uma fonte própria.</p>}</>}
      <details className={styles.details}><summary>Adicionar minha própria referência</summary><Field label="Identificação da referência" value={ownTitle} onChange={setOwnTitle} hint="Inclua título, autor e localização, quando aplicável." /><Field label="Link da fonte (opcional)" value={ownUrl} onChange={setOwnUrl} /><button onClick={addOwnReference}>Adicionar às minhas referências</button></details>
      {draft.references.length > 0 && <h3 className={styles.subheading}>Minhas referências selecionadas</h3>}
      {draft.references.map(ref => <div className={styles.note} key={ref.id}><div className={styles.row}><strong>{ref.title}</strong><button aria-label={`Remover ${ref.title}`} onClick={() => { if (!ref.comment || window.confirm('Remover esta referência e sua anotação?')) update(d => ({ ...d, references: d.references.filter(r => r.id !== ref.id) })); }}><Trash2 size={16} /></button></div><small>{ref.checkedAt ? 'Fonte conferida' : 'Adicionada por você · não conferida'}</small><Field label={`Como ${ref.title} se conecta à sua mensagem?`} value={ref.comment} onChange={v => update(d => ({ ...d, references: d.references.map(r => r.id === ref.id ? { ...r, comment: v } : r) }))} multiline hint="Anotação de apoio. Só entra no texto quando você clicar em Acrescentar." /><button disabled={!target && draft.imported === null} onClick={() => addParagraph([ref.title, ref.comment].filter(Boolean).join(' — '))}>Acrescentar referência e comentário ao trecho</button></div>)}

          </details>
          <details className={styles.details}><summary>Minhas anotações e ideias</summary>

      <p>Anote do seu jeito. Escolha um apoio para começar; não é necessário usar todos.</p>
      <div className={styles.chips}>{draft.model.ideaPrompts.map(kind => <button key={kind} onClick={() => update(d => ({ ...d, ideas: [...d.ideas, { id: newId(), kind, text: '' }] }))}><Plus size={15} />{kind}</button>)}</div>
      {draft.ideas.length === 0 && <div className={styles.empty}><Lightbulb /><p>Uma ideia já é um bom começo.</p><small>Suas anotações ficam aqui até você decidir onde usá-las.</small></div>}
      {draft.ideas.map((idea, index) => <div className={styles.note} key={idea.id}><div className={styles.row}><span className={styles.eyebrow}>IDEIA {index + 1}</span><div className={styles.inline}><Reorder index={index} count={draft.ideas.length} onMove={direction => update(d => ({ ...d, ideas: move(d.ideas, index, direction) }))} /><button aria-label={`Remover ideia ${index + 1}`} onClick={() => { if (!idea.text || window.confirm('Remover esta ideia?')) update(d => ({ ...d, ideas: d.ideas.filter(i => i.id !== idea.id) })); }}><Trash2 size={16} /></button></div></div><Field label={idea.kind} value={idea.text} onChange={v => update(d => ({ ...d, ideas: d.ideas.map(i => i.id === idea.id ? { ...i, text: v } : i) }))} multiline hint={idea.kind.includes('experiência') ? 'Anotação de apoio. Compartilhe apenas o que for confortável.' : 'Anotação de apoio; ainda não faz parte do texto.'} /><button disabled={!idea.text.trim() || (!target && draft.imported === null)} onClick={() => addParagraph(idea.text)}>Usar esta ideia como parágrafo</button></div>)}

          </details>
        </details>
        <details className={styles.details}><summary>Como ligar uma ideia à próxima?</summary><p>Releia o fim de uma parte e o começo da próxima. Qual é a relação entre elas?</p><p>Complete com suas palavras: “Essa ideia também se relaciona com…” ou “Como podemos colocar isso em prática?”.</p></details>
      </>}
    </>}
    {draft.step === 3 && <>
      <h2 className={styles.subheading}>{t.spoken ? 'Agora, revise e ensaie' : 'Agora, revise'}</h2>

      {t.spoken ? <><div className={styles.metrics}><div><strong>{words}</strong><span>palavras no texto</span></div><div><strong>{words ? (words / pace).toFixed(1).replace('.', ',') : '0'} min</strong><span>estimativa de leitura</span></div><div><strong>{draft.minutes || '—'}</strong><span>minutos disponíveis</span></div></div>
      <p className={styles.muted}>A estimativa é ajustável e não considera todas as pausas. Use o cronômetro para conhecer seu ritmo.</p></> : <div className={styles.metrics}><div><strong>{words}</strong><span>palavras no texto</span></div><div><strong>{body.split(/\n\s*\n/u).filter(paragraph => paragraph.trim()).length}</strong><span>parágrafos</span></div></div>}
      {t.guide.length > 0 && <div className={styles.note}><h3>Regras para lembrar</h3><ul className={styles.checks}>{t.guide.map(item => <li key={item}>{item}</li>)}</ul></div>}
      <div className={styles.note}><h3>{t.spoken ? 'Antes de ensaiar' : 'Antes de passar a limpo'}</h3><ul className={styles.checks}><li>{hasBody ? 'Há texto para revisar.' : `Seu texto ainda está vazio. Volte à etapa ${t.steps[1]} para começar.`}</li>{draft.imported === null && draft.sections.some(s => !s.text.trim()) && <li>Existem partes vazias. Você pode preenchê-las ou removê-las.</li>}{draft.references.some(r => !r.checkedAt) && <li>Confira a autoria e a localização das referências que você adicionou.</li>}{draft.minutes && Number(draft.minutes) > 0 && words / pace > Number(draft.minutes) && <li>A estimativa ultrapassa o tempo disponível. Considere encurtar e ensaiar.</li>}</ul></div>
      {rubric && summary ? <section className={styles.note} aria-label="Autoavaliação">
        <h3>Autoavaliação</h3>
        <p className={styles.muted}>Releia o texto e escolha, em cada critério, o nível que melhor descreve o que você escreveu. {rubric.note}</p>
        {rubric.criteria.map(criterion => <fieldset key={criterion.id} className={styles.criterion}>
          <legend>{criterion.name}</legend>
          <p>{criterion.question}</p>
          <div className={rubric.scored ? styles.levels : styles.levelsShort}>{criterion.levels.map((level, index) => <button type="button" key={index} aria-pressed={draft.assessment?.[criterion.id] === index} onClick={() => update(d => ({ ...d, assessment: { ...d.assessment, [criterion.id]: index } }))}>{rubric.scored && <strong>{level.points}</strong>}<span>{level.label}</span></button>)}</div>
        </fieldset>)}
        <div className={styles.assessmentResult} role="status">
          {summary.answered === 0 ? 'Escolha um nível em cada critério para ver o resultado.' : <>
            {rubric.scored ? <p><strong>{summary.points} de {summary.max}</strong> pontos na sua autoavaliação{summary.answered < summary.total && ` (${summary.answered} de ${summary.total} critérios avaliados)`}.</p> : <p><strong>{summary.answered} de {summary.total}</strong> critérios conferidos.</p>}
            {summary.toImprove.length > 0 ? <p>Para revisar primeiro: {summary.toImprove.slice(0, 2).join(' e ')}.</p> : summary.answered === summary.total && <p>Você marcou o nível mais alto em todos os critérios. Vale pedir a leitura de outra pessoa para confirmar.</p>}
          </>}
        </div>
        <small>É a sua leitura do próprio texto, não uma correção nem a nota da prova. Um professor ou corretor pode avaliar diferente.</small>
        {summary.answered > 0 && <button type="button" onClick={() => update(d => ({ ...d, assessment: undefined }))}>Limpar autoavaliação</button>}
      </section> : <div className={styles.note}><h3>Perguntas para sua revisão</h3><ul className={styles.checks}>{draft.model.review.map(item => <li key={item}>{item}</li>)}</ul><small>{church ? 'Estas perguntas orientam sua reflexão; não são uma nota ou validação doutrinária.' : 'Estas perguntas orientam sua revisão; não são uma correção nem uma nota.'}</small></div>}
      <div className={styles.actions}>{t.spoken && <button className={styles.primary} disabled={!hasBody} onClick={() => setRehearsing(true)}><Mic size={18} /> Abrir modo de ensaio</button>}<button disabled={!hasBody} onClick={copy}><Copy size={17} /> Copiar texto</button>{t.spoken && <button disabled={!hasBody} onClick={() => setCard(true)}><ListChecks size={17} /> Cartão de tópicos</button>}<ExportActions title={draft.title} body={body} /></div>

    </>}
  </>;

  const cardView = draft && <>
    <span className={styles.eyebrow}>PARA LEVAR COM VOCÊ</span>
    <h1 ref={heading} tabIndex={-1}>Cartão de tópicos</h1>
    <p className={styles.lead}>Uma linha por parte, para falar olhando para as pessoas em vez de ler. Cada tópico começa com a primeira frase da parte; troque por palavras que ajudem você a lembrar.</p>
    {cues.length === 0 ? <div className={styles.empty}><p>Escreva ao menos uma parte do discurso para montar o cartão.</p></div> : <ol className={styles.cueList}>{cues.map((item, i) => {
      const section = draft.sections.find(s => s.id === item.id);
      return <li key={item.id}>
        <span className={styles.eyebrow}>{i + 1} · {item.title}{item.suggestedSeconds !== undefined && ` · ${formatDuration(item.suggestedSeconds)}`}</span>
        {item.editable && section ? <textarea rows={2} aria-label={`Tópico de ${item.title}`} value={section.cue ?? item.cue} placeholder={firstSentence(section.text)} onChange={e => update(d => ({ ...d, sections: d.sections.map(s => s.id === item.id ? { ...s, cue: e.target.value } : s) }))} /> : <p>{item.cue}</p>}
      </li>;
    })}</ol>}
    <small>{draft.imported !== null ? 'Em textos importados, o cartão usa a primeira frase de cada parágrafo.' : 'Se apagar um tópico, o cartão volta a usar a primeira frase da parte. O texto do discurso não muda.'}</small>
    <div className={styles.actions}><button className={styles.primary} disabled={!cues.length} onClick={() => window.print()}><Printer size={17} /> Imprimir cartão</button><button onClick={() => setCard(false)}><ArrowLeft size={17} /> Voltar</button></div>
  </>;

  return <div className={styles.studio}>
    <Head><title>Preparar meu texto | StructFlow</title><meta name="description" content="Organize suas ideias e prepare seu discurso ou sua redação, uma etapa de cada vez." /></Head>
    <header className={styles.topbar}><Link href="/" aria-label="StructFlow — início"><Image src="/logoMain.png" alt="StructFlow" width={160} height={60} /></Link><Link href="/meus-discursos">Meus textos</Link></header>
    {!ready ? <p className={styles.loading}>Preparando seu espaço…</p> : !editing || !draft ? <main className={styles.landing}>
      <div className={styles.intro}><span className={styles.eyebrow}>SUAS IDEIAS. SUA VOZ.</span><h1>Prepare um discurso<br />ou uma redação.</h1><p>Para falar na igreja ou escrever na prova: escolha o tipo de texto e o tema e já escreva o começo. Depois, desenvolva suas ideias e veja o texto crescer, parágrafo por parágrafo.</p><div className={styles.actions}><button className={styles.primary} aria-expanded={choosing} onClick={() => { setChoosing(!choosing); setImporting(false); }}>Começar um texto <ArrowRight size={18} /></button>{draft && <button onClick={() => setEditing(true)}>Continuar meu rascunho</button>}</div><div className={styles.textActions}><button onClick={() => { setImporting(!importing); setChoosing(false); }}>Já tenho um rascunho</button><button onClick={() => { open(exampleDraft(), true); setEditing(true); }}>Explorar um exemplo</button></div><p className={styles.small}>Sem login. Salvo apenas neste navegador, inclusive em dispositivos compartilhados.</p></div>
      <div className={styles.journeyCard}><div className={styles.row}><BookOpen size={25} /><span className={styles.eyebrow}>O QUE VOCÊ PODE PREPARAR</span></div><h2>Um passo de cada vez.</h2><p>Você não precisa ter o texto inteiro na cabeça para começar.</p><ol>{prepareItems.map((item, i) => <li key={item}><span>{i + 1}</span>{item}</li>)}</ol><small>Cada tipo tem suas próprias partes, regras e perguntas de revisão.</small></div>
      {choosing && <section ref={chooser} tabIndex={-1} className={styles.importBox} aria-label="Escolher o tipo de texto"><h2>O que você vai preparar?</h2>
        {(['Igreja', 'Estudos'] as const).map(group => <div key={group}><span className={styles.eyebrow}>{group === 'Igreja' ? 'PARA FALAR NA IGREJA' : 'PARA ESTUDAR: REDAÇÕES'}</span><div className={styles.modelGrid}>{models.filter(model => modelText(model).group === group).map(model => <button key={model.id} onClick={() => start(model)}><strong>{model.name}</strong><span>{modelText(model).description}</span></button>)}</div></div>)}
      </section>}
      {importing && <section className={styles.importBox}><h2>Comece com o que você já escreveu</h2><label className={styles.field}><span>Que tipo de texto é?</span><select value={importModel} onChange={e => setImportModel(e.target.value)}>{models.map(model => <option key={model.id} value={model.id}>{model.name}</option>)}</select></label><Field label="Cole seu rascunho" value={importText} onChange={setImportText} multiline rows={9} hint="O texto será preservado integralmente. Você poderá editá-lo depois." /><button className={styles.primary} disabled={!importText.trim()} onClick={() => start(models.find(model => model.id === importModel), importText)}>Usar este rascunho <ArrowRight size={17} /></button></section>}
      <p className={styles.storageStatus} role="status">{status}</p>
    </main> : rehearsing ? <Rehearsal draft={draft} pace={pace} onPace={setPace} onClose={() => setRehearsing(false)} /> : <>
      <div className={styles.workspaceBar}><button onClick={() => { if (demo) closeDemo(); setEditing(false); }}><ArrowLeft size={16} /> {demo ? 'Sair do exemplo' : 'Início'}</button><span role="status">{demo ? 'Exemplo editorial · alterações não são salvas' : status}</span><button onClick={() => { if (card) setCard(false); else setPreview(!preview); }}><Eye size={17} /> {card ? 'Fechar cartão' : preview ? 'Voltar às etapas' : `Ver ${t.my}`}</button></div>
      {demo && <div className={styles.demoBanner}>Exemplo guiado sobre oração: veja a pergunta, a resposta e sua função no discurso. Seu rascunho pessoal permanece separado.</div>}
      <div className={styles.layout}>
        <nav className={styles.steps} aria-label="Etapas de preparação"><span className={styles.eyebrow}>{draft.model.name}</span>{t.steps.map((step, i) => <button key={step} aria-current={draft.step === i && !preview && !card ? 'step' : undefined} onClick={() => navigate(i)}><span>{i + 1}</span>{step}</button>)}<div className={styles.sidebarNote}><Feather size={24} /><p>A melhor mensagem tem a sua voz.</p><small>Você pode voltar e mudar qualquer parte.</small></div></nav>
        <main className={styles.editor}>
          {preview && !card && <div className={styles.actions}><ExportActions title={draft.title} body={body} /></div>}
          {card ? cardView : preview ? <><span className={styles.eyebrow}>SEU TEXTO, POR INTEIRO</span><h1 ref={heading} tabIndex={-1}>{capital(t.my)}</h1><p className={styles.lead}>Apenas o texto escrito entra aqui. Ideias e referências ficam nas suas anotações.</p><article className={styles.preview}>{text || `Escreva seu primeiro parágrafo em ${t.steps[1]}. Ele aparecerá aqui imediatamente.`}</article><div className={styles.actions}><button disabled={!hasBody} onClick={copy}><Copy size={17} /> Copiar texto</button>{t.spoken && <button disabled={!hasBody} onClick={() => setCard(true)}><ListChecks size={17} /> Cartão de tópicos</button>}<button onClick={() => navigate(1)}><Feather size={17} /> Continuar escrevendo</button></div></> : <><span className={styles.eyebrow}>ETAPA {draft.step + 1} DE 4</span><h1 ref={heading} tabIndex={-1}>{t.steps[draft.step]}</h1><p className={styles.lead}>{t.subtitles[draft.step]}</p><div className={styles.form}>{content}</div><div className={styles.navigation}><button disabled={draft.step === 0} onClick={() => navigate(draft.step - 1)}><ArrowLeft size={17} /> Voltar</button>{draft.step < 3 ? <button className={styles.primary} onClick={() => navigate(draft.step + 1)}>{t.next[draft.step]} <ArrowRight size={17} /></button> : <button onClick={() => setPreview(true)}><Eye size={17} /> Ver texto completo</button>}</div>{draft.step === 0 && <p className={styles.small}>Pode continuar e voltar depois.{church && ' Nenhuma experiência pessoal ou testemunho é obrigatório.'}</p>}</>}
          {notice && <p role="status" className={styles.notice}>{notice}</p>}
        </main>
        <aside className={styles.support} aria-label="Texto em construção">
          <span className={styles.eyebrow}>{t.your.toLocaleUpperCase()} EM CONSTRUÇÃO</span>
          <h2>{draft.title || capital(t.my)}</h2>
          <small>Esta prévia mostra o texto escrito. O trecho da etapa atual fica destacado.</small>
          <div className={styles.livePreview}>
            {draft.imported !== null ? <p>{draft.imported || 'Comece a escrever no campo de texto.'}</p> : draft.sections.map(section => <div key={section.id} className={sectionStep(draft, section.id) === draft.step ? styles.activeParagraph : styles.previewParagraph}><span className={styles.eyebrow}>{section.title}</span>{section.text.trim() ? <p>{section.text}</p> : <small>Ainda não escrito.</small>}</div>)}
          </div>
          <span className={styles.wordBadge}><FileText size={16} />{words} palavras no seu texto</span>
          <button onClick={() => setPreview(true)}><Eye size={17} /> Ler texto completo</button>
        </aside>
      </div>
    </>}
    {editing && draft && !rehearsing && draft.model.id === 'discurso-guiado' && <OpeningCompanion key={draft.id} topic={draft.topic} stage={preview || card ? 4 : draft.step} />}
    <article className={styles.printDocument}>{draft?.title.trim() && <h1>{draft.title.trim()}</h1>}{card ? <ol>{cues.map(item => <li key={item.id}><small>{item.title}{item.suggestedSeconds !== undefined && ` · ${formatDuration(item.suggestedSeconds)}`}</small>{item.cue}</li>)}</ol> : <div>{body}</div>}</article>
    <footer className={styles.footer}>StructFlow · Clareza para suas ideias. Espaço para sua voz.<span>Protótipo · dados neste navegador · sem IA</span></footer>
  </div>;
}
