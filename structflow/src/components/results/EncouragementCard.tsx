import { EncouragementType } from '@/../types/assessment';

export default function EncouragementCard({ encouragement, overall }: { encouragement: EncouragementType, overall: number }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-blue-500 mb-8">
      <h2 className="text-xl font-semibold mb-4">Sua Média Geral</h2>
      <div className="flex items-center justify-between">
        <div className="text-5xl font-bold text-blue-600">
          {overall.toFixed(0)}%
        </div>
        <div className="text-right">
          <p className="text-lg font-medium">{encouragement.title} {encouragement.emoji}</p>
          <p className="text-gray-600">{encouragement.message}</p>
        </div>
      </div>
    </div>
  );
}
