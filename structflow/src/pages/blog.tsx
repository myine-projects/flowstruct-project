import CustomHead from '@/components/CustomHead';

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "5 Dicas para uma Introdução Impactante",
      date: "10 de março, 2025",
      excerpt: "Aprenda como capturar a atenção do seu público desde o primeiro parágrafo.",
      content: `
        1. **Comece com uma pergunta**: Pergunte algo que intrigue o público, como "Você já se perguntou o que realmente significa ter fé?"
        2. **Use uma citação**: Uma frase poderosa pode definir o tom do discurso.
        3. **Conecte-se emocionalmente**: Compartilhe uma breve história pessoal.
        4. **Apresente o tema**: Diga claramente sobre o que você vai falar.
        5. **Crie expectativa**: Finalize a introdução com uma promessa do que o público vai aprender.
      `,
    },
    {
      id: 2,
      title: "Como Usar Histórias Pessoais no seu Discurso",
      date: "15 de março, 2025",
      excerpt: "Histórias pessoais tornam seu discurso mais humano e envolvente.",
      content: `
        - **Escolha uma história relevante**: Certifique-se de que ela se conecta ao tema.
        - **Seja breve e direto**: Não divague; foque no ponto principal.
        - **Mostre emoção**: Deixe o público sentir o que você sentiu.
        - **Conecte ao público**: Use a história para ensinar uma lição universal.
      `,
    },
  ];

  return (
    <>
      <CustomHead pageTitle="Blog" />
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="w-full px-4">
          <h1 className="text-4xl font-bold text-gray-800 text-center mb-12">Blog</h1>
          <div className="grid md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <div key={post.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-200">
                <p className="text-sm text-blue-500 mb-2">{post.date}</p>
                <h2 className="text-2xl font-semibold mb-2">{post.title}</h2>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <div className="prose text-gray-600 whitespace-pre-line">{post.content}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

