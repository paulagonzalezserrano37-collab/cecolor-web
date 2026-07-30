import { useEffect, useRef } from 'react';
import { CheckCircle } from 'lucide-react';
import { useBudgetModal } from '@/components/BudgetModalContext';

const SERVICES = [
  { image: '/images/opt/ra-revelado.webp', title: 'Revelado Analógico', desc: 'Revelado profesional de carretes fotográficos de 35mm y 120mm. Cuarto oscuro propio con los mejores resultados.', accent: 'from-amber-500 to-orange-600', glow: 'card-hover-amber' },
  { image: '/images/vhs/WhatsApp_Image_2026-07-28_at_19.13.52.jpeg', title: 'Digitalización VHS', desc: 'Convierte tus cintas VHS a formato digital. Guarda para siempre los momentos más especiales de tu familia.', accent: 'from-rose-400 to-pink-600', glow: 'card-hover-rose', contain: true, color: true },
];

export default function ReveladoAnalogico() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { openModal } = useBudgetModal();
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible')); }), { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="revelado-analogico" ref={sectionRef} className="relative py-20 sm:py-24 bg-gradient-to-b from-amber-50/80 to-white overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 sm:mb-14 reveal">
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 text-amber-700 text-xs font-semibold px-4 py-2 rounded-full mb-5 uppercase tracking-widest shadow-sm">Fotografía Clásica</div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-4 tracking-tight">Revelado <span className="text-gradient-fire">Analógico</span></h2>
          <p className="text-slate-500 text-base sm:text-lg max-w-2xl mx-auto font-medium">Para los amantes de la fotografía clásica. Revelado de carretes y digitalización profesional.</p>
        </div>

        <div className="reveal relative rounded-2xl overflow-hidden mb-12 sm:mb-14 shadow-lg h-64 sm:h-80 md:h-96">
          <img src="/images/opt/ra-banner.webp" alt="Revelado Analógico" loading="lazy" decoding="async" className="w-full h-full object-cover" style={{ filter: 'grayscale(100%) sepia(20%)' }} />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 via-slate-900/40 to-transparent flex items-center">
            <div className="p-6 sm:p-10 md:p-14 max-w-lg">
              <h3 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-3">La magia del carrete</h3>
              <p className="text-white/60 mb-5 text-sm sm:text-base">Revelamos tus carretes con la técnica y el cuidado que merecen.</p>
              {['Revelado profesional 35mm / 120mm', 'Digitalización en alta resolución', 'Conversión VHS a digital'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-white text-sm mb-1">
                  <CheckCircle size={16} className="text-amber-400" /> {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {SERVICES.map((s, i) => (
            <div key={s.title} id={s.title === 'Digitalización VHS' ? 'vhs' : undefined} className={`reveal reveal-delay-${i + 1} ${s.glow} premium-card group bg-white rounded-2xl overflow-hidden`}>
              <div className="relative h-52 overflow-hidden">
                <img src={s.image} alt={s.title} loading="lazy" decoding="async" className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${s.contain ? 'object-contain bg-slate-900' : 'object-cover'} ${s.color ? '' : 'grayscale group-hover:grayscale-0'}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />
              </div>
              <div className="p-6">
                <h4 className="text-lg font-bold text-slate-900 mb-2">{s.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{s.desc}</p>
                <button onClick={() => openModal(s.title)} className={`w-full bg-gradient-to-r ${s.accent} hover:opacity-90 text-white font-semibold py-2.5 px-6 rounded-xl transition-all text-sm shadow-sm premium-btn`}>
                  Solicitar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
