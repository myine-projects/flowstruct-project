import { useEffect, useId, useRef, useState } from 'react';
import { Bot, Lightbulb } from 'lucide-react';
import styles from './OpeningCompanion.module.css';

const preferenceKey = 'structflow.companion.hidden';
const approaches = [
  { label: 'Uma pergunta', tip: 'Pense em uma pergunta que aproxime seu tema da rotina de quem vai ouvir. Depois, apresente o assunto.', example: 'Em meio a tantas atividades, quando reservamos um momento para conversar com Deus? Hoje quero falar sobre a oração no nosso dia a dia.' },
  { label: 'Uma situação', tip: 'Apresente uma situação simples e explique como ela se relaciona com seu tema. Se for imaginária, deixe isso claro.', example: 'Imagine alguém que precisa tomar uma decisão e não sabe por onde começar. Essa situação nos ajuda a pensar em como a oração pode fazer parte das nossas escolhas.' },
  { label: 'Direto ao tema', tip: 'Diga sobre o que vai falar e qual aspecto deseja explorar. Uma ou duas frases já são um começo.', example: 'Hoje quero falar sobre a oração e sobre como podemos encontrar espaço para ela nas pequenas decisões do dia a dia.' },
];

const stages = [
  { title: 'Vamos encontrar o foco?', question: 'Dentro desse tema, o que você gostaria de ajudar as pessoas a compreender?', ideas: [
    { label: 'Escolher uma ideia', tip: 'Escolha um aspecto do tema que caiba no tempo disponível. Que pergunta seu discurso pode explorar?', example: 'Tema: oração. Uma pergunta para explorar: como encontrar espaço para orar na rotina?' },
    { label: 'Pensar em quem ouve', tip: 'Que situação do dia a dia pode aproximar esse assunto de quem vai ouvir?', example: 'Uma rotina cheia de estudos e compromissos pode ser um ponto de partida para falar sobre oração.' },
  ] },
  { title: 'Vamos escrever o começo?', question: 'Você prefere apresentar seu tema com uma pergunta, uma situação ou ir direto ao assunto?', ideas: approaches },
  { title: 'Vamos desenvolver essa ideia?', question: 'O que você quer ensinar neste trecho? E como explicaria isso com suas próprias palavras?', ideas: [
    { label: 'Explicar a referência', tip: 'Depois de identificar a fonte, explique o que você entendeu. Como esse ensinamento se liga ao tema?', example: 'Em Tiago 1:5, encontramos o convite de pedir sabedoria a Deus. Podemos relacionar esse ensinamento às dúvidas que levamos em nossas orações. Esta é uma paráfrase, não uma citação literal.' },
    { label: 'Ligar uma história', tip: 'O que a situação ilustra? Conte o necessário e depois explique a ligação. Identifique histórias imaginárias.', example: 'Imagine um jovem que ora antes de uma conversa difícil. Essa situação ilustra como a oração pode acompanhar nossas decisões diárias.' },
    { label: 'Aplicar e conectar', tip: 'Que atitude concreta se relaciona com essa ideia? Use uma frase de ligação para passar da explicação à prática.', example: 'Como podemos levar essa ideia para a rotina? Um começo é reservar um momento para orar sobre uma decisão e agradecer.' },
  ] },
  { title: 'O que vale reforçar?', question: 'Qual ideia que você já desenvolveu merece ficar no encerramento? Que convite faz sentido a partir dela?', ideas: [
    { label: 'Retomar a mensagem', tip: 'Resuma o que desenvolveu sem introduzir outro assunto. Um convite é opcional.', example: 'Falamos sobre dar espaço à oração em nossas decisões. Nesta semana, podemos reservar um momento para conversar com Deus.' },
    { label: 'Preparar o ensaio', tip: 'Leia em voz alta. Onde você precisa de uma pausa? Alguma frase parece difícil de dizer?', example: 'Ao ler a abertura sobre oração, faça uma pausa depois da pergunta inicial para dar tempo de quem ouve refletir.' },
  ] },
  { title: 'Vamos olhar o conjunto?', question: 'O começo apresenta o assunto que você desenvolveu? O encerramento retoma essa mesma ideia?', ideas: [
    { label: 'Conferir as ligações', tip: 'Leia o final de um parágrafo e o começo do próximo. Falta explicar a ligação entre eles?', example: 'Depois de explicar a oração nas decisões, uma transição possível é: “Essa ideia também pode aparecer em situações simples do dia a dia.”' },
  ] },
  { title: 'Como soa em voz alta?', question: 'Seu ritmo permite que as pessoas acompanhem a mensagem? Onde uma pausa ajudaria?', ideas: [
    { label: 'Ajustar o ritmo', tip: 'Se ultrapassar o tempo, procure repetições antes de acelerar a leitura. Você pode recolher esta ajuda para ensaiar.', example: 'Depois de uma pergunta sobre oração, faça uma pausa. Ao apresentar uma referência, leia com calma antes de explicá-la.' },
  ] },
];

export default function OpeningCompanion({ topic, stage }: { topic: string; stage: number }) {
  // Começa recolhido para não cobrir o texto; abre quando a pessoa pede.
  const [hidden, setHidden] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const helpId = useId();
  const panelId = useId();
  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const context = stages[stage] ?? stages[0];
  const choices = context.ideas;

  useEffect(() => {
    setSelected(null); setExpanded(false);
    // No ensaio (5) o painel cobriria o texto que está sendo lido.
    if (stage === 5) setHidden(true);
  }, [stage]);

  useEffect(() => {
    try { setHidden(window.localStorage.getItem(preferenceKey) !== 'false'); } catch { /* Help remains usable without storage. */ }
  }, []);

  function changeVisibility(value: boolean) {
    setHidden(value);
    if (value) launcher.current?.focus();
    else window.requestAnimationFrame(() => panel.current?.focus());
    try { window.localStorage.setItem(preferenceKey, String(value)); } catch { /* Keep the preference for this visit. */ }
  }

  return <aside className={styles.dock} aria-label="Companheiro de escrita">
    <div id={panelId} ref={panel} tabIndex={-1} hidden={hidden} className={styles.companion} onKeyDown={event => { if (event.key === 'Escape') { event.stopPropagation(); changeVisibility(true); } }}>
    <div className={styles.header}>
      <span className={styles.avatar} aria-hidden="true"><Bot size={34} strokeWidth={1.6} /></span>
      <strong>{context.title}</strong>
      <button type="button" onClick={() => changeVisibility(true)} aria-label="Recolher companheiro de escrita">Recolher</button>
    </div>
    {topic.trim() && <p className={styles.topic}>Seu tema: <strong>{topic.trim()}</strong></p>}
    <p>{context.question}</p>
    <button type="button" aria-expanded={expanded} aria-controls={helpId} onClick={() => setExpanded(!expanded)}><Lightbulb size={17} aria-hidden="true" />{expanded ? 'Recolher ideias' : stage === 1 ? 'Me ajuda a começar' : 'Me ajuda a pensar'}</button>
    <div id={helpId} hidden={!expanded}>
      <div className={styles.choices} role="group" aria-label="Caminhos para desenvolver sua ideia">
        {choices.map((approach, index) => <button key={approach.label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{approach.label}</button>)}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {selected !== null && choices[selected] && <div className={styles.example}>
          <p>{choices[selected].tip}</p>
          <small>Exemplo sobre oração — adapte ao seu tema:</small>
          <blockquote>{choices[selected].example}</blockquote>
          <p>Use a ideia que fizer sentido para você. Escreva ou ajuste seu texto no editor.</p>
        </div>}
      </div>
    </div>
    </div>
    <button ref={launcher} type="button" className={styles.launcher} aria-expanded={!hidden} aria-controls={panelId} onClick={() => changeVisibility(!hidden)}><Bot size={28} aria-hidden="true" /><span>{hidden ? 'Precisa de uma ideia?' : 'Seu companheiro'}</span></button>
  </aside>;
}
