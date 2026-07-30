import { useState, useEffect } from 'react';
import { ArrowUp, Phone, MessageCircle } from 'lucide-react';

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-[60] flex flex-col gap-3">
      {/* WhatsApp */}
      <a
        href="https://wa.me/34608232022?text=Hola%20Cecolor%2C%20me%20gustar%C3%ADa%20pedir%20un%20presupuesto"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 rounded-full flex items-center justify-center shadow-xl shadow-emerald-500/30 transition-all hover:scale-110 border border-white/20"
        aria-label="WhatsApp"
      >
        <MessageCircle size={24} className="text-white" />
      </a>

      {/* Llamar */}
      <a
        href="tel:608232022"
        className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 rounded-full flex items-center justify-center shadow-xl shadow-blue-500/30 transition-all hover:scale-110 border border-white/20"
        aria-label="Llamar por teléfono"
      >
        <Phone size={24} className="text-white" />
      </a>

      {/* Back to top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-12 h-12 bg-gradient-to-br from-slate-800 to-slate-900 hover:from-slate-700 hover:to-slate-800 rounded-full flex items-center justify-center shadow-xl transition-all hover:scale-110 animate-fade-in border border-white/20"
          aria-label="Volver arriba"
        >
          <ArrowUp size={22} className="text-white" />
        </button>
      )}
    </div>
  );
}
