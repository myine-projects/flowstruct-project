import Link from 'next/link';
import CustomHead from '@/components/CustomHead';

export default function AboutPage() {
  return (
    <>
      <CustomHead pageTitle="Sobre Nós" />
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="mx-auto w-full max-w-3xl rounded bg-white p-8 shadow">
          <h1 className="mb-4 text-3xl font-bold text-gray-800">Sobre o StructFlow</h1>
          <p className="mb-3 text-gray-700">
            O StructFlow nasceu para ajudar pessoas a construírem discursos mais claros, objetivos e impactantes.
          </p>
          <p className="mb-6 text-gray-700">
            Nossa proposta é unir estrutura guiada, inspiração e prática para facilitar a preparação de mensagens que realmente conectam com o público.
          </p>
          <Link href="/" className="inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
            Voltar para Home
          </Link>
        </div>
      </div>
    </>
  );
}

