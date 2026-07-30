import { useEffect, useRef } from 'react';
import { CheckCircle } from 'lucide-react';
import InstagramHeaderButton from '@/components/InstagramHeaderButton';
import { useBudgetModal } from '@/components/BudgetModalContext';

const CARDS = [
  { image: '/images/opt/gf-pvc.webp', title: 'PVC', desc: 'Impresión sobre soporte rígido de PVC. Ideal para carteles, señalética y decoración exterior. Resistente al agua.' },
  { image: '/images/opt/gf-lienzo.webp', title: 'Lienzo', desc: 'Impresión sobre lienzo texturizado con bastidor de madera. El acabado artístico perfecto para decorar tu hogar.' },
  { image: '/images/opt/local-metacrilato-product.webp', title: 'Metacrilato', desc: 'Impresión sobre metacrilato transparente con acabado brillante. Elegancia y profundidad para tus mejores fotos.' },
];

export default function GranFormato() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { openModal } = useBudgetModal();
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible')); }), { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="gran-formato" ref={sectionRef} className="relative py-20 sm:py-24 bg-gradient-to-b from-teal-50/80 to-white overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 sm:mb-14 reveal">
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 text-teal-700 text-xs font-semibold px-4 py-2 rounded-full mb-5 uppercase tracking-widest shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 inline-block" />
            Impresión Profesional
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-4 tracking-tight">Gran <span className="bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">Formato</span></h2>
          <p className="text-slate-500 text-base sm:text-lg max-w-2xl mx-auto font-medium">Impresión de gran tamaño en PVC, lienzo y metacrilato. Calidad profesional para decoración y eventos.</p>
          <div className="mt-5"><InstagramHeaderButton /></div>
        </div>

        <div className="reveal relative rounded-2xl overflow-hidden mb-12 sm:mb-14 shadow-lg h-56 sm:h-72">
          <img src="/images/opt/local-gf-banner.webp" alt="Gran Formato" loading="lazy" decoding="async" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 via-slate-900/30 to-transparent flex items-end pb-8 sm:pb-12">
            <div className="px-6 sm:px-10 md:px-14">
              <p className="text-white/60 text-xs uppercase tracking-[0.25em] mb-1">Cualquier tamaño</p>
              <h3 className="text-white text-2xl sm:text-3xl font-bold">Impresión a gran escala</h3>
            </div>
          </div>
          <div className="absolute top-6 right-6 flex flex-col gap-1.5">
            {['Soportes rígidos y flexibles', 'Colores vivos y duraderos'].map((item) => (
              <div key={item} className="flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-slate-200 text-teal-800 text-xs px-3 py-1.5 rounded-full shadow-sm">
                <CheckCircle size={12} className="text-teal-500" /> {item}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {CARDS.map((c, i) => {
            const anchor = c.title === 'Lienzo' ? 'lienzo' : c.title === 'Metacrilato' ? 'metacrilato' : undefined;
            return (
              <div key={c.title} id={anchor} className={`reveal reveal-delay-${i + 1} scroll-mt-28 premium-card card-hover-cyan group bg-white rounded-2xl overflow-hidden`}>
                <div className="relative h-48 overflow-hidden">
                  <img src={c.image} alt={c.title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
                  <div className="absolute top-3 left-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-md">{c.title}</div>
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">{c.desc}</p>
                  <button onClick={() => openModal('Gran Formato')} className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold py-2.5 rounded-xl transition-all text-sm shadow-sm premium-btn">
                    Solicitar
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
