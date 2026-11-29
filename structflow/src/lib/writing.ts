export const DRAFT_KEY = 'structflow.preparar.v1';

export type WritingModel = {
  id: string;
  version: number;
  name: string;
  messagePrompt: string;
  ideaPrompts: string[];
  sections: { id: string; title: string; prompt: string }[];
  review: string[];
  text?: Partial<ModelText>;
  rubric?: Rubric;
};

// Textos da interface que mudam conforme o tipo de texto. O que um modelo não
// define vem do discurso (falado) ou da redação (escrita).
export type ModelText = {
  group: 'Igreja' | 'Estudos';
  description: string;
  spoken: boolean; // tem tempo, ensaio e cartão de tópicos
  my: string; your: string; inYour: string;
  steps: string[]; subtitles: string[]; next: string[];
  topicLabel: string; topicHint: string; topics: string[];
  titleLabel: string; titleHint: string;
  writeTip: string;
  guide: string[]; // regras para lembrar na revisão
};
const spokenText: ModelText = {
  group: 'Igreja', description: '', spoken: true, my: 'meu discurso', your: 'seu discurso', inYour: 'no seu discurso',
  steps: ['Tema e tempo', 'Escrever a abertura', 'Desenvolver as ideias', 'Concluir e ensaiar'],
  subtitles: ['Conte sobre o que vai falar. No próximo passo, você já escreve o primeiro parágrafo.', 'Ao terminar aqui, você terá o começo do seu discurso.', 'Explique uma ideia de cada vez. Cada resposta abaixo já faz parte do texto.', 'Escreva o fechamento, releia sua mensagem e pratique em voz alta.'],
  next: ['Escrever meu primeiro parágrafo', 'Desenvolver minha mensagem', 'Escrever a conclusão'],
  topicLabel: 'Qual é o tema do seu discurso?', topicHint: 'Pode ser o tema que você recebeu ou um assunto que escolheu.', topics: ['Oração', 'Fé', 'Serviço', 'Gratidão'],
  titleLabel: 'Título (opcional)', titleHint: 'Você pode escolher depois. O título aparece no texto completo.',
  writeTip: 'Escreva como se estivesse falando. Sua resposta já é o texto; não há uma etapa de geração depois.', guide: [],
};
const writtenText: ModelText = {
  group: 'Estudos', description: '', spoken: false, my: 'minha redação', your: 'sua redação', inYour: 'na sua redação',
  steps: ['Tema', 'Introdução', 'Desenvolvimento', 'Conclusão e revisão'],
  subtitles: ['Anote o tema exatamente como foi proposto. No próximo passo, você escreve a introdução.', 'Apresente o tema e deixe clara a posição que vai defender.', 'Um argumento por parágrafo, cada um com seu fundamento.', 'Feche o texto e confira os critérios antes de passar a limpo.'],
  next: ['Escrever a introdução', 'Escrever o desenvolvimento', 'Escrever a conclusão'],
  topicLabel: 'Qual é o tema da redação?', topicHint: 'Copie a frase-tema da proposta. Se estiver treinando, use o tema de uma prova anterior.', topics: [],
  titleLabel: 'Título (opcional)', titleHint: 'Só use título se a prova pedir ou permitir. Ele aparece no texto completo.',
  writeTip: 'Escreva em linguagem formal. O costume é usar a terceira pessoa. O que você escreve aqui já é o parágrafo da redação.', guide: [],
};
export function modelText(model: WritingModel): ModelText {
  return { ...(model.text?.spoken === false ? writtenText : spokenText), ...model.text };
}

export const speechModel: WritingModel = {
  text: { description: 'Para a reunião sacramental, de 5 a 15 minutos, com roteiro sugerido pelo tempo.' },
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
  text: { spoken: false },
};

export const briefModel: WritingModel = {
  id: 'mensagem-breve', version: 1, name: 'Mensagem breve',
  messagePrompt: 'Que ideia simples fica para quem ouviu?',
  ideaPrompts: ['Uma escritura ou citação', 'Uma situação do dia a dia', 'Um convite simples', 'Outra ideia'],
  sections: [
    { id: 'start', title: 'Ponto de partida', prompt: 'Que escritura, citação ou situação você quer usar para começar? Identifique a fonte e apresente-a em uma ou duas frases.' },
    { id: 'teaching', title: 'O que ela ensina', prompt: 'O que você entende desse ponto de partida? Explique com suas palavras, em poucas frases.' },
    { id: 'takeaway', title: 'Para levar', prompt: 'Que ideia ou convite simples fica para quem ouviu? Uma ou duas frases bastam.' },
  ],
  review: ['Cabe em dois ou três minutos?', 'Fiquei em uma única ideia?', 'Identifiquei a fonte da escritura ou citação?', 'Este texto soa como eu falaria?'],
  text: {
    description: 'Pensamento espiritual de 2 a 3 minutos para abrir uma reunião, a noite familiar ou uma aula.', my: 'minha mensagem', your: 'sua mensagem', inYour: 'na sua mensagem',
    steps: ['Tema e tempo', 'Ponto de partida', 'O que ela ensina', 'Para levar e ensaiar'],
    subtitles: ['Conte sobre o que vai falar. Uma mensagem breve trata de uma ideia só.', 'Comece por uma escritura, uma citação ou uma situação.', 'Explique com suas palavras o que você entende.', 'Deixe uma ideia simples e pratique em voz alta.'],
    next: ['Escrever o ponto de partida', 'Explicar o que ela ensina', 'Escrever o fechamento'],
    topicLabel: 'Qual é o tema da sua mensagem?',
  },
};

export const testimonyModel: WritingModel = {
  id: 'testemunho', version: 1, name: 'Testemunho',
  messagePrompt: 'Como você quer concluir, com suas palavras?',
  ideaPrompts: ['Uma verdade em que acredito', 'Uma experiência que me ajudou', 'Algo pelo qual sou grato', 'Outra ideia'],
  sections: [
    { id: 'truth', title: 'Do que quero testificar', prompt: 'Que verdade do evangelho você quer afirmar? Diga com suas palavras, de forma simples.' },
    { id: 'experience', title: 'Como passei a saber', prompt: 'Há uma experiência curta que ajudou você a saber disso? Conte só o que se sentir à vontade para compartilhar. Esta parte é opcional.' },
    { id: 'ending', title: 'Encerramento', prompt: 'Como você quer concluir? Escreva do jeito que você costuma dizer.' },
  ],
  review: ['Está breve e direto?', 'Falei do que eu mesmo sei e sinto?', 'Contei apenas o que me sinto à vontade para compartilhar?', 'Este texto soa como eu falaria?'],
  text: {
    description: 'Para organizar o que você quer dizer na reunião de jejum e testemunho. As palavras são suas.', my: 'meu testemunho', your: 'seu testemunho', inYour: 'no seu testemunho',
    steps: ['Tema e tempo', 'Do que quero testificar', 'Como passei a saber', 'Encerrar e ensaiar'],
    subtitles: ['Anote sobre o que você quer falar. Um testemunho costuma levar de um a três minutos.', 'Diga, de forma simples, o que você sabe ou acredita.', 'Se quiser, conte uma experiência curta. Você pode deixar esta parte em branco.', 'Conclua com suas palavras e, se quiser, pratique em voz alta.'],
    next: ['Escrever do que quero testificar', 'Contar como passei a saber', 'Escrever o encerramento'],
    topicLabel: 'Sobre o que você quer testificar?', topicHint: 'Uma verdade ou princípio. Pode ser simples.', topics: ['Jesus Cristo', 'Oração', 'Escrituras', 'Família'],
    writeTip: 'Escreva como você fala. Este espaço só ajuda a organizar: nada aqui é obrigatório e nenhuma frase é sugerida no seu lugar.',
  },
};

export const lessonModel: WritingModel = {
  id: 'aula', version: 1, name: 'Aula',
  messagePrompt: 'Que ideia você quer reforçar ao final da aula?',
  ideaPrompts: ['Uma pergunta para a classe', 'Uma escritura para ler juntos', 'Uma atividade', 'Um exemplo do dia a dia', 'Outra ideia'],
  sections: [
    { id: 'goal', title: 'Objetivo', prompt: 'O que você espera que a classe compreenda ou sinta ao final? Escreva em uma ou duas frases; isso orienta todo o resto.' },
    { id: 'hook', title: 'Abertura', prompt: 'Que pergunta, objeto ou atividade curta desperta o interesse da classe pelo assunto?' },
    { id: 'study', title: 'Escrituras e perguntas', prompt: 'Que passagens vocês vão ler juntos? Depois de cada uma, que pergunta você fará para a classe conversar? Prefira perguntas que não se respondem com sim ou não.' },
    { id: 'practice', title: 'Aplicação', prompt: 'Como a classe pode praticar isso durante a semana? Pense em algo concreto e possível.' },
    { id: 'wrap', title: 'Fechamento', prompt: 'Que ideia você quer reforçar ao final? Um convite ou testemunho é opcional.' },
  ],
  review: ['O objetivo está claro para mim?', 'Há mais perguntas para a classe do que explicações minhas?', 'O roteiro cabe no tempo da aula?', 'Deixei espaço para a classe participar?'],
  text: {
    description: 'Roteiro de 20 a 40 minutos para Escola Dominical, Rapazes e Moças ou Primária, com perguntas para a classe.', my: 'minha aula', your: 'sua aula', inYour: 'na sua aula',
    steps: ['Tema e tempo', 'Objetivo', 'Desenvolver a aula', 'Fechar e ensaiar'],
    subtitles: ['Anote o tema e quanto tempo de aula você tem.', 'Antes do roteiro, defina aonde quer chegar.', 'Monte a abertura, as escrituras com perguntas e a aplicação.', 'Escreva o fechamento, releia o roteiro e pratique as transições.'],
    next: ['Definir o objetivo', 'Montar o desenvolvimento', 'Escrever o fechamento'],
    topicLabel: 'Qual é o tema da aula?', topicHint: 'Pode ser o tema do manual ou da semana.', topics: [],
    writeTip: 'Escreva um roteiro, não um texto para ler: tópicos, perguntas e passagens na ordem em que vai usar.',
  },
};

export const enemModel: WritingModel = {
  id: 'redacao-enem', version: 1, name: 'Redação do ENEM',
  messagePrompt: 'Qual é a sua tese sobre o tema?',
  ideaPrompts: ['Minha tese', 'Um argumento', 'Um repertório (dado, autor, obra, lei, fato)', 'Um elemento da proposta de intervenção', 'Outra ideia'],
  sections: [
    { id: 'intro', title: 'Introdução', prompt: 'Contextualize o tema com um repertório sociocultural (dado, fato histórico, obra, conceito ou lei) e termine com a sua tese: a posição que vai defender e os dois pontos (causas ou consequências) que vai discutir.' },
    { id: 'dev-1', title: 'Desenvolvimento 1', prompt: 'Desenvolva o primeiro ponto da tese. Abra com a ideia central do parágrafo (tópico frasal), traga um repertório legitimado que a sustente e explique como ele comprova o que você defende.' },
    { id: 'dev-2', title: 'Desenvolvimento 2', prompt: 'Desenvolva o segundo ponto, diferente do primeiro. Comece com um conectivo que ligue ao parágrafo anterior, apresente a ideia central deste parágrafo, traga um novo repertório e explique a relação com o tema.' },
    { id: 'conclusion', title: 'Conclusão com proposta de intervenção', prompt: 'Retome a tese e proponha uma solução para o problema. Diga quem deve agir (agente), o que deve fazer (ação), como (meio ou modo), para quê (finalidade) e detalhe um desses elementos. A proposta deve respeitar os direitos humanos.' },
  ],
  review: [
    'Competência 1 (norma-padrão) — Usei a norma-padrão da língua portuguesa, sem gírias, marcas de oralidade ou erros de ortografia, acentuação e vírgula?',
    'Competência 2 (tema e repertório) — Tratei de todas as palavras-chave da frase-tema, sem fugir nem tangenciar, usando repertório externo legitimado e produtivo?',
    'Competência 3 (argumentação) — Meus argumentos estão bem organizados, defendem a tese anunciada na introdução e explicam o porquê dos fatos, sem apenas expor ideias soltas?',
    'Competência 4 (coesão) — Usei conectivos variados no início dos parágrafos (D1, D2 e conclusão) e entre as frases, evitando repetir palavras?',
    'Competência 5 (proposta de intervenção) — Apresentei os cinco elementos (agente, ação, meio, finalidade e detalhamento), ligados ao problema discutido e respeitando os direitos humanos?',
  ],
  text: {
    spoken: false, description: 'Dissertação argumentativa em quatro parágrafos, com proposta de intervenção detalhada e revisão pelas cinco competências.',
    topicHint: 'Copie a frase-tema exata da proposta. Se estiver treinando, use o tema de uma prova anterior.',
    // Regras conferidas em 28/11/2026 com a Cartilha do Participante 2026 e o Edital Inep nº 64/2026.
    guide: [
      'A redação tem até 30 linhas e só é corrigido o que estiver na Folha de Redação. O ENEM conta linhas, não palavras.',
      'Texto com até 7 linhas recebe nota zero: é preciso escrever pelo menos 8.',
      'Linhas com trechos copiados da prova, mesmo em parte, não contam. Se sobrarem 7 linhas ou menos de sua autoria, a nota é zero.',
      'Também zeram a redação: fuga total ao tema, texto que não seja dissertativo-argumentativo, parte propositalmente desconectada do tema, nome ou assinatura fora do lugar, desenhos e ofensas.',
      'Tangenciar o tema não zera, mas limita a 40 pontos as Competências 2, 3 e 5.',
      'Para o nível máximo da Competência 2, o repertório deve ir além dos textos da prova e sustentar o argumento. Referências decoradas e genéricas ("repertório de bolso") podem não contar.',
      'Constatar o problema ("faltam investimentos") ou escrever no condicional ("se fosse feito…") não vale como proposta de intervenção.',
      'Desrespeitar os direitos humanos na proposta zera a Competência 5 (200 pontos), não a redação inteira.',
      'O título é opcional: não é avaliado e conta como linha escrita.',
      'A terceira pessoa é um costume, não uma regra da prova; o exigido é a escrita formal.',
      'As regras podem mudar: confira a Cartilha do Participante do ano da sua prova.',
    ],
  },
  // Níveis da matriz de referência, como publicados em "A Redação do Enem 2026 – Cartilha do(a) Participante" (Inep).
  rubric: {
    scored: true,
    note: 'Os níveis são os da Cartilha do Participante 2026 (Inep). Na prova, dois corretores avaliam cada competência e a nota final é a média dos dois.',
    criteria: [
      { id: 'c1', name: 'Competência 1 · Escrita formal', question: 'Demonstrar domínio da modalidade escrita formal da língua portuguesa. Confira ortografia, acentuação, pontuação, concordância e se há gírias ou marcas de fala.', levels: [
        { points: 0, label: 'Demonstra desconhecimento da modalidade escrita formal da língua portuguesa.' },
        { points: 40, label: 'Domínio precário, de forma sistemática, com desvios diversificados e frequentes de gramática, de escolha de registro e de convenções da escrita.' },
        { points: 80, label: 'Domínio insuficiente, com muitos desvios gramaticais, de escolha de registro e de convenções da escrita.' },
        { points: 120, label: 'Domínio mediano, com alguns desvios gramaticais e de convenções da escrita.' },
        { points: 160, label: 'Bom domínio, com poucos desvios gramaticais e de convenções da escrita.' },
        { points: 200, label: 'Excelente domínio. Desvios só como exceção e sem reincidência.' },
      ] },
      { id: 'c2', name: 'Competência 2 · Tema e tipo de texto', question: 'Compreender a proposta e aplicar conceitos de várias áreas do conhecimento para desenvolver o tema, dentro dos limites do texto dissertativo-argumentativo.', levels: [
        { points: 0, label: 'Fuga ao tema ou texto que não atende à estrutura dissertativo-argumentativa. Nesses casos a redação inteira recebe zero.' },
        { points: 40, label: 'Apresenta o assunto, tangenciando o tema, ou demonstra domínio precário do texto dissertativo-argumentativo, com traços constantes de outros tipos de texto.' },
        { points: 80, label: 'Desenvolve o tema copiando trechos dos textos motivadores, ou não atende à estrutura com proposição, argumentação e conclusão.' },
        { points: 120, label: 'Desenvolve o tema com argumentação previsível e domínio mediano do texto dissertativo-argumentativo, com proposição, argumentação e conclusão.' },
        { points: 160, label: 'Desenvolve o tema com argumentação consistente e bom domínio do texto dissertativo-argumentativo, com proposição, argumentação e conclusão.' },
        { points: 200, label: 'Desenvolve o tema com argumentação consistente, a partir de um repertório sociocultural produtivo, e excelente domínio do texto dissertativo-argumentativo.' },
      ] },
      { id: 'c3', name: 'Competência 3 · Argumentação', question: 'Selecionar, relacionar, organizar e interpretar informações, fatos, opiniões e argumentos em defesa de um ponto de vista.', levels: [
        { points: 0, label: 'Informações, fatos e opiniões não relacionados ao tema e sem defesa de um ponto de vista.' },
        { points: 40, label: 'Informações, fatos e opiniões pouco relacionados ao tema ou incoerentes, sem defesa de um ponto de vista.' },
        { points: 80, label: 'Relacionados ao tema, mas desorganizados ou contraditórios e limitados aos argumentos dos textos motivadores.' },
        { points: 120, label: 'Relacionados ao tema, limitados aos argumentos dos textos motivadores e pouco organizados.' },
        { points: 160, label: 'Relacionados ao tema, de forma organizada, com indícios de autoria, em defesa de um ponto de vista.' },
        { points: 200, label: 'Relacionados ao tema, de forma consistente e organizada, configurando autoria, em defesa de um ponto de vista.' },
      ] },
      { id: 'c4', name: 'Competência 4 · Coesão', question: 'Demonstrar conhecimento dos mecanismos linguísticos necessários para construir a argumentação: conectivos, pronomes e outros recursos que ligam frases e parágrafos.', levels: [
        { points: 0, label: 'Não articula as informações.' },
        { points: 40, label: 'Articula as partes do texto de forma precária.' },
        { points: 80, label: 'Articula as partes de forma insuficiente, com muitas inadequações e repertório limitado de recursos coesivos.' },
        { points: 120, label: 'Articula as partes de forma mediana, com inadequações e repertório pouco diversificado de recursos coesivos.' },
        { points: 160, label: 'Articula as partes com poucas inadequações e repertório diversificado de recursos coesivos.' },
        { points: 200, label: 'Articula bem as partes do texto e apresenta repertório diversificado de recursos coesivos.' },
      ] },
      { id: 'c5', name: 'Competência 5 · Proposta de intervenção', question: 'Elaborar proposta de intervenção para o problema abordado, respeitando os direitos humanos. Confira ação, agente, meio ou modo, efeito ou finalidade e detalhamento.', levels: [
        { points: 0, label: 'Não apresenta proposta, ou a proposta não tem relação com o tema ou o assunto. Também é zero se desrespeitar os direitos humanos.' },
        { points: 40, label: 'Proposta vaga, precária ou relacionada apenas ao assunto.' },
        { points: 80, label: 'Proposta elaborada de forma insuficiente, relacionada ao tema, ou não articulada com a discussão do texto.' },
        { points: 120, label: 'Proposta elaborada de forma mediana, relacionada ao tema e articulada à discussão do texto.' },
        { points: 160, label: 'Proposta bem elaborada, relacionada ao tema e articulada à discussão do texto.' },
        { points: 200, label: 'Proposta muito bem elaborada, detalhada, relacionada ao tema e articulada à discussão do texto.' },
      ] },
    ],
  },
};

export const contestModel: WritingModel = {
  id: 'redacao-concurso', version: 1, name: 'Redação de concurso',
  messagePrompt: 'Qual é a sua tese sobre o tema?',
  ideaPrompts: ['Minha tese', 'Um argumento', 'Um fundamento (lei, dado, autor, fato)', 'O que o enunciado pede', 'Outra ideia'],
  sections: [
    { id: 'intro', title: 'Introdução', prompt: 'Apresente o tema de forma direta, contextualize brevemente a sua relevância e deixe claro o seu posicionamento ou os aspectos que serão respondidos no texto.' },
    { id: 'dev-1', title: 'Desenvolvimento 1', prompt: 'Responda ao primeiro argumento ou ao tópico 1 exigido pela banca. Comece com uma afirmação clara, fundamente com fatos, leis, conceitos ou dados e explique a relação com o tema.' },
    { id: 'dev-2', title: 'Desenvolvimento 2', prompt: 'Responda ao segundo argumento ou ao tópico 2 exigido pela banca. Inicie o parágrafo com um conectivo adequado, apresente a ideia central e sustente com fundamentação sólida. Se a banca pedir três tópicos, adicione outro parágrafo de desenvolvimento.' },
    { id: 'conclusion', title: 'Conclusão', prompt: 'Retome a ideia principal da introdução e sintetize os pontos discutidos, encerrando com uma reflexão final coerente. Só faça proposta de intervenção se o enunciado pedir explicitamente uma solução.' },
  ],
  review: [
    'Atendimento ao tema e aos tópicos — Respondi a todos os comandos e tópicos do enunciado, sem fugir do assunto?',
    'Estrutura e progressão — O texto tem início, meio e fim bem delimitados, com parágrafos equilibrados em tamanho?',
    'Clareza e objetividade — Evitei rodeios, frases muito longas e ideias vagas, priorizando argumentos diretos?',
    'Coesão — Os parágrafos e períodos estão bem conectados por conjunções e pronomes adequados?',
    'Revisão gramatical — Verifiquei concordância, regência, crase, pontuação e ortografia para evitar descontos na nota?',
  ],
  text: {
    spoken: false, description: 'Dissertação argumentativa ou expositiva focada em cumprir o comando da banca (Cebraspe, FGV, FCC, Vunesp e outras).',
    steps: ['Tema e tópicos', 'Introdução', 'Desenvolvimento', 'Conclusão e revisão'],
    subtitles: ['Anote o tema e os tópicos exatamente como a banca pediu. No próximo passo, você escreve a introdução.', 'Apresente o tema e diga o que o texto vai responder.', 'Um argumento ou tópico da banca por parágrafo, cada um com seu fundamento.', 'Feche o texto e confira os critérios antes de passar a limpo.'],
    topicLabel: 'Qual é o tema e quais são os tópicos da banca?', topicHint: 'Cole a frase-tema e os tópicos obrigatórios do enunciado, se houver.',
    writeTip: 'Escreva em linguagem formal, impessoal e objetiva. Vá direto ao ponto: bancas de concurso valorizam clareza e densidade de informação.',
    guide: [
      'Verifique no edital o limite de linhas. É comum o máximo de 30; algumas bancas também exigem um mínimo (20, por exemplo) e o que passar do máximo pode ser desconsiderado.',
      'Se o comando trouxer tópicos numerados (por exemplo, "1. Cite… 2. Explique…"), responda a todos, na ordem: isso ajuda o examinador a encontrar cada resposta.',
      'Só coloque título se o edital ou a folha de resposta exigir.',
      'A correção gramatical muda de banca para banca. O Cebraspe desconta cada erro em proporção às linhas escritas (escrever pouco aumenta o peso de cada erro); a FGV desconta um valor fixo por erro; FCC e Vunesp avaliam por critérios gerais. Veja o edital.',
      'Algumas provas pedem parecer ou estudo de caso em vez de dissertação. Siga o gênero que o enunciado pedir.',
      'Qualquer marca que identifique você na folha anula a prova. Fugir do tema ou do gênero pedido dá nota zero.',
    ],
  },
};

export const vestibularModel: WritingModel = {
  id: 'redacao-vestibular', version: 1, name: 'Redação de vestibular',
  messagePrompt: 'Qual é a sua resposta à pergunta da prova?',
  ideaPrompts: ['Minha tese', 'Um argumento', 'Um repertório (cultural, filosófico, histórico)', 'Um contraponto', 'Outra ideia'],
  sections: [
    { id: 'intro', title: 'Introdução', prompt: 'Apresente o tema (muitas vezes formulado como uma pergunta), contextualize a discussão com uma ideia relevante e deixe clara a sua resposta ou ponto de vista: a tese que vai guiar o texto.' },
    { id: 'dev-1', title: 'Desenvolvimento 1', prompt: 'Apresente o primeiro argumento que sustenta a tese. Abra com a ideia central, relacione com repertório cultural, filosófico ou histórico e analise por que esse fenômeno acontece.' },
    { id: 'dev-2', title: 'Desenvolvimento 2', prompt: 'Apresente um segundo argumento: um aprofundamento, uma consequência ou um contraponto analisado criticamente. Use um conectivo na abertura e aprofunde a reflexão.' },
    { id: 'conclusion', title: 'Conclusão', prompt: 'Retome a tese com outras palavras, sintetize os principais pontos e encerre com uma reflexão final ou desdobramento crítico. Não é necessário criar proposta de intervenção com agente e ação.' },
  ],
  review: [
    'Abordagem do tema — Respondi exatamente ao recorte ou à pergunta da banca, sem fugir para generalizações?',
    'Profundidade argumentativa — Expliquei causas e consequências das ideias, ou apenas citei exemplos superficiais?',
    'Progressão de ideias — Cada parágrafo acrescenta algo novo, sem repetir o que já foi dito?',
    'Coesão e vocabulário — As frases estão bem articuladas e o vocabulário é preciso, formal e variado?',
    'Norma-padrão — O texto está livre de desvios de gramática, ortografia, regência e pontuação?',
  ],
  text: {
    spoken: false, description: 'Dissertação argumentativa de reflexão crítica para Fuvest, Vunesp, UERJ e outras, sem proposta de intervenção obrigatória.',
    topicLabel: 'Qual é a pergunta ou frase-tema da prova?', topicHint: 'Copie o recorte temático proposto pela banca.',
    writeTip: 'Escreva em linguagem formal e impessoal. Evite fórmulas prontas e priorize a análise crítica do tema.',
    guide: [
      'Título: siga o enunciado da prova. A UERJ pediu título no último exame; na Unesp ele é opcional e não é avaliado; as instruções da Fuvest não tratam do assunto.',
      'Fuvest e Unicamp oferecem mais de uma proposta, e uma delas pode não ser dissertação (carta ou narrativa, por exemplo). Confira o gênero pedido e marque na folha a proposta escolhida.',
      'Na Unesp, a primeira pessoa do singular e a segunda pessoa podem ser penalizadas, e não é preciso proposta de intervenção.',
      'Use a coletânea de textos para entender o recorte da banca, mas não copie trechos: cópia da coletânea pode zerar a redação. Também não se limite aos exemplos dados por ela.',
      'Evite receitas prontas: conectivos artificiais e propostas de intervenção decoradas pesam contra quando o tema pede reflexão ampla.',
      'Respeite os limites de linhas da prova: a UERJ pede de 20 a 30; na Unesp, até 7 linhas dá zero e textos curtos perdem pontos.',
      'Regras conferidas em 28/11/2026 nos manuais de 2027 da Fuvest e da Unesp e na prova de 2026 da UERJ. Confira o manual do ano da sua prova.',
    ],
  },
};

export const expositoryModel: WritingModel = {
  id: 'dissertacao-expositiva', version: 1, name: 'Dissertação expositiva',
  messagePrompt: 'O que o enunciado pede para explicar?',
  ideaPrompts: ['Um conceito', 'Uma norma ou dado', 'Um item do enunciado', 'Um exemplo', 'Outra ideia'],
  sections: [
    { id: 'intro', title: 'Introdução', prompt: 'Apresente o conceito, fato ou problema central do enunciado de forma direta e indique os aspectos que serão explicados ao longo do texto.' },
    { id: 'dev-1', title: 'Desenvolvimento 1 (aspecto 1)', prompt: 'Explique o primeiro ponto solicitado no enunciado. Defina conceitos e apresente dados, legislação ou mecanismos de funcionamento com clareza.' },
    { id: 'dev-2', title: 'Desenvolvimento 2 (aspecto 2)', prompt: 'Explique o segundo ponto solicitado. Use um conectivo de transição, como "Além disso", "Por outro lado" ou "No que tange a", e detalhe as informações técnicas.' },
    { id: 'conclusion', title: 'Conclusão', prompt: 'Faça um fechamento breve, resumindo os pontos expostos e reforçando a importância ou o impacto do tema analisado.' },
  ],
  review: [
    'Imparcialidade — Mantive o tom neutro e informativo, sem opiniões pessoais desnecessárias?',
    'Completude — Todos os tópicos ou perguntas do enunciado foram respondidos de forma clara?',
    'Precisão técnica — Os termos, conceitos e dados usados estão corretos e bem explicados?',
    'Coesão e clareza — O texto flui de forma lógica e fácil de ler para o examinador?',
    'Correção gramatical — Revisei ortografia, concordância e pontuação?',
  ],
  text: {
    spoken: false, description: 'Texto informativo e técnico para questão discursiva ou estudo de caso: explica conceitos, causas ou normas sem defender opinião.',
    my: 'minha dissertação', your: 'sua dissertação', inYour: 'na sua dissertação',
    steps: ['Enunciado', 'Introdução', 'Desenvolvimento', 'Conclusão e revisão'],
    subtitles: ['Anote o comando da questão e os itens pedidos. No próximo passo, você escreve a introdução.', 'Apresente o assunto e diga o que será explicado.', 'Um aspecto do enunciado por parágrafo, com definição e fundamento.', 'Feche o texto e confira os critérios antes de passar a limpo.'],
    topicLabel: 'O que o enunciado pede para explicar ou analisar?', topicHint: 'Cole o comando da questão e os itens solicitados.',
    writeTip: 'Escreva de forma impessoal, objetiva e técnica. O foco não é convencer o leitor de uma opinião, e sim demonstrar domínio do assunto.',
    guide: [
      'Sem juízo de valor: evite expressões opinativas ou emocionais, como "infelizmente", "é absurdo que" ou "deve-se urgentemente". Mantenha o tom neutro e analítico.',
      'Fidelidade ao comando: se a questão pedir para conceituar, comparar ou diferenciar, faça exatamente isso.',
      'Objetividade: prefira períodos curtos e diretos; em texto expositivo, clareza vale mais do que estilo.',
      'Se o enunciado tiver mais de dois itens, adicione um parágrafo de desenvolvimento para cada um.',
    ],
  },
};

export const opinionModel: WritingModel = {
  id: 'artigo-opiniao', version: 1, name: 'Artigo de opinião',
  messagePrompt: 'Qual é a sua opinião sobre a questão?',
  ideaPrompts: ['Minha opinião', 'Uma evidência (dado, exemplo, comparação)', 'Um argumento contrário', 'Algo sobre quem vai ler', 'Outra ideia'],
  sections: [
    { id: 'intro', title: 'Introdução', prompt: 'Chame a atenção do leitor apresentando o fato atual ou a polêmica em debate e deixe claro, logo no início, qual é a sua opinião sobre o assunto.' },
    { id: 'dev-1', title: 'Desenvolvimento 1 (argumento principal)', prompt: 'Defenda o seu ponto de vista com evidências concretas: dados, exemplos reais, comparações ou argumentos de autoridade que convençam o leitor.' },
    { id: 'dev-2', title: 'Desenvolvimento 2 (contra-argumento e refutação)', prompt: 'Apresente um argumento contrário ao seu ("Embora muitos acreditem que…") e explique por que ele não se sustenta diante dos fatos, fortalecendo a sua tese.' },
    { id: 'conclusion', title: 'Conclusão', prompt: 'Retome a sua opinião de forma marcante, dialogue com o público leitor e encerre com uma provocação, um alerta ou uma síntese persuasiva.' },
  ],
  review: [
    'Adequação ao gênero — O texto tem cara de artigo de opinião: título atrativo, posicionamento claro e diálogo com o leitor?',
    'Força persuasiva — Meus argumentos são convincentes e baseados em fatos, e não em "achismos"?',
    'Contra-argumentação — Considerei e rebati o lado oposto da discussão?',
    'Coesão e fluidez — A leitura é dinâmica e os parágrafos estão bem ligados?',
    'Norma-padrão — O texto está gramaticalmente correto e adequado ao veículo proposto?',
  ],
  text: {
    spoken: false, description: 'Texto argumentativo com título, escrito para convencer um público leitor específico sobre uma questão polêmica. Cobrado na Unicamp e em vestibulares de gêneros.',
    my: 'meu artigo', your: 'seu artigo', inYour: 'no seu artigo',
    steps: ['Tema e público', 'Título e introdução', 'Argumentação', 'Conclusão e revisão'],
    subtitles: ['Anote a questão em debate e para quem você escreve. No próximo passo vêm o título e a introdução.', 'Dê um título ao artigo e apresente a polêmica com a sua opinião.', 'Um argumento seu e um argumento contrário que você rebate.', 'Feche o artigo falando com o leitor e confira os critérios.'],
    next: ['Escrever título e introdução', 'Escrever a argumentação', 'Escrever a conclusão'],
    topicLabel: 'Qual é a questão polêmica e para quem você está escrevendo?', topicHint: 'Informe o tema e o veículo ou público indicado na proposta (jornal escolar, revista digital, jornal de grande circulação).',
    titleLabel: 'Título do artigo', titleHint: 'Crie um título curto e atrativo, que antecipe o tema ou o seu posicionamento.',
    writeTip: 'Você pode escrever em primeira pessoa (singular ou plural) ou em terceira, com linguagem formal, envolvente e persuasiva, adequada ao leitor do veículo.',
    guide: [
      'Título: é uma convenção do gênero. Dê um título ao artigo, a menos que a proposta diga o contrário.',
      'Interlocução: lembre-se de quem vai ler (jovens, leitores de jornal, comunidade acadêmica) para ajustar o vocabulário.',
      'Assinatura: nunca assine com o seu nome, porque identificação pessoal anula a prova. Se o gênero pedir assinatura, use exatamente a forma indicada na proposta.',
      'Em provas de gêneros, como a da Unicamp, cumprir as tarefas da proposta e respeitar o gênero pesa tanto quanto a correção da língua.',
    ],
  },
};

// Tipos de texto oferecidos na escolha inicial, na ordem em que aparecem.
export const models: WritingModel[] = [speechModel, briefModel, testimonyModel, lessonModel, enemModel, contestModel, vestibularModel, expositoryModel, opinionModel];
const knownModels: WritingModel[] = [...models, essayModel];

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
  assessment?: Record<string, number>; // autoavaliação: critério → nível escolhido
  imported: string | null; step: number; updatedAt: string;
};

// Autoavaliação das redações. O autor escolhe um nível por critério; nada é
// corrigido automaticamente e o resultado não é uma nota oficial.
export type Rubric = { scored: boolean; note: string; criteria: { id: string; name: string; question: string; levels: { points: number; label: string }[] }[] };
const plainLevels = [{ points: 0, label: 'Ainda não' }, { points: 1, label: 'Em parte' }, { points: 2, label: 'Sim' }];
export function modelRubric(model: WritingModel): Rubric | null {
  if (model.rubric) return model.rubric;
  if (modelText(model).spoken) return null;
  // Sem escala oficial única: cada pergunta de revisão vira um critério simples.
  return { scored: false, note: 'Cada banca tem seus próprios critérios e pesos. Use esta conferência para decidir o que revisar, não como nota.', criteria: model.review.map((item, index) => {
    const [name, ...rest] = item.split(' — ');
    return { id: `c${index + 1}`, name: rest.length ? name : `Critério ${index + 1}`, question: rest.length ? rest.join(' — ') : item, levels: plainLevels };
  }) };
}
export function assessmentSummary(draft: Draft) {
  const rubric = modelRubric(draft.model);
  if (!rubric) return null;
  const chosen = rubric.criteria.map(criterion => criterion.levels[draft.assessment?.[criterion.id] ?? -1]);
  const answered = chosen.filter(Boolean).length;
  return {
    scored: rubric.scored, answered, total: rubric.criteria.length,
    points: chosen.reduce((sum, level) => sum + (level?.points ?? 0), 0),
    max: rubric.criteria.reduce((sum, criterion) => sum + Math.max(...criterion.levels.map(level => level.points)), 0),
    // Critérios abaixo do nível mais alto, do mais fraco para o mais forte: por onde começar a revisão.
    toImprove: rubric.criteria.map((criterion, index) => ({ name: criterion.name, level: chosen[index], top: criterion.levels[criterion.levels.length - 1].points }))
      .filter(item => item.level && item.level.points < item.top).sort((a, b) => a.level!.points / a.top - b.level!.points / b.top).map(item => item.name),
  };
}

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
  if (!d || d.schema !== 1 || !strings.every(key => typeof d[key] === 'string') || !Number.isInteger(d.step) || d.step < 0 || d.step > 5 || !(d.imported === null || typeof d.imported === 'string') || !d.model || typeof d.model.id !== 'string' || !knownModels.some(model => model.id === d.model.id) || d.model.version !== 1 || !Array.isArray(d.sections) || !d.sections.every(s => s && ['id', 'title', 'prompt', 'text'].every(k => typeof s[k as keyof typeof s] === 'string')) || !Array.isArray(d.ideas) || !d.ideas.every(i => i && typeof i.id === 'string' && typeof i.kind === 'string' && typeof i.text === 'string') || !Array.isArray(d.references) || !d.references.every(r => r && ['id', 'title', 'theme', 'source', 'url', 'description', 'comment'].every(k => typeof r[k as keyof typeof r] === 'string'))) throw new Error('Rascunho inválido');
  // Orientações confiáveis vêm da configuração, nunca do armazenamento externo.
  if (d.flowVersion !== undefined && d.flowVersion !== 2) throw new Error('Versão de percurso desconhecida');
  if (d.flowVersion === 2 && d.step > 3) throw new Error('Etapa inválida');
  if (d.assessment !== undefined && (!d.assessment || typeof d.assessment !== 'object' || Array.isArray(d.assessment) || !Object.values(d.assessment).every(level => Number.isInteger(level) && level >= 0 && level <= 20))) throw new Error('Autoavaliação inválida');
  if (d.structureMinutes !== undefined && (!Number.isInteger(d.structureMinutes) || d.structureMinutes < 1 || d.structureMinutes > 120)) throw new Error('Duração inválida');
  if (d.sections.some(s => s.suggestedSeconds !== undefined && (!Number.isInteger(s.suggestedSeconds) || s.suggestedSeconds < 0 || s.suggestedSeconds > 7200))) throw new Error('Tempo de parte inválido');
  if (d.sections.some(s => s.cue !== undefined && typeof s.cue !== 'string')) throw new Error('Tópico inválido');
  return { ...d, flowVersion: 2, step: d.flowVersion === 2 ? d.step : [0, 0, 2, 2, 1, 3][d.step], model: knownModels.find(model => model.id === d.model.id) ?? speechModel, references: d.references.map(r => ({ ...r, checkedAt: library.find(ref => ref.id === r.id && ref.url === r.url && ref.title === r.title)?.checkedAt })) };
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
