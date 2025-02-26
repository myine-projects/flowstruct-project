import Link from 'next/link';
import { ArrowLeft, Calendar, Code, Zap, BarChart, Share2, Video, Tablet, Lock } from 'lucide-react';

export default function EmDesenvolvimento() {
  // Dados de recursos em desenvolvimento
  const emDesenvolvimentoData = [
    {
      id: 1,
      titulo: "Análise de Entrega",
      descricao: "Nossa ferramenta de análise de entrega usará tecnologia de reconhecimento de voz para avaliar o ritmo, entonação e pausas do seu discurso. Você receberá feedback em tempo real sobre como melhorar sua apresentação.",
      icon: <BarChart className="h-12 w-12 text-blue-500" />,
      previsto: "Março 2025",
      percentConcluido: 75,
      recursos: [
        "Análise de ritmo e cadência",
        "Detecção de pausas inadequadas",
        "Feedback sobre entonação",
        "Recomendações personalizadas"
      ]
    },
    {
      id: 2,
      titulo: "Integração com PowerPoint",
      descricao: "Sincronize seus slides do PowerPoint com o roteiro do seu discurso automaticamente. Adicione notas para cada slide diretamente do FlowStruct e mantenha tudo organizado em um só lugar.",
      icon: <Share2 className="h-12 w-12 text-blue-500" />,
      previsto: "Abril 2025",
      percentConcluido: 60,
      recursos: [
        "Importação direta de slides",
        "Sincronização de notas",
        "Visualização lado a lado",
        "Exportação com anotações"
      ]
    },
    {
      id: 3,
      titulo: "App Mobile",
      descricao: "Acesse a FlowStruct pelo seu smartphone com todas as funcionalidades. Pratique seus discursos em qualquer lugar, receba notificações sobre suas tarefas e compartilhe seu progresso com mentores.",
      icon: <Tablet className="h-12 w-12 text-blue-500" />,
      previsto: "Junho 2025",
      percentConcluido: 35,
      recursos: [
        "Versões para iOS e Android",
        "Modo offline",
        "Gravação de áudio integrada",
        "Sincronização com a versão web"
      ]
    },
    {
      id: 4,
      titulo: "Análise de Linguagem Corporal",
      descricao: "Usando sua webcam, esta funcionalidade analisará sua linguagem corporal durante apresentações e fornecerá dicas para melhorar sua presença de palco.",
      icon: <Video className="h-12 w-12 text-blue-500" />,
      previsto: "Agosto 2025",
      percentConcluido: 25,
      recursos: [
        "Detecção de movimentos repetitivos",
        "Análise de postura",
        "Feedback sobre expressões faciais",
        "Recomendações de posicionamento"
      ]
    },
    {
      id: 5,
      titulo: "Plataforma para Treinadores",
      descricao: "Versão especial para coaches e professores de oratória monitorarem o progresso de seus alunos, fornecerem feedback direto e atribuírem exercícios personalizados.",
      icon: <Lock className="h-12 w-12 text-blue-500" />,
      previsto: "Outubro 2025",
      percentConcluido: 15,
      recursos: [
        "Dashboard de alunos",
        "Ferramentas de feedback avançadas",
        "Criação de exercícios personalizados",
        "Análise de progresso em grupo"
      ]
    },
    {
      id: 6,
      titulo: "Geração de Slides Automática",
      descricao: "Com base no seu roteiro de discurso, nossa ferramenta criará automaticamente slides profissionais que destacam os pontos principais da sua apresentação.",
      icon: <Zap className="h-12 w-12 text-blue-500" />,
      previsto: "Dezembro 2025",
      percentConcluido: 10,
      recursos: [
        "Múltiplos estilos de design",
        "Extração inteligente de tópicos",
        "Sugestão de imagens relevantes",
        "Adaptação para diferentes contextos"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header com navegação */}
      <header className="bg-white shadow-sm">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center text-blue-500 hover:text-blue-700">
                <ArrowLeft className="mr-2" />
                <span className="font-medium">Voltar para Home</span>
              </Link>
            </div>
            <h1 className="text-2xl font-bold text-gray-800">FlowStruct</h1>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-blue-500 text-white py-12 sm:py-16">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Recursos em Desenvolvimento</h2>
          <p className="text-lg sm:text-xl max-w-3xl mx-auto">
            Conheça as inovações que estamos preparando para tornar sua experiência com FlowStruct ainda melhor.
          </p>
        </div>
      </section>

      {/* Roadmap Timeline */}
      <section className="py-12 sm:py-16">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-8">
            <Calendar className="text-blue-500 mr-2" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Nosso Roadmap</h2>
          </div>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200"></div>
            
            {/* Timeline items */}
            <div className="space-y-12">
              {emDesenvolvimentoData.map((item, index) => (
                <div key={item.id} className="relative">
                  {/* Date indicator on timeline */}
                  <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 -mt-2">
                    <div className="h-8 w-8 rounded-full bg-blue-500 text-white flex items-center justify-center">
                      {item.id}
                    </div>
                  </div>
                  
                  {/* Content card - alternating sides */}
                  <div className={`md:w-5/12 ${index % 2 === 0 ? 'md:ml-auto' : ''}`}>
                    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                      {/* Header with Icon */}
                      <div className="flex items-start mb-4">
                        <div className="mr-4">
                          {item.icon}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">{item.titulo}</h3>
                          <p className="text-green-500 font-medium mt-1">Previsto: {item.previsto}</p>
                        </div>
                      </div>
                      
                      {/* Progress bar */}
                      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
                        <div 
                          className="bg-blue-500 h-2.5 rounded-full" 
                          style={{ width: `${item.percentConcluido}%` }}
                        ></div>
                      </div>
                      
                      <p className="text-gray-600 mb-4">{item.descricao}</p>
                      
                      {/* Features list */}
                      <div className="mt-4">
                        <h4 className="font-semibold text-gray-800 mb-2">Principais recursos:</h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {item.recursos.map((recurso, idx) => (
                            <li key={idx} className="flex items-start">
                              <Code className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-600">{recurso}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {/* Interest button */}
                      <button className="mt-6 w-full bg-blue-50 hover:bg-blue-100 text-blue-600 font-medium py-2 px-4 rounded-lg transition duration-200">
                        Quero ser notificado quando lançar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Newsletter Section */}
      <section className="py-12 sm:py-16 bg-blue-50">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Fique por dentro das novidades</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Inscreva-se em nossa newsletter para receber atualizações sobre o lançamento de novos recursos.
          </p>
          
          <div className="max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Seu melhor e-mail" 
                className="flex-grow py-3 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
              <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-lg transition duration-200">
                Inscrever
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-3">
              Respeitamos sua privacidade. Você pode cancelar a inscrição a qualquer momento.
            </p>
          </div>
        </div>
      </section>

      {/* Feedback Section */}
      <section className="py-12 sm:py-16">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Sugira um Recurso</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Tem uma ideia para um novo recurso? Queremos ouvir sua sugestão!
          </p>
          
          <Link 
            href="/sugerir-recurso" 
            className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition duration-200"
          >
            Enviar Sugestão
          </Link>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} FlowStruct. Todos os direitos reservados.
          </p>
          <div className="mt-4">
            <Link href="/" className="text-gray-400 hover:text-white mx-3">Home</Link>
            <Link href="/about" className="text-gray-400 hover:text-white mx-3">Sobre</Link>
            <Link href="/terms" className="text-gray-400 hover:text-white mx-3">Termos</Link>
            <Link href="/privacy" className="text-gray-400 hover:text-white mx-3">Privacidade</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}