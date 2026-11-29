import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, Mic, Download, GraduationCap, ClipboardCheck } from 'lucide-react';
import styles from '@/styles/Home.module.css';

const steps = [
  ['Escolha o que vai preparar', 'Discurso, mensagem breve, testemunho ou aula; redação do ENEM, de concurso, de vestibular e outros gêneros.'],
  ['Escreva uma parte de cada vez', 'Cada parte traz uma pergunta de apoio: a abertura de um discurso, o parágrafo de desenvolvimento de uma redação.'],
  ['Revise com critérios claros', 'Ensaie com cronômetro o que vai falar. Nas redações, confira as regras da prova e faça sua autoavaliação.'],
  ['Leve seu texto com você', 'Baixe o PDF, imprima, copie ou envie pelo WhatsApp para alguém revisar.'],
];

export default function Home() {
  return <div className={styles.home}>
    <Head><title>StructFlow | Da ideia ao texto pronto</title><meta name="description" content="Prepare discursos e redações com uma estrutura clara e perguntas de apoio. Escreva com sua voz, revise, ensaie e baixe em PDF. Sem cadastro." /></Head>
    <a className={styles.skip} href="#conteudo">Pular para o conteúdo</a>
    <header className={styles.header}>
      <Link className={styles.brand} href="/" aria-label="StructFlow — início"><Image src="/logoMain.png" alt="StructFlow" width={200} height={75} priority /></Link>
      <nav aria-label="Navegação principal"><Link href="/meus-discursos">Meus textos</Link><a href="#como-funciona">Como funciona</a><Link className={styles.primary} href="/preparar?escolher=1">Começar um texto <ArrowRight size={16} /></Link></nav>
    </header>
    <main id="conteudo">
      <section className={styles.hero}>
        <div><span className={styles.eyebrow}>SUAS IDEIAS. SUA VOZ.</span><h1>Um bom texto começa com um próximo passo.</h1><p>Para falar na igreja ou escrever na prova: prepare discursos e redações com uma estrutura clara, perguntas de apoio e espaço para escrever do seu jeito.</p><div className={styles.actions}><Link className={styles.primary} href="/preparar?escolher=1">Começar um texto <ArrowRight size={18} /></Link><a href="#como-funciona">Conhecer o caminho ↓</a></div><small>Comece sem cadastro. Seus textos ficam salvos neste navegador.</small></div>
        <div className={styles.sheet} aria-label="O que você pode preparar"><div className={styles.sheetHeading}><BookOpen size={22} /><span>O QUE VOCÊ PODE PREPARAR</span></div><h2>Um passo de cada vez.</h2><p>Você não precisa ter o texto inteiro na cabeça para começar.</p><ol>{['Discurso, mensagem breve, testemunho e aula', 'Redação do ENEM', 'Redação de concurso e de vestibular', 'Dissertação expositiva e artigo de opinião'].map((item, i) => <li key={item}><span>{i + 1}</span>{item}</li>)}</ol><div className={styles.note}><ClipboardCheck size={22} /><span>Cada tipo tem suas próprias partes, regras e perguntas de revisão.</span></div></div>
      </section>
      <section id="como-funciona" className={styles.process}><span className={styles.eyebrow}>UM CAMINHO PARA CONSTRUIR</span><h2>Da página em branco ao texto pronto.</h2><div className={styles.grid}>{steps.map(([title, description], i) => <article key={title}><span className={styles.number}>0{i + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div></section>
      <section className={styles.support}><div><span className={styles.eyebrow}>APOIO SEM TIRAR SUA AUTORIA</span><h2>Você escreve. O StructFlow ajuda a organizar.</h2><p>Nada é gerado no seu lugar: as perguntas orientam e o texto é seu. Nos textos para a igreja, experiências pessoais e testemunhos são opcionais; você escolhe o que faz sentido compartilhar.</p></div><ul><li><Mic size={22} /><div><h3>Para falar</h3><p>Roteiro sugerido pelo tempo, ensaio com cronômetro e rolagem, e um cartão de tópicos para não precisar ler.</p></div></li><li><GraduationCap size={22} /><div><h3>Para a prova</h3><p>Estrutura de cada gênero, regras para lembrar e autoavaliação pelos critérios da redação.</p></div></li><li><Download size={22} /><div><h3>Seu texto pronto para levar</h3><p>Exporte em PDF, imprima uma versão limpa ou envie pelo WhatsApp.</p></div></li></ul></section>
      <section className={styles.invite}><h2>O que você quer escrever hoje?</h2><p>Escolha o tipo de texto e comece pelo tema.</p><Link className={styles.primary} href="/preparar?escolher=1">Começar um texto <ArrowRight size={18} /></Link><small>Seus textos ficam neste navegador. Exporte uma cópia para guardar.</small></section>
    </main>
    <footer className={styles.footer}><span>StructFlow · Clareza para suas ideias. Espaço para sua voz.</span><nav aria-label="Outros acessos"><Link href="/guide">Guia</Link><Link href="/contact">Contato</Link><Link href="/privacy">Privacidade</Link></nav></footer>
  </div>;
}
