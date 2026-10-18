import Link from 'next/link';
import CustomHead from '@/components/CustomHead';

export default function IntroducaoAutoavaliacao() {
  return (
    <>
      <CustomHead pageTitle="Introdução à Autoavaliação" />
      
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-blue-600 text-white py-16">
          <div className="w-full px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Autoavaliação de Liderança Cristã
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Uma jornada de reflexão inspirada no exemplo de Jesus Cristo
            </p>
          </div>
        </section>

        {/* Conteúdo de Introdução */}
        <section className="py-16 px-4 max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-blue-500 mb-8">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">Sobre Esta Ferramenta</h2>
            
            <div className="space-y-6 text-gray-700">
              <p>
                Esta autoavaliação foi desenvolvida com base nos princípios ensinados no curso <strong>&quot;Family Leadership & Resource Management&quot;</strong> da Brigham Young University-Idaho (BYU-Idaho).
              </p>
              
              <p>
                Nosso objetivo é ajudá-lo a refletir sobre suas habilidades de liderança à luz do exemplo perfeito de <strong>Jesus Cristo</strong>, o maior líder de todos os tempos.
              </p>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <blockquote className="italic">
                &quot;A liderança do Salvador foi altruísta. Ele colocou a si mesmo e suas próprias necessidades em segundo plano e serviu aos outros além do dever, incansavelmente, amorosamente e eficazmente.&quot; —{' '}
                <Link 
          href="https://www.churchofjesuschrist.org/study/ensign/1979/08/jesus-the-perfect-leader?lang=eng" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-blue-600 hover:underline"
        >
          Spencer W. Kimball
        </Link>
                </blockquote>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-green-500 mb-8">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">Como Funciona</h2>
            
            <ul className="space-y-4 list-disc pl-5 text-gray-700">
              <li>Avalie <strong>8 áreas-chave</strong> de liderança cristã</li>
              <li>Responda usando uma escala de 4 pontos (Nunca à Sempre)</li>
              <li>Receba um <strong>feedback personalizado</strong> com sua porcentagem por habilidade</li>
              <li>Identifique pontos fortes e áreas para crescimento</li>
              <li>Leva aproximadamente 15-20 minutos para completar</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-purple-500">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">Áreas Avaliadas</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "1. Liderar como o Salvador",
                "2. Seguir o Espírito",
                "3. Criar uma Visão",
                "4. Usar Conselhos",
                "5. Fortalecer os Outros",
                "6. Organizar Recursos",
                "7. Implementar Planos",
                "8. Ser Responsável"
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <span className="bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    {index + 1}
                  </span>
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="pb-16 px-4 text-center">
          <h3 className="text-2xl font-semibold mb-6 text-gray-800">Pronto para começar sua jornada?</h3>
          <Link 
            href="/autoAvaliacao-lideranca" 
            className="inline-block bg-green-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-600 transition duration-200"
          >
            Iniciar Autoavaliação
          </Link>
          
          <p className="mt-4 text-gray-600">
            Todas as respostas são confidenciais e serão usadas apenas para seu crescimento pessoal.
          </p>
        </section>
      </div>
    </>
  );
}
