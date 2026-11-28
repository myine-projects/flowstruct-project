import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import CustomHead from '@/components/CustomHead';
import { useAuth } from '@/contexts/AuthContext';

export default function ProfilePage() {
  const { user, profile, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/signin');
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <p className="text-gray-700">Carregando perfil...</p>
      </div>
    );
  }

  return (
    <>
      <CustomHead pageTitle="Meu Perfil" />
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="mx-auto w-full max-w-3xl rounded bg-white p-8 shadow">
          <h1 className="mb-4 text-3xl font-bold text-gray-800">Meu Perfil</h1>
          <div className="space-y-3 text-gray-700">
            <p><strong>Nome:</strong> {profile?.name || user.user_metadata?.name || 'Usuário'}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Nível:</strong> {profile?.user_level || 'basic'}</p>
          </div>

          <div className="mt-6 flex gap-2">
            <Link href="/dashboard1" className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
              Ir para Dashboard
            </Link>
            <Link href="/speech/create" className="rounded border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100">
              Criar Discurso
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

