import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Book, CheckCircle, FileText, Minus, PenSquare, Plus } from 'lucide-react';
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

interface SpeechFormState {
  title: string;
  introduction: string;
  development: TopicDevelopment[];
  conclusion: string;
}

interface SpeechRecord {
  id: string;
  user_id: string;
  title: string;
  content: SpeechFormState;
}

const DEFAULT_TOPIC: TopicDevelopment = {
  topicTitle: '',
  topicIntroduction: '',
  scripture: '',
  quote: '',
  experience: '',
  conclusion: '',
};

export default function EditSpeechPage() {
  const router = useRouter();
  const { id } = router.query;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [speechId, setSpeechId] = useState<string | null>(null);
  const [form, setForm] = useState<SpeechFormState>({
    title: '',
    introduction: '',
    development: [DEFAULT_TOPIC],
    conclusion: '',
  });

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
          .select('id, user_id, title, content')
          .eq('id', id)
          .eq('user_id', user.id)
          .single();

        if (speechError) throw speechError;
        if (!data) throw new Error('Discurso nao encontrado.');

        const typed = data as SpeechRecord;
        setSpeechId(typed.id);
        setForm({
          title: typed.content?.title || typed.title || '',
          introduction: typed.content?.introduction || '',
          development: typed.content?.development?.length ? typed.content.development : [{ ...DEFAULT_TOPIC }],
          conclusion: typed.content?.conclusion || '',
        });
      } catch (err) {
        console.error('Erro ao buscar discurso:', err);
        setError('Nao foi possivel carregar este discurso para edicao.');
      } finally {
        setLoading(false);
      }
    }

    fetchSpeech();
  }, [id, router]);

  const progress = useMemo(() => {
    const totalFields = 3 + form.development.length * 6;
    let filledFields = 0;

    if (form.title.trim()) filledFields++;
    if (form.introduction.trim()) filledFields++;
    if (form.conclusion.trim()) filledFields++;

    form.development.forEach((topic) => {
      if (topic.topicTitle.trim()) filledFields++;
      if (topic.topicIntroduction.trim()) filledFields++;
      if (topic.scripture.trim()) filledFields++;
      if (topic.quote.trim()) filledFields++;
      if (topic.experience.trim()) filledFields++;
      if (topic.conclusion.trim()) filledFields++;
    });

    return Math.round((filledFields / totalFields) * 100);
  }, [form]);

  const setTopicField = (topicIndex: number, field: keyof TopicDevelopment, value: string) => {
    setForm((prev) => {
      const nextDevelopment = [...prev.development];
      nextDevelopment[topicIndex] = {
        ...nextDevelopment[topicIndex],
        [field]: value,
      };
      return { ...prev, development: nextDevelopment };
    });
  };

  const addTopic = () => {
    setForm((prev) => ({ ...prev, development: [...prev.development, { ...DEFAULT_TOPIC }] }));
  };

  const removeTopic = (index: number) => {
    setForm((prev) => ({
      ...prev,
      development: prev.development.length > 1 ? prev.development.filter((_, i) => i !== index) : prev.development,
    }));
  };

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!speechId) return;

    setSaving(true);
    setError(null);
    setSuccessMessage('');

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        router.push('/signin');
        return;
      }

      const payload = {
        title: form.title,
        content: {
          title: form.title,
          introduction: form.introduction,
          development: form.development,
          conclusion: form.conclusion,
        },
        updated_at: new Date().toISOString(),
      };

      const { error: updateError } = await supabase
        .from('speeches')
        .update(payload)
        .eq('id', speechId)
        .eq('user_id', user.id);

      if (updateError) throw updateError;

      setSuccessMessage('Discurso atualizado com sucesso.');
    } catch (err) {
      console.error('Erro ao atualizar discurso:', err);
      setError('Nao foi possivel salvar as alteracoes.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <CustomHead pageTitle="Editar Discurso" />
      <div className="p-4">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-[24px] font-bold">Editar meu discurso</h1>
          <div className="flex gap-2">
            <Link href="/dashboard1" className="rounded border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100">
              Voltar
            </Link>
            {speechId && (
              <Link href={`/speech/view/${speechId}`} className="rounded bg-gray-800 px-4 py-2 text-white hover:bg-black">
                Visualizar
              </Link>
            )}
          </div>
        </div>

        {loading && (
          <div className="card">
            <p className="text-gray-600">Carregando discurso...</p>
          </div>
        )}

        {!loading && error && (
          <div className="mb-4 rounded border border-red-300 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && (
          <form onSubmit={handleSave} className="space-y-6">
            {successMessage && (
              <div className="rounded border border-green-300 bg-green-50 px-4 py-3 text-green-700">
                {successMessage}
              </div>
            )}

            <div className="mb-2">
              <h2 className="mb-2 text-lg font-semibold">Progresso: {progress}%</h2>
              <div className="h-4 w-full rounded-full bg-gray-200">
                <div className="h-4 rounded-full bg-blue-500" style={{ width: `${progress}%` }}></div>
              </div>
            </div>

            <div className="card">
              <h2 className="mb-4 flex items-center text-[18px] font-semibold">
                <Book className="mr-2 text-blue-500" />
                1. Titulo
              </h2>
              <input
                value={form.title}
                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                required
                className="w-full rounded border p-2"
                placeholder="Escreva um titulo claro e inspirador."
              />
            </div>

            <div className="card">
              <h2 className="mb-4 flex items-center text-[18px] font-semibold">
                <PenSquare className="mr-2 text-blue-500" />
                2. Introducao
              </h2>
              <textarea
                value={form.introduction}
                onChange={(e) => setForm((prev) => ({ ...prev, introduction: e.target.value }))}
                rows={6}
                required
                className="w-full rounded border p-2"
                placeholder="Apresente o tema e o contexto inicial."
              />
            </div>

            <div className="card">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center text-[18px] font-semibold">
                  <FileText className="mr-2 text-blue-500" />
                  3. Desenvolvimento
                </h2>
                <button
                  type="button"
                  onClick={addTopic}
                  className="flex items-center rounded border border-blue-300 px-2 py-1 text-sm text-blue-600 hover:bg-blue-50"
                >
                  <Plus size={16} className="mr-1" />
                  Adicionar Topico
                </button>
              </div>

              {form.development.map((topic, index) => (
                <div key={`${index}-${topic.topicTitle}`} className="mb-6 rounded border bg-gray-50 p-4">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-semibold">Topico {index + 1}</h3>
                    {index > 0 && (
                      <button
                        type="button"
                        onClick={() => removeTopic(index)}
                        className="flex items-center rounded border border-red-300 px-2 py-1 text-sm text-red-600 hover:bg-red-50"
                      >
                        <Minus size={16} className="mr-1" />
                        Remover
                      </button>
                    )}
                  </div>

                  <div className="space-y-3">
                    <input
                      placeholder="Titulo do Topico"
                      value={topic.topicTitle}
                      onChange={(e) => setTopicField(index, 'topicTitle', e.target.value)}
                      className="w-full rounded border p-2"
                    />
                    <textarea
                      placeholder="Introducao do Topico"
                      value={topic.topicIntroduction}
                      onChange={(e) => setTopicField(index, 'topicIntroduction', e.target.value)}
                      rows={3}
                      className="w-full rounded border p-2"
                    />
                    <textarea
                      placeholder="Escritura ou Base Doutrinaria"
                      value={topic.scripture}
                      onChange={(e) => setTopicField(index, 'scripture', e.target.value)}
                      rows={4}
                      className="w-full rounded border p-2"
                    />
                    <textarea
                      placeholder="Citacao"
                      value={topic.quote}
                      onChange={(e) => setTopicField(index, 'quote', e.target.value)}
                      rows={4}
                      className="w-full rounded border p-2"
                    />
                    <textarea
                      placeholder="Experiencia"
                      value={topic.experience}
                      onChange={(e) => setTopicField(index, 'experience', e.target.value)}
                      rows={4}
                      className="w-full rounded border p-2"
                    />
                    <textarea
                      placeholder="Conclusao do Topico"
                      value={topic.conclusion}
                      onChange={(e) => setTopicField(index, 'conclusion', e.target.value)}
                      rows={3}
                      className="w-full rounded border p-2"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="card">
              <h2 className="mb-4 flex items-center text-[18px] font-semibold">
                <CheckCircle className="mr-2 text-blue-500" />
                4. Conclusao
              </h2>
              <textarea
                value={form.conclusion}
                onChange={(e) => setForm((prev) => ({ ...prev, conclusion: e.target.value }))}
                rows={5}
                required
                className="w-full rounded border p-2"
                placeholder="Recapitule os pontos principais."
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className={`rounded px-6 py-3 text-white ${
                saving ? 'cursor-not-allowed bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {saving ? 'Salvando...' : 'Salvar Alteracoes'}
            </button>
          </form>
        )}
      </div>
    </>
  );
}
