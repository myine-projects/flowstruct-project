import Link from 'next/link';
import { ArrowLeft, Construction, Clock } from 'lucide-react';
import CustomHead from '@/components/CustomHead';

export default function EmDesenvolvimento() {
  return (
    <>
    <CustomHead pageTitle="Em Desenvolvimento" />
    
    <div className="min-h-screen bg-gray-50 flex flex-col">

      {/* Conteúdo principal */}
      <main className="flex-grow flex items-center justify-center">
        <div className="w-full px-4 text-center">
          <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">
            <div className="flex justify-center mb-6">
              <Construction className="h-20 w-20 text-blue-500" />
            </div>
            
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Página em Desenvolvimento</h1>
            
            <p className="text-gray-600 mb-6">
              Estamos trabalhando para implementar esta funcionalidade. 
              Em breve você terá acesso a todos os recursos do StructFlow!
            </p>
            
            <div className="flex items-center justify-center text-blue-500 mb-6">
              <Clock className="h-5 w-5 mr-2" />
              <span>Lançamento previsto em breve</span>
            </div>
            
            <Link 
              href="/" 
              className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-6 rounded-lg transition duration-200"
            >
              Voltar para a Página Inicial
            </Link>
          </div>
        </div>
      </main>
    </div>
    </>
  );
}