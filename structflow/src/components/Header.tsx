import Link from 'next/link';
import Image from 'next/image';
import { FaBook, FaEdit, FaUser, FaSignInAlt } from 'react-icons/fa';

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo e Nome do Site */}
        <Link href="/" className="flex items-center space-x-2">
          <Image src="/FlowStruct.png" alt="FlowStruct Logo" width={40} height={40} />
          <span className="text-[18px] font-bold text-blue-600">StructFlow</span>
        </Link>

        {/* Links de Navegação */}
        <nav className="flex items-center space-x-6">
          <Link href="/guide" className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]">
            <FaBook className="mr-2" />
            Guia
          </Link>
          <Link href="/create" className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]">
            <FaEdit className="mr-2" />
            Criar Discurso
          </Link>
        </nav>

        {/* Login */}
        <div className="flex items-center space-x-4">
          <button className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]">
            <FaSignInAlt className="mr-2" />
            Login
          </button>
          <button className="flex items-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-[14px]">
            <FaUser className="mr-2" />
            Cadastre-se
          </button>
        </div>
      </div>
    </header>
  );
}