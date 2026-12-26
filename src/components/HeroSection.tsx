import { ArrowRight, Calendar, Check, CheckCircle2, DollarSign, Link2 } from 'lucide-react';
import type { LightboxImage } from './ScreenLightbox';

interface HeroSectionProps {
  onOpenLightbox: (image: LightboxImage) => void;
}

export function HeroSection({ onOpenLightbox }: HeroSectionProps) {
  return (
    <section id="topo" className="marqei-hero-bg relative overflow-hidden pt-10 pb-16 lg:pt-14 lg:pb-20">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 bg-[#FFF1E4] text-[#B84A06] border border-[#FFD9B8] rounded-xl px-3.5 py-1.5 text-xs font-extrabold tracking-[0.06em] uppercase">
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Para quem atende com hora marcada</span>
            </div>

            <h1 className="font-display text-[clamp(1.95rem,5vw,3.9rem)] font-extrabold tracking-[-0.04em] leading-[1.06] text-[#1B1410] mt-5 mb-4 text-balance">
              Você não precisa largar o WhatsApp.{' '}
              <em className="not-italic text-[#B84A06] bg-[linear-gradient(transparent_62%,rgba(255,122,26,0.28)_62%)]">
                Pare de ser a secretária dele.
              </em>
            </h1>

            <p className="text-base sm:text-[1.15rem] text-[#5E554E] leading-relaxed max-w-[560px]">
              No MARQEI, seu cliente pede o horário pelo seu link, só nos horários que você liberou, e você aprova com um toque. Agenda, clientes e financeiro num lugar só — pra saber quanto entrou, quanto saiu e quanto sobrou, sem chutar.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-7 mb-4">
              <a
                href="https://painelmarqei.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-extrabold text-[#1B1410] bg-[#FF7A1A] hover:bg-[#FF9548] rounded-[14px] shadow-[0_10px_26px_rgba(255,122,26,0.32)] hover:-translate-y-0.5 transition-all duration-150 sm:whitespace-nowrap text-center"
              >
                <span>Testar grátis por 7 dias</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href="https://marqeiagendamento.vercel.app/?p=conta2-a1b58b"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold text-[#1B1410] bg-white border-2 border-[#F0E2D4] hover:border-[#FF7A1A] rounded-[14px] hover:-translate-y-0.5 transition-all duration-150 sm:whitespace-nowrap text-center"
              >
                <span>Ver uma página de agendamento</span>
              </a>
            </div>

            <div className="space-y-1.5 text-sm text-[#5E554E]">
              <p className="flex items-start gap-2">
                <Check className="w-[18px] h-[18px] text-[#B84A06] shrink-0 mt-0.5" />
                <span>Sem fidelidade, pagamento via Pix</span>
              </p>
              <p className="flex items-start gap-2">
                <Check className="w-[18px] h-[18px] text-[#B84A06] shrink-0 mt-0.5" />
                <span>Individual R$ 29,90/mês (agenda + financeiro) · Business R$ 49,90/mês (com o link de agendamento)</span>
              </p>
            </div>
          </div>

          {/* Right Column: Tilted Mobile Agenda Frame + Floating Callouts */}
          <div className="lg:col-span-5 relative flex justify-center py-2">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: '/src/assets/images/screen_agenda_mobile.webp',
                  alt: 'Agenda diária do MARQEI no celular, com horários, clientes, serviços, duração e valores de cada atendimento',
                  caption: 'Agenda diária do MARQEI no celular — toque fora ou no X para fechar.',
                })
              }
              aria-label="Ampliar agenda do MARQEI no celular"
              className="w-[min(300px,76vw)] rounded-[34px] border-[8px] border-[#1B1410] bg-white overflow-hidden shadow-[0_30px_70px_rgba(80,35,0,0.28),0_0_0_1px_rgba(0,0,0,0.04)] lg:rotate-2 hover:lg:rotate-0 transition-transform duration-200 cursor-zoom-in block"
            >
              <img
                src="/src/assets/images/screen_agenda_mobile.webp"
                width={620}
                height={1317}
                alt="Agenda diária do MARQEI no celular, com horários, clientes, serviços, duração e valores de cada atendimento"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </button>

            <div className="hidden lg:flex items-center gap-2 bg-white border border-[#F0E2D4] rounded-[14px] px-3.5 py-2.5 text-[13px] font-extrabold text-[#1B1410] shadow-[0_12px_30px_rgba(80,35,0,0.14)] absolute left-0 top-[18%]">
              <Link2 className="w-[18px] h-[18px] text-[#B84A06]" />
              <span>Cliente pede pelo link</span>
            </div>

            <div className="hidden lg:flex items-center gap-2 bg-white border border-[#F0E2D4] rounded-[14px] px-3.5 py-2.5 text-[13px] font-extrabold text-[#1B1410] shadow-[0_12px_30px_rgba(80,35,0,0.14)] absolute -right-1 top-[52%]">
              <DollarSign className="w-[18px] h-[18px] text-[#B84A06]" />
              <span>Entrou · saiu · sobrou</span>
            </div>

            <div className="hidden lg:flex items-center gap-2 bg-white border border-[#F0E2D4] rounded-[14px] px-3.5 py-2.5 text-[13px] font-extrabold text-[#1B1410] shadow-[0_12px_30px_rgba(80,35,0,0.14)] absolute left-[4%] bottom-[8%]">
              <CheckCircle2 className="w-[18px] h-[18px] text-[#B84A06]" />
              <span>Você aprova em 1 toque</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
