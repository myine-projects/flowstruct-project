import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/router';
import { supabase, UserProfile, UserLevel } from '../lib/supabaseClient';
import { User } from '@supabase/supabase-js';

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  signUp: (email: string, name: string, userLevel?: UserLevel) => Promise<void>;
  signIn: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  updateUserLevel: (newLevel: UserLevel) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function generateTemporaryPassword(length = 16) {
  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
  const bytes = new Uint32Array(length);
  crypto.getRandomValues(bytes);

  let password = '';
  for (let i = 0; i < length; i++) {
    password += charset[bytes[i] % charset.length];
  }

  return password;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Verificar sessão atual
    const getInitialSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session?.user) {
          setUser(session.user);
          const { data } = await supabase
            .from('profiles')
            .select('*')
            .eq('user_id', session.user.id)
            .single();
          
          setProfile(data as UserProfile);
        }
      } catch (error) {
        console.error('Erro ao buscar sessão:', error);
      } finally {
        setLoading(false);
      }
    };

    getInitialSession();

    // Listener para mudanças de autenticação
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          setUser(session.user);
          
          try {
            const { data } = await supabase
              .from('profiles')
              .select('*')
              .eq('user_id', session.user.id)
              .single();
            
            if (data) {
              setProfile(data as UserProfile);
            } else {
              const userMetadata = session.user.user_metadata;
              const defaultName = userMetadata.name || userMetadata.full_name || 'Usuário';
              const defaultLevel = userMetadata.user_level || 'basic';
              
              const { data: newProfile } = await supabase
                .from('profiles')
                .insert({
                  user_id: session.user.id,
                  name: defaultName,
                  user_level: defaultLevel,
                  avatar_url: userMetadata.avatar_url || null
                })
                .select()
                .single();
              
              setProfile(newProfile as UserProfile);
            }
          } catch (error) {
            console.error('Erro ao buscar/criar perfil:', error);
          }
        } else {
          setUser(null);
          setProfile(null);
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Funções de autenticação
  const signUp = async (email: string, name: string, userLevel: UserLevel = 'basic') => {
    try {
      setLoading(true);
      const tempPassword = generateTemporaryPassword();
  
      const { data, error } = await supabase.auth.signUp({
        email,
        password: tempPassword,
        options: {
          data: {
            name,
            user_level: userLevel
          },
        }
      });
  
      if (error) throw error;
      
      if (data.user) {
        await supabase.from('profiles').insert({
          user_id: data.user.id,
          name,
          user_level: userLevel,
          avatar_url: null
        });
      }
      // O Supabase já envia um email de confirmação com um link mágico por padrão
      // Não é necessário chamar signInWithOtp aqui
    } catch (error) {
      console.error('Erro no cadastro:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string) => {
    try {
      setLoading(true);
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/`
        }
      });

      if (error) throw error;

      // Não redireciona aqui, o usuário precisa clicar no link do email
    } catch (error) {
      console.error('Erro no login:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      setLoading(true);
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      router.push('/');
    } catch (error) {
      console.error('Erro ao sair:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    try {
      setLoading(true);
      if (!user) throw new Error('Usuário não autenticado');

      const { error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('user_id', user.id);

      if (error) throw error;
      
      setProfile(prev => prev ? { ...prev, ...updates } : null);
    } catch (error) {
      console.error('Erro ao atualizar perfil:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateUserLevel = async (newLevel: UserLevel) => {
    try {
      setLoading(true);
      if (!user) throw new Error('Usuário não autenticado');

      await updateProfile({ user_level: newLevel });
      
      await supabase.auth.updateUser({
        data: { user_level: newLevel }
      });
    } catch (error) {
      console.error('Erro ao atualizar nível do usuário:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const value = {
    user,
    profile,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile,
    updateUserLevel
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
}

