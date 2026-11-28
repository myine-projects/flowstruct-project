import Link from 'next/link';


// Componente de rodapé
export default function Footer() {  

return (

<footer className="bg-gray-800 text-white py-12">
<div className="w-full px-4">
  <div className="flex flex-col md:flex-row justify-between">
    <div className="mb-8 md:mb-0">
      <h3 className="text-2xl font-bold mb-4">StructFlow</h3>
      
    </div>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
      <div>
        <h4 className="text-lg font-semibold mb-4">Recursos</h4>
        <ul className="space-y-2">
          <li><Link href="/guide" className="text-gray-400 hover:text-white">Guia de Uso</Link></li>
          <li><Link href="/examples" className="text-gray-400 hover:text-white">Exemplos</Link></li>
          <li><Link href="/meus-discursos" className="text-gray-400 hover:text-white">Meus discursos</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-lg font-semibold mb-4">Empresa</h4>
        <ul className="space-y-2">
          <li><Link href="/about" className="text-gray-400 hover:text-white">Sobre nós</Link></li>
          <li><Link href="/blog" className="text-gray-400 hover:text-white">Blog</Link></li>
          <li><Link href="/contact" className="text-gray-400 hover:text-white">Contato</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-lg font-semibold mb-4">Legal</h4>
        <ul className="space-y-2">
          <li><Link href="/terms" className="text-gray-400 hover:text-white">Termos de Uso</Link></li>
          <li><Link href="/privacy" className="text-gray-400 hover:text-white">Privacidade</Link></li>
        </ul>
      </div>
    </div>
  </div>
  <div className="border-t border-gray-700 mt-8 pt-2 text-center text-gray-400">
    <p>&copy; {new Date().getFullYear()} StructFlow. Todos os direitos reservados.</p>
  </div>
</div>
</footer>

);
}
