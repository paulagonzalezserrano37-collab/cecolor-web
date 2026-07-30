import { useEffect, useRef } from 'react';
import { Copy, Frame, FileText, Magnet } from 'lucide-react';
import { useBudgetModal } from '@/components/BudgetModalContext';

const SERVICES = [
  { name: 'Fotocopias', desc: 'Servicio de fotocopias en blanco y negro y color. Diversos tamaños y tipos de papel.', icon: Copy, img: '/images/opt/os-fotocopias.webp', color: 'from-cyan-500 to-blue-600', glow: 'card-hover-cyan' },
  { name: 'Enmarcaciones', desc: 'Enmarcación profesional de cuadros, fotos y obras de arte. Múltiples estilos disponibles.', icon: Frame, img: '/images/opt/local-enmarcaciones.webp', color: 'from-amber-500 to-orange-600', glow: 'card-hover-amber' },
  { name: 'Textos Personalizados', desc: 'Impresión de textos personalizados: invitaciones, felicitaciones, poemas y más.', icon: FileText, img: '/images/opt/fr-cajas.webp', color: 'from-emerald-500 to-teal-600', glow: 'card-hover-green' },
  { name: 'Imanes Personalizados', desc: 'Imanes de nevera personalizados con tus fotos o diseños. Regalos originales y divertidos.', icon: Magnet, img: '/images/opt/os-imanes.webp', color: 'from-rose-500 to-pink-600', glow: 'card-hover-rose' },
];

export default function OtrosServicios() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { openModal } = useBudgetModal();
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible')); }), { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="otros-servicios" ref={sectionRef} className="relative py-20 sm:py-24 bg-gradient-to-b from-slate-50/80 to-white overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 sm:mb-14 reveal">
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-600 text-xs font-semibold px-4 py-2 rounded-full mb-5 uppercase tracking-widest shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-rose-400 inline-block" />
            Más Servicios
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-4 tracking-tight">Otros <span className="bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-rose-500 bg-clip-text text-transparent">Servicios</span></h2>
          <p className="text-slate-500 text-base sm:text-lg max-w-2xl mx-auto font-medium">Además de nuestros servicios principales, también ofrecemos:</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.name} className={`reveal reveal-delay-${i + 1} ${s.glow} premium-card group bg-white rounded-2xl overflow-hidden`}>
                <div className="relative h-44 sm:h-48 overflow-hidden">
                  <img src={s.img} alt={s.name} loading="lazy" decoding="async" className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
                  <div className={`absolute top-3 left-3 w-11 h-11 bg-gradient-to-br ${s.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon size={20} className="text-white" />
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="text-base font-bold text-slate-900 mb-1.5">{s.name}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed mb-3">{s.desc}</p>
                  <button onClick={() => openModal(s.name)} className={`w-full bg-gradient-to-r ${s.color} hover:opacity-90 text-white font-semibold py-2.5 rounded-xl transition-all transform text-sm shadow-sm premium-btn`}>
                    Solicitar
                  </button>
                </div>
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${s.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
