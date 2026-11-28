import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, Mic, Download, Bot } from 'lucide-react';
import styles from '@/styles/Home.module.css';

const steps = [
  ['Escolha o tema e o tempo', 'Receba uma sugestão de estrutura para organizar o que deseja compartilhar.'],
  ['Escreva uma parte de cada vez', 'Prepare a abertura, explique referências e conecte histórias à sua mensagem.'],
  ['Revise e ensaie', 'Leia o conjunto, acompanhe a estimativa de tempo e pratique em voz alta.'],
  ['Leve seu discurso com você', 'Baixe o PDF, imprima ou copie o texto para usar onde preferir.'],
];

export default function Home() {
  return <div className={styles.home}>
    <Head><title>StructFlow | Do tema ao seu discurso</title><meta name="description" content="Prepare seu discurso com perguntas de apoio, exemplos e uma estrutura adaptada ao tempo. Escreva com sua voz, revise, ensaie e baixe em PDF." /></Head>
    <a className={styles.skip} href="#conteudo">Pular para o conteúdo</a>
    <header className={styles.header}>
      <Link className={styles.brand} href="/" aria-label="StructFlow — início"><Image src="/logoMain.png" alt="StructFlow" width={200} height={75} priority /></Link>
      <nav aria-label="Navegação principal"><Link href="/meus-discursos">Meus discursos</Link><a href="#como-funciona">Como funciona</a><Link className={styles.primary} href="/preparar">Preparar discurso <ArrowRight size={16} /></Link></nav>
    </header>
    <main id="conteudo">
      <section className={styles.hero}>
        <div><span className={styles.eyebrow}>SUAS IDEIAS. SUA VOZ.</span><h1>Uma boa mensagem começa com um próximo passo.</h1><p>Do primeiro pensamento ao momento de falar: prepare seu discurso com uma estrutura clara, perguntas de apoio e espaço para escrever do seu jeito.</p><div className={styles.actions}><Link className={styles.primary} href="/preparar">Preparar meu discurso <ArrowRight size={18} /></Link><a href="#como-funciona">Conhecer o caminho ↓</a></div><small>Comece sem cadastro. Seu rascunho fica salvo neste navegador.</small></div>
        <div className={styles.sheet} aria-label="Exemplo de estrutura de um discurso"><div className={styles.sheetHeading}><BookOpen size={22} /><span>DO TEMA AO ENSAIO</span></div><h2>Um passo de cada vez.</h2><p>Você não precisa ter o discurso inteiro na cabeça para começar.</p><ol>{['Apresente o tema', 'Explique uma ideia', 'Conecte com a vida', 'Retome a mensagem'].map((item, i) => <li key={item}><span>{i + 1}</span>{item}</li>)}</ol><div className={styles.note}><Bot size={22} /><span>Precisa de uma ideia? O companheiro oferece perguntas e exemplos quando você quiser.</span></div></div>
      </section>
      <section id="como-funciona" className={styles.process}><span className={styles.eyebrow}>UM CAMINHO PARA CONSTRUIR</span><h2>Da página em branco ao discurso pronto para ensaiar.</h2><div className={styles.grid}>{steps.map(([title, description], i) => <article key={title}><span className={styles.number}>0{i + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div></section>
      <section className={styles.support}><div><span className={styles.eyebrow}>APOIO SEM TIRAR SUA AUTORIA</span><h2>Você escreve. O StructFlow ajuda a organizar.</h2><p>Um espaço pensado para quem prepara mensagens na igreja, inclusive para quem está começando. Experiências pessoais e testemunhos são opcionais: você escolhe o que faz sentido compartilhar.</p></div><ul><li><BookOpen size={22} /><div><h3>Referências com contexto</h3><p>Consulte a biblioteca dentro da preparação e explique as referências com suas palavras.</p></div></li><li><Mic size={22} /><div><h3>Tempo para praticar</h3><p>Compare a duração estimada das partes e confirme seu ritmo no ensaio.</p></div></li><li><Download size={22} /><div><h3>Seu texto pronto para levar</h3><p>Exporte o discurso em PDF ou imprima uma versão limpa.</p></div></li></ul></section>
      <section className={styles.invite}><h2>Qual mensagem você quer compartilhar?</h2><p>Comece com um tema. O próximo passo é escrever sua abertura.</p><Link className={styles.primary} href="/preparar">Começar ou continuar meu rascunho <ArrowRight size={18} /></Link><small>Seus discursos ficam neste navegador. Exporte o texto para guardar uma cópia.</small></section>
    </main>
    <footer className={styles.footer}><span>StructFlow · Clareza para suas ideias. Espaço para sua voz.</span><nav aria-label="Outros acessos"><Link href="/dashboard1">Discursos da versão anterior</Link><Link href="/contact">Contato</Link><Link href="/privacy">Privacidade</Link></nav></footer>
  </div>;
}
