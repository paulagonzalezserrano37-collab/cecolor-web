import { Instagram } from 'lucide-react';

const INSTAGRAM_URL = 'https://instagram.com/cecolor.navalmoral_';

export default function InstagramHeaderButton() {
  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 bg-gradient-to-r from-fuchsia-500/10 via-rose-500/10 to-amber-500/10 hover:from-fuchsia-500/20 hover:via-rose-500/20 hover:to-amber-500/20 border border-fuchsia-300/40 hover:border-fuchsia-400/60 text-rose-600 hover:text-rose-700 text-xs font-bold px-4 py-2 rounded-full transition-all hover:scale-105 shadow-sm"
      aria-label="Ver Instagram"
    >
      <Instagram size={15} className="group-hover:rotate-12 transition-transform" />
      <span className="tracking-wide">Síguenos en Instagram</span>
    </a>
  );
}
