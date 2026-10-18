import { useState } from 'react';
import CustomHead from '@/components/CustomHead';

export default function Resources() {
  const [search, setSearch] = useState('');
  
  const resourcesData = [
    { id: 1, category: "Fé", content: "Hebreus 11:1 - 'Ora, a fé é o firme fundamento das coisas que se esperam...'" },
    { id: 2, category: "Fé", content: "'A fé é o primeiro passo na escuridão.' - Presidente Nelson" },
    { id: 3, category: "Gratidão", content: "1 Tessalonicenses 5:18 - 'Em tudo dai graças...'" },
    { id: 4, category: "Educação", content: "'A educação é a arma mais poderosa que você pode usar para mudar o mundo.' - Nelson Mandela" },
  ];

  const filteredResources = resourcesData.filter(
    (resource) =>
      resource.category.toLowerCase().includes(search.toLowerCase()) ||
      resource.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <CustomHead pageTitle="Recursos" />
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="w-full px-4">
          <h1 className="text-4xl font-bold text-gray-800 text-center mb-12">Biblioteca de Recursos</h1>
          <div className="max-w-md mx-auto mb-8">
            <input
              type="text"
              placeholder="Pesquise por categoria ou conteúdo..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {filteredResources.map((resource) => (
              <div key={resource.id} className="bg-white p-6 rounded-lg shadow-md">
                <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full mb-4">
                  {resource.category}
                </span>
                <p className="text-gray-600">{resource.content}</p>
                <button
                  onClick={() => navigator.clipboard.writeText(resource.content)}
                  className="mt-4 text-blue-500 hover:text-blue-700 font-medium"
                >
                  Copiar
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
