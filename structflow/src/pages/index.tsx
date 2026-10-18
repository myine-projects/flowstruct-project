import Link from 'next/link';
import ContactForm from '@/components/ContactHome';
import SecaoEmDesenvolvimento from '@/components/SecaoEmDesenvolvimento';
import CustomHead from '@/components/CustomHead';
import Image from 'next/image';
 
export default function Home() {
  // Dados de exemplo para as seções
  // const novidadesData = [
  //   {
  //     id: 1,
  //     titulo: "Lançamento da plataforma StructFlow",
  //     data: "15 de fevereiro, 2025",
  //     resumo: "Nossa plataforma está oficialmente no ar! Crie discursos impactantes com nossa nova ferramenta intuitiva.",
  //   },
  //   {
  //     id: 2,
  //     titulo: "Novos modelos de discurso para eventos acadêmicos",
  //     data: "20 de fevereiro, 2025",
  //     resumo: "Adicionamos 5 modelos específicos para apresentações e discursos em ambiente universitário.",
  //   },
  // ];

  const proxLancamentosData = [
    {
      "id": 1,
      "titulo": "Sistema de Login",
      "descricao": "Crie sua conta e tenha acesso personalizado aos seus discursos, com a segurança e praticidade que você precisa.",
      "previsto": "Março 2025"
    },
    {
      "id": 2,
      "titulo": "Salvar e Editar Discursos",
      "descricao": "Armazene seus discursos na nuvem e edite sempre que precisar. Nunca mais perca suas ideias!",
      "previsto": "Abril 2025"
    },
    {
      "id": 3,
      "titulo": "Artigos e Novos Guias",
      "descricao": "Aprenda mais sobre oratória e técnicas de escritas com nossos artigos e guias exclusivos.",
      "previsto": "Maio 2025"
    },
    // {
    //   "id": 4,
    //   "titulo": "Modelo para o ENEM",
    //   "descricao": "Siga uma estrutura otimizada para a redação do ENEM e garanta mais clareza e coesão no seu texto.",
    //   "previsto": "Junho 2025"
    // }
  ];

  // const artigosExternosData = [
  //   {
  //     id: 1,
  //     titulo: "A arte de convencer: técnicas retóricas essenciais",
  //     autor: "Maria Silva",
  //     fonte: "Revista Comunicação Efetiva",
  //     link: "#",
  //   },
  //   {
  //     id: 2,
  //     titulo: "Como superar o medo de falar em público",
  //     autor: "Carlos Mendes",
  //     fonte: "Blog Oratória Moderna",
  //     link: "#",
  //   },
  //  ];

  return (
    <>
    <CustomHead pageTitle="Home" />
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16">
  <div className="w-full px-4 text-center">
    {/* Logo */}
    <div className="flex justify-center mb-6">
      <Image src="/heroLogo.png" alt="StructFlow Logo" className="w-48 h-auto" width={192} height={192}/>  
    </div>

    <h2 className="text-5xl font-bold mb-6">
      Estruture e Aprimore seus Discursos com Facilidade
    </h2>

    <p className="text-xl mb-8 max-w-3xl mx-auto">
    Com o StructFlow, você organiza suas ideias de forma lógica e envolvente. 
    Nossa plataforma ajuda você a criar discursos bem estruturados, facilitando a compreensão, o impacto e a conexão com seu público.
    </p>

    <div className="flex justify-center space-x-4">
  <Link href="/resources" className="bg-white text-blue-500 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition duration-200">
    Recursos
  </Link>
  <Link href="/examples" className="bg-blue-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-600 transition duration-200">
    Ver Exemplos
  </Link>
  <Link href="/create" className="bg-green-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-600 transition duration-200">
    Criar Discurso Agora
  </Link>
</div>
  </div>
</section>

      {/* Novidades Section */}
      {/* <section className="py-16">
        <div className="w-full px-4">
          <div className="flex items-center mb-8">
            <Bell className="text-blue-500 mr-2" />
            <h2 className="text-3xl font-bold text-gray-800">Novidades</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {novidadesData.map((novidade) => (
              <div key={novidade.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-200">
                <p className="text-sm text-blue-500 mb-2">{novidade.data}</p>
                <h3 className="text-xl font-semibold mb-2">{novidade.titulo}</h3>
                <p className="text-gray-600">{novidade.resumo}</p>
                <Link href={`/develop`} className="inline-block mt-4 text-blue-500 hover:text-blue-700">
                  Ler mais →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section> */}
      <SecaoEmDesenvolvimento />

      {/* Próximos Lançamentos Section */}
      <section className="py-16 bg-gray-100">
        <div className="w-full px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">O Que Está Por Vir</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {proxLancamentosData.map((lancamento) => (
              <div key={lancamento.id} className="bg-white p-6 rounded-lg shadow-md border-t-4 border-blue-500">
                <h3 className="text-xl font-semibold mb-2">{lancamento.titulo}</h3>
                <p className="text-gray-600 mb-4">{lancamento.descricao}</p>
                <p className="text-sm font-medium text-green-500">Previsto para: {lancamento.previsto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
  <div className="w-full px-4">
    <h2 className="text-3xl font-bold text-gray-800 mb-8">Dicas no Blog</h2>
    <div className="grid md:grid-cols-2 gap-8">
      <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-200">
        <p className="text-sm text-blue-500 mb-2">10 de março, 2025</p>
        <h3 className="text-xl font-semibold mb-2">5 Dicas para uma Introdução Impactante</h3>
        <p className="text-gray-600">Aprenda como capturar a atenção do seu público desde o primeiro parágrafo.</p>
        <Link href="/blog" className="inline-block mt-4 text-blue-500 hover:text-blue-700">
          Ler mais →
        </Link>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-200">
        <p className="text-sm text-blue-500 mb-2">15 de março, 2025</p>
        <h3 className="text-xl font-semibold mb-2">Como Usar Histórias Pessoais no seu Discurso</h3>
        <p className="text-gray-600">Histórias pessoais tornam seu discurso mais humano e envolvente.</p>
        <Link href="/blog" className="inline-block mt-4 text-blue-500 hover:text-blue-700">
          Ler mais →
        </Link>
      </div>
    </div>
  </div>
</section>
      {/* Artigos Externos Section */}
      {/* <section className="py-16">
        <div className="w-full px-4">
          <div className="flex items-center mb-8">
            <ExternalLink className="text-blue-500 mr-2" />
            <h2 className="text-3xl font-bold text-gray-800">Artigos Recomendados</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {artigosExternosData.map((artigo) => (
              <div key={artigo.id} className="bg-white p-6 rounded-lg shadow-md flex flex-col">
                <h3 className="text-xl font-semibold mb-2">{artigo.titulo}</h3>
                <p className="text-gray-600 mb-2">Por: {artigo.autor}</p>
                <p className="text-sm text-gray-500 mb-4">Fonte: {artigo.fonte}</p>
                <a 
                  href={artigo.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="mt-auto flex items-center text-blue-500 hover:text-blue-700"
                >
                  Ler artigo completo
                  <ExternalLink className="ml-1 h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/develop" className="text-blue-500 hover:text-blue-700 font-medium">
              Ver todos os artigos recomendados →
            </Link>
          </div>
        </div>
      </section> */}

      {/* Contate-nos Section */}
      <ContactForm />
    </div>
    </>
  );
}
