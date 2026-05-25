import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Zap } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export default function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-dark-950/80 backdrop-blur-md py-4 border-b border-dark-900' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-tr from-accent-500 to-primary-500 p-2 rounded-xl text-white shadow-lg shadow-accent-500/20">
              <Zap className="h-6 w-6" />
            </div>
            <span className="font-display font-extrabold text-2xl tracking-wider bg-gradient-to-r from-white via-dark-100 to-dark-300 bg-clip-text text-transparent">
              NEO<span className="text-accent-500">STRIDE</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#hero" className="text-sm font-medium text-dark-300 hover:text-white transition-colors">Inicio</a>
            <a href="#features" className="text-sm font-medium text-dark-300 hover:text-white transition-colors">Tecnología</a>
            <a href="#customize" className="text-sm font-medium text-dark-300 hover:text-white transition-colors">Personalizar</a>
            <a href="#testimonials" className="text-sm font-medium text-dark-300 hover:text-white transition-colors">Reseñas</a>
            <a href="#faq" className="text-sm font-medium text-dark-300 hover:text-white transition-colors">FAQs</a>
          </div>

          {/* CTA & Cart Actions */}
          <div className="hidden md:flex items-center space-x-6">
            <button 
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl bg-dark-900 border border-dark-800 hover:border-accent-500/40 hover:bg-dark-800 text-dark-200 hover:text-accent-400 transition-all duration-300"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent-500 text-[10px] font-bold text-white ring-2 ring-dark-950 animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
            <a 
              href="#customize"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 font-display font-semibold text-sm text-white shadow-lg shadow-accent-500/25 hover:shadow-accent-500/35 hover:-translate-y-0.5 transition-all duration-300"
            >
              Comprar Ahora
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <button 
              onClick={onOpenCart}
              className="relative p-2 rounded-xl bg-dark-900 border border-dark-800 text-dark-200"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-accent-500 text-[9px] font-bold text-white ring-1 ring-dark-950">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl bg-dark-900 border border-dark-800 text-dark-300 hover:text-white"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
        isMobileMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 bg-dark-950/95 border-b border-dark-900 backdrop-blur-lg">
          <a 
            href="#hero" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-4 py-3 rounded-lg text-base font-medium text-dark-200 hover:bg-dark-900 hover:text-white"
          >
            Inicio
          </a>
          <a 
            href="#features" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-4 py-3 rounded-lg text-base font-medium text-dark-200 hover:bg-dark-900 hover:text-white"
          >
            Tecnología
          </a>
          <a 
            href="#customize" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-4 py-3 rounded-lg text-base font-medium text-dark-200 hover:bg-dark-900 hover:text-white"
          >
            Personalizar
          </a>
          <a 
            href="#testimonials" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-4 py-3 rounded-lg text-base font-medium text-dark-200 hover:bg-dark-900 hover:text-white"
          >
            Reseñas
          </a>
          <a 
            href="#faq" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-4 py-3 rounded-lg text-base font-medium text-dark-200 hover:bg-dark-900 hover:text-white"
          >
            FAQs
          </a>
          <div className="px-4 py-3">
            <a 
              href="#customize"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-center py-3 rounded-xl bg-gradient-to-r from-accent-500 to-accent-600 font-display font-semibold text-white shadow-lg"
            >
              Comprar Ahora
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
