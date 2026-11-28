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

// Cópia de segurança: um arquivo com todos os discursos deste navegador.
export function exportSpeeches(storage: StorageAccess): string {
  return JSON.stringify({ app: 'structflow', version: 1, exportedAt: new Date().toISOString(), drafts: loadSpeeches(storage).drafts }, null, 2);
}

// Restaurar nunca substitui um discurso existente: iguais são ignorados e
// versões diferentes do mesmo discurso entram como uma cópia separada.
export function importSpeeches(storage: StorageAccess, raw: string) {
  const value = JSON.parse(raw);
  if (!value || !Array.isArray(value.drafts)) throw new Error('Arquivo de cópia inválido');
  const incoming: Draft[] = value.drafts.map((draft: unknown) => readDraft(JSON.stringify(draft)));
  const collection = loadSpeeches(storage);
  const drafts = [...collection.drafts];
  const content = (d: Draft) => JSON.stringify([d.title, d.topic, d.imported, d.sections, d.ideas, d.references]);
  let added = 0, skipped = 0;
  for (const draft of incoming) {
    const existing = drafts.find(item => item.id === draft.id);
    if (!existing) { drafts.push(draft); added++; continue; }
    const copy: Draft = { ...draft, id: newId(), title: `${draft.title.trim() || draft.topic.trim() || 'Discurso sem título'} — restaurado` };
    // Já está aqui, igual, ou já foi restaurado antes como cópia.
    if (content(existing) === content(draft) || drafts.some(item => content(item) === content(copy))) { skipped++; continue; }
    drafts.push(copy);
    added++;
  }
  const next: SpeechCollection = { ...collection, drafts };
  if (added) storage.setItem(LIBRARY_KEY, JSON.stringify(next));
  return { collection: next, added, skipped };
}
