import { useEffect, useRef, useState } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { useBudgetModal } from '@/components/BudgetModalContext';

const ITEMS = [
  { img: '/images/opt/portfolio-1.webp', category: 'Gran Formato', title: 'Metacrilato · Carnaval', desc: 'Impresión sobre metacrilato con acabado brillante espejo. Colores vibrantes y máxima nitidez.', accent: 'from-orange-500 to-rose-500' },
  { img: '/images/opt/portfolio-2.webp', category: 'Foto Regalo', title: 'Metacrilato · Papá', desc: 'Bloque de metacrilato personalizado con collage de fotos familiares y texto.', accent: 'from-cyan-500 to-blue-500' },
  { img: '/images/opt/portfolio-3.webp', category: 'Foto Regalo', title: 'Lámpara Personalizada', desc: 'Lámpara de madera con fotografía grabada al láser. Luz cálida con efecto único.', accent: 'from-amber-500 to-orange-600' },
  { img: '/images/opt/portfolio-4.webp', category: 'Álbum Fotográfico', title: 'Álbum de Bodas', desc: 'Álbum fotográfico profesional de tapa dura. El recuerdo más especial de tu gran día.', accent: 'from-rose-400 to-pink-600' },
];

export default function Portfolio() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const { openModal } = useBudgetModal();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible')); }), { threshold: 0.08 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox === null) return;
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox((l) => (l !== null ? (l + 1) % ITEMS.length : null));
      if (e.key === 'ArrowLeft') setLightbox((l) => (l !== null ? (l - 1 + ITEMS.length) % ITEMS.length : null));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <section id="muestras" ref={sectionRef} className="relative py-20 sm:py-24 bg-gradient-to-b from-rose-50/80 to-white overflow-hidden scroll-mt-20">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-400 via-fuchsia-400 to-amber-400 opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 sm:mb-14 reveal">
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 text-rose-700 text-xs font-semibold px-4 py-2 rounded-full mb-5 uppercase tracking-widest shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-rose-500 to-fuchsia-500 inline-block" />
            Nuestro Trabajo
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-4 tracking-tight">Muestras de <span className="bg-gradient-to-r from-rose-500 to-amber-500 bg-clip-text text-transparent">Trabajo</span></h2>
          <p className="text-slate-500 text-base sm:text-lg max-w-2xl mx-auto font-medium">Cada producto que sale de Cecolor lleva nuestro sello de calidad. Mira lo que hemos hecho para nuestros clientes.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
          {ITEMS.map((item, i) => (
            <div
              key={item.title}
              className={`reveal reveal-delay-${i + 1} premium-card group relative rounded-2xl overflow-hidden cursor-pointer bg-white`}
              onClick={() => setLightbox(i)}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={item.img} alt={item.title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/50 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-2">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center">
                      <ZoomIn size={24} className="text-white" />
                    </div>
                    <span className="text-white text-sm font-semibold">Ver más grande</span>
                  </div>
                </div>
                <div className={`absolute top-4 left-4 bg-gradient-to-r ${item.accent} text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md`}>
                  {item.category}
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-slate-900 font-bold text-base sm:text-lg mb-1">{item.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); openModal(item.category); }}
                    className={`flex-shrink-0 w-10 h-10 bg-gradient-to-br ${item.accent} rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}
                  >
                    <ArrowRight size={16} className="text-white" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 reveal">
          <button
            onClick={() => openModal()}
            className="inline-flex items-center gap-3 bg-slate-900 hover:bg-slate-800 text-white font-bold px-10 py-4 rounded-2xl transition-all premium-btn text-base tracking-wide shadow-sm"
          >
            Quiero algo así para mí <ArrowRight size={20} />
          </button>
        </div>
      </div>

      {lightbox !== null && (
        <div className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors" onClick={() => setLightbox(null)}>
            <X size={24} />
          </button>
          <button className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors" onClick={(e) => { e.stopPropagation(); setLightbox((l) => (l !== null ? (l - 1 + ITEMS.length) % ITEMS.length : null)); }}>
            <ChevronLeft size={24} />
          </button>
          <button className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors" onClick={(e) => { e.stopPropagation(); setLightbox((l) => (l !== null ? (l + 1) % ITEMS.length : null)); }}>
            <ChevronRight size={24} />
          </button>
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={ITEMS[lightbox].img} alt={ITEMS[lightbox].title} className="w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl" />
            <div className="text-center mt-4">
              <p className="text-white font-bold text-lg">{ITEMS[lightbox].title}</p>
              <p className="text-white/50 text-sm mt-1">{ITEMS[lightbox].desc}</p>
              <p className="text-white/30 text-xs mt-3">{lightbox + 1} / {ITEMS.length} · Usa las flechas del teclado para navegar</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
