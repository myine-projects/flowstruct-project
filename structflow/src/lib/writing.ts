export const DRAFT_KEY = 'structflow.preparar.v1';

export type WritingModel = {
  id: string;
  version: number;
  name: string;
  messagePrompt: string;
  ideaPrompts: string[];
  sections: { id: string; title: string; prompt: string }[];
  review: string[];
};

export const speechModel: WritingModel = {
  id: 'discurso-guiado', version: 1, name: 'Discurso religioso',
  messagePrompt: 'Para terminar, qual ideia do seu discurso você quer reforçar?',
  ideaPrompts: ['Algo que aprendi', 'Uma pergunta que quero explorar', 'Uma experiência que quero compartilhar', 'Uma aplicação para o dia a dia', 'Outra ideia'],
  sections: [
    { id: 'opening', title: 'Abertura', prompt: 'Vamos apresentar o tema a quem vai ouvir. Escreva uma ou duas frases contando sobre o que você vai falar.' },
    { id: 'point-1', title: 'Primeira ideia', prompt: 'O que você quer explicar? Como isso se conecta à sua mensagem?' },
    { id: 'point-2', title: 'Segunda ideia', prompt: 'Que outro aprendizado ou referência ajuda a desenvolver o assunto?' },
    { id: 'closing', title: 'Conclusão', prompt: 'Para terminar, qual ideia do seu discurso você quer reforçar? Retome essa ideia em algumas frases. Um convite ou testemunho é opcional.' },
  ],
  review: ['Minha mensagem principal está clara?', 'Expliquei como as referências se conectam à mensagem?', 'As ideias se conectam entre si?', 'Este texto soa como eu falaria?'],
};

// Segundo modelo interno: exercita a configuração sem duplicar o editor.
export const essayModel: WritingModel = {
  id: 'redacao-argumentativa', version: 1, name: 'Redação argumentativa',
  messagePrompt: 'Qual posição você quer defender sobre o tema?',
  ideaPrompts: ['Minha tese', 'Um argumento', 'Um contraponto', 'Uma evidência'],
  sections: [
    { id: 'intro', title: 'Introdução', prompt: 'Apresente o assunto e a posição que vai defender.' },
    { id: 'argument', title: 'Argumentação', prompt: 'Explique seu argumento e as evidências que o sustentam.' },
    { id: 'conclusion', title: 'Conclusão', prompt: 'Retome sua posição à luz dos argumentos apresentados.' },
  ],
  review: ['Minha tese está clara?', 'As evidências sustentam os argumentos?', 'A conclusão decorre do desenvolvimento?'],
};

export type Reference = { id: string; title: string; theme: string; source: string; url: string; description: string; checkedAt?: string };
export const library: Reference[] = [
  { id: 'alma-37-37', title: 'Alma 37:37', theme: 'Oração · Gratidão', source: 'Livro de Mórmon — conselhos de Alma a Helamã', url: 'https://www.churchofjesuschrist.org/study/scriptures/bofm/alma/37?lang=por&id=p37#p37', description: 'Um convite a buscar orientação de Deus e lembrar de agradecer. Leia o versículo em seu contexto.', checkedAt: '2026-10-16' },
  { id: 'tiago-1-5', title: 'Tiago 1:5', theme: 'Fé · Oração', source: 'Novo Testamento — Epístola de Tiago', url: 'https://www.churchofjesuschrist.org/study/scriptures/nt/james/1?lang=por&id=p5#p5', description: 'Uma passagem sobre pedir sabedoria a Deus. Que relação ela tem com as decisões do dia a dia?', checkedAt: '2026-10-16' },
  { id: 'mosias-2-17', title: 'Mosias 2:17', theme: 'Serviço', source: 'Livro de Mórmon — discurso do rei Benjamim', url: 'https://www.churchofjesuschrist.org/study/scriptures/bofm/mosiah/2?lang=por&id=p17#p17', description: 'Uma reflexão sobre a relação entre servir ao próximo e servir a Deus.', checkedAt: '2026-10-16' },
];

export type Draft = {
  schema: 1; flowVersion?: 2; id: string; model: WritingModel; title: string; topic: string; minutes: string;
  audience: string; guidance: string; message: string; reason: string;
  ideas: { id: string; kind: string; text: string }[];
  references: (Reference & { comment: string })[];
  sections: { id: string; title: string; prompt: string; text: string; suggestedSeconds?: number; cue?: string }[];
  structureMinutes?: number;
  imported: string | null; step: number; updatedAt: string;
};

export function newId() { return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`; }
export function transitionHelp(draft: Draft, sectionId: string) {
  if (draft.imported !== null || draft.model.id !== 'discurso-guiado') return null;
  const index = draft.sections.findIndex(section => section.id === sectionId);
  const next = index >= 0 ? draft.sections[index + 1] : undefined;
  if (!next) return null;
  const examples: Record<string, { tip: string; example: string }> = {
    'point-1': { tip: 'Apresente a referência que vai ajudar a desenvolver o assunto. Depois de citá-la, explique o que ela ensina e como se relaciona com sua mensagem.', example: 'Para pensar sobre a oração em nossas decisões, podemos começar com uma orientação encontrada nas escrituras.' },
    'point-2': { tip: 'Mostre o que a próxima ideia acrescenta. Se trouxer outra referência, explique a relação entre elas.', example: 'Além de pensar em quando orar, podemos refletir sobre o que buscamos ao conversar com Deus.' },
    story: { tip: 'Apresente a situação como uma forma de compreender o ensinamento. Depois da história, explique sua ligação com o tema.', example: 'Podemos entender melhor essa ideia imaginando uma situação do dia a dia.' },
    application: { tip: sectionId === 'story' ? 'Diga o que a história ilustra antes de propor uma atitude prática.' : 'Passe da explicação para uma atitude concreta que quem ouve possa considerar.', example: sectionId === 'story' ? 'Essa situação ilustra como a oração pode acompanhar uma decisão. Como podemos dar espaço a ela na nossa rotina?' : 'Como podemos levar esse ensinamento para a rotina? Um começo é reservar um momento para orar sobre nossas decisões.' },
    closing: { tip: 'Retome a ideia principal que já desenvolveu e prepare o encerramento, sem abrir outro assunto.', example: 'Ao pensar nessas possibilidades, podemos retomar a ideia central: dar espaço à oração nas decisões do dia a dia.' },
  };
  const help = examples[next.id] ?? { tip: 'Identifique o que os dois trechos têm em comum e apresente o que a próxima parte acrescenta. Adapte a ligação à ordem que você escolheu.', example: 'Essa ideia nos leva a outra pergunta: como ela aparece nas nossas escolhas diárias?' };
  return { nextTitle: next.title || 'Próxima parte', ...help };
}

export type SpeechStructure = { name: string; minutes: number; sections: Draft['sections'] };

export function suggestStructure(value: string): SpeechStructure | null {
  const minutes = Number(value);
  if (!value.trim() || !Number.isFinite(minutes) || minutes < 1 || minutes > 120 || !Number.isInteger(minutes)) return null;
  const opening = { id: 'opening', title: 'Abertura', prompt: speechModel.sections[0].prompt, weight: 1 };
  const reference = { id: 'point-1', title: 'Escritura e explicação', prompt: 'Qual escritura ou citação ajuda a ensinar sua ideia? Identifique a fonte e explique com suas palavras como ela se conecta ao tema.', weight: 2 };
  const story = { id: 'story', title: 'História ou exemplo', prompt: 'Que situação ajuda a compreender essa ideia? Conte a história e explique a ligação com a mensagem. Uma experiência pessoal é opcional; também pode usar um exemplo identificado como hipotético.', weight: 2 };
  const second = { id: 'point-2', title: 'Segunda ideia: referência e explicação', prompt: 'Que outra ideia ajuda a aprofundar o tema? Se usar uma escritura ou citação, identifique a fonte e explique sua relação com o que já foi dito. Você também pode aprofundar a primeira ideia.', weight: 2 };
  const application = { id: 'application', title: 'Aplicação e bênçãos', prompt: 'Como colocar esse ensinamento em prática? Que bênçãos são ensinadas na referência escolhida? Relacione-as à fonte, evitando prometer resultados que ela não ensina.', weight: 2 };
  const closing = { id: 'closing', title: 'Resumo e encerramento', prompt: 'Qual ideia do seu discurso você quer reforçar? Resuma o ensinamento e encerre com suas palavras. Um convite ou testemunho é opcional.', weight: 1 };
  const parts = minutes <= 5 ? [opening, reference, application, closing] : minutes <= 8 ? [opening, reference, story, application, closing] : [opening, reference, story, second, application, closing];
  const weight = parts.reduce((sum, part) => sum + part.weight, 0);
  let allocated = 0;
  const sections = parts.map((part, index) => {
    const seconds = index === parts.length - 1 ? minutes * 60 - allocated : Math.floor(minutes * 60 * part.weight / weight);
    allocated += seconds;
    return { id: part.id, title: part.title, prompt: part.prompt, text: '', suggestedSeconds: seconds };
  });
  return { name: minutes <= 5 ? 'Uma ideia central' : minutes <= 8 ? 'Uma ideia com exemplo' : 'Duas ideias conectadas', minutes, sections };
}

export function applyStructure(draft: Draft, plan: SpeechStructure): Draft {
  if (draft.imported !== null || draft.model.id !== speechModel.id) return draft;
  // Um rascunho já escrito conserva todos os trechos e sua ordem. Apenas
  // novas partes vazias são adicionadas antes do encerramento.
  const hasText = draft.sections.some(section => section.text.length > 0);
  let sections: Draft['sections'];
  if (!hasText) sections = plan.sections.map(section => ({ ...section }));
  else {
    sections = draft.sections.map(section => {
      const proposed = plan.sections.find(part => part.id === section.id);
      return { ...section, prompt: proposed?.prompt ?? section.prompt, suggestedSeconds: proposed?.suggestedSeconds };
    });
    const missing = plan.sections.filter(part => !sections.some(section => section.id === part.id));
    for (const part of missing) {
      const closingIndex = sections.findIndex(section => section.id === 'closing');
      const index = part.id === 'opening' ? 0 : closingIndex < 0 || part.id === 'closing' ? sections.length : closingIndex;
      sections.splice(index, 0, { ...part });
    }
  }
  return { ...draft, sections, structureMinutes: plan.minutes };
}

export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return [minutes ? `${minutes} min` : '', remainder ? `${remainder} s` : ''].filter(Boolean).join(' ') || '0 s';
}
export function createDraft(model: WritingModel = speechModel, imported: string | null = null): Draft {
  return { schema: 1, flowVersion: 2, id: newId(), model, title: '', topic: '', minutes: '', audience: '', guidance: '', message: '', reason: '', ideas: [], references: [], sections: model.sections.map(s => ({ ...s, text: '' })), imported, step: imported === null ? 0 : 1, updatedAt: new Date().toISOString() };
}
export function sectionStep(draft: Draft, id: string): number {
  if (id === draft.model.sections[0].id) return 1;
  if (id === draft.model.sections[draft.model.sections.length - 1].id) return 3;
  return 2;
}
export function appendToSection(draft: Draft, id: string, paragraph: string): Draft {
  if (!paragraph.trim()) return draft;
  if (draft.imported !== null) return { ...draft, imported: [draft.imported, paragraph].filter(Boolean).join('\n\n') };
  return { ...draft, sections: draft.sections.map(s => s.id === id ? { ...s, text: [s.text, paragraph].filter(Boolean).join('\n\n') } : s) };
}
export function draftText(draft: Draft): string {
  const body = draft.imported !== null ? draft.imported : draft.sections.filter(s => s.text.trim()).map(s => s.text).join('\n\n');
  return [draft.title.trim(), body].filter(Boolean).join('\n\n');
}
export function wordCount(text: string) { return text.trim() ? text.trim().split(/\s+/u).length : 0; }
export function estimateSeconds(text: string, pace: number): number {
  if (!Number.isFinite(pace) || pace <= 0) return 0;
  return Math.ceil(wordCount(text) * 60 / pace);
}
export function safeUrl(value: string) {
  try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : null; } catch { return null; }
}
export function readDraft(raw: string): Draft {
  const d = JSON.parse(raw) as Draft;
  const strings = ['id', 'title', 'topic', 'minutes', 'audience', 'guidance', 'message', 'reason', 'updatedAt'] as const;
  if (!d || d.schema !== 1 || !strings.every(key => typeof d[key] === 'string') || !Number.isInteger(d.step) || d.step < 0 || d.step > 5 || !(d.imported === null || typeof d.imported === 'string') || !d.model || typeof d.model.id !== 'string' || ![speechModel.id, essayModel.id].includes(d.model.id) || d.model.version !== 1 || !Array.isArray(d.sections) || !d.sections.every(s => s && ['id', 'title', 'prompt', 'text'].every(k => typeof s[k as keyof typeof s] === 'string')) || !Array.isArray(d.ideas) || !d.ideas.every(i => i && typeof i.id === 'string' && typeof i.kind === 'string' && typeof i.text === 'string') || !Array.isArray(d.references) || !d.references.every(r => r && ['id', 'title', 'theme', 'source', 'url', 'description', 'comment'].every(k => typeof r[k as keyof typeof r] === 'string'))) throw new Error('Rascunho inválido');
  // Orientações confiáveis vêm da configuração, nunca do armazenamento externo.
  if (d.flowVersion !== undefined && d.flowVersion !== 2) throw new Error('Versão de percurso desconhecida');
  if (d.flowVersion === 2 && d.step > 3) throw new Error('Etapa inválida');
  if (d.structureMinutes !== undefined && (!Number.isInteger(d.structureMinutes) || d.structureMinutes < 1 || d.structureMinutes > 120)) throw new Error('Duração inválida');
  if (d.sections.some(s => s.suggestedSeconds !== undefined && (!Number.isInteger(s.suggestedSeconds) || s.suggestedSeconds < 0 || s.suggestedSeconds > 7200))) throw new Error('Tempo de parte inválido');
  if (d.sections.some(s => s.cue !== undefined && typeof s.cue !== 'string')) throw new Error('Tópico inválido');
  return { ...d, flowVersion: 2, step: d.flowVersion === 2 ? d.step : [0, 0, 2, 2, 1, 3][d.step], model: d.model.id === essayModel.id ? essayModel : speechModel, references: d.references.map(r => ({ ...r, checkedAt: library.find(ref => ref.id === r.id && ref.url === r.url && ref.title === r.title)?.checkedAt })) };
}
export function exampleDraft(): Draft {
  const d = createDraft();
  return { ...d, title: 'Um momento para conversar com Deus', topic: 'Oração', minutes: '3', audience: 'Grupo de jovens', message: 'Podemos reservar um momento do dia para buscar orientação e agradecer.', reason: 'Relacionar a oração às escolhas da semana.',
    ideas: [{ id: 'example-idea', kind: 'Uma aplicação para o dia a dia', text: 'Escolher um momento tranquilo para refletir, orar e agradecer.' }],
    references: [{ ...library[0], comment: 'Relacionar o conselho de Alma a uma pequena prática diária.' }],
    sections: d.sections.map((s, i) => ({ ...s, text: [
      'Em um dia cheio de atividades, quando encontramos espaço para pensar no que realmente importa? A oração pode ser um desses momentos de pausa e reflexão.',
      'Em Alma 37:37, Alma aconselha seu filho a buscar orientação do Senhor e a agradecer. Essa passagem nos convida a pensar na oração como parte das decisões e dos acontecimentos de cada dia.',
      'Podemos começar com uma prática simples: escolher um momento tranquilo, pensar em uma decisão que precisamos tomar e reconhecer algo pelo qual somos gratos. Cada pessoa pode refletir sobre como tornar esse momento significativo.',
      'Nesta semana, podemos reservar um momento para conversar com Deus. Que esse espaço nos ajude a refletir sobre nossas escolhas e sobre como cuidar das pessoas ao nosso redor.',
    ][i] })) };
}

// Cartão de tópicos: uma linha por parte para falar sem ler o texto inteiro.
export function firstSentence(text: string, max = 140): string {
  const line = text.trim().split(/\r?\n/u)[0]?.trim() ?? '';
  const sentence = line.match(/^.*?[.!?…](?=\s|$)/u)?.[0] ?? line;
  return sentence.length > max ? `${sentence.slice(0, max - 1).trimEnd()}…` : sentence;
}
export type CueItem = { id: string; title: string; cue: string; editable: boolean; suggestedSeconds?: number };
export function cueCard(draft: Draft): CueItem[] {
  if (draft.imported !== null) return draft.imported.split(/\r?\n\s*\r?\n/u).filter(p => p.trim()).map((p, i) => ({ id: `p${i}`, title: `Parágrafo ${i + 1}`, cue: firstSentence(p), editable: false }));
  return draft.sections.filter(s => s.text.trim() || s.cue?.trim()).map(s => ({ id: s.id, title: s.title || 'Parte sem nome', cue: s.cue?.trim() || firstSentence(s.text), editable: true, suggestedSeconds: s.suggestedSeconds }));
}

// Ensaio: compara o tempo cronometrado com o tempo disponível, sem julgar o resultado.
export function rehearsalFeedback(seconds: number, minutes: string): string {
  const spent = `Tempo de ensaio: ${formatDuration(seconds)}.`;
  const available = Number(minutes) * 60;
  if (!minutes.trim() || !Number.isFinite(available) || available <= 0) return spent;
  const diff = seconds - available;
  if (diff > 0) return `${spent} Passou ${formatDuration(diff)} do tempo disponível (${minutes} min). Procure repetições antes de acelerar a fala.`;
  return diff === 0 ? `${spent} Exatamente o tempo disponível (${minutes} min).` : `${spent} Restam ${formatDuration(-diff)} do tempo disponível (${minutes} min).`;
}

// Envio pelo WhatsApp: links muito longos falham, então o chamador usa outro caminho.
export function shareMessage(title: string, body: string, origin: string): string {
  return [title.trim() && `*${title.trim()}*`, body.trim(), `— Preparado com o StructFlow: ${origin}`].filter(Boolean).join('\n\n');
}
export function whatsappUrl(message: string): string | null {
  const encoded = encodeURIComponent(message);
  return encoded.length <= 7000 ? `https://wa.me/?text=${encoded}` : null;
}
