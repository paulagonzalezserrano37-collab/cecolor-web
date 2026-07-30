import { ArrowDown } from 'lucide-react';
import { useBudgetModal } from '@/components/BudgetModalContext';

export default function Hero() {
  const { openModal } = useBudgetModal();

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" className="relative min-h-[100svh] flex items-center overflow-hidden bg-slate-950">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url('/images/opt/hero-bg.webp')`, filter: 'grayscale(100%)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/85 via-slate-950/90 to-slate-900/85" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(251,191,36,0.08),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.06),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-28 sm:py-36 w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 bg-white/5 backdrop-blur-md border border-white/15 text-white/60 text-xs font-medium px-4 py-2 rounded-full mb-8 animate-fade-up tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400/60 inline-block animate-pulse" />
            Centro de Fotografía · Navalmoral de la Mata
          </div>
          <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] mb-6 sm:mb-8 animate-fade-up tracking-tight" style={{ animationDelay: '0.1s' }}>
            Transformamos<br />
            <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-rose-400 bg-clip-text text-transparent">tus fotografías</span><br />
            en recuerdos<br />
            <span className="bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-normal">inolvidables</span>
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-white/50 max-w-xl mb-10 sm:mb-12 leading-relaxed animate-fade-up font-light tracking-wide" style={{ animationDelay: '0.2s' }}>
            Revelado digital y analógico · Foto DNI · Gran formato · Enmarcaciones · Regalos personalizados.
          </p>
          <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <button
              onClick={() => openModal()}
              className="flex items-center justify-center bg-white text-slate-900 font-semibold px-8 sm:px-10 py-4 rounded-2xl text-base sm:text-lg shadow-2xl shadow-white/10 transition-all hover:bg-slate-100 hover:scale-[1.03] w-full xs:w-auto tracking-wide premium-btn"
            >
              Solicitar presupuesto
            </button>
            <button
              onClick={() => scrollTo('#servicios-home')}
              className="flex items-center justify-center bg-white/5 backdrop-blur-md border border-white/20 hover:border-white/40 hover:bg-white/10 text-white/90 hover:text-white font-medium px-8 sm:px-10 py-4 rounded-2xl transition-all text-base sm:text-lg w-full xs:w-auto tracking-wide premium-btn"
            >
              Ver servicios
            </button>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-10 mt-14 animate-fade-up pt-10 border-t border-white/10" style={{ animationDelay: '0.4s' }}>
            {[
              'Calidad garantizada',
              'Tecnología de impresión avanzada',
              'Asesoramiento personalizado',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400/40 inline-block flex-shrink-0" />
                <span className="text-xs sm:text-sm text-white/50 font-medium tracking-wide">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <button onClick={() => scrollTo('#servicios-home')} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/20 hover:text-white/60 transition-colors animate-bounce" aria-label="Bajar">
        <ArrowDown size={28} />
      </button>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/5" />
    </section>
  );
}
