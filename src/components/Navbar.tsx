import { Moon, Sun, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export default function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certificates', href: '#certificates' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? isDark
              ? 'bg-gray-900/95 backdrop-blur-lg shadow-lg'
              : 'bg-white/95 backdrop-blur-lg shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => scrollToSection('#')}
              className={`text-3xl font-extrabold transition-all duration-300 ${
                isScrolled || isDark ? (isDark ? 'text-white hover:text-blue-400' : 'text-gray-900 hover:text-blue-600') : 'text-white hover:text-blue-200'
              }`}
            >
              <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">K</span>A
            </button>

            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className={`font-semibold text-base transition-all duration-300 hover:scale-110 relative group ${
                    isScrolled || isDark ? (isDark ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600') : 'text-white hover:text-blue-200'
                  }`}
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-violet-600 group-hover:w-full transition-all duration-300"></span>
                </button>
              ))}

              <button
                onClick={toggleTheme}
                className={`p-3 rounded-full transition-all hover:scale-110 hover:rotate-12 shadow-lg ${
                  isScrolled || isDark
                    ? isDark
                      ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900'
                      : 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={22} /> : <Moon size={22} />}
              </button>
            </div>

            <div className="md:hidden flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className={`p-3 rounded-full transition-all shadow-lg ${
                  isScrolled || isDark
                    ? isDark
                      ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900'
                      : 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                    : 'bg-white/20 text-white'
                }`}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={22} /> : <Moon size={22} />}
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 ${
                  isScrolled || isDark ? (isDark ? 'text-white' : 'text-gray-900') : 'text-white'
                }`}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div
          className={`fixed inset-0 z-40 md:hidden ${
            isDark ? 'bg-gray-900' : 'bg-white'
          }`}
          style={{ paddingTop: '80px' }}
        >
          <div className="flex flex-col items-center gap-6 p-6">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className={`text-xl font-medium transition-colors hover:text-blue-600 ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
