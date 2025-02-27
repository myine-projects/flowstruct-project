import Head from 'next/head';

interface CustomHeadProps {
  pageTitle: string;
}

const CustomHead = ({ pageTitle }: CustomHeadProps) => {
  return (
    <Head>
      <title>{`StructFlow | ${pageTitle}`}</title>
      <meta name="description" content={`Página de ${pageTitle} do StructFlow`} />
      {/* Você pode adicionar outras tags de meta informações aqui */}
    </Head>
  );
};

export default CustomHead;
