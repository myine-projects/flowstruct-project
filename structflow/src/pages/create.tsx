import { useForm, useFieldArray, useWatch } from 'react-hook-form';
import { pdf } from '@react-pdf/renderer';
import SpeechPDF from '../components/SpeechPDF';
import { useState, useEffect  } from 'react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
// import { data } from 'autoprefixer';

type FormValues = {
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

const STORAGE_KEY = 'speech-form-data';

export default function Create() {
  const getSavedData = () => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {
        development: [{ topicTitle: '', topicIntroduction: "", scripture: '', quote: '', experience: '', conclusion: '' }],
      };
    }
    return {
      development: [{ topicTitle: '', topicIntroduction: "", scripture: '', quote: '', experience: '', conclusion: '' }],
    };
  };
  
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<FormValues>({
    defaultValues: getSavedData()
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'development',
  });

  const [showRemoveAlert, setShowRemoveAlert] = useState<number | null>(null);
  const [showDownloadAlert, setShowDownloadAlert] = useState(false);

  const formData = useWatch({
    control
  });


  useEffect(() => {
    if (isDirty) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    }
  }, [formData, isDirty]);

  // Apenas o alerta do sistema para beforeunload
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    localStorage.removeItem(STORAGE_KEY)
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  const handleNewSpeech = () => {
    reset({
      title: '',
      introduction: '',
      development: [{ topicTitle: '', topicIntroduction: '', scripture: '', quote: '', experience: '', conclusion: '' }],
      conclusion: ''
    });
    localStorage.removeItem(STORAGE_KEY);
    setShowDownloadAlert(false);
  };

  const onSubmit = (data: FormValues) => {
    console.log(data);
  };

  const handleRemoveTopic = (index: number) => {
    setShowRemoveAlert(null);
    remove(index);
  };

  const PDFDownloadButton = ({ formData }: { formData: any}) => {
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

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-[24px] text-center font-bold mb-6">Criar meu discurso</h1>

      {/* Alerta de download como pop-up */}
      <AlertDialog open={showDownloadAlert} onOpenChange={setShowDownloadAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Download Concluído!</AlertDialogTitle>
            <AlertDialogDescription>
              Seu discurso foi baixado com sucesso. O que você deseja fazer agora?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex gap-4">
            <AlertDialogCancel 
              onClick={() => setShowDownloadAlert(false)}
              className="bg-gray-500 text-white hover:bg-gray-600"
            >
              Continuar Editando
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleNewSpeech}
              className="bg-blue-500 hover:bg-blue-600"
            >
              Criar Novo Discurso
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Título */}
        <div className="card">
          <h2 className="text-[18px] font-semibold mb-4">1. Título</h2>
          <input
            {...register('title', { required: 'O título é obrigatório' })}
            placeholder="Defina o tema central"
            className="w-full p-2 border rounded text-[16px]"
          />
          {errors.title && <p className="text-red-500 text-[16px]">{errors.title.message}</p>}
        </div>

        {/* Introdução */}
        <div className="card">
          <h2 className="text-[18px] font-semibold mb-4">2. Introdução</h2>
          <textarea
            {...register('introduction', { required: 'A introdução é obrigatória' })}
            placeholder="Apresente o tema e liste os tópicos"
            className="w-full p-2 border rounded text-[16px]"
            rows={6}
          />
          {errors.introduction && <p className="text-red-500 text-[16px]">{errors.introduction.message}</p>}
        </div>

        {/* Desenvolvimento */}
        <div className="card">
          <h2 className="text-[18px] font-semibold mb-4">3. Desenvolvimento</h2>
          {fields.map((field, index) => (
            <div key={field.id} className="mb-6 p-4 border rounded bg-gray-50">
              <h3 className="text-xl font-semibold mb-4">Tópico {index + 1}</h3>
              <div className="space-y-4">
                {/* Título do Tópico */}
                <div>
                  <label className="block font-medium mb-1">Título do Tópico</label>
                  <input
                    {...register(`development.${index}.topicTitle`, {
                      required: 'O título do tópico é obrigatório',
                    })}
                    placeholder="Título do tópico"
                    className="w-full p-2 border rounded"
                  />
                  {errors.development?.[index]?.topicTitle && (
                    <p className="text-red-500">{errors.development[index]?.topicTitle?.message}</p>
                  )}
                </div>

                {/* Introdução do Tópico */}
                <div>
                  <label className="block font-medium mb-1">Introdução do Tópico</label>
                  <textarea
                    {...register(`development.${index}.topicIntroduction`, {
                      // required: 'O título do tópico é obrigatório',
                    })}
                    placeholder="Breve introdução do tópico"
                    className="w-full p-2 border rounded"
                    rows={4}
                  />
                  {errors.development?.[index]?.topicIntroduction && (
                    <p className="text-red-500">{errors.development[index]?.topicIntroduction?.message}</p>
                  )}
                </div>

                {/* Escritura ou Base Doutrinária */}
                <div>
                  <label className="block font-medium mb-1">Escritura ou Base Doutrinária</label>
                  <textarea
                    {...register(`development.${index}.scripture`)}
                    placeholder="Ex: João 3:16"
                    className="w-full p-2 border rounded"
                    rows={7}
                  />
                </div>

                {/* Citação de Líderes da Igreja */}
                <div>
                  <label className="block font-medium mb-1">Citação de Líderes da Igreja</label>
                  <textarea
                    {...register(`development.${index}.quote`)}
                    placeholder="Ex: 'A fé é o princípio do poder.' - Presidente Nelson"
                    className="w-full p-2 border rounded"
                    rows={7}
                  />
                </div>

                {/* Experiência Pessoal ou Exemplo Prático */}
                <div>
                  <label className="block font-medium mb-1">Experiência Pessoal ou Exemplo Prático</label>
                  <textarea
                    {...register(`development.${index}.experience`)}
                    placeholder="Compartilhe uma experiência ou exemplo"
                    className="w-full p-2 border rounded"
                    rows={7}
                  />
                </div>

                {/* Desfecho do Tópico */}
                <div>
                  <label className="block font-medium mb-1">Desfecho do Tópico</label>
                  <textarea
                    {...register(`development.${index}.conclusion`)}
                    placeholder="Conclua o tópico"
                    className="w-full p-2 border rounded"
                    rows={4}
                  />
                </div>
              </div>

              {/* Botão para remover tópico */}
              {index > 0 && (
                <button
                  type="button"
                  onClick={() => setShowRemoveAlert(index)}
                  className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                >
                  Remover Tópico
                </button>
              )}
              {/* Alerta de Confirmação para Remoção */}
              {showRemoveAlert === index && (
                <div className="mt-4 p-4 bg-yellow-100 rounded">
                  <p className="text-[16px] mb-2">Você tem certeza de que deseja remover este tópico?</p>
                  <div className="space-x-2">
                    <button
                      type="button"
                      onClick={() => handleRemoveTopic(index)}
                      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 text-[16px]"
                    >
                      Sim, Remover
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowRemoveAlert(null)}
                      className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 text-[16px]"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Botão para adicionar novo tópico */}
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
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Adicionar Tópico
          </button>
        </div>

        {/* Conclusão */}
        <div className="card">
          <h2 className="text-[18px] font-semibold mb-4">4. Conclusão com Bênção</h2>
          <textarea
            {...register('conclusion', { required: 'A conclusão é obrigatória' })}
            className="w-full p-2 border rounded text-[16px]"
            rows={5}
          />
          {errors.conclusion && <p className="text-red-500 text-[16px]">{errors.conclusion.message}</p>}
        </div>

        {/* Botão de Enviar */}
      
          {/* Link para Download do PDF */}
          <PDFDownloadButton formData={formData} />
      </form>

      
    </div>
  );
}