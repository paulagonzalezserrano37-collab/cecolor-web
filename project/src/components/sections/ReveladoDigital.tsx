import { useEffect, useRef } from 'react';
import { Camera, ZoomIn, Sparkles, Image as ImageIcon } from 'lucide-react';
import InstagramHeaderButton from '@/components/InstagramHeaderButton';
import { useBudgetModal } from '@/components/BudgetModalContext';

const PRICE_SIZES = [
  {
    size: '10×15 / 11×15',
    badge: 'Más popular',
    highlight: true,
    prices: [
      { qty: '20 fotos', price: '5,99€' },
      { qty: '50 fotos', price: '11,99€', best: true },
      { qty: '100 fotos', price: '21,99€' },
      { qty: '200 fotos', price: '41,99€' },
    ],
  },
  {
    size: '13×18',
    badge: '',
    highlight: false,
    prices: [
      { qty: '20 fotos', price: '7,99€' },
      { qty: '50 fotos', price: '15,99€' },
      { qty: '100 fotos', price: '27,99€' },
      { qty: '200 fotos', price: '52,99€' },
    ],
  },
  {
    size: '15×20',
    badge: '',
    highlight: false,
    prices: [
      { qty: '20 fotos', price: '14,99€' },
    ],
  },
];

const ENLARGEMENTS = [
  {
    image: 'https://images.pexels.com/photos/18954574/pexels-photo-18954574.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    size: '20 × 30 cm',
    title: 'Ampliación Premium',
    desc: 'Ampliación fotográfica de alta calidad sobre papel fotográfico profesional. Resolución excepcional, colores vivos y nitidez de museo. Perfecta para enmarcar en la pared.',
    tag: 'Calidad museo',
  },
  {
    image: 'https://images.pexels.com/photos/6373508/pexels-photo-6373508.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    size: '30 × 40 cm',
    title: 'Ampliación Gran Formato',
    desc: 'Ampliación fotográfica profesional de gran tamaño. Tintas duraderas de larga vida, profundidad de color excepcional y acabado premium. La elección ideal para decoración.',
    tag: 'Alta resolución',
  },
];

export default function ReveladoDigital() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { openModal } = useBudgetModal();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible')); }), { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="revelado-digital" ref={sectionRef} className="relative py-20 sm:py-24 bg-gradient-to-b from-orange-50/80 to-white overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 sm:mb-14 reveal">
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 text-orange-700 text-xs font-semibold px-4 py-2 rounded-full mb-5 uppercase tracking-widest shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 inline-block" />
            Impresión Fotográfica
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-4 tracking-tight">Revelado <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">Digital</span></h2>
          <p className="text-slate-500 text-base sm:text-lg max-w-2xl mx-auto font-medium">Da vida a tus fotos digitales en papel fotográfico de alta calidad. Papel brillante o mate, varios tamaños.</p>
          <div className="mt-5"><InstagramHeaderButton /></div>
        </div>

        <div className="reveal relative rounded-2xl overflow-hidden mb-12 sm:mb-14 shadow-lg h-56 sm:h-72">
          <img src="/images/opt/rd-banner.webp" alt="Revelado Digital" loading="lazy" decoding="async" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 via-slate-900/30 to-transparent flex items-end pb-8 sm:pb-12">
            <div className="px-6 sm:px-10 md:px-14">
              <p className="text-white/60 text-xs uppercase tracking-[0.25em] mb-1">Papel fotográfico premium</p>
              <h3 className="text-white text-2xl sm:text-3xl font-bold">Tus recuerdos en papel</h3>
            </div>
          </div>
        </div>

        {/* OFERTAS section */}
        <div className="reveal mb-14 sm:mb-16">
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
              <Sparkles size={20} className="text-white" />
            </div>
            <div>
              <h3 className="text-slate-900 text-xl sm:text-2xl font-black tracking-tight">Ofertas</h3>
              <p className="text-slate-400 text-xs sm:text-sm">Precios por tamaño · Papel brillante o mate</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
            {PRICE_SIZES.map((sz, si) => (
              <div
                key={sz.size}
                className={`reveal reveal-delay-${si + 1} rounded-2xl p-6 sm:p-7 ${
                  sz.highlight
                    ? 'glass-card-dark bg-gradient-to-br from-orange-500/10 to-amber-500/5 border-orange-400/30 shadow-lg shadow-orange-500/5'
                    : 'glass-card border border-white/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div>
                    <h4 className={`font-black text-lg sm:text-xl tracking-tight ${sz.highlight ? 'text-slate-900' : 'text-slate-900'}`}>{sz.size}</h4>
                    <p className="text-slate-400 text-[11px] mt-0.5">cm</p>
                  </div>
                  {sz.badge && (
                    <span className="bg-gradient-to-r from-orange-500 to-amber-500 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-md">
                      {sz.badge}
                    </span>
                  )}
                </div>

                <div className="space-y-2.5">
                  {sz.prices.map((p) => (
                    <div
                      key={p.qty}
                      className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 transition-all ${
                        sz.highlight
                          ? 'bg-white/50 backdrop-blur-sm border border-white/30 hover:bg-white/70'
                          : 'bg-white/40 backdrop-blur-sm border border-white/30 hover:bg-white/60'
                      } ${p.best ? 'ring-2 ring-orange-400/40' : ''}`}
                    >
                      <span className="text-slate-700 text-sm font-semibold">{p.qty}</span>
                      <span className={`font-black text-base sm:text-lg ${sz.highlight ? 'text-orange-600' : 'text-slate-900'}`}>{p.price}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => openModal('Revelado Digital')}
                  className={`w-full mt-5 font-semibold py-3 rounded-xl transition-all text-sm premium-btn ${
                    sz.highlight
                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-sm'
                      : 'bg-slate-900 hover:bg-slate-800 text-white shadow-sm'
                  }`}
                >
                  Solicitar {sz.size}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* AMPLIACIONES section */}
        <div className="reveal">
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-rose-500 rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
              <ZoomIn size={20} className="text-white" />
            </div>
            <div>
              <h3 className="text-slate-900 text-xl sm:text-2xl font-black tracking-tight">Ampliaciones Fotográficas</h3>
              <p className="text-slate-400 text-xs sm:text-sm">Alta calidad · Tintas duraderas · Resolución profesional</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 max-w-4xl mx-auto">
            {ENLARGEMENTS.map((e, i) => (
              <div
                key={e.size}
                className={`reveal reveal-delay-${i + 1} premium-card card-hover-orange group bg-white rounded-2xl overflow-hidden`}
              >
                <div className="relative h-52 sm:h-60 overflow-hidden">
                  <img src={e.image} alt={e.title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-slate-900/10 to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                    <Camera size={12} /> {e.size}
                  </div>
                  <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm text-orange-700 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                    {e.tag}
                  </div>
                </div>
                <div className="p-5 sm:p-6">
                  <h4 className="text-slate-900 font-bold text-base sm:text-lg mb-2">{e.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">{e.desc}</p>
                  <button
                    onClick={() => openModal('Revelado Digital')}
                    className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold py-3 rounded-xl transition-all text-sm shadow-sm premium-btn flex items-center justify-center gap-2"
                  >
                    <ImageIcon size={16} /> Solicitar ampliación
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
