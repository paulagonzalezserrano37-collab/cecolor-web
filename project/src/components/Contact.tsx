import { useEffect, useRef } from 'react';
import {
  Phone, Mail, MessageCircle, MapPin, Clock, Navigation,
  CreditCard, Wallet, Instagram, Send,
} from 'lucide-react';
import BudgetForm from '@/components/BudgetForm';

const SCHEDULE = [
  { day: 'Lunes', hours: ['9:30–14:00', '17:30–20:30'], open: true },
  { day: 'Martes', hours: ['9:30–14:00', '17:30–20:30'], open: true },
  { day: 'Miércoles', hours: ['9:30–14:00', '17:30–20:30'], open: true },
  { day: 'Jueves', hours: ['9:30–14:00', '17:30–20:30'], open: true },
  { day: 'Viernes', hours: ['9:30–14:00', '17:30–20:30'], open: true },
  { day: 'Sábado', hours: ['10:00–14:00'], open: true },
  { day: 'Domingo', hours: ['Cerrado'], open: false },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible')); }), { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const today = new Date().getDay();
  const todayIndex = today === 0 ? 6 : today - 1;

  return (
    <section id="presupuesto" ref={sectionRef} className="relative py-20 sm:py-24 bg-slate-900 overflow-hidden scroll-mt-20">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-amber-500/[0.04] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500/[0.04] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-14 reveal">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/15 text-white/60 text-xs font-bold px-4 py-2 rounded-full mb-5 uppercase tracking-widest">Contacto</div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">Pide tu <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">Presupuesto</span></h2>
          <p className="text-white/40 text-base sm:text-lg max-w-2xl mx-auto px-4">Estamos aquí para ayudarte. Cuéntanos qué necesitas y te responderemos lo antes posible.</p>
        </div>

        {/* Corporate contact buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12 sm:mb-14 max-w-5xl mx-auto reveal">
          <a href="https://wa.me/34608232022?text=Hola%20cecolor%20me%20gustaria%20pedir%20un%20presupuesto%20sobre%20..." target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl p-5 transition-all hover:-translate-y-1">
            <div className="w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <MessageCircle size={24} className="text-white" />
            </div>
            <div><p className="text-white font-semibold text-sm">WhatsApp</p><p className="text-white/40 text-xs">608 232 022</p></div>
          </a>
          <a href="tel:608232022" className="group flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl p-5 transition-all hover:-translate-y-1">
            <div className="w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Phone size={24} className="text-white" />
            </div>
            <div><p className="text-white font-semibold text-sm">Llamar</p><p className="text-white/40 text-xs">608 232 022</p></div>
          </a>
          <a href="mailto:cecolor25@gmail.com" className="group flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl p-5 transition-all hover:-translate-y-1">
            <div className="w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Mail size={24} className="text-white" />
            </div>
            <div><p className="text-white font-semibold text-sm">Correo</p><p className="text-white/40 text-xs truncate">cecolor25@gmail.com</p></div>
          </a>
          <a href="https://instagram.com/cecolor.navalmoral_" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl p-5 transition-all hover:-translate-y-1">
            <div className="w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 bg-gradient-to-br from-fuchsia-500 via-rose-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Instagram size={24} className="text-white" />
            </div>
            <div><p className="text-white font-semibold text-sm">Instagram</p><p className="text-white/40 text-xs truncate">@cecolor.navalmoral_</p></div>
          </a>
        </div>

        {/* Map + Schedule | Inline Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <div className="reveal space-y-6">
            {/* Map */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 h-64 sm:h-80 group">
              <iframe
                src="https://www.google.com/maps?q=C.+Urbano+González+Serrano,+Navalmoral+de+la+Mata,+Cáceres&output=embed"
                className="w-full h-full"
                loading="lazy"
                title="Ubicación de Cecolor"
                style={{ filter: 'saturate(1.2) contrast(1.05)' }}
              />
              <div className="absolute bottom-4 left-4 right-4 bg-gradient-to-r from-amber-500/95 to-orange-600/95 backdrop-blur-md rounded-2xl p-4 flex items-start gap-3 shadow-xl">
                <div className="w-10 h-10 flex-shrink-0 bg-white rounded-xl flex items-center justify-center shadow-lg">
                  <MapPin size={18} className="text-amber-600" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-white font-bold text-sm">Cecolor</p>
                  <p className="text-white/80 text-xs leading-relaxed">C. Urbano González Serrano, Navalmoral de la Mata, Cáceres</p>
                </div>
                <a href="https://www.google.com/maps?q=C.+Urbano+González+Serrano,+Navalmoral+de+la+Mata,+Cáceres" target="_blank" rel="noopener noreferrer" className="flex-shrink-0 w-9 h-9 bg-white/20 hover:bg-white rounded-lg flex items-center justify-center transition-colors" aria-label="Abrir en Google Maps">
                  <Navigation size={16} className="text-white" />
                </a>
              </div>
            </div>

            {/* Schedule */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-md">
                  <Clock size={18} className="text-white" />
                </div>
                <p className="text-white font-bold text-base">Horario de apertura</p>
              </div>
              <div className="space-y-1">
                {SCHEDULE.map((s, i) => (
                  <div
                    key={s.day}
                    className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                      i === todayIndex
                        ? 'bg-gradient-to-r from-amber-500/15 to-orange-500/10 border border-amber-400/30'
                        : 'hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${s.open ? 'bg-emerald-500' : 'bg-red-400'}`} />
                      <span className={`font-semibold ${i === todayIndex ? 'text-amber-300' : 'text-white/70'}`}>{s.day}</span>
                      {i === todayIndex && <span className="text-[9px] uppercase tracking-wider font-bold text-amber-600 bg-amber-100 px-1.5 py-0.5 rounded">Hoy</span>}
                    </div>
                    <div className="flex flex-col items-end gap-0.5">
                      {s.hours.map((h) => (
                        <span key={h} className={`text-xs font-medium ${h === 'Cerrado' ? 'text-red-400' : i === todayIndex ? 'text-amber-200' : 'text-white/50'}`}>{h}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Payments */}
              <div className="mt-5 pt-5 border-t border-white/10">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center shadow-md">
                    <Wallet size={18} className="text-white" />
                  </div>
                  <p className="text-white font-bold text-base">Formas de pago</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 text-white/70 text-xs font-semibold px-3 py-2 rounded-lg">
                    <CreditCard size={14} className="text-blue-400" /> Tarjetas de crédito
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 text-white/70 text-xs font-semibold px-3 py-2 rounded-lg">
                    <Wallet size={14} className="text-emerald-400" /> Efectivo
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Inline Form — stays on the page */}
          <div className="reveal reveal-delay-2">
            <div className="glass-card-dark rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Send size={22} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white text-lg font-bold">Formulario de presupuesto</h3>
                  <p className="text-white/40 text-xs">Rellena los campos y te responderemos en menos de 24h</p>
                </div>
              </div>
              <BudgetForm variant="inline" formOrigen="Formulario de contacto (página)" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
