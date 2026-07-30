const TICKER_ITEMS = [
  { label: 'Foto DNI', value: '8 fotos · 5,99€' },
  { label: 'Pack 20 fotos', value: '5,99€' },
  { label: 'Pack 50 fotos', value: '11,99€' },
  { label: 'Pack 100 fotos', value: '21,99€' },
  { label: 'Pack 200 fotos', value: '41,99€' },
  { label: 'Gran Formato', value: 'PVC · Lienzo · Metacrilato' },
  { label: 'Revelado Analógico', value: '35mm · 120mm' },
  { label: 'Horario', value: 'L–V 9:30–14:00 y 17:30–20:30' },
  { label: 'Sábado', value: '10:00–14:00' },
  { label: 'Pagos', value: 'Tarjeta y efectivo' },
  { label: 'Regalos Personalizados', value: 'Tazas · Lámparas · Puzzles · Llaveros' },
  { label: 'Digitalización VHS', value: 'A formato digital' },
];

export default function InfoTicker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="bg-slate-900 border-y border-slate-800 overflow-hidden py-3 select-none">
      <div className="ticker-track flex items-center gap-0 whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2.5 flex-shrink-0">
            <span className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em]">{item.label}</span>
            <span className="text-white text-[11px] font-semibold tracking-widest">{item.value}</span>
            <span className="mx-6 w-1 h-1 rounded-full bg-slate-600 inline-block" />
          </span>
        ))}
      </div>
    </div>
  );
}
