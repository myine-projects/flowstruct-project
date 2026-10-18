import { useEffect, useState } from 'react';
import Link from 'next/link';
import TopicSection from '@/components/TopicSection';
import { Topic, Answers } from '@/../types/assessment';
import CustomHead from '@/components/CustomHead';

const topics: Topic[] = [
  {
    "id": 1,
    "name": "Liderar como o Salvador",
    "questions": [
      "Eu sei quem sou e por que estou nesta Terra.",
      "Eu lidero a partir de princípios fixos ou verdades, em vez de inventar as regras conforme avanço.",
      "Estou com e sirvo aqueles que lidero.",
      "Coloco a mim mesmo e minhas necessidades em segundo lugar.",
      "Ministro aos outros incansavelmente, com amor e eficácia.",
      "Uso meu tempo sabiamente.",
      "Deixo Jesus Cristo ser a luz que guia meu caminho."
    ]
  },
  {
    "id": 2,
    "name": "Seguir o Espírito",
    "questions": [
      "Eu me deleito nas palavras de Cristo, como encontradas nas escrituras.",
      "Obedeço ao princípio de que só recebo revelação pessoal dentro da minha área de responsabilidade.",
      "Obedeço ao princípio de que as revelações pessoais que recebo estão em harmonia com os mandamentos de Deus e os convênios que fiz com Ele.",
      "Reconheço o que Deus já me revelou pessoalmente enquanto permaneço aberto a mais revelações Dele.",
      "Permaneço dentro da estrutura da revelação pessoal para que o Espírito Santo revele tudo o que preciso para seguir o caminho do convênio.",
      "Busco revelação pessoal em minha família, chamados e trabalho."
    ]
  },
  {
    "id": 3,
    "name": "Criar uma Visão",
    "questions": [
      "Ao tomar decisões atuais, pergunto: ‘Aonde isso vai me levar?’",
      "Quando as consequências são imediatas e sérias, dou avisos apropriados ou apoio esforços preventivos enquanto há tempo.",
      "Ao escolher entre duas coisas boas, considero o tempo que vou gastar e se é um bom uso desse tempo.",
      "Adoto a visão de longo prazo ao me perguntar: ‘Qual é o efeito no meu futuro da decisão que estou prestes a tomar agora?’",
      "Obedeço ao princípio de que posso precisar fazer um sacrifício presente para alcançar um objetivo futuro importante.",
      "Recorro ao meu Pai Celestial e busco Sua sabedoria sobre o que mais importa — meus relacionamentos com Deus, família, próximo e comigo mesmo."
    ]
  },
  {
    "id": 4,
    "name": "Usar Conselhos",
    "questions": [
      "Escuto sem a atitude de ‘sou melhor que você’.",
      "Evito resolver problemas completamente sozinho.",
      "Evito pensar que preciso ser tudo, o tempo todo, para todos, seja em casa ou no trabalho.",
      "Solicito ideias e recomendações dos membros do conselho antes de fazer atribuições.",
      "Consulto regularmente aqueles que lidero e busco suas opiniões em decisões importantes.",
      "Encorajo os membros do conselho a se aconselharem abertamente uns com os outros.",
      "Encorajo cada membro do conselho a ouvir uns aos outros com profundo respeito pelas habilidades e experiências que cada um traz.",
      "Pergunto a mim mesmo durante deliberações e planejamento: “E agora?” Que diferença espiritual significativa essa ideia ou ação fará na minha vida?",
      "Encontro maneiras de usar de forma mais eficaz o poder dos conselhos em minha família, trabalho e chamado."
    ]
  },
  {
    "id": 5,
    "name": "Fortalecer os Outros",
    "questions": [
      "Dou aos que lidero atribuições importantes e específicas para seu desenvolvimento.",
      "Não tenho medo de fazer exigências daqueles que lidero.",
      "Sou cuidadoso para não impedir que outros ajam com responsabilidade.",
      "Repreendo com clareza quando inspirado a fazê-lo, mas asseguro que minha repreensão seja dada com espírito de amor.",
      "Obedeço ao princípio de que uma pessoa verdadeiramente responsável não requer direção em cada ato de serviço cristão.",
      "Evito rotular a mim mesmo ou aos outros, e evito pensar que não podemos alcançar um objetivo justo pelo qual estou me esforçando."
    ]
  },
  {
    "id": 6,
    "name": "Organizar Recursos",
    "questions": [
      "Uso o tempo sabiamente e organizo meu tempo.",
      "Dependo da graça, força, inspiração e meios que só o Senhor pode prover.",
      "Busco ser autossuficiente e diligente ao gerenciar os recursos do Senhor.",
      "Sou orante e busco revelação sobre quais recursos tenho disponíveis para mim, minha família ou meu trabalho para atender às nossas metas e necessidades.",
      "Evito pensar que meu valor próprio depende do tamanho da minha lista de tarefas; em vez disso, busco ajuda para implementar planos e alcançar objetivos quando necessário.",
      "Dedico tempo para planejar e organizar os recursos necessários para projetos em casa, escola, trabalho ou igreja."
    ]
  },
  {
    "id": 7,
    "name": "Implementar Planos",
    "questions": [
      "Obedeço ao princípio de que o trabalho é essencial para minha progressão espiritual.",
      "Estou ansiosamente engajado na obra de Deus.",
      "Evito permitir que a tecnologia moderna me seduza a evitar o trabalho justo.",
      "Esforço-me para ser um agente que exerce fé no Salvador, e evito ser apenas um objeto que é atuado.",
      "Aceito dificuldades sem culpar Deus.",
      "Diminuo o ritmo, estabilizo meu curso e foco no essencial quando enfrento condições adversas."
    ]
  },
  {
    "id": 8,
    "name": "Ser Responsável",
    "questions": [
      "Presto contas a Deus e àqueles que lidero.",
      "Busco permitir que outros sejam autossuficientes.",
      "Obedeço ao princípio de que a responsabilidade é essencial para o progresso no plano de salvação do Senhor.",
      "Evito a tentação de transferir uma decisão difícil para outra pessoa e, assim, escapar da responsabilidade.",
      "Obedeço ao princípio de que uma pessoa verdadeiramente responsável não exige reconhecimento ou recompensa por todo o bem que faz."
    ]
  }
];

export default function Assessment() {
  const [currentTopic, setCurrentTopic] = useState<number>(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [showAlert, setShowAlert] = useState<boolean>(false);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [currentTopic]);

  

  const handleAnswer = (topicId: number, questionIndex: number, value: number) => {
    setAnswers(prev => ({
      ...prev,
      [topicId]: { ...prev[topicId], [questionIndex]: value }
    }));
    // Esconde o alerta quando o usuário responde
    if (showAlert) setShowAlert(false);
  };

  // Verifica se todas as perguntas do tópico atual foram respondidas
  const isCurrentTopicComplete = () => {
    const currentTopicId = topics[currentTopic].id;
    return topics[currentTopic].questions.every(
      (_, i) => answers[currentTopicId]?.[i] !== undefined
    );
  };

  const nextTopic = () => {
    if (isCurrentTopicComplete()) {
      setCurrentTopic(prev => Math.min(prev + 1, topics.length - 1));
    } else {
      setShowAlert(true);
      // Scroll suave para o topo para ver o alerta
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  const prevTopic = () => {
    setCurrentTopic(prev => Math.max(prev - 1, 0));
  };

  const isAllComplete = () => topics.every(t => 
    t.questions.every((_, i) => answers[t.id]?.[i] !== undefined)
  );

  const progress = ((currentTopic + 1) / topics.length) * 100;

  return (
    <>
    <CustomHead pageTitle="Autoavaliação de Liderança" />
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-6 md:py-8 mb-6 md:mb-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold mb-3 md:mb-4">Autoavaliação de Liderança Cristã</h1>
          <p className="text-base sm:text-lg">
            Avalie suas habilidades de liderança à luz do exemplo de Jesus Cristo
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Barra de Progresso */}
        <div className="mb-6 md:mb-8">
          <div className="flex justify-between mb-1 md:mb-2">
            <span className="text-xs sm:text-sm font-medium text-gray-700">
              Progresso: {currentTopic + 1} de {topics.length} tópicos
            </span>
            <span className="text-xs sm:text-sm font-medium text-blue-600">
              {Math.round(progress)}% completo
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 md:h-2.5">
            <div 
              className="bg-blue-600 h-2 md:h-2.5 rounded-full transition-all duration-300" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Card do Formulário */}
        <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md border-t-4 border-blue-500 mb-6 md:mb-8">
        <h2 
  key={currentTopic} // Importante para o React reconhecer a mudança
  className="text-lg sm:text-xl font-semibold text-gray-800  animate-fadeIn"
>
  {topics[currentTopic].name}
</h2>
<span className="text-xs sm:text-sm font-medium text-gray-700">
Com que frequência você sente que segue as seguintes declarações?
            </span> 
          <TopicSection 
            topic={topics[currentTopic]} 
            answers={answers[topics[currentTopic].id] || {}} 
            onAnswer={handleAnswer} 
          />
        </div>

        {/* Navegação - Layout melhorado para mobile */}
        <div className="flex flex-col-reverse sm:flex-row justify-between gap-3 sm:gap-0 pb-6 md:pb-8">
          <button
            onClick={prevTopic}
            disabled={currentTopic === 0}
            className="py-2 px-4 sm:px-6 bg-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-400 transition duration-200 disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed"
          >
            Voltar
          </button>
          
          {currentTopic < topics.length - 1 ? (
            <button 
              onClick={nextTopic}
              className={`py-2 px-4 sm:px-6 rounded-lg font-medium transition duration-200 ${
                isCurrentTopicComplete() 
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-blue-400 text-white cursor-not-allowed'
              }`}
              
            >
              Próximo
            </button>
          ) : (
            <Link href={{ pathname: '/resultado-lider-avaliacao', query: { answers: JSON.stringify(answers) }}}>
              <button
                disabled={!isAllComplete()}
                className="w-full sm:w-auto py-2 px-4 sm:px-6 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition duration-200 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Finalizar
              </button>
            </Link>
          )}
        </div>
      </div>
    </div>
    </>
  );
}
