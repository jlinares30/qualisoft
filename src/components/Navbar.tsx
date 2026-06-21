import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glassmorphism shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <a href="#hero" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
                Q
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl text-slate-900 tracking-tight leading-none group-hover:text-blue-600 transition-colors">
                  QualiSoft
                </span>
                <span className="text-[9px] font-semibold text-slate-500 tracking-wider uppercase mt-1">
                  ISO/IEC 29110
                </span>
              </div>
            </a>
          </div>

          {/* Enlaces de Navegación (Escritorio) */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#servicios"
              className="text-slate-600 hover:text-blue-600 font-medium text-sm transition-colors"
            >
              Servicios
            </a>
            <a
              href="#metodologia"
              className="text-slate-600 hover:text-blue-600 font-medium text-sm transition-colors"
            >
              Nuestra Garantía
            </a>
            <a
              href="#workspace"
              className="text-slate-600 hover:text-blue-600 font-medium text-sm transition-colors"
            >
              Workspace Cliente
            </a>
          </div>

          {/* Botones de Acción (Escritorio) */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="#auditoria"
              className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-blue-600 border border-slate-300 hover:border-blue-600 rounded-lg transition-all duration-200"
            >
              Agendar Auditoría
            </a>
            <a
              href="#workspace-demo"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md hover:shadow-lg hover:shadow-blue-500/20 transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Acceso al Workspace
            </a>
          </div>

          {/* Botón Menú Móvil */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-600 hover:text-blue-600 hover:bg-slate-100 focus:outline-none transition-colors"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Abrir menú principal</span>
              {isOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Menú Móvil (Desplegable) */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-screen opacity-100 py-4 shadow-inner bg-white/95 backdrop-blur-md border-b border-slate-200' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
        id="mobile-menu"
      >
        <div className="px-4 pt-2 pb-3 space-y-1 sm:px-3">
          <a
            onClick={() => setIsOpen(false)}
            href="#servicios"
            className="block px-3 py-2.5 rounded-md text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 transition-colors"
          >
            Servicios
          </a>
          <a
            onClick={() => setIsOpen(false)}
            href="#metodologia"
            className="block px-3 py-2.5 rounded-md text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 transition-colors"
          >
            Nuestra Garantía
          </a>
          <a
            onClick={() => setIsOpen(false)}
            href="#workspace"
            className="block px-3 py-2.5 rounded-md text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 transition-colors"
          >
            Workspace Cliente
          </a>
          <div className="pt-4 border-t border-slate-200 mt-4 flex flex-col space-y-3">
            <a
              onClick={() => setIsOpen(false)}
              href="#auditoria"
              className="text-center px-4 py-2.5 text-base font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Agendar Auditoría
            </a>
            <a
              onClick={() => setIsOpen(false)}
              href="#workspace-demo"
              className="text-center px-4 py-2.5 text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md transition-colors"
            >
              Acceso al Workspace
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
