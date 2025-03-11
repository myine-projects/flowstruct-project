import { useForm, useFieldArray, useWatch } from 'react-hook-form';
import { pdf } from '@react-pdf/renderer';
import SpeechPDF from '../components/SpeechPDF';
import { useState, useEffect, Key} from 'react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Info } from 'lucide-react';
import CustomHead from '@/components/CustomHead';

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
  const [helpModal, setHelpModal] = useState<{ isOpen: boolean; title: string; content: string }>({
    isOpen: false,
    title: '',
    content: '',
  });
  
  const toggleHelpModal = (section: string) => {
    let title = '';
    let content = '';
  
    switch (section) {
      case 'title':
        title = 'Título';
        content = 'Escolha um título que resuma bem o tema central do discurso. Ele deve ser claro, inspirador e cativante, ajudando a audiência a compreender de imediato sobre o que será abordado.';
        break;
      case 'introduction':
        title = 'Introdução';
        content = 'Apresente o tema de forma envolvente. Use uma escritura ou citação para fundamentar a mensagem e instigar a reflexão. Finalize destacando os tópicos principais que serão desenvolvidos.';
        break;
      case 'development':
        title = 'Desenvolvimento';
        content = 'Estruture o discurso em tópicos organizados. Cada tópico deve conter:\n\n- Uma introdução clara ao assunto;\n- Uma escritura ou referência doutrinária;\n- Citações inspiradoras de líderes religiosos;\n- Exemplos ou experiências pessoais que fortaleçam o ponto abordado;\n- Uma conclusão que conecte o tópico ao próximo ponto ou à mensagem principal do discurso.';
        break;
      case 'conclusion':
        title = 'Conclusão';
        content = 'Reforce os principais aprendizados do discurso, recapitulando as mensagens mais importantes. Compartilhe seu testemunho sincero e incentive a aplicação prática do que foi ensinado. Finalize com uma bênção e uma mensagem de esperança para a audiência.';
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

  const HelpModal = ({ isOpen, onClose, title, content }: { isOpen: boolean; onClose: () => void; title: string; content: string }) => {
    if (!isOpen) return null;
  
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-lg max-w-md w-full">
          <h3 className="text-xl font-semibold mb-4">{title}</h3>
          <p className="text-gray-700">{content}</p>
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

  return (
    <>
    <CustomHead pageTitle='Criar Discurso'/>

    <div className=" p-4">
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

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Título */}
        <div className="card">
  <div className="flex items-center justify-between">
    <h2 className="text-[18px] font-semibold mb-4 flex items-center">1. Título
    <Info
      className="text-gray-500 cursor-help ml-2"
      onClick={() => toggleHelpModal('title')}
    />
    </h2>
    
  </div>
  <input
    {...register('title', { required: 'O título é obrigatório' })}
    placeholder="Escreva um título claro e inspirador que resuma o tema principal do seu discurso, como 'A Força da Fé' ou 'Viver com Propósito'."
    className="w-full p-2 border rounded text-[16px]"
  />
  {errors.title && <p className="text-red-500 text-[16px]">{errors.title.message}</p>}
</div>

        {/* Introdução */}
        <div className="card">
          <h2 className="text-[18px] font-semibold mb-4 flex items-center">2. Introdução
          <Info
      className="text-gray-500 cursor-help ml-2"
      onClick={() => toggleHelpModal('introduction')}
    />
          </h2>
          <textarea
            {...register('introduction', { required: 'A introdução é obrigatória' })}
            placeholder="Introduza o tema do discurso com uma escritura (ex.: João 3:16), uma breve explicação ou o contexto geral. Finalize listando os tópicos que você vai abordar, como &apos;1. Jesus Cristo veio para nos salvar e não condenar, 2. Deus nos ama ao ponto de dar seu proprio filho para que pudessemos ser salvos, 3. Como podemos ser salvos em vista do amor de Deus?&apos;."
            className="w-full p-2 border rounded text-[16px]"
            rows={6}
          />
          {errors.introduction && <p className="text-red-500 text-[16px]">{errors.introduction.message}</p>}
        </div>

        {/* Desenvolvimento */}
        <div className="card">
          <h2 className="text-[18px] font-semibold mb-4 flex items-center">3. Desenvolvimento
          <Info
      className="text-gray-500 cursor-help ml-2"
      onClick={() => toggleHelpModal('development')}
    />
          </h2>
          {fields.map((field: { id: Key | null | undefined; }, index: number) => (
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
                    placeholder="Dê um nome ao tópico que conecte ao tema principal, como &apos;A Importância da Fé' ou 'Como a Oração nos Guia&apos;."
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
                    placeholder="Apresente o tópico em 2-3 frases, explicando seu propósito. Exemplo: &apos;A fé nos ajuda a superar desafios. Vamos ver como ela atua na prática.&apos;"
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
                    placeholder="Insira uma escritura ou referência que apoie o tópico, como &apos;João 3:16 - Porque Deus amou o mundo...&apos; ou um princípio doutrinário. E explique como a escritura se relaciona ao tópico."
                    className="w-full p-2 border rounded"
                    rows={7}
                  />
                </div>

                {/* Citação de Líderes da Igreja */}
                <div>
                  <label className="block font-medium mb-1">Citação de Líderes da Igreja</label>
                  <textarea
                    {...register(`development.${index}.quote`)}
                    placeholder="Adicione uma citação inspiradora de um líder, como &apos;A fé é o princípio do poder&apos; (Presidente Nelson), e explique brevemente seu significado."
                    className="w-full p-2 border rounded"
                    rows={7}
                  />
                </div>

                {/* Experiência Pessoal ou Exemplo Prático */}
                <div>
                  <label className="block font-medium mb-1">Experiência Pessoal ou Exemplo Prático</label>
                  <textarea
                    {...register(`development.${index}.experience`)}
                    placeholder="Conte uma experiência pessoal ou um exemplo real que ilustre o tópico, como &apos;Certa vez, confiei na oração e recebi uma resposta clara...&apos;"
                    className="w-full p-2 border rounded"
                    rows={7}
                  />
                </div>

                {/* Desfecho do Tópico */}
                <div>
                  <label className="block font-medium mb-1">Desfecho do Tópico</label>
                  <textarea
                    {...register(`development.${index}.conclusion`)}
                    placeholder="Resuma o tópico em 1-2 frases e conecte-o ao próximo ponto ou ao tema geral, como &apos;Assim, a fé nos guia para agir com confiança.&apos; ou 'Vamos ver agora como a oração pode nos ajudar a fortalecer nossa fé.&apos;"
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
          <h2 className="text-[18px] font-semibold mb-4 flex items-center">4. Conclusão do Discurso
          <Info
      className="text-gray-500 cursor-help ml-2"
      onClick={() => toggleHelpModal('conclusion')}
    />
          </h2>
          <textarea
            {...register('conclusion', { required: 'A conclusão é obrigatória' })}
            className="w-full p-2 border rounded text-[16px]"
            rows={5}
            placeholder="Recapitule os principais pontos (ex.: fé, oração), compartilhe um testemunho pessoal e deixe uma mensagem de esperança, como &apos;Convido todos a aplicar esses princípios.&apos; ou &apos;Que possamos viver com fé e confiança.&apos;"
          />
          {errors.conclusion && <p className="text-red-500 text-[16px]">{errors.conclusion.message}</p>}
        </div>

        {/* Botão de Enviar */}
      
          {/* Link para Download do PDF */}
          <PDFDownloadButton formData={formData as unknown as DataType} />
      </form>
      <HelpModal
  isOpen={helpModal.isOpen}
  onClose={() => setHelpModal({ isOpen: false, title: '', content: '' })}
  title={helpModal.title}
  content={helpModal.content}
/>
      
    </div>
    </>
  );
}