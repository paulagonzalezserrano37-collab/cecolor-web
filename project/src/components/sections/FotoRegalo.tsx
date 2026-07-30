import { useEffect, useRef } from 'react';
import InstagramHeaderButton from '@/components/InstagramHeaderButton';
import { useBudgetModal } from '@/components/BudgetModalContext';

const PRODUCTS = [
  { name: 'Llaveros', img: 'https://images.pexels.com/photos/15636411/pexels-photo-15636411.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Tazas', img: 'https://images.pexels.com/photos/6030460/pexels-photo-6030460.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Puzzles', img: 'https://images.pexels.com/photos/10542629/pexels-photo-10542629.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Cojines', img: 'https://images.pexels.com/photos/9290601/pexels-photo-9290601.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Imanes', img: 'https://images.pexels.com/photos/17210072/pexels-photo-17210072.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Calendarios', img: 'https://images.pexels.com/photos/5518867/pexels-photo-5518867.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Álbumes', img: 'https://images.pexels.com/photos/33578985/pexels-photo-33578985.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Marcos', img: 'https://images.pexels.com/photos/15585620/pexels-photo-15585620.png?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Lienzos', img: 'https://images.pexels.com/photos/17210077/pexels-photo-17210077.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Cristales', img: 'https://images.pexels.com/photos/31223061/pexels-photo-31223061.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Botellas', img: 'https://images.pexels.com/photos/28893328/pexels-photo-28893328.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Jarras de cerveza', img: 'https://images.pexels.com/photos/4936427/pexels-photo-4936427.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Cajas de joyas', img: 'https://images.pexels.com/photos/4841374/pexels-photo-4841374.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Memorias USB', img: 'https://images.pexels.com/photos/27742572/pexels-photo-27742572.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Lámparas', img: 'https://images.pexels.com/photos/31410610/pexels-photo-31410610.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { name: 'Bolígrafos', img: 'https://images.pexels.com/photos/13583360/pexels-photo-13583360.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
];

export default function FotoRegalo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { openModal } = useBudgetModal();
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible')); }), { threshold: 0.05 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="foto-regalo" ref={sectionRef} className="relative py-20 sm:py-24 bg-gradient-to-b from-rose-50/80 to-white overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-14 reveal">
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 text-rose-700 text-xs font-semibold px-4 py-2 rounded-full mb-5 uppercase tracking-widest shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-rose-500 to-fuchsia-500 inline-block" />
            Regalos Únicos
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-4 tracking-tight">Foto <span className="bg-gradient-to-r from-rose-500 to-fuchsia-600 bg-clip-text text-transparent">Regalo</span></h2>
          <p className="text-slate-500 text-base sm:text-lg max-w-2xl mx-auto font-medium">Personaliza tus objetos favoritos con las fotos que más quieres.</p>
          <div className="mt-5"><InstagramHeaderButton /></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
          {PRODUCTS.map((p, i) => (
            <div key={p.name} className={`reveal reveal-delay-${(i % 5) + 1} group cursor-pointer`} onClick={() => openModal('Foto Regalo')}>
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-sm ring-1 ring-slate-200 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lg">
                <img src={p.img} alt={p.name} loading="lazy" decoding="async" className="w-full h-full object-cover transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-2.5">
                  <p className="text-white text-[10px] sm:text-xs font-semibold leading-tight">{p.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 reveal">
          <button onClick={() => openModal('Foto Regalo')} className="bg-gradient-to-r from-rose-500 to-fuchsia-600 hover:from-rose-600 hover:to-fuchsia-700 text-white font-bold px-10 py-4 rounded-2xl shadow-lg transition-all premium-btn text-base tracking-wide">
            Solicitar Personalización
          </button>
        </div>
      </div>
    </section>
  );
}
