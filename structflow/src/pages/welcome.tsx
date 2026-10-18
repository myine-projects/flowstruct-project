import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
import CustomHead from '@/components/CustomHead';
import { useRouter } from 'next/router';

export default function Welcome() {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const [registered, setRegistered] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const { email } = router.query; // Pega o email da query

  useEffect(() => {
    if (router.query.registered === 'true') {
      setRegistered(true);
    }

    if (registered && !user && !loading) {
      // Inicia o contador para redirecionamento automático
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            router.push(`/auth?email=${encodeURIComponent(email as string)}`);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer); // Limpa o timer ao desmontar
    }

    if (user && !loading) {
      setRegistered(false); // Usuário autenticado, exibe mensagem padrão
    }
  }, [user, loading, router, registered, email]);

return (
    <>
      <CustomHead pageTitle="Bem-vindo" />
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-white pt-16">
        <div className="container mx-auto px-4 py-16 flex flex-col items-center">
          <div className="w-full max-w-2xl text-center">
            <div className="mb-8">
              <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-4">
                  {registered ? 'Cadastro Realizado com Sucesso!' : `Bem-vindo ao StructFlow, ${profile?.name || 'Usuário'}!`}
                </h1>

                <p className="text-gray-600 mb-6">
                  {registered
                    ? `Sua conta foi criada! Verifique seu email (${email || 'seu email'}) para pegar o token de confirmação. Você será redirecionado em ${countdown} segundos.`
                    : 'Sua conta foi ativada com sucesso. Estamos felizes em ter você como parte da nossa comunidade!'}
                </p>

                <div className="flex justify-center gap-4">
                  {registered ? (
                    <Link
                    href={`/auth?email=${encodeURIComponent(email as string)}`}
                      className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 flex items-center"
                    >
                      Fazer Login Agora
                      <FaArrowRight className="ml-2" />
                    </Link>
                  ) : (
                    <>
                      <Link
                        href="/"
                        className="px-6 py-3 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition duration-300"
                      >
                        Ir para a Página Inicial
                      </Link>
                      {/* <Link
                        href="/dashboard"
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 flex items-center"
                      >
                        Acessar Dashboard
                        <FaArrowRight className="ml-2" />
                      </Link> */}
                    </>
                  )}
                </div>
              </div>

              {!registered && (
                <div className="text-gray-600">
                  <h2 className="text-xl font-semibold mb-4">Próximos passos</h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                      <div className="text-blue-600 font-bold mb-2">1</div>
                      <h3 className="font-medium mb-2">Complete seu perfil</h3>
                      <p className="text-sm text-gray-500">Adicione suas informações e preferências de escrita</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                      <div className="text-blue-600 font-bold mb-2">2</div>
                      <h3 className="font-medium mb-2">Explore o guia</h3>
                      <p className="text-sm text-gray-500">Conheça as técnicas de escrita e recursos disponíveis</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                      <div className="text-blue-600 font-bold mb-2">3</div>
                      <h3 className="font-medium mb-2">Crie seu primeiro discurso</h3>
                      <p className="text-sm text-gray-500">Comece a praticar com nossa ferramenta de estruturação</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
