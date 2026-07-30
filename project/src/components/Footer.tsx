import { Phone, Mail, MapPin, Instagram, ArrowRight } from 'lucide-react';

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-b from-black via-slate-950 to-black text-white/40 overflow-hidden">
      <div className="h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-orange-500/4 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span className="text-white font-black text-2xl tracking-[0.22em] uppercase">CECOLOR</span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Centro especializado en fotografía, revelado, impresión y regalos personalizados.
              Calidad profesional y trato cercano en Navalmoral de la Mata.
            </p>
            <a href="https://instagram.com/cecolor.navalmoral_" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-all border border-white/10 hover:border-white/20">
              <Instagram size={18}/> @cecolor.navalmoral_
            </a>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Contacto</h4>
            <div className="space-y-3 text-sm">
              <a href="tel:608232022" className="flex items-center gap-3 hover:text-white transition-colors">
                <Phone size={16} className="text-white/50"/> 608 232 022
              </a>
              <a href="mailto:cecolor25@gmail.com" className="flex items-center gap-3 hover:text-white transition-colors">
                <Mail size={16} className="text-white/50"/> cecolor25@gmail.com
              </a>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-white/50 mt-0.5"/> C. Urbano González Serrano, Navalmoral de la Mata, Cáceres
              </div>
            </div>
            <a href="https://www.google.com/maps?q=C.+Urbano+González+Serrano,+Navalmoral+de+la+Mata,+Cáceres" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-4 bg-white/5 hover:bg-white/10 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-all border border-white/10 hover:border-white/20">
              <MapPin size={16}/> Ver en Google Maps
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Enlaces Rápidos</h4>
            <div className="space-y-2.5 text-sm">
              {[
                { label: 'Inicio', href: '#inicio' },
                { label: 'Foto DNI', href: '#foto-dni' },
                { label: 'Revelado Digital', href: '#revelado-digital' },
                { label: 'Revelado Analógico', href: '#revelado-analogico' },
                { label: 'Gran Formato', href: '#gran-formato' },
                { label: 'Foto Regalo', href: '#foto-regalo' },
                { label: 'Enmarcaciones', href: '#enmarcaciones' },
                { label: 'Packs de Fotos', href: '#packs-fotos' },
                { label: 'Presupuesto', href: '#presupuesto' },
              ].map((link) => (
                <button key={link.href} onClick={() => scrollTo(link.href)} className="flex items-center gap-2 hover:text-white transition-colors group">
                  <ArrowRight size={14} className="text-white/50 group-hover:translate-x-1 transition-transform"/> {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>© {new Date().getFullYear()} Cecolor. Todos los derechos reservados.</p>
          <p className="flex items-center gap-2">
            Navalmoral de la Mata · Cáceres · España
          </p>
        </div>
      </div>
    </footer>
  );
}
