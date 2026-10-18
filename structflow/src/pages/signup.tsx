import { useState } from 'react';
import Link from 'next/link';
import { FaUser, FaEnvelope } from 'react-icons/fa';
import { useRouter } from 'next/router';
import { useAuth } from '@/contexts/AuthContext'; // Importar useAuth
import CustomHead from '@/components/CustomHead';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [, setMessage] = useState('');
  const [error, setError] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const router = useRouter();
  const { signUp } = useAuth(); // Usar o AuthContext

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!termsAccepted) {
      setError('Você precisa aceitar os termos de uso');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    try {
      await signUp(email, name);
      // Redireciona para a página de Boas vindas com um parâmetro de sucesso
      router.push(`/welcome?registered=true&email=${encodeURIComponent(email)}`);
    } catch (error) {
      setError('Erro ao criar conta. Verifique seu email e tente novamente.');
      console.error('Erro de registro:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    // O resto do JSX permanece igual ao seu código anterior
    // Apenas certifique-se de que o form usa handleRegister
    <>
      <CustomHead pageTitle='Cadastro'/>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-white pt-16">
        <div className="container mx-auto px-4 py-10 flex flex-col items-center">
          <div className="w-full max-w-lg">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Crie sua conta</h1>
              <p className="text-gray-600">Comece com um link mágico no seu email</p>
            </div>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded">
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
              <form onSubmit={handleRegister} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Nome
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaUser className="text-gray-400" />
                    </div>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Seu nome completo"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaEnvelope className="text-gray-400" />
                    </div>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input
                      id="terms"
                      name="terms"
                      type="checkbox"
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="terms" className="text-gray-600">
                      Eu aceito os{' '}
                      <Link href="/terms" className="text-blue-600 hover:text-blue-800">
                        Termos de Uso
                      </Link>{' '}
                      e{' '}
                      <Link href="/privacy" className="text-blue-600 hover:text-blue-800">
                        Política de Privacidade
                      </Link>
                    </label>
                  </div>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg transition duration-300 flex justify-center items-center ${
                      loading ? 'opacity-70 cursor-not-allowed' : ''
                    }`}
                  >
                    {loading ? (
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : 'Criar Conta'}
                  </button>
                </div>
              </form>
            </div>

            <div className="text-center">
              <p className="text-gray-600">
                Já tem uma conta?{' '}
                <Link href="/signin" className="font-medium text-blue-600 hover:text-blue-800">
                  Faça login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
