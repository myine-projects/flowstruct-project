import { Topic, Answers } from '@/../types/assessment';

interface Props {
  topic: Topic;
  answers: { [key: number]: number };
  onAnswer: (topicId: number, questionIndex: number, value: number) => void;
}

export default function TopicSection({ topic, answers, onAnswer, showValidation }: Props & { showValidation?: boolean }) {
  return (
    <div className="space-y-3 sm:space-y-4">
      {topic.questions.map((question, index) => (
        <div 
          key={index} 
          className={`border p-3 sm:p-4 rounded ${
            showValidation && answers[index] === undefined ? 'border-red-200 bg-red-50' : ''
          }`}
        >
          <p className="mb-2 text-sm sm:text-base">{question}</p>
          <div className="flex flex-wrap gap-2 sm:gap-4">
            {['Nunca', 'Às Vezes', 'Frequentemente', 'Sempre'].map((label, value) => (
              <label key={value} className="flex items-center text-xs sm:text-sm">
                <input
                  type="radio"
                  name={`${topic.id}_${index}`}
                  value={value + 1}
                  checked={answers[index] === value + 1}
                  onChange={() => onAnswer(topic.id, index, value + 1)}
                  className="mr-1 sm:mr-2"
                />
                {label}
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}