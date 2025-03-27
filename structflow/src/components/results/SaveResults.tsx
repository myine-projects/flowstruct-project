import { DownloadIcon, FileIcon, SaveIcon } from 'lucide-react';
import { ReactNode } from 'react';
import { PDFReport } from '../PDFReport';



export default function SaveResults({ 
  onDownloadJSON, 
  pdfDocument,
  onSaveLocal 
}: {
  onDownloadJSON: () => void,
  pdfDocument: ReactNode,
  onSaveLocal: () => void
}) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-xl font-semibold mb-4">Salvar Resultados</h2>
      <div className="grid md:grid-cols-3 gap-4">
        <button 
          onClick={onDownloadJSON}
          className="bg-blue-100 text-blue-600 p-3 rounded-lg hover:bg-blue-200 transition flex items-center justify-center gap-2"
        >
          <DownloadIcon size={18} /> JSON
        </button>
        
        <button 
          onClick={onSaveLocal}
          className="bg-green-100 text-green-600 p-3 rounded-lg hover:bg-green-200 transition flex items-center justify-center gap-2"
        >
          <SaveIcon size={18} /> Salvar Local
        </button>
      </div>
      <p className="text-sm text-gray-500 mt-4">
        Dica: Salve seus resultados para comparar com futuras avaliações.
      </p>
    </div>
  );
}