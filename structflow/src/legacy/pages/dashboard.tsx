import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/contexts/AuthContext';
import CustomHead from '@/components/CustomHead';
import Link from 'next/link';

export default function Dashboard() {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      // Redireciona para login se o usuário não estiver autenticado
      router.push('/signin');
    }
  }, [user, loading, router]);

  const handleSignOut = async () => {
    try {
      await signOut();
      router.push('/');
    } catch (error) {
      console.error('Erro ao deslogar:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white">
        <svg className="animate-spin h-8 w-8 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>
    );
  }

  if (!user) return null; // Evita renderizar antes do redirecionamento

  return (
    <>
      <CustomHead pageTitle="Dashboard" />
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-white pt-16">
        <div className="container mx-auto px-4 py-16 flex flex-col items-center">
          <div className="w-full max-w-4xl">
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-4">
                Bem-vindo ao Dashboard, {user?.user_metadata?.name || 'Usuário'}!
              </h1>
              <p className="text-gray-600 mb-6">
                Aqui você pode gerenciar seus discursos e explorar as ferramentas do StructFlow.
              </p>
              <div className="flex justify-between items-center">
                <Link
                  href="/"
                  className="px-6 py-3 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition duration-300"
                >
                  Voltar para Home
                </Link>
                <button
                  onClick={handleSignOut}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
                >
                  Sair
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">Seus Discursos</h2>
                <p className="text-gray-500">Nenhum discurso criado ainda. Comece agora!</p>
                <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300">
                  Criar Novo Discurso
                </button>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">Estatísticas</h2>
                <p className="text-gray-500">Veja seu progresso e métricas em breve.</p>
                <button className="mt-4 px-4 py-2 bg-gray-200 text-gray-600 rounded-lg cursor-not-allowed" disabled>
                  Em Breve
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
