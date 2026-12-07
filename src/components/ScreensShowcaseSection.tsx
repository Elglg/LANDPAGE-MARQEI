import { Check } from 'lucide-react';
import type { LightboxImage } from './ScreenLightbox';

interface ScreensShowcaseSectionProps {
  onOpenLightbox: (image: LightboxImage) => void;
}

export function ScreensShowcaseSection({ onOpenLightbox }: ScreensShowcaseSectionProps) {
  return (
    <section id="telas" className="py-16 lg:py-20 bg-white border-y border-[#F0E2D4]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
        <div className="max-w-[720px] mx-auto mb-12 text-center">
          <p className="text-xs font-black tracking-[0.13em] uppercase text-[#B84A06]">
            O sistema de verdade
          </p>
          <h2 className="font-display text-[clamp(1.85rem,3.8vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.1] text-[#1B1410] mt-2.5 mb-3.5 text-balance">
            Seu negócio organizado em qualquer tela.
          </h2>
          <p className="text-base sm:text-[1.05rem] text-[#5E554E]">
            Capturas reais do painel MARQEI. Toque em uma imagem para ampliar.
          </p>
        </div>

        <div className="space-y-16 lg:space-y-20">
          {/* Showcase 1: Agenda (Celular) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: '/src/assets/images/screen_agenda_mobile.webp',
                    alt: 'Agenda diária do MARQEI no celular',
                    caption: 'Agenda diária do MARQEI no celular — toque fora para fechar.',
                  })
                }
                aria-label="Ampliar agenda no celular"
                className="w-[min(270px,62vw)] rounded-[26px] border-[7px] border-[#1B1410] bg-white overflow-hidden shadow-[0_24px_56px_rgba(80,35,0,0.22)] cursor-zoom-in block hover:-translate-y-1 transition-transform"
              >
                <img
                  src="/src/assets/images/screen_agenda_mobile.webp"
                  width={620}
                  height={1317}
                  alt="Agenda diária do MARQEI no celular"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
              </button>
            </div>

            <div>
              <p className="text-xs font-black tracking-[0.13em] uppercase text-[#B84A06]">Agenda</p>
              <h3 className="font-display text-[clamp(1.5rem,3vw,2.1rem)] font-extrabold tracking-[-0.03em] text-[#1B1410] mt-2 mb-3">
                O dia inteiro numa tela só.
              </h3>
              <p className="text-[#5E554E] mb-4 leading-relaxed">
                Abra a agenda e veja o que vem pela frente, sem rolar conversa nem folhear caderno.
              </p>
              <ul className="space-y-2.5 mb-6 text-[0.96rem] text-[#1B1410]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-[#B84A06] mt-0.5 shrink-0" />
                  <span>Visão diária em linha do tempo, hora a hora, com bloqueio e recorrência</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-[#B84A06] mt-0.5 shrink-0" />
                  <span>Múltiplos serviços no mesmo atendimento com soma automática de duração e valor</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-[#B84A06] mt-0.5 shrink-0" />
                  <span>Detecção automática de conflitos para nunca marcar dois clientes juntos</span>
                </li>
              </ul>
              <a
                href="https://painelmarqei.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3.5 text-base font-extrabold text-[#1B1410] bg-[#FF7A1A] hover:bg-[#FF9548] rounded-[14px] shadow-[0_10px_26px_rgba(255,122,26,0.32)] hover:-translate-y-0.5 transition-all"
              >
                Quero organizar minha agenda
              </a>
            </div>
          </div>

          {/* Showcase 2: Financeiro (PC + Celular) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="lg:order-2 flex flex-col sm:flex-row justify-center items-center sm:items-end gap-5">
              <div className="w-full sm:flex-1 max-w-[520px] border border-[#E3D6C8] rounded-[14px] overflow-hidden bg-white shadow-[0_22px_50px_rgba(80,35,0,0.16)]">
                <div className="h-[26px] bg-[#F4ECE4] flex items-center gap-1.5 px-3" aria-hidden="true">
                  <span className="w-[9px] h-[9px] rounded-full bg-[#D9C9B9]" />
                  <span className="w-[9px] h-[9px] rounded-full bg-[#D9C9B9]" />
                  <span className="w-[9px] h-[9px] rounded-full bg-[#D9C9B9]" />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: '/src/assets/images/screen_finance_desktop.webp',
                      alt: 'Painel financeiro do MARQEI no computador com saldo geral, entradas, saídas e movimentações',
                      caption: 'Painel financeiro do MARQEI no computador.',
                    })
                  }
                  aria-label="Ampliar financeiro no computador"
                  className="w-full cursor-zoom-in block"
                >
                  <img
                    src="/src/assets/images/screen_finance_desktop.webp"
                    width={930}
                    height={672}
                    alt="Painel financeiro do MARQEI no computador com saldo geral, entradas, saídas e lista de movimentações"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block"
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: '/src/assets/images/screen_finance_mobile.webp',
                    alt: 'Painel financeiro do MARQEI no celular',
                    caption: 'Painel financeiro do MARQEI no celular.',
                  })
                }
                aria-label="Ampliar financeiro no celular"
                className="w-[min(215px,56vw)] sm:w-[175px] shrink-0 rounded-[26px] border-[7px] border-[#1B1410] bg-white overflow-hidden shadow-[0_24px_56px_rgba(80,35,0,0.22)] cursor-zoom-in block hover:-translate-y-1 transition-transform"
              >
                <img
                  src="/src/assets/images/screen_finance_mobile.webp"
                  width={620}
                  height={1317}
                  alt="Painel financeiro do MARQEI no celular"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
              </button>
            </div>

            <div className="lg:order-1">
              <p className="text-xs font-black tracking-[0.13em] uppercase text-[#B84A06]">Financeiro</p>
              <h3 className="font-display text-[clamp(1.5rem,3vw,2.1rem)] font-extrabold tracking-[-0.03em] text-[#1B1410] mt-2 mb-3">
                Saiba quanto entrou, quanto saiu e quanto sobrou.
              </h3>
              <p className="text-[#5E554E] mb-4 leading-relaxed">
                Saldo geral no topo e cada movimentação listada logo abaixo, no computador e no celular.
              </p>
              <ul className="space-y-2.5 mb-6 text-[0.96rem] text-[#1B1410]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-[#B84A06] mt-0.5 shrink-0" />
                  <span>Saldo geral, entradas e saídas em destaque com relatórios por período</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-[#B84A06] mt-0.5 shrink-0" />
                  <span>Fechamento em Pix, dinheiro ou cartão (inclusive parcial) com lançamento automático</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-[#B84A06] mt-0.5 shrink-0" />
                  <span>Ranking dos serviços mais rentáveis e filtros por entradas ou saídas</span>
                </li>
              </ul>
              <a
                href="https://painelmarqei.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3.5 text-base font-extrabold text-[#1B1410] bg-[#FF7A1A] hover:bg-[#FF9548] rounded-[14px] shadow-[0_10px_26px_rgba(255,122,26,0.32)] hover:-translate-y-0.5 transition-all"
              >
                Experimentar o sistema
              </a>
            </div>
          </div>

          {/* Showcase 3: Clientes (PC + Celular) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="flex flex-col sm:flex-row justify-center items-center sm:items-end gap-5">
              <div className="w-full sm:flex-1 max-w-[520px] border border-[#E3D6C8] rounded-[14px] overflow-hidden bg-white shadow-[0_22px_50px_rgba(80,35,0,0.16)]">
                <div className="h-[26px] bg-[#F4ECE4] flex items-center gap-1.5 px-3" aria-hidden="true">
                  <span className="w-[9px] h-[9px] rounded-full bg-[#D9C9B9]" />
                  <span className="w-[9px] h-[9px] rounded-full bg-[#D9C9B9]" />
                  <span className="w-[9px] h-[9px] rounded-full bg-[#D9C9B9]" />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: '/src/assets/images/screen_clients_desktop.webp',
                      alt: 'Gerenciamento de clientes do MARQEI no computador, com busca, filtros e lista de cadastros',
                      caption: 'Gerenciamento de clientes do MARQEI no computador.',
                    })
                  }
                  aria-label="Ampliar clientes no computador"
                  className="w-full cursor-zoom-in block"
                >
                  <img
                    src="/src/assets/images/screen_clients_desktop.webp"
                    width={930}
                    height={615}
                    alt="Gerenciamento de clientes do MARQEI no computador, com busca, filtros e lista de cadastros"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block"
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: '/src/assets/images/screen_clients_mobile.webp',
                    alt: 'Gerenciamento de clientes do MARQEI no celular',
                    caption: 'Gerenciamento de clientes do MARQEI no celular.',
                  })
                }
                aria-label="Ampliar clientes no celular"
                className="w-[min(215px,56vw)] sm:w-[175px] shrink-0 rounded-[26px] border-[7px] border-[#1B1410] bg-white overflow-hidden shadow-[0_24px_56px_rgba(80,35,0,0.22)] cursor-zoom-in block hover:-translate-y-1 transition-transform"
              >
                <img
                  src="/src/assets/images/screen_clients_mobile.webp"
                  width={620}
                  height={1317}
                  alt="Gerenciamento de clientes do MARQEI no celular"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
              </button>
            </div>

            <div>
              <p className="text-xs font-black tracking-[0.13em] uppercase text-[#B84A06]">Clientes</p>
              <h3 className="font-display text-[clamp(1.5rem,3vw,2.1rem)] font-extrabold tracking-[-0.03em] text-[#1B1410] mt-2 mb-3">
                Cada cliente no lugar certo.
              </h3>
              <p className="text-[#5E554E] mb-4 leading-relaxed">
                Cadastros organizados e fáceis de achar, em vez de números perdidos no meio das conversas.
              </p>
              <ul className="space-y-2.5 mb-6 text-[0.96rem] text-[#1B1410]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-[#B84A06] mt-0.5 shrink-0" />
                  <span>Cadastre manualmente ou importe contatos direto do celular</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-[#B84A06] mt-0.5 shrink-0" />
                  <span>Busque por nome ou WhatsApp e acompanhe aniversariantes do mês</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-[#B84A06] mt-0.5 shrink-0" />
                  <span>Histórico completo (concluídos, agendados e cancelados) e total gasto</span>
                </li>
              </ul>
              <a
                href="https://painelmarqei.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3.5 text-base font-extrabold text-[#1B1410] bg-[#FF7A1A] hover:bg-[#FF9548] rounded-[14px] shadow-[0_10px_26px_rgba(255,122,26,0.32)] hover:-translate-y-0.5 transition-all"
              >
                Conhecer o MARQEI
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
