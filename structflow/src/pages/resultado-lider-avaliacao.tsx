import { useRouter } from 'next/router';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import CustomHead from '@/components/CustomHead';
import Link from 'next/link';
import { useCallback, useMemo } from 'react';
import dynamic from 'next/dynamic';

// Components
import EncouragementCard from '@/components/Results/EncouragementCard';
import ImprovementAreas from '@/components/Results/ImprovementAreas';
import { PDFReport } from '@/components/PDFReport';

// Types
import { EncouragementType } from '@/../types/assessment';
import { topics } from '@/../types/assessment';
import { FileIcon } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title);

export default function Results() {
  const router = useRouter();
  const { answers } = router.query;

  // Processamento dos resultados
  const { results, overall, parsedAnswers } = useMemo(() => {
    const parsed = answers ? JSON.parse(answers as string) : {};
    
    const calculatedResults = topics.map(topic => {
      const scores = Object.values(parsed[topic.id] || {});
      const total = scores.reduce((sum: number, val: number) => sum + val, 0);
      const percentage = (total / topic.max) * 100;
      
      const areasToImprove = topic.questions
        .map((question, index) => ({
          question,
          score: scores[index] || 0
        }))
        .filter(item => item.score <= 2);

      return { name: topic.name, percentage, areasToImprove };
    });

    const calculatedOverall = calculatedResults.reduce((sum, res) => sum + res.percentage, 0) / calculatedResults.length;

    return { results: calculatedResults, overall: calculatedOverall, parsedAnswers: parsed };
  }, [answers]);

  const PDFDownloadButton = dynamic(
    () => import('@react-pdf/renderer').then((mod) => {
      const { PDFDownloadLink } = mod;
      return ({ document, fileName, children }: any) => (
        <PDFDownloadLink document={document} fileName={fileName}>
          {({ loading }: any) => (loading ? 'Preparando PDF...' : children)}
        </PDFDownloadLink>
      );
    }),
    { ssr: false }
  );

  // Mensagem de incentivo
  const encouragement = useMemo<EncouragementType>(() => {
    if (overall < 50) return {
      title: 'Continue Crescendo!',
      message: 'Sua jornada de liderança está apenas começando. Reflita sobre as áreas destacadas.',
      emoji: '🙏'
    };
    if (overall < 75) return {
      title: 'Bom Progresso!',
      message: 'Você demonstra qualidades sólidas de liderança cristã.',
      emoji: '✨'
    };
    return {
      title: 'Excelente Liderança!',
      message: 'Parabéns! Suas respostas refletem uma liderança alinhada com os princípios cristãos.',
      emoji: '🌟'
    };
  }, [overall]);

  // Configuração do gráfico
  const chartData = useMemo(() => ({
    labels: results.map(r => r.name),
    datasets: [{
      label: 'Porcentagem',
      data: results.map(r => r.percentage),
      backgroundColor: '#3B82F6'
    }]
  }), [results]);

  // Handlers
  const downloadResults = useCallback(() => {
    const blob = new Blob([JSON.stringify({
      date: new Date().toISOString(),
      overall,
      details: results,
      answers: parsedAnswers
    }, null, 2)], { type: 'application/json' });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resultados-lideranca-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [overall, results, parsedAnswers]);

  const saveResultsLocally = useCallback(() => {
    const savedResults = JSON.parse(localStorage.getItem('leadershipResults') || '[]');
    const newResult = {
      id: Date.now(),
      date: new Date().toISOString(),
      overall,
      details: results
    };
    
    localStorage.setItem('leadershipResults', JSON.stringify([...savedResults, newResult]));
    alert('Resultados salvos com sucesso!');
  }, [overall, results]);

  return (
    <div className="min-h-screen bg-gray-50">
      <CustomHead pageTitle="Resultados da Autoavaliação" />
      
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-12">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold mb-4">Seus Resultados</h1>
          <p className="text-xl">Veja sua análise personalizada de liderança cristã</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <EncouragementCard encouragement={encouragement} overall={overall} />

        {/* Gráfico de Resultados */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-semibold mb-4">Desempenho por Área</h2>
          <div className="h-64">
            <Bar 
              data={chartData} 
              options={{ 
                responsive: true,
                maintainAspectRatio: false,
                scales: { 
                  y: { 
                    beginAtZero: true, 
                    max: 100,
                    ticks: { callback: (value) => `${value}%` }
                  } 
                },
                plugins: { legend: { display: false } }
              }} 
            />
          </div>
        </div>

        <ImprovementAreas results={results} />

        {/* PDF Download Link (renderizado apenas no client-side) */}
        
          
<div className="bg-white p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-xl font-semibold mb-4">Salvar Resultados</h2>
      <div className="grid md:grid-cols-3 gap-4">
      <PDFDownloadButton
  document={<PDFReport results={results} overall={overall} />}
  fileName={`relatorio-lideranca-${new Date().toISOString().split('T')[0]}.pdf`}
>
  <button className="bg-red-100 text-red-600 p-3 rounded-lg hover:bg-red-200 transition flex items-center justify-center gap-2 w-full">
    <FileIcon size={18} /> PDF
  </button>
</PDFDownloadButton>

      </div>
      <p className="text-sm text-gray-500 mt-4">
        Dica: Salve seus resultados para comparar com futuras avaliações.
      </p>
    </div>
        <div className="mt-8 flex justify-center gap-4">
          <Link 
            href="/autoAvaliacoes" 
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition duration-200"
          >
            ↻ Refazer Avaliação
          </Link>
        </div>
      </div>
    </div>
  );
}