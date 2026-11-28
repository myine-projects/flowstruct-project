const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
function load(name, dependencies = {}) {
  const exports = {};
  const source = fs.readFileSync(path.join(__dirname, '../src/lib', name + '.ts'), 'utf8');
  vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText, { exports, URL, require: id => dependencies[id] });
  return exports;
}
const writing = load('writing');
const lib = load('speechLibrary', { './writing': writing });
function storage() { const entries = new Map(); return { getItem: key => entries.get(key) ?? null, setItem: (key, value) => entries.set(key, value) }; }

test('migra uma vez e não ressuscita o rascunho excluído', () => {
  const store = storage(); const draft = writing.exampleDraft();
  store.setItem(writing.DRAFT_KEY, JSON.stringify(draft));
  assert.equal(lib.loadSpeeches(store).drafts[0].sections[0].text, draft.sections[0].text);
  assert.equal(lib.loadSpeeches(store).drafts.length, 1);
  lib.deleteSpeech(store, draft.id);
  assert.equal(lib.loadSpeeches(store).drafts.length, 0);
  assert.equal(store.getItem(writing.DRAFT_KEY), JSON.stringify(draft));
});
test('criação, edição e duplicação preservam outros discursos', () => {
  const store = storage(); const first = writing.exampleDraft(); const second = writing.createDraft();
  lib.saveSpeech(store, first); lib.saveSpeech(store, second);
  first.title = 'Título editado'; lib.saveSpeech(store, first);
  assert.equal(lib.loadSpeeches(store).drafts.length, 2);
  const collection = lib.duplicateSpeech(store, first.id);
  const copy = collection.drafts.find(draft => draft.id === collection.activeId);
  assert.notEqual(copy.id, first.id);
  assert.match(copy.title, /cópia/);
  assert.equal(copy.sections[0].text, first.sections[0].text);
  copy.sections[0].text = 'Outra versão'; lib.saveSpeech(store, copy);
  assert.equal(lib.loadSpeeches(store).drafts.find(d => d.id === first.id).sections[0].text, first.sections[0].text);
  lib.deleteSpeech(store, copy.id);
  assert.equal(lib.loadSpeeches(store).drafts.length, 2);
});
test('dados inválidos e falha de gravação não são substituídos', () => {
  const store = storage(); store.setItem(lib.LIBRARY_KEY, '{invalid');
  assert.throws(() => lib.saveSpeech(store, writing.createDraft()));
  assert.equal(store.getItem(lib.LIBRARY_KEY), '{invalid');
  const legacy = JSON.stringify(writing.exampleDraft());
  const blocked = { getItem: key => key === writing.DRAFT_KEY ? legacy : null, setItem: () => { throw Error('quota'); } };
  assert.throws(() => lib.loadSpeeches(blocked));
  assert.equal(blocked.getItem(writing.DRAFT_KEY), legacy);
});

test('edição desatualizada não substitui outra versão nem recria um discurso excluído', () => {
  const store = storage(); const draft = writing.exampleDraft();
  lib.saveSpeech(store, draft, null);
  const tabA = lib.loadSpeeches(store).drafts[0];
  const tabB = lib.loadSpeeches(store).drafts[0];
  const edited = { ...tabA, title: 'Edição da outra aba' };
  lib.saveSpeech(store, edited, tabA);
  assert.throws(() => lib.saveSpeech(store, { ...tabB, title: 'Versão antiga' }, tabB));
  assert.equal(lib.loadSpeeches(store).drafts[0].title, 'Edição da outra aba');
  lib.deleteSpeech(store, draft.id);
  assert.throws(() => lib.saveSpeech(store, edited, edited));
  assert.equal(lib.loadSpeeches(store).drafts.length, 0);
});
