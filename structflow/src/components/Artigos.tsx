import Link from "next/link";
import { MessageSquare, ThumbsUp, ExternalLink, Bell } from 'lucide-react';

export default function SecaoArtigos() {
const artigosExternosData = [
    {
      id: 1,
      titulo: "A arte de convencer: técnicas retóricas essenciais",
      autor: "Maria Silva",
      fonte: "Revista Comunicação Efetiva",
      link: "#",
    },
    {
      id: 2,
      titulo: "Como superar o medo de falar em público",
      autor: "Carlos Mendes",
      fonte: "Blog Oratória Moderna",
      link: "#",
    },
  ];


return (
<section className="py-16">
        <div className="w-full px-4">
          <div className="flex items-center mb-8">
            <ExternalLink className="text-blue-500 mr-2" />
            <h2 className="text-3xl font-bold text-gray-800">Artigos Recomendados</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {artigosExternosData.map((artigo) => (
              <div key={artigo.id} className="bg-white p-6 rounded-lg shadow-md flex flex-col">
                <h3 className="text-xl font-semibold mb-2">{artigo.titulo}</h3>
                <p className="text-gray-600 mb-2">Por: {artigo.autor}</p>
                <p className="text-sm text-gray-500 mb-4">Fonte: {artigo.fonte}</p>
                <a 
                  href={artigo.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="mt-auto flex items-center text-blue-500 hover:text-blue-700"
                >
                  Ler artigo completo
                  <ExternalLink className="ml-1 h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/develop" className="text-blue-500 hover:text-blue-700 font-medium">
              Ver todos os artigos recomendados →
            </Link>
          </div>
        </div>
      </section>
);
}