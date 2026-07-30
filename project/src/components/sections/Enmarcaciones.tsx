import { useEffect, useRef } from 'react';
import { Frame } from 'lucide-react';
import { useBudgetModal } from '@/components/BudgetModalContext';

export default function Enmarcaciones() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { openModal } = useBudgetModal();
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible')); }), { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="enmarcaciones" ref={sectionRef} className="relative py-20 sm:py-24 bg-gradient-to-b from-amber-50/80 to-white overflow-hidden scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 sm:mb-14 reveal">
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 text-amber-700 text-xs font-semibold px-4 py-2 rounded-full mb-5 uppercase tracking-widest shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 inline-block" />
            Acabados Profesionales
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-4 tracking-tight">Enmarcaciones</h2>
        </div>

        <div className="reveal premium-card card-hover-amber group bg-white rounded-2xl overflow-hidden flex flex-col sm:flex-row max-w-3xl mx-auto">
          <div className="relative h-64 sm:h-auto sm:w-1/2 overflow-hidden flex-shrink-0">
            <img src="/images/opt/local-enmarcaciones.webp" alt="Enmarcaciones - Tienda Cecolor" loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-8 gap-5">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
              <Frame size={24} className="text-white" />
            </div>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Enmarcación profesional de cuadros, fotos y obras de arte.
              Marcos de madera, aluminio y a medida en cualquier formato.
              Montaje incluido y asesoramiento sin compromiso.
            </p>
            <button onClick={() => openModal('Enmarcaciones')} className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold py-3 px-8 rounded-xl transition-all text-sm shadow-sm premium-btn tracking-wide self-start">
              Solicitar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
