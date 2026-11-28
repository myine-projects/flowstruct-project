import { Draft, DRAFT_KEY, newId, readDraft } from './writing';

export const LIBRARY_KEY = 'structflow.discourses.v1';
type StorageAccess = Pick<Storage, 'getItem' | 'setItem'>;
export type SpeechCollection = { version: 1; activeId: string | null; drafts: Draft[] };

export function loadSpeeches(storage: StorageAccess): SpeechCollection {
  const raw = storage.getItem(LIBRARY_KEY);
  if (raw !== null) {
    const value = JSON.parse(raw);
    if (value?.version !== 1 || !Array.isArray(value.drafts) || (value.activeId !== null && typeof value.activeId !== 'string')) throw new Error('Coleção inválida');
    const drafts: Draft[] = value.drafts.map((draft: unknown) => readDraft(JSON.stringify(draft)));
    if (new Set(drafts.map(draft => draft.id)).size !== drafts.length || (value.activeId !== null && !drafts.some(draft => draft.id === value.activeId))) throw new Error('Coleção inconsistente');
    return { version: 1, activeId: value.activeId, drafts };
  }
  const legacy = storage.getItem(DRAFT_KEY);
  const draft = legacy ? readDraft(legacy) : null;
  const collection: SpeechCollection = { version: 1, activeId: draft?.id ?? null, drafts: draft ? [draft] : [] };
  storage.setItem(LIBRARY_KEY, JSON.stringify(collection));
  return collection;
}

export function saveSpeech(storage: StorageAccess, draft: Draft, expected?: Draft | null) {
  const collection = loadSpeeches(storage);
  if (expected !== undefined) {
    const existing = collection.drafts.find(item => item.id === draft.id) ?? null;
    if (JSON.stringify(existing) !== JSON.stringify(expected)) throw new Error('O discurso mudou em outra aba.');
  }
  const next: SpeechCollection = { ...collection, activeId: draft.id, drafts: [...collection.drafts.filter(item => item.id !== draft.id), draft] };
  storage.setItem(LIBRARY_KEY, JSON.stringify(next));
  return next;
}

export function duplicateSpeech(storage: StorageAccess, id: string) {
  const original = loadSpeeches(storage).drafts.find(draft => draft.id === id);
  if (!original) throw new Error('Discurso não encontrado');
  const copy: Draft = { ...readDraft(JSON.stringify(original)), id: newId(), title: `${original.title.trim() || original.topic.trim() || 'Discurso sem título'} — cópia`, updatedAt: new Date().toISOString() };
  return saveSpeech(storage, copy);
}

export function deleteSpeech(storage: StorageAccess, id: string) {
  const collection = loadSpeeches(storage);
  const next: SpeechCollection = { ...collection, activeId: collection.activeId === id ? null : collection.activeId, drafts: collection.drafts.filter(draft => draft.id !== id) };
  storage.setItem(LIBRARY_KEY, JSON.stringify(next));
  return next;
}
