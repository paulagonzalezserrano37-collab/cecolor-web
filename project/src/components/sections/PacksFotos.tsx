import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useBudgetModal } from '@/components/BudgetModalContext';

const PACKS = [
  { qty: '20', price: '5,99€', highlight: false },
  { qty: '50', price: '11,99€', highlight: true },
  { qty: '100', price: '21,99€', highlight: false },
  { qty: '200', price: '41,99€', highlight: false },
];

export default function PacksFotos() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { openModal } = useBudgetModal();
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible')); }), { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="packs-fotos" ref={sectionRef} className="relative py-20 sm:py-24 bg-gradient-to-b from-emerald-50/80 to-white overflow-hidden scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-14 reveal">
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 text-emerald-700 text-xs font-semibold px-4 py-2 rounded-full mb-5 uppercase tracking-widest shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 inline-block" />
            Ofertas Especiales
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-4 tracking-tight">Packs de <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">Fotos</span></h2>
          <p className="text-slate-500 text-base sm:text-lg max-w-xl mx-auto">Ahorra más cuantas más fotos imprimas. Tamaño 10×15 · 11×15 cm. Acabado brillante o mate.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch">
          <div className="reveal lg:w-2/5 flex-shrink-0">
            <div className="relative rounded-2xl overflow-hidden shadow-lg ring-1 ring-slate-200 h-full min-h-[300px]">
              <img src="/images/opt/packs-fotos.webp" alt="Packs de Fotos - Precios y Ofertas" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="reveal reveal-delay-2 flex-1 flex flex-col justify-center gap-4">
            <div className="text-xs text-slate-400 uppercase tracking-[0.2em] font-semibold mb-1">Papel fotográfico premium · Entrega inmediata</div>
            <div className="grid grid-cols-2 gap-4">
              {PACKS.map((p, i) => (
                <div
                  key={p.qty}
                  className={`reveal reveal-delay-${i + 1} group rounded-2xl border-2 p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
                    p.highlight
                      ? 'border-emerald-500 bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-lg shadow-emerald-500/20'
                      : 'border-slate-200 bg-white hover:border-emerald-300 hover:shadow-md'
                  }`}
                  onClick={() => openModal('Packs de Fotos')}
                >
                  <div className={`text-4xl sm:text-5xl font-black leading-none mb-1 ${p.highlight ? 'text-white' : 'text-slate-900'}`}>{p.qty}</div>
                  <div className={`text-xs font-semibold uppercase tracking-widest mb-3 ${p.highlight ? 'text-white/50' : 'text-slate-400'}`}>fotos</div>
                  <div className={`text-2xl sm:text-3xl font-black ${p.highlight ? 'text-white' : 'text-slate-900'}`}>{p.price}</div>
                  {p.highlight && <div className="mt-2 text-emerald-300 text-[10px] uppercase tracking-widest font-bold">Más popular</div>}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mt-2">
              {['10×15 cm', '11×15 cm', 'Brillante o mate', 'Entrega inmediata'].map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1.5 bg-white border border-slate-200 text-slate-600 text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 inline-block" />
                  {tag}
                </span>
              ))}
            </div>

            <button onClick={() => openModal('Packs de Fotos')} className="mt-2 flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-2xl shadow-sm transition-all premium-btn text-base tracking-wide">
              Solicitar pack <ArrowRight size={18} />
            </button>
            <p className="text-slate-400 text-xs text-center">Sin compromiso · Respuesta inmediata</p>
          </div>
        </div>
      </div>
    </section>
  );
}
