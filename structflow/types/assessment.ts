export interface Topics {
    id: number;
    name: string;
    max: number;
    questions: string[];
  }
  export interface Topic {
    id: number;
    name: string;
    questions: string[];
  }
  
  export interface Answers {
    [topicId: number]: { [questionIndex: number]: number };
  }
  
  export interface AreaToImprove {
    question: string;
    score: number;
  }

  export interface Result {
    name: string;
    percentage: number;
    areasToImprove: AreaToImprove[];
  }

  export interface EncouragementType {
    title: string;
    message: string;
    emoji: string;
  }

 
  

  export const topics = [
    {
      id: 1,
      name: 'Liderar como o Salvador',
      questions: [
        'Eu sei quem sou e por que estou nesta Terra.',
        'Eu lidero a partir de princípios fixos ou verdades, em vez de inventar as regras conforme avanço.',
        'Estou com e sirvo aqueles que lidero.',
        'Coloco a mim mesmo e minhas necessidades em segundo lugar.',
        'Ministro aos outros incansavelmente, com amor e eficácia.',
        'Uso meu tempo sabiamente.',
        'Deixo Jesus Cristo ser a luz que guia meu caminho.'
      ],
      max: 7 * 4
    },
    {
      id: 2,
      name: 'Seguir o Espírito',
      questions: [
        'Eu me deleito nas palavras de Cristo, como encontradas nas escrituras.',
        'Obedeço ao princípio de que só recebo revelação pessoal dentro da minha área de responsabilidade.',
        'Obedeço ao princípio de que as revelações pessoais que recebo estão em harmonia com os mandamentos de Deus e os convênios que fiz com Ele.',
        'Reconheço o que Deus já me revelou pessoalmente enquanto permaneço aberto a mais revelações Dele.',
        'Permaneço dentro da estrutura da revelação pessoal para que o Espírito Santo revele tudo o que preciso para seguir o caminho do convênio.',
        'Busco revelação pessoal em minha família, chamados e trabalho.'
      ],
      max: 6 * 4
    },
    {
      id: 3,
      name: 'Criar uma Visão',
      questions: [
        'Ao tomar decisões atuais, pergunto: “Aonde isso vai me levar?”',
        'Quando as consequências são imediatas e sérias, dou avisos apropriados ou apoio esforços preventivos enquanto há tempo.',
        'Ao escolher entre duas coisas boas, considero o tempo que vou gastar e se é um bom uso desse tempo.',
        'Adoto a visão de longo prazo ao me perguntar: “Qual é o efeito no meu futuro da decisão que estou prestes a tomar agora?”',
        'Obedeço ao princípio de que posso precisar fazer um sacrifício presente para alcançar um objetivo futuro importante.',
        'Recorro ao meu Pai Celestial e busco Sua sabedoria sobre o que mais importa — meus relacionamentos com Deus, família, próximo e comigo mesmo.'
      ],
      max: 6 * 4
    },
    {
      id: 4,
      name: 'Usar Conselhos',
      questions: [
        'Escuto sem a atitude de “sou melhor que você”.',
        'Evito resolver problemas completamente sozinho.',
        'Evito pensar que preciso ser tudo, o tempo todo, para todos, seja em casa ou no trabalho.',
        'Solicito ideias e recomendações dos membros do conselho antes de fazer atribuições.',
        'Consulto regularmente aqueles que lidero e busco suas opiniões em decisões importantes.',
        'Encorajo os membros do conselho a se aconselharem abertamente uns com os outros.',
        'Encorajo cada membro do conselho a ouvir uns aos outros com profundo respeito pelas habilidades e experiências que cada um traz.',
        'Pergunto a mim mesmo durante deliberações e planejamento: “E agora?” Que diferença espiritual significativa essa ideia ou ação fará na minha vida?',
        'Encontro maneiras de usar de forma mais eficaz o poder dos conselhos em minha família, trabalho e chamado.'
      ],
      max: 9 * 4
    },
    {
      id: 5,
      name: 'Fortalecer os Outros',
      questions: [
        'Dou aos que lidero atribuições importantes e específicas para seu desenvolvimento.',
        'Não tenho medo de fazer exigências daqueles que lidero.',
        'Sou cuidadoso para não impedir que outros ajam com responsabilidade.',
        'Repreendo com clareza quando inspirado a fazê-lo, mas asseguro que minha repreensão seja dada com espírito de amor.',
        'Obedeço ao princípio de que uma pessoa verdadeiramente responsável não requer direção em cada ato de serviço cristão.',
        'Evito rotular a mim mesmo ou aos outros, e evito pensar que não podemos alcançar um objetivo justo pelo qual estou me esforçando.'
      ],
      max: 6 * 4
    },
    {
      id: 6,
      name: 'Organizar Recursos',
      questions: [
        'Uso o tempo sabiamente e organizo meu tempo.',
        'Dependo da graça, força, inspiração e meios que só o Senhor pode prover.',
        'Busco ser autossuficiente e diligente ao gerenciar os recursos do Senhor.',
        'Sou orante e busco revelação sobre quais recursos tenho disponíveis para mim, minha família ou meu trabalho para atender às nossas metas e necessidades.',
        'Evito pensar que meu valor próprio depende do tamanho da minha lista de tarefas; em vez disso, busco ajuda para implementar planos e alcançar objetivos quando necessário.',
        'Dedico tempo para planejar e organizar os recursos necessários para projetos em casa, escola, trabalho ou igreja.'
      ],
      max: 6 * 4
    },
    {
      id: 7,
      name: 'Implementar Planos',
      questions: [
        'Obedeço ao princípio de que o trabalho é essencial para minha progressão espiritual.',
        'Estou ansiosamente engajado na obra de Deus.',
        'Evito permitir que a tecnologia moderna me seduza a evitar o trabalho justo.',
        'Esforço-me para ser um agente que exerce fé no Salvador, e evito ser apenas um objeto que é atuado.',
        'Aceito dificuldades sem culpar Deus.',
        'Diminuo o ritmo, estabilizo meu curso e foco no essencial quando enfrento condições adversas.'
      ],
      max: 6 * 4
    },
    {
      id: 8,
      name: 'Ser Responsável',
      questions: [
        'Presto contas a Deus e àqueles que lidero.',
        'Busco permitir que outros sejam autossuficientes.',
        'Obedeço ao princípio de que a responsabilidade é essencial para o progresso no plano de salvação do Senhor.',
        'Evito a tentação de transferir uma decisão difícil para outra pessoa e, assim, escapar da responsabilidade.',
        'Obedeço ao princípio de que uma pessoa verdadeiramente responsável não exige reconhecimento ou recompensa por todo o bem que faz.'
      ],
      max: 5 * 4
    }
  ];
