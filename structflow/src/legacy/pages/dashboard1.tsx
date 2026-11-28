import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/contexts/AuthContext';
import CustomHead from '@/components/CustomHead';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import { FiEdit2, FiEye, FiTrash2, FiSearch, FiFilter } from 'react-icons/fi';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import Pagination from '@/components/Pagination';

// Tipo para os discursos
interface Speech {
  id: string;
  title: string;
  content: unknown;
  is_published: boolean;
  is_suggestion: boolean;
  created_at: string;
  updated_at: string;
  categories?: string[];
}

interface CategoryRelation {
  categories: { name: string } | { name: string }[] | null;
}

export default function Dashboard() {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();
  const [speeches, setSpeeches] = useState<Speech[]>([]);
  const [filteredSpeeches, setFilteredSpeeches] = useState<Speech[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 6;
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [speechToDelete, setSpeechToDelete] = useState<string | null>(null);
  const fetchSpeeches = useCallback(async () => {
    if (!user) return;
    try {
      setIsLoading(true);
      
      // Buscar os discursos do usuário
      const { data: speechesData, error } = await supabase
        .from('speeches')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      // Buscar as categorias para cada discurso
      const speechesWithCategories = await Promise.all(
        (speechesData ?? []).map(async (speech) => {
          const { data: categoriesData, error: categoriesError } = await supabase
            .from('speech_categories')
            .select('categories(name)')
            .eq('speech_id', speech.id);
          
          if (categoriesError) {
            console.error('Erro ao buscar categorias:', categoriesError);
            return speech;
          }
          
          const categories = ((categoriesData as CategoryRelation[] | null) ?? []).flatMap((item) => {
            if (!item.categories) {
              return [];
            }

            return Array.isArray(item.categories)
              ? item.categories.map((category) => category.name)
              : [item.categories.name];
          });
          return { ...speech, categories };
        })
      );
      
      setSpeeches(speechesWithCategories);
      setFilteredSpeeches(speechesWithCategories);
      setTotalPages(Math.ceil(speechesWithCategories.length / itemsPerPage));
    } catch (error) {
      console.error('Erro ao buscar discursos:', error);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/signin');
    } else if (user) {
      fetchSpeeches();
    }
  }, [user, loading, router, fetchSpeeches]);

  const handleSignOut = async () => {
    try {
      await signOut();
      router.push('/');
    } catch (error) {
      console.error('Erro ao deslogar:', error);
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    filterSpeeches(value, filter);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setFilter(value);
    filterSpeeches(searchTerm, value);
  };

  const filterSpeeches = (search: string, filterType: string) => {
    let filtered = speeches;
    
    // Filtrar por texto de busca
    if (search) {
      filtered = filtered.filter(speech => 
        speech.title.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    // Aplicar filtro por tipo
    switch (filterType) {
      case 'published':
        filtered = filtered.filter(speech => speech.is_published);
        break;
      case 'drafts':
        filtered = filtered.filter(speech => !speech.is_published);
        break;
      case 'suggestions':
        filtered = filtered.filter(speech => speech.is_suggestion);
        break;
      default:
        // Mantém todos os discursos
        break;
    }
    
    setFilteredSpeeches(filtered);
    setTotalPages(Math.ceil(filtered.length / itemsPerPage));
    setCurrentPage(1); // Volta para a primeira página ao filtrar
  };

  const handleDeleteClick = (speechId: string) => {
    setSpeechToDelete(speechId);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!speechToDelete) return;
    
    try {
      // Deletar relações de categorias primeiro
      await supabase
        .from('speech_categories')
        .delete()
        .eq('speech_id', speechToDelete);
      
      // Depois deletar o discurso
      const { error } = await supabase
        .from('speeches')
        .delete()
        .eq('id', speechToDelete);
      
      if (error) throw error;
      
      // Atualizar a lista de discursos
      setSpeeches(speeches.filter(speech => speech.id !== speechToDelete));
      setFilteredSpeeches(filteredSpeeches.filter(speech => speech.id !== speechToDelete));
      setDeleteModalOpen(false);
    } catch (error) {
      console.error('Erro ao excluir discurso:', error);
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Calcular os discursos a serem exibidos na página atual
  const displayedSpeeches = filteredSpeeches.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (loading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white">
        <svg className="animate-spin h-8 w-8 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>
    );
  }

  if (!user) return null; // Evita renderizar antes do redirecionamento

  return (
    <>
      <CustomHead pageTitle="Dashboard | StructFlow" />
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-white pt-16">
        <div className="container mx-auto px-4 py-8 flex flex-col">
          <div className="w-full max-w-6xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                    Olá, {user?.user_metadata?.name || 'Usuário'}!
                  </h1>
                  <p className="text-gray-600">
                    Gerencie seus discursos e explore as ferramentas do StructFlow.
                  </p>
                </div>
                <div className="flex mt-4 md:mt-0 space-x-3">
                  <Link
                    href="/speech/create"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 flex items-center"
                  >
                    <span>Criar Novo Discurso</span>
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition duration-300"
                  >
                    Sair
                  </button>
                </div>
              </div>

              {/* Barra de pesquisa e filtros */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div className="relative flex-1 w-full">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiSearch className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="Pesquisar discursos..."
                    value={searchTerm}
                    onChange={handleSearch}
                  />
                </div>
                <div className="flex items-center w-full md:w-auto">
                  <div className="relative flex items-center w-full">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiFilter className="h-5 w-5 text-gray-400" />
                    </div>
                    <select
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      value={filter}
                      onChange={handleFilterChange}
                    >
                      <option value="all">Todos</option>
                      <option value="published">Publicados</option>
                      <option value="drafts">Rascunhos</option>
                      <option value="suggestions">Sugestões</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Lista de discursos */}
              {displayedSpeeches.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  {displayedSpeeches.map((speech) => (
                    <div 
                      key={speech.id} 
                      className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 flex flex-col"
                    >
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
                            {speech.title || "Sem título"}
                          </h3>
                          <div className="flex space-x-1">
                            {speech.is_suggestion ? (
                              <span className="px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded-full">
                                Sugestão
                              </span>
                            ) : speech.is_published ? (
                              <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                                Publicado
                              </span>
                            ) : (
                              <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">
                                Rascunho
                              </span>
                            )}
                          </div>
                        </div>
                        
                        <div className="text-sm text-gray-500 mb-2">
                          Criado em: {format(new Date(speech.created_at), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                        </div>
                        
                        {speech.categories && speech.categories.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-3">
                            {speech.categories.map((category, index) => (
                              <span 
                                key={index} 
                                className="inline-block px-2 py-1 text-xs bg-blue-50 text-blue-600 rounded-full"
                              >
                                {category}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex justify-between items-center pt-3 border-t border-gray-100 mt-2">
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => router.push(`/speech/view/${speech.id}`)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                            title="Visualizar"
                          >
                            <FiEye className="h-5 w-5" />
                          </button>
                          <button 
                            onClick={() => router.push(`/speech/edit/${speech.id}`)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-full transition-colors"
                            title="Editar"
                          >
                            <FiEdit2 className="h-5 w-5" />
                          </button>
                          <button 
                            onClick={() => handleDeleteClick(speech.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                            title="Excluir"
                          >
                            <FiTrash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 bg-gray-50 rounded-lg">
                  <svg 
                    className="h-12 w-12 text-gray-400 mb-4" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={1.5}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
                    />
                  </svg>
                  <h3 className="text-lg font-medium text-gray-700">Nenhum discurso encontrado</h3>
                  <p className="text-gray-500 mt-1">
                    {searchTerm || filter !== 'all' ? 
                      'Tente ajustar os filtros de busca' : 
                      'Comece criando seu primeiro discurso'}
                  </p>
                  {!searchTerm && filter === 'all' && (
                    <Link
                      href="/speech/create"
                      className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
                    >
                      Criar Novo Discurso
                    </Link>
                  )}
                </div>
              )}

              {/* Paginação */}
              {filteredSpeeches.length > 0 && (
                <Pagination 
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal de confirmação de exclusão */}
      {deleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Confirmar exclusão</h3>
            <p className="text-gray-500 mb-4">
              Tem certeza que deseja excluir este discurso? Esta ação não pode ser desfeita.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                onClick={() => setDeleteModalOpen(false)}
              >
                Cancelar
              </button>
              <button
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                onClick={confirmDelete}
              >
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}


