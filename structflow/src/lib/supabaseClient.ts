// lib/supabaseClient.ts
import { createClient } from '@supabase/supabase-js';

// Essas variáveis devem estar no arquivo .env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Definição de tipos para usuários
export type UserLevel = 'basic' | 'premium' | 'pro';

export interface UserProfile {
  id: string;
  user_id: string;
  name: string;
  avatar_url?: string;
  user_level: UserLevel;
  created_at: string;
  updated_at: string;
}

// Criar cliente do Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Funções auxiliares para autenticação
export const signUp = async (email: string, password: string, name: string, userLevel: UserLevel = 'basic') => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name,
        user_level: userLevel
      }
    }
  });

  if (error) throw error;
  return data;
};

export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  return data;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

export const getCurrentUser = async () => {
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error) throw error;
  return user;
};

export const getUserProfile = async (userId: string) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error) throw error;
  return data as UserProfile;
};

// Funções de recuperação e gerenciamento de senha
export const resetPasswordForEmail = async (email: string, redirectTo?: string) => {
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo
  });
  
  if (error) throw error;
  return data;
};

export const updateUserPassword = async (password: string) => {
  const { data, error } = await supabase.auth.updateUser({
    password
  });
  
  if (error) throw error;
  return data;
};


export const updateUserProfile = async (userId: string, updates: Partial<UserProfile>) => {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('user_id', userId);

  if (error) throw error;
  return data;
};

export const updateUserLevel = async (userId: string, newLevel: UserLevel) => {
  // Atualiza o nível no perfil do usuário
  const { data, error } = await supabase
    .from('profiles')
    .update({ user_level: newLevel })
    .eq('user_id', userId);

  // Também atualiza nos metadados do usuário
  await supabase.auth.updateUser({
    data: { user_level: newLevel }
  });

  if (error) throw error;
  return data;
};

export default supabase;
