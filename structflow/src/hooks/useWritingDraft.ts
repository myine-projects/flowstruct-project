import { useCallback, useEffect, useRef, useState } from 'react';
import { Draft, DRAFT_KEY, readDraft } from '@/lib/writing';

export function useWritingDraft() {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [ready, setReady] = useState(false);
  const [demo, setDemo] = useState(false);
  const [status, setStatus] = useState('Carregando rascunho…');
  const [storageBlocked, setStorageBlocked] = useState(false);
  const saved = useRef<Draft | null>(null);
  const current = useRef({ draft, demo, storageBlocked });
  current.current = { draft, demo, storageBlocked };

  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) { const recovered = readDraft(raw); setDraft(recovered); saved.current = recovered; setStatus('Rascunho recuperado deste navegador'); }
      else setStatus('Seu rascunho ficará neste navegador');
    } catch { setStorageBlocked(true); setStatus('Não foi possível recuperar o rascunho. O conteúdo existente não será substituído. Você pode escrever e copiar o texto.'); }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !draft || demo || storageBlocked) return;
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(draft)); saved.current = draft; setStatus('Salvo neste navegador'); }
    catch { setStatus('Não foi possível salvar. Copie seu texto antes de sair.'); }
  }, [draft, ready, demo, storageBlocked]);

  useEffect(() => {
    const beforeUnload = (event: BeforeUnloadEvent) => {
      const state = current.current;
      if (state.draft && !state.demo && (state.storageBlocked || saved.current !== state.draft)) { event.preventDefault(); event.returnValue = ''; }
    };
    window.addEventListener('beforeunload', beforeUnload);
    return () => window.removeEventListener('beforeunload', beforeUnload);
  }, []);

  const update = useCallback((fn: (previous: Draft) => Draft) => {
    setDraft(previous => previous ? { ...fn(previous), updatedAt: new Date().toISOString() } : previous);
  }, []);

  function open(next: Draft, isDemo = false) {
    if (isDemo && !demo) saved.current = draft;
    setDemo(isDemo); setDraft(next);
  }
  function closeDemo() { setDemo(false); setDraft(saved.current); }
  return { draft, ready, demo, status, update, open, closeDemo };
}
