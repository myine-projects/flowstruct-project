import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import CustomHead from '@/components/CustomHead';
import supabase from '@/lib/supabaseClient';
import Link from 'next/link';

export default function Auth() {
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();
  const { email } = router.query; // Pega o email da URL

  useEffect(() => {
    if (!email) {
      router.push('/signin'); // Redireciona se o email não estiver presente
    } else {
        setMessage(`Token enviado para ${email}! Verifique sua caixa de entrada (e spam).`);
      }
    }, [email, router]);
  const handleTokenSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let error;
    // Tenta verificar como 'magiclink' primeiro
    ({ error } = await supabase.auth.verifyOtp({
      email: email as string,
      token,
      type: 'magiclink'
    }));

    if (error) {
      // Se falhar, tenta como 'signup'
      ({ error } = await supabase.auth.verifyOtp({
        email: email as string,
        token,
        type: 'signup'
      }));
    }

      if (error) throw error;

      // Aguarda a sessão ser atualizada
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      router.push('/dashboard');
    } else {
      throw new Error('Sessão não encontrada após autenticação');
    }

    } catch (error) {
      setError('Token inválido ou expirado. Tente novamente.');
      console.error('Erro ao verificar token:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <CustomHead pageTitle="Autenticação" />
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-white pt-16">
        <div className="container mx-auto px-4 py-16 flex flex-col items-center">
          <div className="w-full max-w-md">
            <div className="text-center mb-10">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Insira seu Token</h1>
              <p className="text-gray-600">Verifique seu email e cole o token recebido</p>
            </div>
            {message && (
              <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded">
                <p className="text-green-700 text-sm">{message}</p>
              </div>
            )}
            
            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded">
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            <div className="bg-white rounded-lg shadow-lg p-8">
              <form onSubmit={handleTokenSubmit} className="space-y-6">
                <div>
                  <label htmlFor="token" className="block text-sm font-medium text-gray-700 mb-1">
                    Token
                  </label>
                  <input
                    id="token"
                    name="token"
                    type="text"
                    required
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Cole o token aqui"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={loading || !email}
                    className={`w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg transition duration-300 flex justify-center items-center ${loading || !email ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {loading ? (
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : 'Verificar Token'}
                  </button>
                </div>
              </form>
            </div>

            <div className="text-center mt-6">
              <p className="text-gray-600">
                Não recebeu o token?{' '}
                <Link href="/signin" className="font-medium text-blue-600 hover:text-blue-800">
                  Solicite novamente
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
