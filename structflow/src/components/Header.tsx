import Link from 'next/link';
import Image from 'next/image';
import { FaLayerGroup , FaBook, FaEdit, FaUser, FaSignInAlt, FaBars, FaChartBar, FaSignOutAlt } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';

export default function Header() {
  const { user, signOut } = useAuth();
  const [isVisible, setIsVisible] = useState(true); // Controla a visibilidade do Header
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // Controla o menu mobile
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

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

 // Função para lidar com o logout
 const handleLogout = async () => {
  try {
    await signOut();
    // O redirecionamento já está sendo feito no AuthContext
  } catch (error) {
    console.error('Erro ao fazer logout:', error);
  }
};

  return (
    <header
      className={`bg-white shadow-sm fixed w-full top-0 left-0 z-50 transition-transform duration-300 h-16 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="container mx-auto flex justify-between items-center p-4 h-full">
        {/* Logo e Nome do Site */}
        <Link href="/" className="flex items-center space-x-2">
          <Image src="/logoMain.png" alt="StructFlow Logo" width={150} height={40} />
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
          <Link href="/preparar" className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]">
            <FaEdit className="mr-2" />
            Criar Discurso
          </Link>
          <Link href="/templates" className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]">
  <FaLayerGroup className="mr-2" />
  Templates
</Link>
          {user && (
            <Link href="/dashboard1" className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]">
              <FaChartBar className="mr-2" />
              Dashboard
            </Link>
          )}
        </nav>

        {/* Login/Perfil (Desktop) */}
        <div className="hidden lg:flex items-center space-x-4">
          {user ? (
            <div className="relative">
              <button 
                className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <FaUser className="mr-2" />
                Meu Perfil
              </button>
              
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                  <Link href="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Configurações
                  </Link>
                  <button 
                    onClick={handleLogout} 
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <FaSignOutAlt className="inline mr-2" />
                    Sair
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/signin">
                <button className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]">
                  <FaSignInAlt className="mr-2" />
                  Login
                </button>
              </Link>
              <Link href="/signup">
                <button className="flex items-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-[14px]">
                  <FaUser className="mr-2" />
                  Cadastre-se 
                </button>
              </Link>
            </>
          )}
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
              href="/preparar"
              className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaEdit className="mr-2" />
              Criar Discurso
            </Link>
            <Link
  href="/templates"
  className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]"
  onClick={() => setIsMobileMenuOpen(false)}
>
  <FaLayerGroup className="mr-2" />
  Templates
</Link>
            {user && (
              <Link
                href="/dashboard1"
                className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <FaChartBar className="mr-2" />
                Dashboard
              </Link>
            )}
          </nav>

          <div className="flex flex-col space-y-4 p-4 border-t">
            {user ? (
              <>
                <Link
                  href="/profile"
                  className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <FaUser className="mr-2" />
                  Meu Perfil
                </Link>
                <button 
                  onClick={handleLogout}
                  className="flex items-center text-red-500 hover:text-red-700 text-[14px]"
                >
                  <FaSignOutAlt className="mr-2" />
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link href="/signin" onClick={() => setIsMobileMenuOpen(false)}>
                  <button className="flex items-center text-gray-800 hover:text-blue-600 text-[14px]">
                    <FaSignInAlt className="mr-2" />
                    Login
                  </button>
                </Link>
                <Link href="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                  <button className="flex items-center bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700 text-[14px]">
                    <FaUser className="mr-2" />
                    Cadastre-se
                  </button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

