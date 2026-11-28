import { useCallback, useEffect, useRef, useState } from 'react';
import { createDraft, Draft } from '@/lib/writing';
import { LIBRARY_KEY, loadSpeeches, saveSpeech } from '@/lib/speechLibrary';

export function useWritingDraft() {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [ready, setReady] = useState(false);
  const [demo, setDemo] = useState(false);
  const [status, setStatus] = useState('Carregando rascunho…');
  const [storageBlocked, setStorageBlocked] = useState(false);
  const saved = useRef<Draft | null>(null);
  const personal = useRef<Draft | null>(null);
  const initialized = useRef(false);
  const current = useRef({ draft, demo, storageBlocked });
  current.current = { draft, demo, storageBlocked };

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    try {
      const collection = loadSpeeches(localStorage);
      const requested = new URLSearchParams(window.location.search).get('id');
      let recovered = collection.drafts.find(item => item.id === (requested ?? collection.activeId));
      // Sem discurso ativo (o último aberto foi excluído), oferece o editado mais recentemente.
      if (!recovered && !requested) recovered = [...collection.drafts].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0];
      if (new URLSearchParams(window.location.search).get('novo') === '1') {
        recovered = createDraft(); saveSpeech(localStorage, recovered, null);
        window.history.replaceState(window.history.state, '', `/preparar?id=${encodeURIComponent(recovered.id)}`);
      }
      if (recovered) { setDraft(recovered); saved.current = recovered; setStatus('Discurso recuperado deste navegador'); }
      else setStatus(requested ? 'Discurso não encontrado. Consulte Meus discursos.' : 'Seus discursos ficarão neste navegador');
    } catch { setStorageBlocked(true); setStatus('Não foi possível recuperar o rascunho. O conteúdo existente não será substituído. Você pode escrever e copiar o texto.'); }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !draft || demo || storageBlocked) return;
    try { saveSpeech(localStorage, draft, saved.current); saved.current = draft; setStatus('Salvo em Meus discursos neste navegador'); }
    catch { setStatus('Não foi possível salvar. Copie seu texto antes de sair.'); }
  }, [draft, ready, demo, storageBlocked]);

  useEffect(() => {
    function hasUnsavedText() {
      const state = current.current;
      const active = state.demo ? personal.current : state.draft;
      return !!active && (state.storageBlocked || saved.current !== active);
    }
    const beforeUnload = (event: BeforeUnloadEvent) => {
      if (hasUnsavedText()) { event.preventDefault(); event.returnValue = ''; }
    };
    const beforeLink = (event: MouseEvent) => {
      const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target === '_blank' || anchor.hasAttribute('download') || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const destination = new URL(anchor.href, window.location.href);
      if (destination.pathname === window.location.pathname && destination.search === window.location.search) return;
      if (hasUnsavedText() && !window.confirm('Há alterações que não foram salvas. Sair mesmo assim? Cancele para copiar ou exportar seu texto.')) { event.preventDefault(); event.stopPropagation(); }
    };
    const storageChanged = (event: StorageEvent) => {
      if (event.key !== LIBRARY_KEY && event.key !== null) return;
      const state = current.current;
      const active = state.demo ? personal.current : state.draft;
      if (!active) return;
      try {
        const remote = loadSpeeches(localStorage).drafts.find(item => item.id === active.id);
        if (!remote || JSON.stringify(remote) !== JSON.stringify(saved.current)) {
          setStorageBlocked(true);
          setStatus('Este discurso foi alterado ou excluído em outra aba. O salvamento foi pausado. Exporte seu texto e recarregue para continuar.');
        }
      } catch { setStorageBlocked(true); setStatus('O armazenamento mudou em outra aba. Exporte o texto e recarregue antes de continuar.'); }
    };
    window.addEventListener('beforeunload', beforeUnload);
    document.addEventListener('click', beforeLink, true);
    window.addEventListener('storage', storageChanged);
    return () => { window.removeEventListener('beforeunload', beforeUnload); window.removeEventListener('storage', storageChanged); document.removeEventListener('click', beforeLink, true); };
  }, []);

  const update = useCallback((fn: (previous: Draft) => Draft) => {
    setDraft(previous => previous ? { ...fn(previous), updatedAt: new Date().toISOString() } : previous);
  }, []);

  function open(next: Draft, isDemo = false) {
    if (!isDemo) {
      try {
        if (storageBlocked) throw new Error('Armazenamento indisponível');
        const previous = demo ? personal.current : draft;
        if (previous) { saveSpeech(localStorage, previous, saved.current); saved.current = previous; }
        saveSpeech(localStorage, next, null);
        saved.current = next;
        window.history.replaceState(window.history.state, '', `/preparar?id=${encodeURIComponent(next.id)}`);
      } catch { setStatus('Não foi possível guardar o discurso. Copie ou exporte o texto antes de começar outro.'); return false; }
    }
    if (isDemo && !demo) personal.current = draft;
    setDemo(isDemo); setDraft(next);
    return true;
  }
  function closeDemo() { setDemo(false); setDraft(personal.current); }
  return { draft, ready, demo, status, update, open, closeDemo };
}
