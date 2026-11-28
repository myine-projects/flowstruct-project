import Link from 'next/link';
import CustomHead from '@/components/CustomHead';

export default function Examples() {
  const examplesData = [
    {
      id: 1,
      title: "Discurso sobre Gratidão",
      type: "Discurso",
      excerpt: "Neste discurso, exploramos como a gratidão pode transformar nossa perspectiva diária.",
      content: {
        introduction: "A gratidão é uma força poderosa que nos conecta ao que realmente importa. Hoje, vamos falar sobre: 1) O que a Bíblia diz sobre gratidão, 2) Como praticá-la no dia a dia, e 3) O impacto dela em nossas vidas.",
        development: [
          {
            topicTitle: "O que a Bíblia diz",
            topicContent: "Em 1 Tessalonicenses 5:18, lemos: 'Em tudo dai graças'. Isso nos ensina a encontrar motivos para agradecer, mesmo em dificuldades.",
            annotation: "Aqui, usamos uma escritura para fundamentar o tema e engajar o público religioso."
          },
          {
            topicTitle: "Prática diária",
            topicContent: "Um exemplo simples é manter um diário de gratidão. Certa vez, comecei a anotar três coisas pelas quais sou grato diariamente, e isso mudou minha perspectiva.",
            annotation: "Incluir uma experiência pessoal torna o discurso mais humano e relatable."
          }
        ],
        conclusion: "Que possamos viver com gratidão, transformando nossas vidas e as de quem nos cerca.",
      },
    },
    {
      id: 2,
      title: "Redação sobre Sustentabilidade",
      type: "Redação",
      excerpt: "Uma redação modelo para o ENEM, com introdução, argumentos e conclusão bem estruturados.",
      content: {
        introduction: "A sustentabilidade é um dos maiores desafios do século XXI. Este texto abordará a importância da reciclagem e os desafios da implementação em larga escala.",
        development: [
          {
            topicTitle: "Importância da reciclagem",
            topicContent: "A reciclagem reduz o desperdício e preserva recursos naturais. Segundo o IBGE, apenas 3% do lixo no Brasil é reciclado.",
            annotation: "Usar dados estatísticos fortalece o argumento e dá credibilidade."
          },
          {
            topicTitle: "Desafios",
            topicContent: "Falta de infraestrutura e conscientização são barreiras. Um exemplo é a ausência de coleta seletiva em muitas cidades pequenas.",
            annotation: "Apontar problemas e exemplos práticos ajuda a contextualizar o tema."
          }
        ],
        conclusion: "Portanto, é essencial investir em educação ambiental e políticas públicas para um futuro mais sustentável.",
      },
    },
  ];

  return (
    <>
      <CustomHead pageTitle="Exemplos Práticos" />
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="w-full px-4">
          <h1 className="text-4xl font-bold text-gray-800 text-center mb-12">Exemplos Práticos</h1>
          <div className="grid md:grid-cols-2 gap-8">
            {examplesData.map((example) => (
              <div key={example.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-200">
                <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full mb-4">
                  {example.type}
                </span>
                <h2 className="text-2xl font-semibold mb-2">{example.title}</h2>
                <p className="text-gray-600 mb-4">{example.excerpt}</p>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium text-gray-800">Introdução</h3>
                    <p className="text-gray-600">{example.content.introduction}</p>
                  </div>
                  {example.content.development.map((section, index) => (
                    <div key={index} className="border-l-4 border-blue-500 pl-4">
                      <h3 className="text-lg font-medium text-gray-800">{section.topicTitle}</h3>
                      <p className="text-gray-600">{section.topicContent}</p>
                      <p className="text-sm text-gray-500 italic mt-2">{section.annotation}</p>
                    </div>
                  ))}
                  <div>
                    <h3 className="text-lg font-medium text-gray-800">Conclusão</h3>
                    <p className="text-gray-600">{example.content.conclusion}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/preparar"className="bg-green-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-600 transition duration-200">
              Crie seu Próprio Texto
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
