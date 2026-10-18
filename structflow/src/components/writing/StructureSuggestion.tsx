import { applyStructure, Draft, formatDuration, speechModel, suggestStructure } from '@/lib/writing';
import styles from './WritingStudio.module.css';

export default function StructureSuggestion({ draft, onApply }: { draft: Draft; onApply: (next: Draft) => void }) {
  if (!draft.minutes || draft.model.id !== speechModel.id) return null;
  const plan = suggestStructure(draft.minutes);
  if (!plan) return <p className={styles.muted}>Para sugerir uma estrutura, informe um número inteiro de 1 a 120 minutos.</p>;
  const proposed = applyStructure(draft, plan);
  const hasText = draft.sections.some(section => section.text.length > 0);
  const applied = draft.structureMinutes === plan.minutes;
  const changedTime = draft.structureMinutes !== undefined && !applied;
  return <section className={styles.structureCard} aria-label="Estrutura sugerida para o tempo disponível">
    <span className={styles.eyebrow}>ROTEIRO SUGERIDO · {plan.minutes} MINUTOS</span>
    <h2>{plan.name}</h2>
    <p>Você tem {plan.minutes} minutos. Este roteiro pode ajudar a organizar sua mensagem. Pode adaptar, remover ou acrescentar partes.</p>
    <ol className={styles.structureList}>{plan.sections.map(section => <li key={section.id}><span>{section.title}</span><strong>{formatDuration(section.suggestedSeconds!)}</strong></li>)}</ol>
    <small>Total: {plan.minutes} min. Os tempos são uma divisão inicial para planejar, não uma medição do texto. Ajuste no ensaio; não é necessário acumular citações para preencher o tempo.</small>
    {changedTime && <p className={styles.notice}>Você mudou a duração. Seu roteiro continua como estava até você aplicar o ajuste abaixo.</p>}
    {draft.imported !== null ? <p className={styles.notice}>Use este roteiro como consulta para revisar seu texto importado. Ele permanece inteiro, sem divisão automática.</p> : <>
      {hasText && <details className={styles.details} open><summary>Como ficará seu rascunho ao aplicar</summary><p>Os trechos existentes mantêm texto, nome e ordem. As partes que faltam entram vazias. Partes extras ficam sem tempo atribuído; redistribua o tempo no ensaio.</p><ol>{proposed.sections.map(section => <li key={section.id}><strong>{section.title}</strong> — {draft.sections.some(old => old.id === section.id) ? 'preservada' : 'nova, em branco'}{section.suggestedSeconds !== undefined ? ` · ${formatDuration(section.suggestedSeconds)}` : ' · sem tempo atribuído'}</li>)}</ol></details>}
      <button type="button" className={styles.primary} onClick={() => onApply(proposed)}>{hasText ? 'Aplicar ajuste preservando meu texto' : 'Usar esta estrutura'}</button>
      {applied && <small role="status">Roteiro de {plan.minutes} min aplicado. Você pode continuar para escrever ou personalizar as partes.</small>}
    </>}
  </section>;
}
