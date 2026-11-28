import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { FaPencilAlt, FaEye } from 'react-icons/fa';
import { supabase } from '@/lib/supabaseClient';

// Define o tipo para um campo básico (como title, introduction, conclusion)
interface Field {
  type: string;
  required: boolean;
  description: string;
}

// Define o tipo para um campo do tipo array (como development)
interface ArrayField {
  type: 'array';
  description: string;
  items: {
    [key: string]: Field;
  };
}

// Define o tipo da estrutura do template
interface TemplateStructure {
  [key: string]: Field | ArrayField;
}

// Define o tipo do template
interface Template {
  id: string;
  name: string;
  description: string;
  created_at: string;
  structure?: TemplateStructure;
}

export default function Templates() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const router = useRouter();

  useEffect(() => {
    async function fetchTemplates() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('speech_templates')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;

        if (data && Array.isArray(data) && data.length > 0) {
          setTemplates(data);
        } else {
          console.log('Nenhum template encontrado');
          setTemplates([]);
        }
      } catch (error: unknown) {
        console.error('Erro ao buscar templates:', error);
        const message = error instanceof Error ? error.message : 'Falha ao carregar os templates';
        setError(message);
        setTemplates([]);
      } finally {
        setLoading(false);
      }
    }

    fetchTemplates();
  }, []);

  // Função para reorganizar a estrutura de um template na ordem correta
  const reorganizeTemplateStructure = (template: Template): Template => {
    if (!template.structure) return template;

    const reorganizedTemplate = { ...template };

    if (template.name === 'Discurso Religioso') {
      const mainOrder = ['title', 'introduction', 'development', 'conclusion'];
      const developmentOrder = [
        'topicTitle',
        'topicIntroduction',
        'scripture',
        'quote',
        'experience',
        'conclusion',
      ];

      const orderedStructure: TemplateStructure = {};

      mainOrder.forEach((key) => {
        if (template.structure![key]) {
          orderedStructure[key] = { ...template.structure![key] };

          if (key === 'development' && (template.structure![key] as ArrayField).items) {
            const orderedItems: { [key: string]: Field } = {};
            developmentOrder.forEach((itemKey) => {
              if ((template.structure![key] as ArrayField).items[itemKey]) {
                orderedItems[itemKey] = {
                  ...(template.structure![key] as ArrayField).items[itemKey],
                };
              }
            });
            (orderedStructure[key] as ArrayField).items = orderedItems;
          }
        }
      });

      reorganizedTemplate.structure = orderedStructure;
    }

    return reorganizedTemplate;
  };

  const handleCreateWithTemplate = (templateId: string) => {
    router.push(`/create?template=${templateId}`);
  };

  const handleViewStructure = (template: Template) => {
    setSelectedTemplate(template);
  };

  const closeModal = () => {
    setSelectedTemplate(null);
  };

  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-3xl font-bold text-center mb-8">Templates de Discurso</h1>

      {loading ? (
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : error ? (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <p>{error}</p>
          <p className="mt-2">Mostrando template padrão.</p>
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <div
            key={template.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2">{template.name}</h2>
              <p className="text-gray-600 mb-4">{template.description}</p>
              <div className="flex justify-end space-x-2">
                <button
                  onClick={() => handleViewStructure(template)}
                  className="flex items-center bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition-colors"
                >
                  <FaEye className="mr-2" />
                  Visualizar
                </button>
                <button
                  onClick={() => handleCreateWithTemplate(template.id)}
                  className="flex items-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                >
                  <FaPencilAlt className="mr-2" />
                  Criar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedTemplate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4">{selectedTemplate.name}</h2>
            <p className="text-gray-600 mb-4">{selectedTemplate.description}</p>
            <h3 className="text-lg font-semibold mb-2">Estrutura do Template</h3>
            {selectedTemplate.structure ? (
              <div className="space-y-4">
                {Object.entries(reorganizeTemplateStructure(selectedTemplate).structure!).map(
                  ([key, value]) => (
                    <div key={key}>
                      <strong>{key.charAt(0).toUpperCase() + key.slice(1)}</strong>: {value.description}{' '}
                      {value.type === 'array' ? (
                        <>
                          <ul className="list-disc pl-5 mt-2">
                            {Object.entries((value as ArrayField).items).map(([subKey, subField]) => (
                              <li key={subKey}>
                                <strong>{subKey}</strong>: {subField.description}{' '}
                                {subField.required ? '(obrigatório)' : '(opcional)'}
                              </li>
                            ))}
                          </ul>
                          <p className="text-sm text-gray-500 mt-1">* Pode adicionar múltiplos itens</p>
                        </>
                      ) : (
                        <span>{(value as Field).required ? '(obrigatório)' : '(opcional)'}</span>
                      )}
                    </div>
                  )
                )}
              </div>
            ) : (
              <p className="text-gray-500">Nenhuma estrutura definida para este template.</p>
            )}
            <div className="flex justify-end mt-6">
              <button
                onClick={closeModal}
                className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition-colors"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

