import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import CustomHead from '@/components/CustomHead';
import { supabase } from '@/lib/supabaseClient';

interface TopicDevelopment {
  topicTitle: string;
  topicIntroduction: string;
  scripture: string;
  quote: string;
  experience: string;
  conclusion: string;
}

interface SpeechContent {
  title: string;
  introduction: string;
  development: TopicDevelopment[];
  conclusion: string;
}

interface SpeechRecord {
  id: string;
  title: string;
  content: SpeechContent;
  created_at: string;
  updated_at: string;
}

export default function ViewSpeechPage() {
  const router = useRouter();
  const { id } = router.query;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [speech, setSpeech] = useState<SpeechRecord | null>(null);

  useEffect(() => {
    async function fetchSpeech() {
      if (!id || typeof id !== 'string') return;

      setLoading(true);
      setError(null);

      try {
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          router.push('/signin');
          return;
        }

        const { data, error: speechError } = await supabase
          .from('speeches')
          .select('id, title, content, created_at, updated_at')
          .eq('id', id)
          .eq('user_id', user.id)
          .single();

        if (speechError) throw speechError;
        if (!data) throw new Error('Discurso não encontrado.');

        setSpeech(data as SpeechRecord);
      } catch (err) {
        console.error('Erro ao buscar discurso:', err);
        setError('Não foi possível carregar este discurso.');
      } finally {
        setLoading(false);
      }
    }

    fetchSpeech();
  }, [id, router]);

  return (
    <>
      <CustomHead pageTitle="Visualizar Discurso" />
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="mx-auto w-full max-w-4xl px-4">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl font-bold text-gray-800">Visualizar Discurso</h1>
            <div className="flex gap-2">
              <Link href="/dashboard1" className="rounded border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100">
                Voltar
              </Link>
              {speech?.id && (
                <Link href={`/speech/edit/${speech.id}`} className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                  Editar
                </Link>
              )}
            </div>
          </div>

          {loading && (
            <div className="rounded bg-white p-6 shadow">
              <p className="text-gray-600">Carregando discurso...</p>
            </div>
          )}

          {!loading && error && (
            <div className="rounded border border-red-300 bg-red-50 p-6 text-red-700">
              {error}
            </div>
          )}

          {!loading && !error && speech && (
            <div className="space-y-6 rounded bg-white p-6 shadow">
              <section>
                <h2 className="mb-2 text-lg font-semibold text-gray-800">Título</h2>
                <p className="text-gray-700">{speech.content.title || speech.title || 'Sem título'}</p>
              </section>

              <section>
                <h2 className="mb-2 text-lg font-semibold text-gray-800">Introdução</h2>
                <p className="whitespace-pre-line text-gray-700">{speech.content.introduction}</p>
              </section>

              <section>
                <h2 className="mb-3 text-lg font-semibold text-gray-800">Desenvolvimento</h2>
                <div className="space-y-4">
                  {(speech.content.development || []).map((topic, index) => (
                    <div key={`${topic.topicTitle}-${index}`} className="rounded border bg-gray-50 p-4">
                      <h3 className="mb-2 font-semibold text-gray-800">Tópico {index + 1}: {topic.topicTitle || 'Sem título'}</h3>
                      {topic.topicIntroduction && <p className="mb-2 whitespace-pre-line text-gray-700"><strong>Introdução:</strong> {topic.topicIntroduction}</p>}
                      {topic.scripture && <p className="mb-2 whitespace-pre-line text-gray-700"><strong>Escritura:</strong> {topic.scripture}</p>}
                      {topic.quote && <p className="mb-2 whitespace-pre-line text-gray-700"><strong>Citação:</strong> {topic.quote}</p>}
                      {topic.experience && <p className="mb-2 whitespace-pre-line text-gray-700"><strong>Experiência:</strong> {topic.experience}</p>}
                      {topic.conclusion && <p className="whitespace-pre-line text-gray-700"><strong>Conclusão:</strong> {topic.conclusion}</p>}
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="mb-2 text-lg font-semibold text-gray-800">Conclusão</h2>
                <p className="whitespace-pre-line text-gray-700">{speech.content.conclusion}</p>
              </section>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

