import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useBudgetModal } from '@/components/BudgetModalContext';

const MAIN_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Foto DNI', href: '#foto-dni' },
  { label: 'Foto Regalo', href: '#foto-regalo' },
  { label: 'Cámaras Instantáneas', href: '#camaras-instantaneas' },
  { label: 'Revelado Digital', href: '#revelado-digital' },
  { label: 'Gran Formato', href: '#gran-formato' },
];

const SERVICIOS = [
  { label: 'Digitalización VHS', href: '#vhs' },
  { label: 'Revelado Analógico', href: '#revelado-analogico' },
  { label: 'Fotocopias', href: '#otros-servicios' },
  { label: 'Marquetería', href: '#enmarcaciones' },
  { label: 'Novedades', href: '#novedades' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [serviciosOpen, setServiciosOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openModal } = useBudgetModal();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setServiciosOpen(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setServiciosOpen(false);
    setMobileOpen(false);
  };

  const handlePresupuesto = () => {
    openModal();
    setServiciosOpen(false);
    setMobileOpen(false);
  };

  const navBtnClass =
    'text-slate-600 hover:text-slate-900 text-sm font-medium px-3 py-2 rounded-lg hover:bg-slate-100/80 transition-colors whitespace-nowrap';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm'
          : 'bg-white/80 backdrop-blur-sm border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => scrollTo('#inicio')} className="flex-shrink-0">
            <span className="text-xl font-black tracking-[0.18em] uppercase text-slate-900">
              CECOLOR
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {MAIN_LINKS.map((item) => (
              <button key={item.href} onClick={() => scrollTo(item.href)} className={navBtnClass}>
                {item.label}
              </button>
            ))}

            {/* Servicios dropdown */}
            <div className="relative">
              <button
                onClick={() => setServiciosOpen((v) => !v)}
                className={`${navBtnClass} flex items-center gap-1`}
              >
                Servicios
                <ChevronDown size={14} className={`transition-transform ${serviciosOpen ? 'rotate-180' : ''}`} />
              </button>
              {serviciosOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setServiciosOpen(false)} />
                  <div className="absolute right-0 top-full mt-1 w-52 bg-white rounded-xl shadow-xl shadow-slate-900/10 border border-slate-200 py-1.5 z-20 animate-fade-in">
                    {SERVICIOS.map((item) => (
                      <button
                        key={item.label}
                        onClick={() => scrollTo(item.href)}
                        className="w-full text-left text-slate-600 hover:text-slate-900 hover:bg-slate-50 text-sm font-medium px-4 py-2.5 transition-colors whitespace-nowrap"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <button onClick={handlePresupuesto} className={navBtnClass}>
              Contacto
            </button>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Menú"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 animate-fade-in">
          <nav className="px-4 py-3 space-y-0.5 max-h-[calc(100vh-4rem)] overflow-y-auto">
            {MAIN_LINKS.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="w-full text-left text-slate-600 hover:text-slate-900 hover:bg-slate-50 text-sm font-medium px-4 py-3 rounded-lg transition-colors"
              >
                {item.label}
              </button>
            ))}

            {/* Servicios collapsible */}
            <div className="pt-1">
              <button
                onClick={() => setServiciosOpen((v) => !v)}
                className="w-full text-left text-slate-600 hover:text-slate-900 hover:bg-slate-50 text-sm font-medium px-4 py-3 rounded-lg transition-colors flex items-center justify-between"
              >
                Servicios
                <ChevronDown size={14} className={`transition-transform ${serviciosOpen ? 'rotate-180' : ''}`} />
              </button>
              {serviciosOpen && (
                <div className="pl-4 pt-0.5 space-y-0.5">
                  {SERVICIOS.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => scrollTo(item.href)}
                      className="w-full text-left text-slate-500 hover:text-slate-900 hover:bg-slate-50 text-sm px-4 py-2.5 rounded-lg transition-colors"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={handlePresupuesto}
              className="w-full text-left text-slate-900 font-semibold bg-slate-100 text-sm px-4 py-3 rounded-lg transition-colors mt-1"
            >
              Contacto
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
