const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const source = fs.readFileSync(path.join(__dirname, '../src/lib/writing.ts'), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017 } }).outputText;
const moduleExports = {};
vm.runInNewContext(compiled, { exports: moduleExports, URL });
const { createDraft, draftText, readDraft, exampleDraft, essayModel, speechModel, safeUrl, wordCount, sectionStep, appendToSection, suggestStructure, applyStructure } = moduleExports;

test('tempo de fala acompanha palavras, ritmo e trechos vazios', () => {
  const text = Array(120).fill('palavra').join(' ');
  assert.equal(moduleExports.estimateSeconds(text, 120), 60);
  assert.equal(moduleExports.estimateSeconds(text, 80), 90);
  assert.equal(moduleExports.estimateSeconds(text, 180), 40);
  assert.equal(moduleExports.estimateSeconds(' \n\t ', 120), 0);
  assert.equal(moduleExports.estimateSeconds('Uma palavra', 180), 1);
  assert.equal(moduleExports.estimateSeconds(text, 0), 0);
});

test('ajuda de transição acompanha a ordem, os nomes e a remoção de partes sem alterar texto', () => {
  const draft = applyStructure(createDraft(), suggestStructure('7'));
  const before = JSON.stringify(draft);
  assert.equal(moduleExports.transitionHelp(draft, 'point-1').nextTitle, draft.sections.find(s => s.id === 'story').title);
  assert.equal(JSON.stringify(draft), before);
  const story = draft.sections.find(s => s.id === 'story');
  story.title = 'Minha situação';
  draft.sections = [draft.sections[0], story, ...draft.sections.filter(s => !['opening', 'story'].includes(s.id))];
  assert.equal(moduleExports.transitionHelp(draft, 'opening').nextTitle, 'Minha situação');
  draft.sections = draft.sections.filter(s => s.id !== 'story');
  assert.equal(moduleExports.transitionHelp(draft, 'opening').nextTitle, draft.sections[1].title);
  assert.equal(moduleExports.transitionHelp(draft, draft.sections.at(-1).id), null);
  assert.equal(moduleExports.transitionHelp(draft, 'missing'), null);
});

test('transições oferecem apoio a partes próprias e não dividem textos importados', () => {
  const draft = createDraft();
  draft.sections.splice(1, 0, { id: 'custom', title: 'Minha reflexão', prompt: '', text: 'Texto preservado.' });
  assert.equal(moduleExports.transitionHelp(draft, 'opening').nextTitle, 'Minha reflexão');
  assert.ok(moduleExports.transitionHelp(draft, 'opening').example);
  assert.equal(draft.sections[1].text, 'Texto preservado.');
  assert.equal(moduleExports.transitionHelp(createDraft(speechModel, 'Texto inteiro'), 'opening'), null);
  assert.equal(moduleExports.transitionHelp(createDraft(essayModel), 'intro'), null);
});

test('preserva rascunho importado, incluindo quebras e caracteres, no ciclo de salvamento', () => {
  const original = '  Minha mensagem — fé\n\nUma segunda ideia.\n';
  const recovered = readDraft(JSON.stringify(createDraft(speechModel, original)));
  assert.equal(recovered.imported, original);
  assert.equal(draftText(recovered), original);
});

test('a prévia contém apenas o texto e respeita a ordem escolhida', () => {
  const draft = createDraft();
  draft.title = 'Mensagem';
  draft.message = 'Anotação privada de planejamento';
  draft.sections[0].text = 'Primeira parte';
  draft.sections[2].text = 'Outra parte';
  draft.sections.reverse();
  assert.equal(draftText(draft), 'Mensagem\n\nOutra parte\n\nPrimeira parte');
  assert.equal(wordCount(draftText(draft)), 5);
});

test('um modelo argumentativo gera e recupera suas próprias partes e perguntas', () => {
  const draft = readDraft(JSON.stringify(createDraft(essayModel)));
  assert.equal(draft.model.messagePrompt, essayModel.messagePrompt);
  assert.equal(draft.sections.length, 3);
  assert.equal(draft.sections[1].title, 'Argumentação');
  assert.equal(draft.model.ideaPrompts[0], 'Minha tese');
});

test('a demonstração não compartilha seções mutáveis com o rascunho nem com o modelo', () => {
  const personal = createDraft();
  const demo = exampleDraft();
  demo.sections[0].text = 'Alteração de teste';
  assert.equal(personal.sections[0].text, '');
  assert.notEqual(exampleDraft().sections[0].text, 'Alteração de teste');
  assert.equal(speechModel.sections[0].text, undefined);
});

test('recuperação rejeita dados incompletos ou versões desconhecidas', () => {
  for (const raw of ['{', 'null', '{}', JSON.stringify({ ...createDraft(), step: 90 }), JSON.stringify({ ...createDraft(), ideas: [null] }), JSON.stringify({ ...createDraft(), model: { ...speechModel, version: 90 } })]) {
    assert.throws(() => readDraft(raw));
  }
});

test('referência alterada perde o selo e links executáveis são rejeitados', () => {
  const draft = exampleDraft();
  draft.references[0].url = 'javascript:alert(1)';
  const recovered = readDraft(JSON.stringify(draft));
  assert.equal(recovered.references[0].checkedAt, undefined);
  assert.equal(safeUrl(recovered.references[0].url), null);
  assert.equal(safeUrl('data:text/html,hello'), null);
  assert.equal(safeUrl('https://example.com/source'), 'https://example.com/source');
});

test('migra as seis etapas anteriores sem alterar texto, anotações, referências ou ordem', () => {
  const expected = [0, 0, 2, 2, 1, 3];
  for (let step = 0; step < 6; step++) {
    const previous = exampleDraft();
    delete previous.flowVersion;
    previous.step = step;
    previous.sections.reverse();
    const recovered = readDraft(JSON.stringify(previous));
    assert.equal(recovered.step, expected[step]);
    assert.equal(recovered.flowVersion, 2);
    assert.equal(draftText(recovered), draftText(previous));
    assert.equal(JSON.stringify(recovered.ideas), JSON.stringify(previous.ideas));
    assert.equal(JSON.stringify(recovered.references), JSON.stringify(previous.references));
    assert.equal(readDraft(JSON.stringify(recovered)).step, expected[step]);
  }
});

test('partes continuam na etapa correta mesmo após mudar a ordem do texto', () => {
  for (const model of [speechModel, essayModel]) {
    const draft = createDraft(model);
    draft.sections.reverse();
    assert.equal(sectionStep(draft, model.sections[0].id), 1);
    assert.equal(sectionStep(draft, model.sections[model.sections.length - 1].id), 3);
    assert.equal(sectionStep(draft, 'parte-adicionada'), 2);
  }
});

test('acrescenta uma anotação somente ao trecho escolhido sem substituir texto', () => {
  const draft = createDraft();
  draft.sections[0].text = 'Minha abertura';
  draft.sections[1].text = 'Meu argumento';
  const updated = appendToSection(draft, draft.sections[1].id, 'Uma ideia de apoio');
  assert.equal(updated.sections[1].text, 'Meu argumento\n\nUma ideia de apoio');
  assert.equal(updated.sections[0].text, 'Minha abertura');
  assert.equal(draft.sections[1].text, 'Meu argumento');
  assert.ok(draftText(updated).includes('Uma ideia de apoio'));
});

test('texto importado começa na escrita e recebe apoio ao final, sem divisão automática', () => {
  const draft = createDraft(speechModel, '  Texto original\ncom duas linhas.\n');
  assert.equal(draft.step, 1);
  const updated = appendToSection(draft, '', 'Outra ideia');
  assert.equal(updated.imported, '  Texto original\ncom duas linhas.\n\n\nOutra ideia');
  assert.equal(draft.imported, '  Texto original\ncom duas linhas.\n');
});

test('sugere três estruturas e distribui exatamente o tempo informado', () => {
  for (const [minutes, count] of [[1, 4], [3, 4], [5, 4], [6, 5], [8, 5], [9, 6], [10, 6], [12, 6], [120, 6]]) {
    const plan = suggestStructure(String(minutes));
    assert.equal(plan.sections.length, count);
    assert.equal(plan.sections.reduce((sum, s) => sum + s.suggestedSeconds, 0), minutes * 60);
  }
  assert.equal(JSON.stringify(suggestStructure('10').sections.map(s => s.suggestedSeconds)), '[60,120,120,120,120,60]');
  for (const value of ['', ' ', '-1', '0', '2.5', 'NaN', 'Infinity', '121']) assert.equal(suggestStructure(value), null);
});

test('usar estrutura cria partes no editor e recupera os tempos após salvar', () => {
  const draft = applyStructure(createDraft(), suggestStructure('10'));
  const recovered = readDraft(JSON.stringify(draft));
  assert.equal(recovered.structureMinutes, 10);
  assert.equal(recovered.sections.length, 6);
  assert.equal(sectionStep(recovered, 'opening'), 1);
  assert.equal(sectionStep(recovered, 'story'), 2);
  assert.equal(sectionStep(recovered, 'closing'), 3);
  assert.equal(draftText(recovered), '');
  assert.equal(recovered.sections[2].suggestedSeconds, 120);
});

test('mudar duração preserva textos, nomes personalizados e ordem, sem duplicar partes', () => {
  const draft = exampleDraft();
  draft.sections.reverse();
  draft.sections[0].title = 'Meu encerramento';
  draft.sections.splice(2, 0, { id: 'custom', title: 'Minha história', prompt: 'Minha orientação', text: 'Texto próprio sem perder nada.' });
  const before = draftText(draft);
  const long = applyStructure(draft, suggestStructure('10'));
  const short = applyStructure(long, suggestStructure('3'));
  const repeated = applyStructure(short, suggestStructure('3'));
  for (const updated of [long, short, repeated]) {
    assert.equal(draftText(updated), before);
    for (const original of draft.sections) {
      const preserved = updated.sections.find(s => s.id === original.id);
      assert.equal(preserved.text, original.text);
      assert.equal(preserved.title, original.title);
    }
    assert.equal(new Set(updated.sections.map(s => s.id)).size, updated.sections.length);
  }
  assert.equal(short.sections.find(s => s.id === 'story').suggestedSeconds, undefined);
});

test('estrutura não divide texto importado nem modifica outro modelo', () => {
  const imported = createDraft(speechModel, 'Texto integral\ncom parágrafos.');
  const essay = createDraft(essayModel);
  assert.equal(applyStructure(imported, suggestStructure('10')), imported);
  assert.equal(applyStructure(essay, suggestStructure('10')), essay);
});

test('cartão de tópicos usa a primeira frase, respeita tópicos próprios e a ordem', () => {
  const m = moduleExports;
  assert.equal(m.firstSentence('Primeira frase aqui. Segunda frase.\nOutra linha'), 'Primeira frase aqui.');
  assert.equal(m.firstSentence('Você já pensou nisso? Depois continua'), 'Você já pensou nisso?');
  assert.equal(m.firstSentence('Sem pontuação final'), 'Sem pontuação final');
  assert.equal(m.firstSentence('Em Alma 37:37 lemos algo. Fim.'), 'Em Alma 37:37 lemos algo.');
  assert.equal(m.firstSentence('a'.repeat(300)).length, 140);
  assert.equal(m.firstSentence('  \n '), '');
  const draft = createDraft();
  draft.sections[0].text = 'Abertura com pergunta? Depois o tema.';
  draft.sections[1].text = 'Explicação longa. Mais detalhes.'; draft.sections[1].cue = 'Alma 37:37 — agradecer';
  const card = m.cueCard(draft);
  assert.equal(card.map(i => `${i.id}=${i.cue}`).join('|'), 'opening=Abertura com pergunta?|point-1=Alma 37:37 — agradecer');
  assert.ok(card.every(i => i.editable));
  // O tópico próprio sobrevive ao salvamento e a aplicar outra estrutura.
  const saved = readDraft(JSON.stringify(applyStructure(draft, suggestStructure('10'))));
  assert.equal(saved.sections.find(s => s.id === 'point-1').cue, 'Alma 37:37 — agradecer');
  assert.throws(() => readDraft(JSON.stringify({ ...draft, sections: draft.sections.map(s => ({ ...s, cue: 5 })) })));
  const imported = m.cueCard(createDraft(undefined, 'Um parágrafo. Com duas frases.\n\nOutro parágrafo'));
  assert.equal(imported.map(i => i.cue).join('|'), 'Um parágrafo.|Outro parágrafo');
  assert.ok(imported.every(i => !i.editable));
});
test('cada tipo de texto cria, salva e recupera suas próprias partes e textos de interface', () => {
  const m = moduleExports;
  assert.equal(m.models.map(model => model.id).join(','), 'discurso-guiado,mensagem-breve,testemunho,aula,redacao-enem,redacao-concurso,redacao-vestibular,dissertacao-expositiva,artigo-opiniao');
  assert.equal(m.modelText(m.opinionModel).titleLabel, 'Título do artigo');
  assert.equal(m.modelText(m.enemModel).titleLabel, 'Título (opcional)');
  for (const model of m.models) {
    const draft = createDraft(model);
    draft.sections[0].text = 'Primeiro trecho.';
    const saved = readDraft(JSON.stringify(draft));
    assert.equal(saved.model.name, model.name);
    assert.equal(saved.sections.map(s => s.id).join(','), model.sections.map(s => s.id).join(','));
    assert.equal(new Set(model.sections.map(s => s.id)).size, model.sections.length);
    // Primeira parte na etapa 2 do percurso, última na etapa 4, as demais no meio.
    assert.equal(sectionStep(saved, model.sections[0].id), 1);
    assert.equal(sectionStep(saved, model.sections[model.sections.length - 1].id), 3);
    const text = m.modelText(model);
    assert.equal(text.steps.length, 4); assert.equal(text.subtitles.length, 4); assert.equal(text.next.length, 3);
    assert.ok(text.description && text.my && text.your && text.inYour);
    // Estrutura por tempo é só do discurso; os outros tipos não mudam.
    if (model.id !== speechModel.id) assert.equal(applyStructure(saved, suggestStructure('10')), saved);
  }
  assert.equal(m.modelText(speechModel).spoken, true);
  assert.equal(m.modelText(m.enemModel).spoken, false);
  assert.equal(m.modelText(m.enemModel).group, 'Estudos');
  assert.equal(m.modelText(m.lessonModel).group, 'Igreja');
  assert.ok(m.modelText(m.enemModel).guide.length > 0);
  // Orientações vêm da configuração: um rascunho salvo com textos alterados recupera os oficiais.
  const tampered = createDraft(m.enemModel); tampered.model = { ...tampered.model, name: 'Outro', review: ['x'] };
  assert.equal(readDraft(JSON.stringify(tampered)).model.review.length, 5);
  assert.throws(() => readDraft(JSON.stringify({ ...createDraft(), model: { id: 'inexistente', version: 1 } })));
});
test('autoavaliação existe só nas redações, soma os níveis escolhidos e sobrevive ao salvamento', () => {
  const m = moduleExports;
  for (const model of m.models) assert.equal(m.modelRubric(model) === null, m.modelText(model).spoken, model.id);
  assert.equal(m.assessmentSummary(createDraft()), null);
  // Sem escala oficial: cada pergunta de revisão vira um critério de três níveis.
  const plain = m.modelRubric(m.contestModel);
  assert.equal(plain.scored, false);
  assert.equal(plain.criteria.length, m.contestModel.review.length);
  assert.equal(plain.criteria[0].name, 'Atendimento ao tema e aos tópicos');
  assert.ok(plain.criteria[0].question.startsWith('Respondi a todos'));
  // ENEM: cinco competências de 0 a 200, em passos de 40.
  const enem = m.modelRubric(m.enemModel);
  assert.equal(enem.scored, true);
  assert.equal(enem.criteria.length, 5);
  for (const criterion of enem.criteria) assert.equal(criterion.levels.map(level => level.points).join(','), '0,40,80,120,160,200');
  const draft = createDraft(m.enemModel);
  assert.equal(m.assessmentSummary(draft).answered, 0);
  draft.assessment = { [enem.criteria[0].id]: 5, [enem.criteria[1].id]: 3, [enem.criteria[4].id]: 1 };
  const summary = m.assessmentSummary(readDraft(JSON.stringify(draft)));
  assert.equal(summary.points, 200 + 120 + 40);
  assert.equal(summary.max, 1000);
  assert.equal(summary.answered, 3);
  // O mais fraco aparece primeiro; critério no nível máximo não entra na lista.
  assert.equal(summary.toImprove.join('|'), [enem.criteria[4].name, enem.criteria[1].name].join('|'));
  // Níveis desconhecidos ou critérios de outro modelo não entram na soma.
  draft.assessment = { [enem.criteria[0].id]: 9, outro: 2 };
  assert.equal(m.assessmentSummary(draft).points, 0);
  assert.throws(() => readDraft(JSON.stringify({ ...draft, assessment: { x: 'alto' } })));
  assert.throws(() => readDraft(JSON.stringify({ ...draft, assessment: [1] })));
});
test('resultado do ensaio compara com o tempo disponível e não exige que ele exista', () => {
  const f = moduleExports.rehearsalFeedback;
  assert.equal(f(190, ''), 'Tempo de ensaio: 3 min 10 s.');
  assert.equal(f(190, 'abc'), 'Tempo de ensaio: 3 min 10 s.');
  assert.equal(f(190, '5'), 'Tempo de ensaio: 3 min 10 s. Restam 1 min 50 s do tempo disponível (5 min).');
  assert.equal(f(300, '5'), 'Tempo de ensaio: 5 min. Exatamente o tempo disponível (5 min).');
  assert.match(f(345, '5'), /^Tempo de ensaio: 5 min 45 s\. Passou 45 s do tempo disponível \(5 min\)\./);
});
test('mensagem para WhatsApp leva título, texto e origem; textos longos não viram link', () => {
  const m = moduleExports;
  const message = m.shareMessage(' Gratidão ', 'Primeiro.\n\nSegundo: fé & ação?', 'https://exemplo.test');
  assert.equal(message, '*Gratidão*\n\nPrimeiro.\n\nSegundo: fé & ação?\n\n— Preparado com o StructFlow: https://exemplo.test');
  assert.ok(!m.shareMessage('', 'Texto', 'https://exemplo.test').startsWith('*'));
  const url = m.whatsappUrl(message);
  assert.ok(url.startsWith('https://wa.me/?text='));
  assert.equal(decodeURIComponent(url.split('text=')[1]), message);
  assert.equal(m.whatsappUrl('ação '.repeat(2000)), null);
});
