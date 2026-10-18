import {Result} from '@/../types/assessment';

interface ImprovementAreasProps {
  results: Result[];
}

export default function ImprovementAreas({ results }: ImprovementAreasProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Oportunidades de Crescimento</h2>
      
      {results.filter(topic => topic.areasToImprove.length > 0).length > 0 ? (
        <div className="space-y-6">
          {results.filter(topic => topic.areasToImprove.length > 0).map(topic => (
            <div key={topic.name} className="border-b pb-4 last:border-b-0 last:pb-0">
              <h3 className="text-lg font-medium text-blue-600 mb-2">
                {topic.name} <span className="text-gray-500 text-sm">({topic.percentage.toFixed(0)}%)</span>
              </h3>
              <ul className="space-y-2 pl-5 list-disc">
                {topic.areasToImprove.map((item, index) => (
                  <li key={index} className="text-gray-700">
                    {item.question} <span className="text-red-500 text-sm">(Pontuação: {item.score})</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-800">
          <p>ðŸŽ‰ Incrível! Você não tem áreas críticas para melhorar.</p>
        </div>
      )}
    </div>
  );
}
