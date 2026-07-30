import { useEffect, useRef } from 'react';
import InstagramHeaderButton from '@/components/InstagramHeaderButton';
import { useBudgetModal } from '@/components/BudgetModalContext';

export default function FotoDNI() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { openModal } = useBudgetModal();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => { if (entry.isIntersecting) entry.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible')); }),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="foto-dni" ref={sectionRef} className="relative py-20 sm:py-24 bg-gradient-to-b from-cyan-50/80 to-white overflow-hidden scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-14 reveal">
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 text-cyan-700 text-xs font-semibold px-4 py-2 rounded-full mb-5 uppercase tracking-widest shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 inline-block" />
            Documentación Oficial
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-4 tracking-tight">Foto <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">DNI</span></h2>
          <p className="text-slate-500 text-base sm:text-lg max-w-2xl mx-auto">Fotos oficiales con todos los requisitos legales. Entrega inmediata en tienda.</p>
          <div className="mt-5"><InstagramHeaderButton /></div>
        </div>

        <div className="reveal premium-card card-hover-cyan group bg-white rounded-2xl overflow-hidden max-w-2xl mx-auto">
          <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-100">
            <img src="https://images.pexels.com/photos/134469/pexels-photo-134469.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Estudio fotográfico profesional para fotos tipo DNI" className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />
            <div className="absolute bottom-4 left-6">
              <span className="text-white text-2xl font-black tracking-tight drop-shadow-lg">Pack DNI</span>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Fotos oficiales para DNI y pasaporte en papel fotográfico profesional. Formato reglamentario y entrega inmediata.
            </p>

            <div className="flex flex-col gap-3 mb-6">
              <div className="flex items-center justify-between gap-3 bg-slate-50 border border-slate-200/60 rounded-xl px-5 py-3.5">
                <div className="text-slate-900 font-bold text-sm">8 DNI</div>
                <div className="text-xl font-black text-cyan-600">5,99€</div>
              </div>
              <div className="flex items-center justify-between gap-3 bg-slate-50 border border-slate-200/60 rounded-xl px-5 py-3.5">
                <div>
                  <div className="text-slate-900 font-bold text-sm">4 DNI</div>
                  <div className="text-slate-400 text-xs mt-0.5">+ 7×10</div>
                </div>
                <div className="text-xl font-black text-blue-600">5,99€</div>
              </div>
              <div className="bg-slate-50 border border-slate-200/60 rounded-xl px-5 py-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-4 sm:gap-8">
                    <div>
                      <div className="text-slate-900 font-bold text-sm">8 DNI</div>
                      <div className="text-slate-400 text-xs mt-0.5">+ 2-7×10</div>
                      <div className="text-slate-400 text-xs">+ 15×20</div>
                    </div>
                    <div className="w-px bg-slate-200 self-stretch" />
                    <div>
                      <div className="text-slate-900 font-bold text-sm">16 DNI</div>
                      <div className="text-slate-400 text-xs mt-0.5">+ 2-7×10</div>
                      <div className="text-slate-400 text-xs">+ 10×15</div>
                    </div>
                  </div>
                  <div className="text-xl font-black text-indigo-600 flex-shrink-0 self-center">6,99€</div>
                </div>
              </div>
            </div>

            <button onClick={() => openModal('Foto DNI')} className="w-full bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-600 hover:to-indigo-700 text-white font-semibold py-3.5 rounded-xl transition-all shadow-sm premium-btn text-base tracking-wide">
              Solicitar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
