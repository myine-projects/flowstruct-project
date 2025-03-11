import type { AppProps } from 'next/app';
import Header from '../components/Header';
import '../styles/globals.css';
import Footer from '@/components/Footer';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div >
      <Header />
      <main className="w-full px-0 p-16 pb-0">
      <Component {...pageProps} />
      </main>
      <Footer />
    </div>
  );
}

export default MyApp;