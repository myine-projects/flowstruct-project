// middleware/withAuth.tsx
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../contexts/AuthContext';
import type { NextPage } from 'next';
import type { UserLevel } from '../lib/supabaseClient';

// HOC para proteger rotas que precisam de autenticação
export function withAuth<P extends object>(
  Component: NextPage<P>,
  options?: { requiredLevel?: UserLevel }
) {
  const AuthenticatedComponent: NextPage<P> = (props) => {
    const { user, profile, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
      // Apenas verificar após carregar
      if (!loading) {
        if (!user) {
          // Redirecionar para login se não autenticado
          router.push(`/signin?redirect=${router.pathname}`);
        } else if (options?.requiredLevel && profile) {
          // Verificar nível de acesso, se necessário
          const userLevel = profile.user_level;
          const levelPriority = { basic: 1, premium: 2, pro: 3 };
          const requiredPriority = levelPriority[options.requiredLevel];
          const userPriority = levelPriority[userLevel];

          if (userPriority < requiredPriority) {
            // Redirecionar para upgrade se nível insuficiente
            router.push('/upgrade-account');
          }
        }
      }
    }, [user, profile, loading, router]);

    // Mostrar estado de carregamento
    if (loading || !user) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Carregando...</p>
          </div>
        </div>
      );
    }

    // Se passar pelas verificações, renderizar o componente original
    return <Component {...props} />;
  };

  return AuthenticatedComponent;
}

// HOC específico para níveis de usuário
export function withUserLevel<P extends object>(
  Component: NextPage<P>,
  requiredLevel: UserLevel
) {
  return withAuth(Component, { requiredLevel });
}

// Exemplo de uso:
// const ProtectedPage = withAuth(MinhaPagina);
// const PremiumPage = withUserLevel(MinhaPaginaPremium, 'premium');