import { useEffect, useRef } from 'react';
import { Camera, Monitor, Gift, Maximize2, Frame, Package } from 'lucide-react';
import { useBudgetModal } from '@/components/BudgetModalContext';

const CARDS = [
  {
    id: 'foto-dni',
    icon: Camera,
    title: 'Foto DNI',
    img: '/images/opt/pack-dni.webp',
    accent: 'from-cyan-500 to-blue-600',
    glow: 'card-hover-cyan',
    highlights: [
      { text: '8 DNI por ', price: '5,99€', color: 'text-cyan-600' },
      { text: '4 DNI + 7×10 por ', price: '5,99€', color: 'text-blue-600' },
    ],
    desc: 'Fotos oficiales para DNI, pasaporte, carnet y visado. Entrega inmediata en tienda.',
  },
  {
    id: 'revelado-digital',
    icon: Monitor,
    title: 'Revelado Digital',
    img: '/images/opt/card-rd.webp',
    accent: 'from-orange-500 to-rose-600',
    glow: 'card-hover-orange',
    highlights: [
      { text: 'Tamaños ', price: '10×15 · 15×21 · 20×30', color: 'text-orange-600' },
      { text: 'Papel ', price: 'brillante o mate', color: 'text-rose-600' },
    ],
    desc: 'Tus fotos digitales en papel fotográfico profesional. Acabado brillante o mate.',
  },
  {
    id: 'foto-regalo',
    icon: Gift,
    title: 'Foto Regalo',
    img: '/images/opt/local-lamparas.webp',
    accent: 'from-rose-500 to-pink-600',
    glow: 'card-hover-rose',
    highlights: [
      { text: '+10 productos ', price: 'personalizados', color: 'text-rose-600' },
      { text: 'Lámparas · Tazas · ', price: 'Llaveros', color: 'text-pink-600' },
    ],
    desc: 'Regalos personalizados con tus fotos favoritas. Puzzles, llaveros, jarras y más.',
  },
  {
    id: 'gran-formato',
    icon: Maximize2,
    title: 'Gran Formato',
    img: '/images/opt/local-gf-banner.webp',
    accent: 'from-emerald-500 to-teal-600',
    glow: 'card-hover-green',
    highlights: [
      { text: 'Lienzo · PVC · ', price: 'Metacrilato', color: 'text-emerald-600' },
      { text: 'Cualquier tamaño · ', price: 'A medida', color: 'text-teal-600' },
    ],
    desc: 'Impresión profesional en grandes formatos para decoración, eventos y exposiciones.',
  },
  {
    id: 'enmarcaciones',
    icon: Frame,
    title: 'Enmarcaciones',
    img: '/images/opt/local-enmarcaciones.webp',
    accent: 'from-amber-500 to-yellow-600',
    glow: 'card-hover-amber',
    highlights: [
      { text: 'Madera · ', price: 'Aluminio', color: 'text-amber-600' },
      { text: 'Montaje ', price: 'profesional incluido', color: 'text-yellow-600' },
    ],
    desc: 'Marcos de madera y aluminio para cualquier tamaño. Elegantes, duraderos y precisos.',
  },
  {
    id: 'packs-fotos',
    icon: Package,
    title: 'Packs de Fotos',
    img: '/images/opt/packs-fotos.webp',
    accent: 'from-violet-500 to-fuchsia-600',
    glow: 'card-hover-violet',
    highlights: [
      { text: '20 fotos por ', price: '5,99€', color: 'text-violet-600' },
      { text: '50 fotos por ', price: '11,99€', color: 'text-fuchsia-600' },
    ],
    desc: 'Packs de 20 a 200 fotos en papel fotográfico premium. El mejor precio garantizado.',
  },
];

export default function HomeCards() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { openModal } = useBudgetModal();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
      }),
      { threshold: 0.06 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="servicios-home" ref={sectionRef} className="relative py-20 sm:py-28 bg-slate-50 overflow-hidden scroll-mt-20">
      <div className="absolute top-0 left-0 right-0 section-accent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-14 reveal">
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-600 text-xs font-semibold px-4 py-2 rounded-full mb-5 tracking-widest uppercase shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400 inline-block" />
            Nuestros Servicios
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-4 leading-tight tracking-tight">
            Todo lo que necesitas,<br />
            <span className="text-slate-400">en un solo lugar</span>
          </h2>
          <p className="text-slate-500 text-base sm:text-lg max-w-xl mx-auto font-medium">
            Desde fotos oficiales hasta regalos personalizados.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className={`reveal reveal-delay-${i + 1} ${card.glow} premium-card group relative bg-white rounded-2xl overflow-hidden cursor-pointer flex flex-col`}
                onClick={() => scrollTo(`#${card.id}`)}
              >
                <div className="relative h-52 sm:h-60 overflow-hidden flex-shrink-0">
                  <img src={card.img} alt={card.title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                  <div className={`absolute top-4 right-4 w-10 h-10 bg-gradient-to-br ${card.accent} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon size={20} className="text-white" />
                  </div>
                </div>
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3 tracking-tight">{card.title}</h3>
                  <div className="flex flex-col gap-1.5 mb-4">
                    {card.highlights.map((h, hi) => (
                      <div key={hi} className="flex items-center gap-1.5 text-sm">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${card.accent} flex-shrink-0`} />
                        <span className="text-slate-500">{h.text}</span>
                        <span className={`font-bold ${h.color}`}>{h.price}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed mb-5 flex-1">{card.desc}</p>
                  <button
                    onClick={(e) => { e.stopPropagation(); openModal(card.title); }}
                    className={`w-full bg-gradient-to-r ${card.accent} text-white font-semibold py-3 rounded-xl text-sm shadow-sm transition-all group-hover:shadow-md flex items-center justify-center gap-2 premium-btn`}
                  >
                    Solicitar
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                    </svg>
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
