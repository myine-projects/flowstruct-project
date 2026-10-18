import { useForm, useFieldArray, useWatch } from 'react-hook-form';
import { pdf } from '@react-pdf/renderer';
import SpeechPDF from '../components/SpeechPDF';
import { useState, useEffect, Key, ReactNode } from 'react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Book, PenSquare, FileText, CheckCircle, Info, Plus, Minus } from 'lucide-react';
import CustomHead from '@/components/CustomHead';
import { supabase } from '@/lib/supabaseClient';

type FormValues = {
  draftName: ReactNode;
  title: string;
  introduction: string;
  development: {
    topicTitle: string;
    topicIntroduction: string;
    scripture: string;
    quote: string;
    experience: string;
    conclusion: string;
  }[];
  conclusion: string;
  isSuggestion: boolean;
};

interface DataType {
  title?: string;
  introduction?: string;
  development?: {
    topicTitle?: string;
    topicIntroduction?: string;
    scripture?: string;
    quote?: string;
    experience?: string;
    conclusion?: string;
  }[];
  conclusion?: string;
}

interface TopicDevelopment {
  topicTitle: string;
  topicIntroduction: string;
  scripture: string;
  quote: string;
  experience: string;
  conclusion: string;
}

interface SpeechSuggestion {
  id: string;
  title: string;
  content: {
    title: string;
    introduction: string;
    development: {
      topicTitle: string;
      topicIntroduction: string;
      scripture: string;
      quote: string;
      experience: string;
      conclusion: string;
    }[];
    conclusion: string;
  };
}

const STORAGE_KEY = 'speech-form-data';

export default function Create() {
  const getSavedData = () => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {
        development: [{ topicTitle: '', topicIntroduction: '', scripture: '', quote: '', experience: '', conclusion: '' }],
      };
    }
    return {
      development: [{ topicTitle: '', topicIntroduction: '', scripture: '', quote: '', experience: '', conclusion: '' }],
    };
  };

  // Atualize o useForm com uma validação condicional
const {
  register,
  control,
  handleSubmit,
  reset,
  setValue,
  getValues,
  formState: { errors, isDirty },
} = useForm<FormValues>({
  defaultValues: {
    ...getSavedData(),
    isSuggestion: false,
  },
 
});

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'development',
  });
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [suggestions, setSuggestions] = useState<SpeechSuggestion[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [showDownloadAlert, setShowDownloadAlert] = useState(false);
  const [helpModal, setHelpModal] = useState<{ isOpen: boolean; title: string; content: string }>({
    isOpen: false,
    title: '',
    content: '',
  });

  const [showSuggestionModal, setShowSuggestionModal] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isPublished, setIsPublished] = useState(false);
// Adicione dentro do seu componente Create()
const [availableCategories, setAvailableCategories] = useState<{ id: string; name: string }[]>([]);
const [, setLoadingCategories] = useState(false);
const [isSaving, setIsSaving] = useState(false);

// Função para carregar categorias do Supabase
const loadCategories = async () => {
  setLoadingCategories(true);
  try {
    const { data, error } = await supabase
      .from('categories') // Substitua pelo nome real da sua tabela de categorias
      .select('id, name')
      .order('name');
      
    if (error) throw error;
    
    if (data) {
      setAvailableCategories(data);
    }
  } catch (error) {
    console.error('Erro ao carregar categorias:', error);
  } finally {
    setLoadingCategories(false);
  }
};

// Chame esta função no useEffect inicial
useEffect(() => {
  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };
  checkAuth();
  loadCategories(); // Adicione esta linha
}, []);
  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setIsAuthenticated(!!user); // true se houver usuário, false se não
    };
    checkAuth();
  }, []);

  // Buscar sugestões com base na categoria selecionada
  useEffect(() => {
    async function fetchSuggestions() {
      setLoadingSuggestions(true);
      try {
        let speechIds: string[] = [];

        // Passo 1: Buscar speech_ids associados Ã  categoria selecionada
        if (selectedCategoryId) {
          const { data: categoryData, error: categoryError } = await supabase
            .from('speech_categories')
            .select('speech_id')
            .eq('category_id', selectedCategoryId);

          if (categoryError) throw categoryError;

          speechIds = categoryData?.map((item) => item.speech_id) || [];
        }

        // Passo 2: Buscar discursos com base nos speech_ids ou todos os sugeridos se não houver categoria
        let query = supabase
          .from('speeches')
          .select('id, title, content')
          .eq('is_suggestion', true)
          .eq('template_id', '51f95740-b64a-4058-bfb2-bdc287be30a0');

        if (speechIds.length > 0) {
          query = query.in('id', speechIds);
        }

        const { data, error } = await query;

        if (error) throw error;

        if (data && Array.isArray(data)) {
          setSuggestions(data as SpeechSuggestion[]);
        } else {
          setSuggestions([]);
        }
      } catch (error) {
        console.error('Erro ao buscar sugestões:', error);
        setSuggestions([]);
      } finally {
        setLoadingSuggestions(false);
      }
    }

    fetchSuggestions();
  }, [selectedCategoryId]);


  
  const toggleHelpModal = (section: string) => {
    let title = '';
    let content = '';

    switch (section) {
      case 'title':
        title = 'Título';
        content = 'Escolha um título que resuma bem o tema central do discurso.';
        break;
      case 'introduction':
        title = 'Introdução';
        content = 'Apresente o tema de forma envolvente com uma escritura ou contexto geral.';
        break;
      case 'development':
        title = 'Desenvolvimento';
        content = 'Estruture o discurso em tópicos organizados com introdução, escritura, citação, experiência e conclusão.';
        break;
      case 'conclusion':
        title = 'Conclusão';
        content = 'Recapitule os pontos principais e deixe uma mensagem de esperança.';
        break;
      default:
        break;
    }

    setHelpModal({
      isOpen: true,
      title,
      content,
    });
  };

  const Modal = ({ isOpen, onClose, title, content }: { isOpen: boolean; onClose: () => void; title: string; content: string }) => {
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-lg max-w-md w-full">
          <h3 className="text-xl font-semibold mb-4">{title}</h3>
          <p className="text-gray-700 whitespace-pre-line">{content}</p>
          <button
            onClick={onClose}
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Fechar
          </button>
        </div>
      </div>
    );
  };

  const formData = useWatch({ control });

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const totalFields = 4 + fields.length * 6;
    let filledFields = 0;
    if (formData.title) filledFields++;
    if (formData.introduction) filledFields++;
    if (formData.conclusion) filledFields++;
    if (formData.development) {
      formData.development.forEach((topic: Partial<TopicDevelopment>) => {
        if (topic.topicTitle) filledFields++;
        if (topic.topicIntroduction) filledFields++;
        if (topic.scripture) filledFields++;
        if (topic.quote) filledFields++;
        if (topic.experience) filledFields++;
        if (topic.conclusion) filledFields++;
      });
    }
    setProgress((filledFields / totalFields) * 100);
  }, [formData, fields.length]);

  useEffect(() => {
    if (isDirty) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    }
  }, [formData, isDirty]);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    localStorage.removeItem(STORAGE_KEY);
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  const handleNewSpeech = () => {
    reset({
      title: '',
      introduction: '',
      development: [{ topicTitle: '', topicIntroduction: '', scripture: '', quote: '', experience: '', conclusion: '' }],
      conclusion: '',
    });
    localStorage.removeItem(STORAGE_KEY);
    setShowDownloadAlert(false);
  };

 // Modifique o handleSubmit para verificar se é uma sugestão
const onSubmit = async (data: FormValues) => {
  if (data.isSuggestion) {
    // Se for sugestão, mostrar o modal em vez de salvar imediatamente
    setShowSuggestionModal(true);
  } else {
    // Se não for sugestão, salvar normalmente como rascunho
    await saveSpeech(data, false, []);
  }
};

const saveSpeech = async (data: FormValues, publishStatus: boolean, categories: string[]) => {
  setIsSaving(true);
  
  try {
    // Verificar autenticação
    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError || !userData.user) {
      alert('Você precisa estar logado para salvar um discurso.');
      return;
    }

    // Preparar dados do discurso
    const speechData = {
      user_id: userData.user.id,
      title: data.title,
      content: {
        title: data.title,
        introduction: data.introduction,
        development: data.development,
        conclusion: data.conclusion,
      },
      template_id: '51f95740-b64a-4058-bfb2-bdc287be30a0',
      is_published: publishStatus,
      is_suggestion: categories.length > 0, // É sugestão se tiver categorias
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // Iniciar uma "transação" manual (o Supabase não suporta transações reais na API cliente)
// Passo 1: Inserir o discurso
    const { data: insertedSpeech, error: speechError } = await supabase
      .from('speeches')
      .insert(speechData)
      .select('id')
      .single();

    if (speechError) throw speechError;
    if (!insertedSpeech) throw new Error('Falha ao inserir o discurso.');
    const speechId = insertedSpeech.id;
    
    // Passo 2: Se for sugestão, vincular Ã s categorias
    if (categories.length > 0) {
      const categoryPromises = categories.map(categoryId => 
        supabase
          .from('speech_categories')
          .insert({
            speech_id: speechId,
            category_id: categoryId,
            created_at: new Date().toISOString()
          })
      );
      
      // Executar todas as inserções de categoria em paralelo
      const categoryResults = await Promise.all(categoryPromises);
      
      // Verificar se houve erros
      const categoryErrors = categoryResults.filter(result => result.error);
      if (categoryErrors.length > 0) {
        console.error('Erros ao vincular categorias:', categoryErrors);
        throw new Error('Houve um problema ao vincular algumas categorias.');
      }
    }
    
    // Tudo foi salvo com sucesso
    alert(
      publishStatus
        ? 'Discurso publicado e vinculado Ã s categorias com sucesso!'
        : categories.length > 0
          ? 'Discurso salvo como sugestão e vinculado Ã s categorias com sucesso!'
          : 'Discurso salvo como rascunho com sucesso!'
    );
    
    // Limpar o formulário
    handleNewSpeech();
    setShowSuggestionModal(false);
    setSelectedCategories([]);
    setIsPublished(false);
    
  } catch (error: unknown) {
    console.error('Erro ao salvar discurso:', error);
    const message = error instanceof Error ? error.message : 'Tente novamente.';
    alert(`Erro ao salvar o discurso: ${message}`);
  } finally {
    setIsSaving(false);
  }
};

  const [removeModalData, setRemoveModalData] = useState<{ isOpen: boolean; index: number | null }>({
    isOpen: false,
    index: null,
  });

  const openRemoveModal = (index: number) => {
    setRemoveModalData({
      isOpen: true,
      index,
    });
  };

  const closeRemoveModal = () => {
    setRemoveModalData({
      isOpen: false,
      index: null,
    });
  };

  const confirmRemoveTopic = () => {
    if (removeModalData.index !== null) {
      remove(removeModalData.index);
      closeRemoveModal();
    }
  };

  const RemoveTopicModal = () => {
    if (!removeModalData.isOpen) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-lg max-w-md w-full">
          <h3 className="text-xl font-semibold mb-4">Remover Tópico</h3>
          <p className="text-gray-700">Você tem certeza de que deseja remover este tópico? Esta ação não pode ser desfeita.</p>
          <div className="mt-6 flex justify-end space-x-4">
            <button
              onClick={closeRemoveModal}
              className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
            >
              Cancelar
            </button>
            <button
              onClick={confirmRemoveTopic}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Remover
            </button>
          </div>
        </div>
      </div>
    );
  };

  const PDFDownloadButton = ({ formData }: { formData: DataType }) => {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
      setIsClient(true);
    }, []);

    const handleDownload = async () => {
      const blob = await pdf(<SpeechPDF data={formData} />).toBlob();
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'discurso.pdf';
      link.click();
      setShowDownloadAlert(true);
    };

    if (!isClient) return null;

    return (
      <button
        type="button"
        onClick={handleDownload}
        className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600"
      >
        Baixar Discurso
      </button>
    );
  };

  const handleGenerateSuggestions = () => {
    if (!selectedCategoryId || suggestions.length === 0) return;
  
    // Escolhe um índice aleatório
    const randomIndex = Math.floor(Math.random() * suggestions.length);
    const suggestion = suggestions[randomIndex];
    
    if (!suggestion) return;
  
    const content = suggestion.content;
    setValue('title', content.title);
    setValue('introduction', content.introduction);
    setValue('development', content.development);
    setValue('conclusion', content.conclusion);
  };

// Função para lidar com a submissão do modal
const handleSaveSuggestion = async (publish: boolean) => {
  if (selectedCategories.length === 0) {
    alert('Selecione pelo menos uma categoria para sua sugestão.');
    return;
  }
  
  // Obter os dados do formulário atual (já que react-hook-form os mantém)
  const formData = getValues();
  await saveSpeech(formData, publish, selectedCategories);
};

// Componente do Modal de Sugestões
const SuggestionModal = () => {
  if (!showSuggestionModal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg max-w-lg w-full">
        <h3 className="text-xl font-semibold mb-4">Salvar como Sugestão</h3>
        
        <div className="mb-4">
          <p className="text-gray-700 mb-2">Selecione as categorias em que este discurso se enquadra:</p>
          
          <div className="grid grid-cols-2 gap-2">
            {availableCategories.map((category) => (
              <div key={category.id} className="flex items-center">
                <input
                  type="checkbox"
                  id={`cat-${category.id}`}
                  checked={selectedCategories.includes(category.id)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedCategories([...selectedCategories, category.id]);
                    } else {
                      setSelectedCategories(
                        selectedCategories.filter((id) => id !== category.id)
                      );
                    }
                  }}
                  className="mr-2 h-5 w-5 text-blue-500"
                />
                <label htmlFor={`cat-${category.id}`}>{category.name}</label>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mb-6">
          <p className="text-gray-700">Status de publicação:</p>
          <div className="flex items-center mt-2">
            <input
              type="checkbox"
              id="publishStatus"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="mr-2 h-5 w-5 text-blue-500"
            />
            <label htmlFor="publishStatus">
              Publicar imediatamente (visível para todos os usuários)
            </label>
          </div>
        </div>
        
        <div className="flex justify-end space-x-4">
          <button
            onClick={() => setShowSuggestionModal(false)}
            className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
          >
            Cancelar
          </button>
          <button
            onClick={() => handleSaveSuggestion(isPublished)}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
};

  return (
    <>
      <CustomHead pageTitle="Criar Discurso" />

      <div className="p-4">
        <h1 className="text-[24px] text-center font-bold mb-6">Criar meu discurso</h1>

        {/* Seção de Sugestões */}
        <div className="mb-6">
  <div className="flex flex-col items-center justify-center mb-3">
    <div className="flex flex-col sm:flex-row w-full justify-center items-start sm:items-end gap-4 mb-3">
      <div>
        <label className="block font-medium mb-1 text-center sm:text-left">Escolha um tema:</label>
        <select
          value={selectedCategoryId}
          onChange={(e) => setSelectedCategoryId(e.target.value)}
          className="w-64 p-2 border rounded text-[16px] bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loadingSuggestions}
        >
          <option value="">Selecione um tema</option>
          {[
            { id: 'c5c66ac6-35b5-4085-a545-40187f98fb71', name: 'Perdão' },
            { id: '3121c2cb-7f96-421c-966d-1888399a55e9', name: 'Fé' },
            // { id: '068638ee-e073-4f16-bd2f-d547e4a5ca06', name: 'Amor' },
            // { id: '8f49fff0-7300-4082-8262-f941e159cb87', name: 'Perseverança' },
          ].map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
      <button
        type="button"
        onClick={handleGenerateSuggestions}
        disabled={!selectedCategoryId || loadingSuggestions}
        className={`px-6 py-2 rounded text-white ${
          selectedCategoryId && !loadingSuggestions ? 'bg-blue-500 hover:bg-blue-600' : 'bg-gray-400 cursor-not-allowed'
        }`}
        style={{ height: '42px' }}
      >
        {loadingSuggestions ? 'Carregando...' : 'Aplicar Sugestão'}
      </button>
    </div>
    <div className="text-center text-gray-600 text-sm bg-blue-50 p-2 rounded w-full max-w-2xl">
      <span className="flex items-center justify-center">
        <Info className="h-4 w-4 mr-1 text-blue-500" />
        Escolha um tema para ver sugestões de discursos associados. Um discurso pode aparecer em múltiplos temas.
      </span>
    </div>
  </div>
</div>

        <RemoveTopicModal />
        <Modal
          isOpen={helpModal.isOpen}
          onClose={() => setHelpModal({ isOpen: false, title: '', content: '' })}
          title={helpModal.title}
          content={helpModal.content}
        />
        <AlertDialog open={showDownloadAlert} onOpenChange={setShowDownloadAlert}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Download Concluído!</AlertDialogTitle>
              <AlertDialogDescription>
                Seu discurso foi baixado com sucesso. O que você deseja fazer agora?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="flex justify-center items-center space-x-4">
              <AlertDialogCancel
                onClick={() => setShowDownloadAlert(false)}
                className="bg-gray-500 text-white hover:bg-gray-300"
              >
                Continuar Editando
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={handleNewSpeech}
                className="bg-blue-500 hover:bg-blue-600"
              >
                Novo Discurso
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">Progresso: {Math.round(progress)}%</h2>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div className="bg-blue-500 h-4 rounded-full" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="card">
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-semibold mb-4 flex items-center">
                <Book className="text-blue-500 mr-2" />
                1. Título
                <Info className="text-gray-500 cursor-help ml-2" onClick={() => toggleHelpModal('title')} />
              </h2>
            </div>
            <input
              {...register('title', { required: 'O título é obrigatório' })}
              placeholder="Escreva um título claro e inspirador que resuma o tema principal do seu discurso."
              className="w-full p-2 border rounded text-[16px]"
            />
            {errors.title && <p className="text-red-500 text-[16px]">{errors.title.message}</p>}
          </div>

          <div className="card">
            <h2 className="text-[18px] font-semibold mb-4 flex items-center">
              <PenSquare className="text-blue-500 mr-2" />
              2. Introdução
              <Info className="text-gray-500 cursor-help ml-2" onClick={() => toggleHelpModal('introduction')} />
            </h2>
            <textarea
              {...register('introduction', { required: 'A introdução é obrigatória' })}
              placeholder="Introduza o tema do discurso com uma escritura ou contexto geral."
              className="w-full p-2 border rounded text-[16px]"
              rows={6}
            />
            {errors.introduction && <p className="text-red-500 text-[16px]">{errors.introduction.message}</p>}
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <h2 className="text-[18px] font-semibold flex items-center">
                <FileText className="text-blue-500 mr-2" />
                3. Desenvolvimento
                <Info className="text-gray-500 cursor-help ml-2" onClick={() => toggleHelpModal('development')} />
              </h2>
              <button
                type="button"
                onClick={() =>
                  append({
                    topicTitle: '',
                    topicIntroduction: '',
                    scripture: '',
                    quote: '',
                    experience: '',
                    conclusion: '',
                  })
                }
                className="text-blue-500 hover:text-blue-700 flex items-center text-sm border border-blue-300 px-2 py-1 rounded whitespace-nowrap"
              >
                <Plus size={16} className="mr-1" /> Adicionar Tópico
              </button>
            </div>

            {fields.map((field: { id: Key | null | undefined }, index: number) => (
              <div key={field.id} className="mb-6 p-4 border rounded bg-gray-50">
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <h3 className="text-xl font-semibold">Tópico {index + 1}</h3>
                  {index > 0 && (
                    <button
                      type="button"
                      onClick={() => openRemoveModal(index)}
                      className="text-red-500 hover:text-red-700 flex items-center text-sm border border-red-300 px-2 py-1 rounded whitespace-nowrap"
                    >
                      <Minus size={16} className="mr-1" /> Remover
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block font-medium mb-1">Título do Tópico</label>
                    <input
                      {...register(`development.${index}.topicTitle`, {
                        required: 'O título do tópico é obrigatório',
                      })}
                      placeholder="Dê um nome ao tópico que conecte ao tema principal."
                      className="w-full p-2 border rounded"
                    />
                    {errors.development?.[index]?.topicTitle && (
                      <p className="text-red-500">{errors.development[index]?.topicTitle?.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-medium mb-1">Introdução do Tópico</label>
                    <textarea
                      {...register(`development.${index}.topicIntroduction`)}
                      placeholder="Apresente o tópico em 2-3 frases, explicando seu propósito."
                      className="w-full p-2 border rounded"
                      rows={4}
                    />
                  </div>

                  <div>
                    <label className="block font-medium mb-1">Escritura ou Base Doutrinária</label>
                    <textarea
                      {...register(`development.${index}.scripture`)}
                      placeholder="Insira uma escritura ou referência que apoie o tópico."
                      className="w-full p-2 border rounded"
                      rows={7}
                    />
                  </div>

                  <div>
                    <label className="block font-medium mb-1">Citação de Líderes da Igreja</label>
                    <textarea
                      {...register(`development.${index}.quote`)}
                      placeholder="Adicione uma citação inspiradora de um líder."
                      className="w-full p-2 border rounded"
                      rows={7}
                    />
                  </div>

                  <div>
                    <label className="block font-medium mb-1">Experiência Pessoal ou Exemplo Prático</label>
                    <textarea
                      {...register(`development.${index}.experience`)}
                      placeholder="Conte uma experiência pessoal ou exemplo real."
                      className="w-full p-2 border rounded"
                      rows={7}
                    />
                  </div>

                  <div>
                    <label className="block font-medium mb-1">Desfecho do Tópico</label>
                    <textarea
                      {...register(`development.${index}.conclusion`)}
                      placeholder="Resuma o tópico e conecte-o ao próximo ponto ou tema geral."
                      className="w-full p-2 border rounded"
                      rows={4}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <h2 className="text-[18px] font-semibold mb-4 flex items-center">
              <CheckCircle className="text-blue-500 mr-2" />
              4. Conclusão do Discurso
              <Info className="text-gray-500 cursor-help ml-2" onClick={() => toggleHelpModal('conclusion')} />
            </h2>
            <textarea
              {...register('conclusion', { required: 'A conclusão é obrigatória' })}
              className="w-full p-2 border rounded text-[16px]"
              rows={5}
              placeholder="Recapitule os principais pontos e deixe uma mensagem de esperança."
            />
            {errors.conclusion && <p className="text-red-500 text-[16px]">{errors.conclusion.message}</p>}
          </div>
          {/* // Atualize o checkbox no JSX para mostrar o erro corretamente    */}
          <div className="card">
  <label className="flex items-center space-x-2">
    <input
      type="checkbox"
      {...register('isSuggestion')}
      className="h-5 w-5 text-blue-500"
    />
    <span>Salvar como sugestão para outros usuários</span>
  </label>
  {errors.isSuggestion && (
    <p className="text-red-500 text-[16px]">{errors.isSuggestion.message}</p>
  )}
</div>


<div className="flex space-x-4">
  <PDFDownloadButton formData={formData as unknown as DataType} />
  <button
    type="submit"
    className={`px-6 py-3 rounded text-white ${
      isAuthenticated && !isSaving
        ? 'bg-blue-500 hover:bg-blue-600'
        : 'bg-gray-400 cursor-not-allowed'
    }`}
    disabled={!isAuthenticated || isSaving}
  >
    {isSaving ? (
      <>
        <span className="spinner inline-block mr-2"></span>
        Salvando...
      </>
    ) : (
      'Salvar Discurso'
    )}
  </button>
  {!isAuthenticated && (
    <p className="text-red-500 text-sm">Faça login para salvar seu discurso.</p>
  )}
</div>
        </form>
      </div>
      <SuggestionModal />
    </>
  );
}

