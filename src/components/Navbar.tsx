import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { href: '#telas', label: 'O sistema' },
  { href: '#para-quem', label: 'Para quem é' },
  { href: '#beneficios', label: 'Benefícios' },
  { href: '#agendamento-por-link', label: 'Agendamento' },
  { href: '#planos', label: 'Planos' },
  { href: '#faq', label: 'Dúvidas' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-[#FFFBF7]/90 backdrop-blur-md border-b transition-colors duration-200 ${
        scrolled ? 'border-[#F0E2D4]' : 'border-transparent'
      }`}
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4">
        <a
          href="#topo"
          className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-[0.05em] text-[#1B1410] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1B1410] rounded-md"
        >
          <img
            src="/src/assets/images/marqei_logo.png"
            alt=""
            width={48}
            height={38}
            className="h-9 w-auto object-contain"
          />
          <span>MARQEI</span>
        </a>

        <nav aria-label="Principal" className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#5E554E]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#1B1410] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="https://painelmarqei.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold text-[#1B1410] bg-white border-2 border-[#F0E2D4] hover:border-[#FF7A1A] rounded-[14px] transition-all duration-150 whitespace-nowrap"
          >
            Entrar
          </a>
          <a
            href="https://painelmarqei.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-extrabold text-[#1B1410] bg-[#FF7A1A] hover:bg-[#FF9548] rounded-[14px] shadow-[0_10px_26px_rgba(255,122,26,0.30)] hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap"
          >
            Conhecer o MARQEI
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#1B1410] hover:bg-[#FFF1E4] rounded-xl transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#F0E2D4] bg-[#FFFBF7] px-4 py-4">
          <nav aria-label="Menu móvel" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 text-base font-semibold text-[#5E554E] hover:text-[#1B1410] hover:bg-[#FFF1E4]/60 rounded-xl transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="grid grid-cols-2 gap-2.5 mt-3">
              <a
                href="https://painelmarqei.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 text-center text-sm font-bold text-[#1B1410] bg-white border-2 border-[#F0E2D4] rounded-[14px]"
              >
                Entrar
              </a>
              <a
                href="https://painelmarqei.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 text-center text-sm font-extrabold text-[#1B1410] bg-[#FF7A1A] rounded-[14px]"
              >
                Testar 7 dias
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
