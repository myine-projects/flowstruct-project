import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';

export type Template = {
  id: string;
  name: string;
  description: string;
  created_at: string;
};

export function useTemplates() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTemplates = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('speech_templates')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      if (data && data.length > 0) {
        setTemplates(data);
      } else {
        // Fallback para template padrão caso o banco esteja vazio
        setTemplates([
          {
            id: 'default',
            name: 'Discurso Religioso 1',
            description: 'Templates para criação de sermões, reflexões e mensagens religiosas com estrutura apropriada.',
            created_at: new Date().toISOString(),
          },
        ]);
      }
    } catch (error: unknown) {
      console.error('Erro ao buscar templates:', error);
      const message = error instanceof Error ? error.message : 'Falha ao carregar os templates';
      setError(message);
      
      // Fallback para template padrão mesmo com erro
      setTemplates([
        {
          id: 'default',
          name: 'Discurso Religioso 1',
          description: 'Templates para criação de sermões, reflexões e mensagens religiosas com estrutura apropriada.',
          created_at: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  return { templates, loading, error, refetch: fetchTemplates };
}
