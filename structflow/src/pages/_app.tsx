import type { AppProps } from 'next/app';
import Header from '../components/Header';
import '../styles/globals.css';
import Footer from '@/components/Footer';
import { AuthProvider } from '@/contexts/AuthContext';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div >
      <AuthProvider>
      <Header />
      <main className="w-full px-0 p-16 pb-0">
      <Component {...pageProps} />
      </main>
      <Footer />
      </AuthProvider>
    </div>
  );
}

export default MyApp;