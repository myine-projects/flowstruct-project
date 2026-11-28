import Link from 'next/link';
import Image from 'next/image';
import { FaBook, FaEdit, FaBars, FaFolderOpen } from 'react-icons/fa';
import { useState } from 'react';

const links = [
  { href: '/guide', label: 'Guia', icon: FaBook },
  { href: '/preparar', label: 'Preparar discurso', icon: FaEdit },
  { href: '/meus-discursos', label: 'Meus discursos', icon: FaFolderOpen },
];

// Cabeçalho das páginas de conteúdo. Início, preparador e Meus discursos têm o próprio.
export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm fixed w-full top-0 left-0 z-50 h-16">
      <div className="container mx-auto flex justify-between items-center p-4 h-full">
        <Link href="/" className="flex items-center space-x-2">
          <Image src="/logoMain.png" alt="StructFlow — início" width={150} height={40} />
        </Link>

        <button
          className="lg:hidden text-gray-800 hover:text-blue-600"
          aria-label="Abrir menu"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <FaBars className="text-2xl" />
        </button>

        <nav className="hidden lg:flex items-center space-x-6">
          {links.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]">
              <Icon className="mr-2" />
              {label}
            </Link>
          ))}
        </nav>
      </div>

      {isMobileMenuOpen && (
        <nav className="lg:hidden bg-white shadow-md flex flex-col space-y-4 p-4">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Icon className="mr-2" />
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
