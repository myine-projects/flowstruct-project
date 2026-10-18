import { useEffect } from 'react';
import Head from 'next/head';
import Script from 'next/script';

interface CustomHeadProps {
  pageTitle: string;
}

const CustomHead = ({ pageTitle }: CustomHeadProps) => {
  useEffect(() => {
    // Procurando a tag <noscript> com o id específico e removendo-a
    const noscriptTag = document.getElementById('__next_css__DO_NOT_USE__');
    if (noscriptTag) {
      noscriptTag.remove();
    }
    const noscriptTags = document.querySelectorAll('noscript[data-n-css]');
    noscriptTags.forEach((tag) => tag.remove());
    const adSenseScript = document.querySelectorAll('script[src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2369344629691914"]');
  adSenseScript.forEach((script) => script.remove());
  }, []); // O efeito roda apenas uma vez, após a renderização inicial

  return (
    <>
      <Head>
        <title>{`${pageTitle} | StructFlow`}</title>
        <meta name="description" content={`Página de ${pageTitle} do StructFlow`} />
      </Head>

      <Script
        strategy="afterInteractive"
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2369344629691914"
        crossOrigin="anonymous"
      />
      <Script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2369344629691914"
     crossOrigin="anonymous"/>
    </>
  );
};

export default CustomHead;

