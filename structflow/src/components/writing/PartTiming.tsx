import { estimateSeconds, formatDuration } from '@/lib/writing';
import styles from './WritingStudio.module.css';

export default function PartTiming({ text, pace, suggestedSeconds }: { text: string; pace: number; suggestedSeconds?: number }) {
  const seconds = estimateSeconds(text, pace);
  const difference = suggestedSeconds === undefined ? null : seconds - suggestedSeconds;
  return <div className={styles.partTiming}>
    <strong>{seconds ? `Leitura estimada: ${formatDuration(seconds)}` : 'Ainda sem texto para estimar'}</strong>
    {suggestedSeconds !== undefined && <span>Tempo sugerido: {formatDuration(suggestedSeconds)}</span>}
    {seconds > 0 && difference !== null && <small>{difference > 0
      ? `${formatDuration(difference)} acima do sugerido. Veja se há repetições que pode resumir e confirme no ensaio.`
      : difference < 0
        ? `${formatDuration(-difference)} abaixo do sugerido. Se precisar desenvolver, explique melhor a ideia ou sua aplicação. Não é necessário preencher todo o tempo.`
        : 'A estimativa coincide com o tempo sugerido. Confirme no ensaio.'}</small>}
    {suggestedSeconds === undefined && <small>Esta parte não tem uma duração sugerida.</small>}
  </div>;
}
