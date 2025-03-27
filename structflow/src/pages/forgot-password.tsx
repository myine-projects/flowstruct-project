import { useState } from 'react';
import Link from 'next/link';
import { FaEnvelope, FaArrowLeft } from 'react-icons/fa';
import { useRouter } from 'next/router';
import supabase from '@/lib/supabaseClient';
import CustomHead from '@/components/CustomHead';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleResetPassword = async (e) => {
    e.preventDefault();
    
    if (!email) {
      setError('Por favor, informe seu email');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Enviar email de recuperação com o token
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      
      if (error) throw error;
      
      setSuccess(true);
      
      // Redirecionar para a página de reset com o email preenchido
      setTimeout(() => {
        router.push({
          pathname: '/reset-password',
          query: { email }
        });
      }, 3000);
    } catch (error) {
      setError('Erro ao enviar email de recuperação. Verifique se o email está correto.');
      console.error('Erro na recuperação de senha:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <CustomHead pageTitle='Recuperar Senha'/>
      
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-white pt-16">
        <div className="container mx-auto px-4 py-10 flex flex-col items-center">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Recuperar Senha</h1>
              <p className="text-gray-600">Enviaremos um código para redefinir sua senha</p>
            </div>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded">
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            {success ? (
              <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
                <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded">
                  <p className="text-green-700">
                    Código de recuperação enviado! Verifique sua caixa de entrada e pasta de spam.
                  </p>
                  <p className="text-green-700 mt-2">
                    Você será redirecionado para a página de redefinição de senha em instantes...
                  </p>
                </div>
                <div className="text-center">
                  <button 
                    onClick={() => router.push({
                      pathname: '/reset-password',
                      query: { email }
                    })}
                    className="inline-flex items-center text-blue-600 hover:text-blue-800"
                  >
                    Ir para página de redefinição agora
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
                <form onSubmit={handleResetPassword} className="space-y-5">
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
                      ) : 'Enviar Código de Recuperação'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="text-center">
              <p className="text-gray-600">
                Lembrou sua senha?{' '}
                <Link href="/login" className="font-medium text-blue-600 hover:text-blue-800">
                  Voltar ao login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}