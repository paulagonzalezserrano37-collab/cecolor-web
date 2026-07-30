import { useState, useEffect } from 'react';
import { Cookie, Check, X, ShieldCheck } from 'lucide-react';

const COOKIE_KEY = 'cecolor-cookie-consent';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(COOKIE_KEY);
    if (!stored) {
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const dismiss = (value: string) => {
    localStorage.setItem(COOKIE_KEY, value);
    setClosing(true);
    setTimeout(() => setVisible(false), 400);
  };

  if (!visible) return null;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-[90] px-4 sm:px-6 pb-4 sm:pb-6 ${closing ? 'animate-slide-down' : 'animate-slide-up'}`}
    >
      <div className="max-w-4xl mx-auto glass-cookie rounded-2xl overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start gap-5 p-5 sm:p-6">
          <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-md">
            <Cookie size={24} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <h3 className="text-slate-900 font-bold text-sm">Cookies y privacidad</h3>
              <ShieldCheck size={14} className="text-emerald-500" />
            </div>
            <p className="text-slate-500 text-xs leading-relaxed mb-1">
              En Cecolor utilizamos cookies propias para garantizar el correcto funcionamiento de la web, recordar tus preferencias y mejorar tu experiencia de navegación.
            </p>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              No compartimos tus datos con terceros ni utilizamos cookies de seguimiento publicitario. Puedes aceptar todas, o rechazar las no esenciales. Consulta nuestra política de privacidad para más información.
            </p>
          </div>
          <div className="flex items-center gap-2.5 w-full sm:w-auto flex-shrink-0">
            <button
              onClick={() => dismiss('declined')}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 text-slate-500 hover:text-slate-700 hover:bg-slate-100/50 text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors border border-slate-200/60"
            >
              <X size={14} /> Rechazar
            </button>
            <button
              onClick={() => dismiss('accepted')}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition-colors shadow-sm"
            >
              <Check size={14} /> Aceptar todo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
