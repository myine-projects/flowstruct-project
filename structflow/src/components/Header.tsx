import Link from 'next/link';
import Image from 'next/image';
import { FaBook, FaEdit, FaUser, FaSignInAlt, FaBars } from 'react-icons/fa';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isVisible, setIsVisible] = useState(true); // Controla a visibilidade do Header
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // Controla o menu mobile
  const [lastScrollY, setLastScrollY] = useState(0);

  // Efeito para controlar a visibilidade do Header com base no scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
  
      if (currentScrollY === 0) {
        // No topo: Header estático
        setIsVisible(true);
        // document.body.style.paddingTop = '0'; 
      } else {
        // Durante o scroll: Header fixo
        if (currentScrollY > lastScrollY) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
        // document.body.style.paddingTop = '4rem'; // Ajuste o padding conforme a altura do Header
      }
  
      setLastScrollY(currentScrollY);
    };
  
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`bg-white shadow-sm fixed w-full top-0 left-0 z-50 transition-transform duration-300 h-16 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="container mx-auto flex justify-between items-center p-4 h-full">
        {/* Logo e Nome do Site */}
        <Link href="/" className="flex items-center space-x-2">
          <Image src="/mainlogo.png" alt="FlowStruct Logo" width={150} height={40} />
        </Link>

        {/* Menu Hambúrguer para Mobile */}
        <button
          className="lg:hidden text-gray-800 hover:text-blue-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <FaBars className="text-2xl" />
        </button>

        {/* Links de Navegação (Desktop) */}
        <nav className="hidden lg:flex items-center space-x-6">
          <Link href="/guide" className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]">
            <FaBook className="mr-2" />
            Guia
          </Link>
          <Link href="/create" className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]">
            <FaEdit className="mr-2" />
            Criar Discurso
          </Link>
        </nav>

        {/* Login (Desktop) */}
        <div className="hidden lg:flex items-center space-x-4">
          <Link href={'/develop'}>
          <button className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]">
            <FaSignInAlt className="mr-2" />
            Login
          </button>
          </Link>
          <Link href={'/develop'}>
          <button className="flex items-center bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700 text-[14px]">
            <FaUser className="mr-2" />
            Cadastre-se 
          </button>
          </Link>
        </div>
      </div>

      {/* Menu Mobile (Abre/Fecha com o botão hambúrguer) */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white shadow-md">
          <nav className="flex flex-col space-y-4 p-4">
            <Link
              href="/guide"
              className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaBook className="mr-2" />
              Guia
            </Link>
            <Link
              href="/create"
              className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaEdit className="mr-2" />
              Criar Discurso
            </Link>
          </nav>

          <div className="flex flex-col space-y-4 p-4 border-t">
            <button className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]">
              <FaSignInAlt className="mr-2" />
              Login
            </button>
            <button className="flex items-center bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700 text-[14px]">
              <FaUser className="mr-2" />
              Cadastre-se
            </button>
          </div>
        </div>
      )}
    </header>
  );
}