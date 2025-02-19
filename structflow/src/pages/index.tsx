import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto p-4 text-center">
      <h1 className="text-4xl text-black font-bold mb-4">FlowStruct</h1>
      <p className="text-lg text-black mb-8">Crie discursos poderosos com clareza e naturalidade.</p>
      <div className="space-x-4">
        <Link href="/guide" className="bg-blue-500 text-white px-4 py-2 rounded">
          Como estruturar um discurso
        </Link>
        <Link href="/create" className="bg-green-500 text-white px-4 py-2 rounded">
          Criar meu discurso
        </Link>
      </div>
    </div>
  );
}