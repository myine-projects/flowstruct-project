import CustomHead from '@/components/CustomHead';
import Link from 'next/link';

export default function Guide() {
  return (
    <>
    <CustomHead pageTitle="Guia Discurso Inspirador" />
    
    {/* Conteúdo do Guia */}
    <div className="bg-gray-100 min-h-screen p-8" style={{ fontFamily: 'Arial, sans-serif' }}>
      <div className=" bg-white p-8 rounded-lg shadow-md">
        {/* Título Principal */}
        <h1 className="text-4xl font-bold text-blue-600 mb-6 text-center" style={{ fontSize: '18pt' }}>
          Guia Prático para Criar um Discurso Inspirador
        </h1>

        {/* Introdução ao Guia */}
        <section className="mb-8">
          <p className="text-gray-700 leading-relaxed mb-4" style={{ fontSize: '14pt' }}>
          Muitas vezes, discursos não atingem seu potencial máximo porque são desorganizados ou carecem de um fio condutor claro. Um discurso bem estruturado facilita a compreensão, potencializa sua capacidade de inspirar e fortalece sua conexão com a audiência.
          </p>
          <p className="text-gray-700 leading-relaxed" style={{ fontSize: '14pt' }}>
          Quando um discurso segue uma estrutura lógica e bem definida, ele se torna mais envolvente e impactante. Além disso, ao fundamentar seu discurso em princípios espirituais e no testemunho pessoal, o orador pode fortalecer a fé daqueles que o ouvem. Este guia apresenta um método passo a passo para desenvolver um discurso eficaz, garantindo que sua mensagem seja clara, cativante e edificante.
          </p>
        </section>

        {/* Seção 1: Escolha um Título */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-black mb-4" style={{ fontSize: '14pt' }}>
            1. Escolha um Título
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4" style={{ fontSize: '12pt' }}>
          O título é um dos primeiros elementos que chamam a atenção da audiência. Ele deve refletir a essência do discurso e despertar interesse imediato.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-700 mb-2">Dicas:</h3>
            <ul className="list-disc list-inside text-gray-700" style={{ fontSize: '12pt' }}>
              <li>Um bom título desperta curiosidade e antecipa a mensagem central.</li>
              <li>Escolha palavras que transmitam emoção e relevância.</li>  
              <li>Sempre que possível, relacione o título com um princípio espiritual ou uma escritura.</li> 
            </ul>
            <h3 className="text-lg font-semibold text-blue-700 mt-4 mb-2">Exemplo:</h3>
            <p className="text-gray-700 italic leading-relaxed" style={{ fontSize: '12pt' }}>
            &quot;Como a oração pode transformar nossas vidas?&quot;
            </p>
          </div>
        </section>

        {/* Seção 2: Introdução */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-black mb-4" style={{ fontSize: '14pt' }}>
            2. Introdução
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4" style={{ fontSize: '12pt' }}>
          Os primeiros minutos de um discurso são essenciais para estabelecer uma conexão com a audiência. Uma introdução envolvente define o tom da apresentação e mantém o público atento.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-700 mb-2">Estrutura sugerida:</h3>
            <ol className="list-decimal list-inside text-gray-700" style={{ fontSize: '12pt' }}>
              <li>Inclua uma escritura ou citação de um líder religioso para reforçar a importância do tema.</li>
              <li>Apresente o tema com uma abordagem instigante, destacando seu impacto na vida cotidiana.</li>
              <li>Liste os tópicos que serão abordados.</li>
            </ol>
            <h3 className="text-lg font-semibold text-blue-700 mt-4 mb-2">Exemplo:</h3>
            <p className="text-gray-700 italic leading-relaxed" style={{ fontSize: '12pt' }}>
            &quot;As escrituras ensinam &apos;orai sem cessar&apos; (1 Tessalonicenses 5:17), mostrando que a oração deve ser parte constante de nossa vida. Mas como podemos aplicar esse princípio de forma prática? A oração nos fortalece espiritualmente, traz paz em momentos de dificuldade e nos ajuda a sentir a orientação divina. Hoje, vamos refletir sobre esses aspectos e como torná-los parte essencial do nosso dia a dia.&quot;
            </p>
          </div>
        </section>

        {/* Seção 3: Desenvolvimento */}
<section className="mb-8">
  <h2 className="text-2xl font-semibold text-black mb-4" style={{ fontSize: '14pt' }}>
    3. Desenvolvimento
  </h2>
  <p className="text-gray-700 leading-relaxed mb-4" style={{ fontSize: '12pt' }}>
  O desenvolvimento é a parte central do discurso, onde os argumentos são construídos de forma lógica e progressiva. Para um discurso religioso, é essencial que cada ponto seja fundamentado nas escrituras e no testemunho pessoal.
  </p>

  {/* Dica de Tempo */}
  <div className="bg-gray-50 p-4 rounded-lg mb-6">
    <h3 className="text-lg font-semibold text-blue-700 mb-2">â° Dica de Tempo</h3>
    <p className="text-gray-700 leading-relaxed" style={{ fontSize: '12pt' }}>
      A quantidade de tópicos depende do tempo disponível. Veja as sugestões:
    </p>
    <ul className="list-disc list-inside text-gray-700" style={{ fontSize: '12pt' }}>
      <li><strong>5 minutos:</strong> 1 tópico.</li>
      <li><strong>10 minutos:</strong> 2-3 tópicos.</li>
      <li><strong>15 minutos:</strong> 3-4 tópicos.</li>
    </ul>
  </div>

  {/* Estrutura de Cada Tópico */}
  <div className="bg-gray-50 p-4 rounded-lg">
    <h3 className="text-lg font-semibold text-blue-700 mb-2">Estrutura de Cada Tópico:</h3>

    {/* Título do Tópico */}
    <div className="mb-6">
      <h4 className="text-lg font-semibold text-black mb-2">ðŸ“Œ Título do Tópico</h4>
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
        <strong>Exemplo:</strong> &quot;A oração fortalece nossa fé e nos aproxima de Deus.&quot;
      </p>
    </div>

    {/* Introdução ao Tópico */}
    <div className="mb-6">
      <h4 className="text-lg font-semibold text-black mb-2">ðŸ“ Introdução ao Tópico</h4>
      <p className="text-gray-700 leading-relaxed mb-2" style={{ fontSize: '12pt' }}>
        <strong>Objetivo:</strong> Introduza a ideia central de maneira clara e objetiva.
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
        <strong>Exemplo:</strong> &quot;Muitas vezes, buscamos fortalecer nossa fé, mas encontramos dificuldades para sentir uma conexão mais profunda com Deus. A oração tem um papel fundamental nesse processo, pois nos permite abrir nosso coração ao Senhor e sentir Sua presença em nossa vida diária.&quot;
      </p>
    </div>

    {/* Parte 1: Escritura ou Base Doutrinária */}
    <div className="mb-6">
      <h4 className="text-lg font-semibold text-black mb-2">ðŸ“– Escritura ou Base Doutrinária</h4>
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
        <strong>Exemplo:</strong> &quot;&apos;Chegai-vos a Deus, e ele se chegará a vós&apos; (Tiago 4:8). Essa escritura nos ensina que, ao buscarmos a Deus por meio da oração e da fé, Ele se aproxima de nós e nos fortalece em nossa jornada aqui na mortalidade.&quot;
      </p>
    </div>

    {/* Parte 2: Citação de Líderes da Igreja */}
    <div className="mb-6">
      <h4 className="text-lg font-semibold text-black mb-2">ðŸ—£ï¸ Citação de Líderes da Igreja</h4>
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
        <strong>Exemplo:</strong> &quot;O Presidente Russell M. Nelson ensinou: &apos;A oração é o passaporte para a paz espiritual. É a chave que abre a porta Ã  revelação e ao conhecimento.&apos; Isso reforça a ideia de que a oração não apenas nos conecta a Deus, mas também nos traz clareza e paz em meio Ã s dificuldades.&quot;
      </p>
    </div>

    {/* Parte 3: Experiência Pessoal ou Exemplo Prático */}
    <div className="mb-6">
      <h4 className="text-lg font-semibold text-black mb-2">ðŸ’¡ Experiência Pessoal ou Exemplo Prático</h4>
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
        <strong>Exemplo:</strong> &quot;Lembro-me de um momento em que enfrentei um grande desafio. Em meio Ã  incerteza, decidi orar todos os dias com mais sinceridade. Aos poucos, percebi que minha fé se fortalecia e que minha confiança em Deus aumentava, mesmo sem respostas imediatas. A paz que senti foi um testemunho de que Ele estava comigo.&quot;
      </p>
    </div>

    {/* Parte 4: Desfecho do Tópico */}
    <div className="mb-6">
      <h4 className="text-lg font-semibold text-black mb-2">ðŸŽ¯ Desfecho do Tópico</h4>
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
        <strong>Exemplo:</strong> &quot;Se desejamos fortalecer nossa fé, precisamos nos aproximar de Deus por meio da oração. Quando nos dedicamos Ã  oração constante, experimentamos uma conexão mais profunda com Deus, sentindo Sua presença em cada aspecto de nossas vidas.&quot;
      </p>
    </div>
  </div>
</section>
        {/* Seção 4: Conclusão com Bênção */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-black mb-4" style={{ fontSize: '14pt' }}>
            4. Conclusão do Discurso
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4" style={{ fontSize: '12pt' }}>
            A conclusão é o momento de reforçar a mensagem principal e encerrar o discurso.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-700 mb-2">Estrutura sugerida:</h3>
            <ol className="list-decimal list-inside text-gray-700" style={{ fontSize: '12pt' }}>
              <li>Reforce os pontos principais do discurso.</li>
              <li>Compartilhe uma reflexão ou testemunho pessoal sobre como aquele princípio impactou sua vida.</li>
              <li>Encerre com uma mensagem de bênção e paz, em nome de Jesus Cristo.</li>
            </ol>
            <h3 className="text-lg font-semibold text-blue-700 mt-4 mb-2">Exemplo:</h3>
            <p className="text-gray-700 italic leading-relaxed" style={{ fontSize: '12pt' }}>
            &quot;Ao longo deste discurso, vimos como a oração fortalece nossa fé, nos traz paz e nos aproxima de Deus. Testifico que quando buscamos ao Senhor com sinceridade, Ele nos responde de formas que nem sempre esperamos, mas que sempre nos fortalecem. Que o Senhor nos fortaleça para vivermos com fé e confiança. Em nome de Jesus Cristo, amém.&quot;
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
              <li><strong>Tempo:</strong> Ajuste o discurso ao tempo disponível (geralmente 5-15 minutos), e seja objetivo para manter o interesse da audiência.</li>
              <li><strong>Prática:</strong> Pratique o discurso antes de apresentá-lo para garantir fluidez e confiança.</li>
              <li><strong>Citações e escrituras:</strong> Sempre que possível, reforce seus argumentos com palavras das escrituras ou dos líderes da igreja.</li>
              <li><strong>Testemunho Pessoal:</strong> Compartilhe experiências pessoais sinceras para fortalecer a conexão com a audiência. Seu testemunho pessoal pode tocar a audiência de maneira profunda.</li>

            </ul>
          </div>
        </section>

        {/* Botões de Ação */}
        <div className="flex flex-col gap-4 md:flex-row md:justify-center mt-8">
          <Link
            href="/preparar"
            className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors text-center"
          >
            Criar Meu Discurso
          </Link>

          {/* Botão para visualizar o PDF */}
  <Link
    href="/pdf/ExemploDiscursoStruct.pdf" 
    target="_blank" 
    rel="noopener noreferrer"
    className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center"
  >
    Visualizar Exemplo
  </Link>
        </div>
      </div>
    </div>
    </>
  );
}
