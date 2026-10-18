import React from 'react';
import { Construction, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

// Componente genérico que pode substituir qualquer seção não finalizada
interface SecaoEmDesenvolvimentoProps {
  titulo?: string;
  descricao?: string;
  linkText?: string;
  linkHref?: string;
  bgColor?: string;
  emBreve?: string[] | null;
  previsao?: string;
  icone?: React.ComponentType;
}

const SecaoEmDesenvolvimento: React.FC<SecaoEmDesenvolvimentoProps> = ({ 
  titulo = "Esta seção está em desenvolvimento",
  descricao = "Estamos trabalhando para disponibilizar este conteúdo em breve",
  linkText = "Explorar outros recursos",
  linkHref = "/guide",
  bgColor = "bg-gray-50",
  emBreve = null, // Opcional: lista de recursos que serão adicionados
  previsao = "em breve",
  icone = Construction
}) => {
  const Icone = icone;
  
  return (
    <section className={`py-12 ${bgColor} border-t border-gray-200`}>
      <div className="w-full px-4 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center justify-center p-2 bg-blue-100 rounded-full mb-4">
          <Icone className="text-blue-500 h-6 w-6" />
        </div>
        
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">{titulo}</h2>
        
        <p className="text-gray-600 max-w-2xl mx-auto mb-6">
          {descricao}
        </p>
        
        {emBreve && emBreve.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-center mb-4">
              <Clock className="text-blue-500 mr-2 h-5 w-5" />
              <h3 className="text-lg font-medium text-gray-700">Chegando {previsao}</h3>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {emBreve.map((item, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm p-4 border-l-2 border-blue-500">
                  <p className="font-medium text-gray-800">{item}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div className="mt-6">
          <div className="py-4 px-6 rounded-lg inline-block border border-blue-200 bg-blue-50">
            <p className="text-gray-700 text-sm">
              Quer acompanhar o desenvolvimento desta seção?
            </p>
            <Link 
              href={linkHref} 
              className="mt-2 inline-flex items-center text-blue-500 hover:text-blue-700 font-medium"
            >
              {linkText}
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecaoEmDesenvolvimento;
