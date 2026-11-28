import type { AppProps } from 'next/app';
import Header from '../components/Header';
import '../styles/globals.css';
import Footer from '@/components/Footer';
import { useRouter } from 'next/router';

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  if (['/preparar', '/', '/meus-discursos'].includes(router.pathname)) return <Component key={router.asPath.split('#')[0]} {...pageProps} />;
  return (
    <div>
      <Header />
      <main className="w-full px-0 p-16 pb-0">
        <Component {...pageProps} />
      </main>
      <Footer />
    </div>
  );
}

export default MyApp;
