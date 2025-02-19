import Link from 'next/link';

export default function Guide() {
  return (
    <div className="bg-gray-100 min-h-screen p-8" style={{ fontFamily: 'Arial, sans-serif' }}>
      <div className="container mx-auto bg-white p-8 rounded-lg shadow-md">
        {/* Título Principal */}
        <h1 className="text-4xl font-bold text-blue-800 mb-6 text-center" style={{ fontSize: '18pt' }}>
          Guia Prático para Criar um Discurso Inspirador
        </h1>

        {/* Introdução ao Guia */}
        <section className="mb-8">
          <p className="text-gray-700 leading-relaxed mb-4" style={{ fontSize: '14pt' }}>
            Criar um discurso pode parecer desafiador, mas com uma estrutura clara e organizada, você pode transmitir sua mensagem de forma impactante e edificante. Este guia foi desenvolvido para ajudá-lo a preparar um discurso inspirador, com uma abordagem que combina organização, conteúdo relevante e espiritualidade.
          </p>
          <p className="text-gray-700 leading-relaxed" style={{ fontSize: '14pt' }}>
            Siga os passos abaixo para criar um discurso que inspire e fortaleça sua audiência.
          </p>
        </section>

        {/* Seção 1: Escolha um Título */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-black mb-4" style={{ fontSize: '14pt' }}>
            1. Escolha um Título
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4" style={{ fontSize: '12pt' }}>
            O título é a porta de entrada do seu discurso. Ele deve ser claro, relevante e refletir o tema central que você deseja abordar.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-700 mb-2">Dicas:</h3>
            <ul className="list-disc list-inside text-gray-700" style={{ fontSize: '12pt' }}>
              <li>Escolha um título que seja fácil de entender e que capture a atenção.</li>
              <li>Pode ser uma pergunta, uma escritura ou uma frase inspiradora.</li>   
            </ul>
            <h3 className="text-lg font-semibold text-blue-700 mt-4 mb-2">Exemplo:</h3>
            <p className="text-gray-700 italic leading-relaxed" style={{ fontSize: '12pt' }}>
              "Como a oração pode transformar nossas vidas"
            </p>
          </div>
        </section>

        {/* Seção 2: Introdução */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-black mb-4" style={{ fontSize: '14pt' }}>
            2. Introdução
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4" style={{ fontSize: '12pt' }}>
            A introdução é o momento de apresentar o tema e preparar a audiência para o que será discutido.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-700 mb-2">Estrutura sugerida:</h3>
            <ol className="list-decimal list-inside text-gray-700" style={{ fontSize: '12pt' }}>
              <li>Saúde a audiência (ex.: <em>"Boa noite, irmãos e irmãs"</em>).</li>
              <li>Apresente o tema e explique por que ele é importante.</li>
              <li>Liste os tópicos que serão abordados.</li>
            </ol>
            <h3 className="text-lg font-semibold text-blue-700 mt-4 mb-2">Exemplo:</h3>
            <p className="text-gray-700 italic leading-relaxed" style={{ fontSize: '12pt' }}>
              "Hoje gostaria de falar sobre como a oração pode transformar nossas vidas. Para isso, abordarei três pontos principais: primeiro, a oração como um meio de comunicação com Deus; segundo, como a oração nos traz paz e direção; e terceiro, como a oração fortalece nossa fé e nos aproxima do Salvador."
            </p>
          </div>
        </section>

        {/* Seção 3: Desenvolvimento */}
<section className="mb-8">
  <h2 className="text-2xl font-semibold text-black mb-4" style={{ fontSize: '14pt' }}>
    3. Desenvolvimento
  </h2>
  <p className="text-gray-700 leading-relaxed mb-4" style={{ fontSize: '12pt' }}>
    O desenvolvimento é o coração do discurso, onde você explora cada tópico em detalhes. Divida essa seção em tópicos claros e bem-estruturados, utilizando escrituras, citações de líderes da Igreja e experiências pessoais.
  </p>

  {/* Dica de Tempo */}
  <div className="bg-gray-50 p-4 rounded-lg mb-6">
    <h3 className="text-lg font-semibold text-blue-700 mb-2">⏰ Dica de Tempo</h3>
    <p className="text-gray-700 leading-relaxed" style={{ fontSize: '12pt' }}>
      A quantidade de tópicos depende do tempo disponível. Veja as sugestões:
    </p>
    <ul className="list-disc list-inside text-gray-700" style={{ fontSize: '12pt' }}>
      <li><strong>5 minutos:</strong> 1 tópico bem desenvolvido.</li>
      <li><strong>10 minutos:</strong> 2 tópicos bem desenvolvidos.</li>
      <li><strong>15 minutos:</strong> 3 tópicos bem desenvolvidos.</li>
    </ul>
  </div>

  {/* Estrutura de Cada Tópico */}
  <div className="bg-gray-50 p-4 rounded-lg">
    <h3 className="text-lg font-semibold text-blue-700 mb-2">Estrutura de Cada Tópico:</h3>

    {/* Título do Tópico */}
    <div className="mb-6">
      <h4 className="text-lg font-semibold text-black mb-2">📌 Título do Tópico</h4>
      <p className="text-gray-700 leading-relaxed mb-2" style={{ fontSize: '12pt' }}>
        <strong>Objetivo:</strong> Definir o foco do tópico de forma clara e direta.
      </p>
      <p className="text-gray-700 leading-relaxed mb-2" style={{ fontSize: '12pt' }}>
        <strong>Como usar:</strong>
      </p>
      <ul className="list-disc list-inside text-gray-700" style={{ fontSize: '12pt' }}>
        <li>Escolha um título curto e descritivo.</li>
        <li>Certifique-se de que ele reflita o conteúdo do tópico.</li>
      </ul>
      <p className="text-gray-700 italic leading-relaxed mt-2" style={{ fontSize: '12pt' }}>
        <strong>Exemplo:</strong> *"A oração como comunicação com Deus"*.
      </p>
    </div>

    {/* Introdução ao Tópico */}
    <div className="mb-6">
      <h4 className="text-lg font-semibold text-black mb-2">📝 Introdução ao Tópico</h4>
      <p className="text-gray-700 leading-relaxed mb-2" style={{ fontSize: '12pt' }}>
        <strong>Objetivo:</strong> Contextualizar o tópico e preparar a audiência para o que será discutido.
      </p>
      <p className="text-gray-700 leading-relaxed mb-2" style={{ fontSize: '12pt' }}>
        <strong>Como usar:</strong>
      </p>
      <ul className="list-disc list-inside text-gray-700" style={{ fontSize: '12pt' }}>
        <li>Apresente brevemente o tema do tópico.</li>
        <li>Explique por que ele é importante.</li>
        <li>Dê uma visão geral do que será abordado.</li>
      </ul>
      <p className="text-gray-700 italic leading-relaxed mt-2" style={{ fontSize: '12pt' }}>
        <strong>Exemplo:</strong> *"Neste tópico, falaremos sobre como a oração nos permite nos comunicar diretamente com Deus. Veremos como essa conexão é essencial para nossa vida espiritual e como ela pode nos guiar em momentos de dificuldade."*
      </p>
    </div>

    {/* Parte 1: Escritura ou Base Doutrinária */}
    <div className="mb-6">
      <h4 className="text-lg font-semibold text-black mb-2">📖 Escritura ou Base Doutrinária</h4>
      <p className="text-gray-700 leading-relaxed mb-2" style={{ fontSize: '12pt' }}>
        <strong>Objetivo:</strong> Estabelecer o fundamento espiritual do tópico.
      </p>
      <p className="text-gray-700 leading-relaxed mb-2" style={{ fontSize: '12pt' }}>
        <strong>Como usar:</strong>
      </p>
      <ul className="list-disc list-inside text-gray-700" style={{ fontSize: '12pt' }}>
        <li>Escolha uma escritura ou princípio doutrinário que sustente o ponto que você deseja abordar.</li>
        <li>Explique brevemente o contexto e o significado da escritura.</li>
        <li>Mostre como ela se aplica ao tema do discurso.</li>
      </ul>
      <p className="text-gray-700 italic leading-relaxed mt-2" style={{ fontSize: '12pt' }}>
        <strong>Exemplo:</strong> *"Em Doutrina e Convênios 65:4, lemos: 'Pois, na verdade, a voz do Senhor se dirige a todos os homens, e não há quem escape; e não há olho que não veja, nem ouvido que não ouça, nem coração que não seja penetrado.' Isso nos ensina que a oração é um meio direto de comunicação com Deus, que está sempre pronto para nos ouvir."*
      </p>
    </div>

    {/* Parte 2: Citação de Líderes da Igreja */}
    <div className="mb-6">
      <h4 className="text-lg font-semibold text-black mb-2">🗣️ Citação de Líderes da Igreja</h4>
      <p className="text-gray-700 leading-relaxed mb-2" style={{ fontSize: '12pt' }}>
        <strong>Objetivo:</strong> Fortalecer o tópico com a voz de profetas e apóstolos.
      </p>
      <p className="text-gray-700 leading-relaxed mb-2" style={{ fontSize: '12pt' }}>
        <strong>Como usar:</strong>
      </p>
      <ul className="list-disc list-inside text-gray-700" style={{ fontSize: '12pt' }}>
        <li>Inclua uma citação relevante de um líder da Igreja que complemente a escritura ou o princípio doutrinário.</li>
        <li>Explique como essa citação se relaciona com o tema.</li>
      </ul>
      <p className="text-gray-700 italic leading-relaxed mt-2" style={{ fontSize: '12pt' }}>
        <strong>Exemplo:</strong> *"O Presidente Russell M. Nelson ensinou: 'A oração é o passaporte para a paz espiritual. É a chave que abre a porta à revelação e ao conhecimento.' Isso reforça a ideia de que a oração não apenas nos conecta a Deus, mas também nos traz clareza e paz em meio às dificuldades."*
      </p>
    </div>

    {/* Parte 3: Experiência Pessoal ou Exemplo Prático */}
    <div className="mb-6">
      <h4 className="text-lg font-semibold text-black mb-2">💡 Experiência Pessoal ou Exemplo Prático</h4>
      <p className="text-gray-700 leading-relaxed mb-2" style={{ fontSize: '12pt' }}>
        <strong>Objetivo:</strong> Mostrar como o princípio se aplica na vida real.
      </p>
      <p className="text-gray-700 leading-relaxed mb-2" style={{ fontSize: '12pt' }}>
        <strong>Como usar:</strong>
      </p>
      <ul className="list-disc list-inside text-gray-700" style={{ fontSize: '12pt' }}>
        <li>Compartilhe uma experiência pessoal ou um exemplo prático que ilustre o tópico.</li>
        <li>Se não tiver uma experiência pessoal, use uma história inspiradora ou um exemplo de outra pessoa.</li>
        <li>Conclua mostrando como essa experiência reforça o princípio discutido.</li>
      </ul>
      <p className="text-gray-700 italic leading-relaxed mt-2" style={{ fontSize: '12pt' }}>
        <strong>Exemplo:</strong> *"Em minha vida, senti o poder da oração quando enfrentei uma decisão importante sobre minha carreira. Orei com fé, pedindo orientação, e senti uma clara impressão de que deveria seguir um caminho específico. Essa experiência me mostrou que Deus realmente ouve e responde às nossas orações, mesmo quando as respostas não são imediatas."*
      </p>
    </div>

    {/* Parte 4: Desfecho do Tópico */}
    <div className="mb-6">
      <h4 className="text-lg font-semibold text-black mb-2">🎯 Desfecho do Tópico</h4>
      <p className="text-gray-700 leading-relaxed mb-2" style={{ fontSize: '12pt' }}>
        <strong>Objetivo:</strong> Concluir o tópico com uma mensagem clara e impactante.
      </p>
      <p className="text-gray-700 leading-relaxed mb-2" style={{ fontSize: '12pt' }}>
        <strong>Como usar:</strong>
      </p>
      <ul className="list-disc list-inside text-gray-700" style={{ fontSize: '12pt' }}>
        <li>Reforce a ideia principal do tópico.</li>
        <li>Faça uma transição suave para o próximo tópico.</li>
      </ul>
      <p className="text-gray-700 italic leading-relaxed mt-2" style={{ fontSize: '12pt' }}>
        <strong>Exemplo:</strong> *"Assim, vemos que a oração não é apenas um ritual, mas uma conversa sincera com um Pai Celestial que nos ama e deseja nos ajudar. Isso nos leva ao próximo ponto: como a oração nos traz paz e direção."*
      </p>
    </div>
  </div>
</section>
        {/* Seção 4: Conclusão com Bênção */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-black mb-4" style={{ fontSize: '14pt' }}>
            4. Conclusão com Bênção
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4" style={{ fontSize: '12pt' }}>
            A conclusão é o momento de reforçar a mensagem principal e encerrar o discurso com uma bênção.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-700 mb-2">Estrutura sugerida:</h3>
            <ol className="list-decimal list-inside text-gray-700" style={{ fontSize: '12pt' }}>
              <li>Reforce os pontos principais do discurso.</li>
              <li>Compartilhe seu testemunho sobre o tema.</li>
              <li>Encerre com uma mensagem de bênção e paz, em nome de Jesus Cristo.</li>
            </ol>
            <h3 className="text-lg font-semibold text-blue-700 mt-4 mb-2">Exemplo:</h3>
            <p className="text-gray-700 italic leading-relaxed" style={{ fontSize: '12pt' }}>
              *"Hoje vimos como a oração nos conecta com Deus, traz paz e direção, e fortalece nossa fé. Convido todos a dedicarem um tempo diário para orar com sinceridade e buscar a orientação do Senhor. Sei que Ele está sempre pronto para nos ouvir e nos abençoar. Que possamos sentir a paz e o amor do Salvador em nossas vidas, e que Ele nos guie em todas as nossas decisões. Digo estas coisas em nome de Jesus Cristo, amém."*
            </p>
          </div>
        </section>

        {/* Dicas Adicionais */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-black mb-4" style={{ fontSize: '14pt' }}>
            Dicas Adicionais
          </h2>
          <div className="bg-gray-50 p-4 rounded-lg">
            <ul className="list-disc list-inside text-gray-700" style={{ fontSize: '12pt' }}>
              <li><strong>Oração e Estudo:</strong> Ore para receber orientação ao escolher o tema e preparar o discurso. Estude as escrituras e os ensinamentos dos profetas modernos.</li>
              <li><strong>Simplicidade:</strong> Mantenha a linguagem clara e acessível, evitando termos complexos ou jargões.</li>
              <li><strong>Tempo:</strong> Ajuste o discurso ao tempo disponível (geralmente 10-15 minutos).</li>
              <li><strong>Prática:</strong> Pratique o discurso antes de apresentá-lo para garantir fluidez e confiança.</li>
            </ul>
          </div>
        </section>

        {/* Botões de Ação */}
        <div className="flex flex-col gap-4 md:flex-row md:justify-center mt-8">
          <Link
            href="/create"
            className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors text-center"
          >
            Criar Meu Discurso
          </Link>

          {/* Botão de Download (Placeholder) */}
          <a
            href="#" // Atualize com o link do PDF posteriormente
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center"
          >
            Baixar Exemplo em PDF
          </a>
        </div>
      </div>
    </div>
  );
}