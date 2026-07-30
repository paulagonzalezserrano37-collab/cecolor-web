import { useEffect, useRef } from 'react';
import { Camera, Zap, ShoppingBag } from 'lucide-react';
import InstagramHeaderButton from '@/components/InstagramHeaderButton';
import { useBudgetModal } from '@/components/BudgetModalContext';

const FEATURES = [
  { icon: Camera, label: 'Fujifilm Instax Mini 13', desc: '4 colores disponibles: Candy-Pink, Dreamy-Purple, Lagoon-Green y Frost-Blue' },
  { icon: Zap, label: 'Fotos al instante', desc: 'Impresión en segundos directamente desde la cámara. Sin esperas, sin ordenador' },
  { icon: ShoppingBag, label: 'Películas y accesorios', desc: 'Películas Instax Mini, cámaras desechables QuickSnap, carretes Kodak y mucho más' },
];

export default function CamarasInstantaneas() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { openModal } = useBudgetModal();
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible')); }), { threshold: 0.08 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="camaras-instantaneas" ref={sectionRef} className="relative py-20 sm:py-28 bg-gradient-to-b from-sky-50/80 to-white overflow-hidden scroll-mt-20">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-400 via-cyan-400 to-teal-400 opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-16 reveal">
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 text-sky-700 text-xs font-semibold px-4 py-2 rounded-full mb-5 uppercase tracking-widest shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 inline-block" />
            Novedad en tienda
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-4 leading-tight tracking-tight">
            Cámaras <span className="bg-gradient-to-r from-sky-500 via-cyan-500 to-teal-500 bg-clip-text text-transparent">Instantáneas</span>
          </h2>
          <p className="text-slate-500 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Captura y lleva tus recuerdos impresos al instante. Ya disponible en tienda la nueva Fujifilm Instax Mini 13.
          </p>
          <div className="mt-5"><InstagramHeaderButton /></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 mb-12 sm:mb-16 items-center">
          <div className="reveal grid grid-cols-2 gap-3 sm:gap-4">
            <div className="col-span-2 rounded-2xl overflow-hidden shadow-lg aspect-[4/3] relative group ring-1 ring-slate-200">
              <img src="/images/camaras-instantaneas/WhatsApp_Image_2026-07-28_at_19.12.46.jpeg" alt="Fujifilm Instax Mini 13 — 4 colores" loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm text-slate-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                Fujifilm Instax Mini 13 — 4 colores
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md aspect-square relative group ring-1 ring-slate-200">
              <img src="/images/opt/local-instax.webp" alt="Películas y accesorios" loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 text-white text-xs font-semibold drop-shadow">Películas Instax</div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md aspect-square relative group bg-gradient-to-br from-sky-500 to-cyan-600 flex items-center justify-center">
              <div className="text-center text-white p-4">
                <Camera size={40} className="mx-auto mb-2 opacity-90" />
                <p className="font-black text-lg leading-tight">Ya en<br />tienda</p>
                <p className="text-xs mt-1 opacity-80">Pregunta disponibilidad</p>
              </div>
            </div>
          </div>

          <div className="reveal reveal-delay-2 flex flex-col gap-5">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="premium-card bg-white rounded-2xl p-5 sm:p-6 flex gap-4 items-start">
                  <div className="w-11 h-11 bg-gradient-to-br from-sky-400 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                    <Icon size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm sm:text-base mb-1">{f.label}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              );
            })}

            <button onClick={() => openModal('Cámaras Instantáneas')} className="mt-2 w-full bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-600 hover:to-cyan-600 text-white font-bold py-4 rounded-2xl transition-all premium-btn shadow-sm flex items-center justify-center gap-2 text-base tracking-wide">
              <ShoppingBag size={20} /> Consultar disponibilidad
            </button>
          </div>
        </div>

        <div className="reveal reveal-delay-3 scroll-mt-24" id="novedades">
          <div className="rounded-2xl overflow-hidden shadow-lg relative group ring-1 ring-slate-200">
            <img src="/images/novedades/servicios/WhatsApp_Image_2026-07-28_at_19.13.07.jpeg" alt="Accesorios y material fotográfico" loading="lazy" decoding="async" className="w-full h-64 sm:h-80 object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/40 to-transparent flex items-center">
              <div className="p-6 sm:p-10 max-w-md">
                <h3 className="text-white text-xl sm:text-2xl font-bold mb-2">Todo el material fotográfico</h3>
                <p className="text-white/70 text-sm sm:text-base">Películas Instax, carretes Kodak, memorias, pilas y accesorios. Tu tienda de fotografía completa.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-300/40 to-transparent" />
    </section>
  );
}
