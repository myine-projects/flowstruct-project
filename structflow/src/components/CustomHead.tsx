import Head from 'next/head';
import Script from 'next/script';

interface CustomHeadProps {
  pageTitle: string;
}

const CustomHead = ({ pageTitle }: CustomHeadProps) => {
  return (
    <Head>
      <title>{`StructFlow | ${pageTitle}`}</title>
      <meta name="description" content={`Página de ${pageTitle} do StructFlow`} />
      <Script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2369344629691914"
     crossOrigin="anonymous"></Script>
     
      {/* Você pode adicionar outras tags de meta informações aqui */}
    </Head>
  );
};

export default CustomHead;
