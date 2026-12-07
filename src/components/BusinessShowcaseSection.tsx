import { ArrowRight, Check, ExternalLink, Lock, Users } from 'lucide-react';
import { useState } from 'react';
import type { LightboxImage } from './ScreenLightbox';

interface BusinessShowcaseSectionProps {
  onOpenLightbox: (image: LightboxImage) => void;
}

type VitrinePreviewType = 'manicure' | 'barbearia';

const VITRINE_EXAMPLES: Record<
  VitrinePreviewType,
  { label: string; src: string; alt: string; caption: string }
> = {
  manicure: {
    label: 'Manicure / Esmalteria · Tema claro',
    src: '/assets/aistudio/image_133e401e.png',
    alt: 'Vitrine de agendamento online de manicure e esmalteria, com tema claro personalizado, capa, logo e catálogo de serviços',
    caption: 'Exemplo de Vitrine personalizada para manicure e esmalteria (endereço preservado).',
  },
  barbearia: {
    label: 'Barbearia · Tema escuro',
    src: '/src/assets/images/screen_vitrine_desktop.webp',
    alt: 'Vitrine de agendamento online de barbearia, com capa, logo, horário de funcionamento e catálogo de serviços com foto e duração',
    caption: 'Exemplo de Vitrine personalizada para barbearia (endereço preservado).',
  },
};

const CLIENT_STEPS = [
  {
    title: 'Escolhe os serviços',
    desc: 'O sistema soma tempo e valor automaticamente.',
  },
  {
    title: 'Escolhe o profissional',
    desc: 'Ou fica sem preferência, conforme a equipe configurada.',
  },
  {
    title: 'Escolhe data e horário',
    desc: 'Horários ocupados ficam bloqueados automaticamente.',
  },
  {
    title: 'Informa nome e WhatsApp',
    desc: 'E revisa tudo antes de enviar sem precisar baixar nada.',
  },
  {
    title: 'Envia a solicitação',
    desc: 'Ela fica aguardando a sua aprovação no painel.',
  },
];

export function BusinessShowcaseSection({ onOpenLightbox }: BusinessShowcaseSectionProps) {
  const [vitrineType, setVitrineType] = useState<VitrinePreviewType>('manicure');
  const activeVitrine = VITRINE_EXAMPLES[vitrineType];

  return (
    <section id="agendamento-por-link" className="py-16 lg:py-20 bg-white border-y border-[#F0E2D4]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
        <div className="max-w-[740px] mx-auto mb-12 text-center">
          <p className="text-xs font-black tracking-[0.13em] uppercase text-[#1D4ED8]">
            Agendamento por link · Plano Business
          </p>
          <h2 className="font-display text-[clamp(1.85rem,3.8vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.1] text-[#1B1410] mt-2.5 mb-3.5 text-balance">
            Seu cliente pede o horário. Você confirma com um toque.
          </h2>
          <p className="text-base sm:text-[1.05rem] text-[#5E554E] leading-relaxed">
            Um link para o Instagram, a bio e o WhatsApp. Quem marca vê só horários livres, e nada entra na agenda sem a sua aprovação.
          </p>
        </div>

        {/* Vitrine Browser Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center mb-12">
          <div className="lg:order-2 space-y-3">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
              {(['manicure', 'barbearia'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setVitrineType(key)}
                  className={`px-3.5 py-1.5 text-xs font-bold rounded-xl border transition-colors cursor-pointer ${
                    vitrineType === key
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                      : 'bg-[#FFFBF7] text-[#5E554E] border-[#F0E2D4] hover:text-[#1B1410]'
                  }`}
                >
                  {VITRINE_EXAMPLES[key].label}
                </button>
              ))}
            </div>

            <div className="border border-[#E3D6C8] rounded-[14px] overflow-hidden bg-white shadow-[0_22px_50px_rgba(80,35,0,0.16)]">
              <div className="h-[26px] bg-[#F4ECE4] flex items-center gap-1.5 px-3" aria-hidden="true">
                <span className="w-[9px] h-[9px] rounded-full bg-[#D9C9B9]" />
                <span className="w-[9px] h-[9px] rounded-full bg-[#D9C9B9]" />
                <span className="w-[9px] h-[9px] rounded-full bg-[#D9C9B9]" />
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: activeVitrine.src,
                    alt: activeVitrine.alt,
                    caption: activeVitrine.caption,
                  })
                }
                aria-label={`Ampliar ${activeVitrine.label}`}
                className="w-full cursor-zoom-in block"
              >
                <img
                  src={activeVitrine.src}
                  alt={activeVitrine.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
              </button>
            </div>
            <p className="text-xs text-[#5E554E] text-center lg:text-left">
              Toque na imagem para ampliar.
            </p>
          </div>

          <div className="lg:order-1">
            <p className="text-xs font-black tracking-[0.13em] uppercase text-[#1D4ED8]">Sua vitrine</p>
            <h3 className="font-display text-[clamp(1.5rem,3vw,2.1rem)] font-extrabold tracking-[-0.03em] text-[#1B1410] mt-2 mb-3">
              Uma página com a cara do seu negócio.
            </h3>
            <p className="text-[#5E554E] mb-4 leading-relaxed">
              Cada conta Business ganha um link exclusivo (Vitrine 2.0), sem login nem aplicativo para quem agenda.
            </p>
            <ul className="space-y-2.5 text-[0.96rem] text-[#1B1410]">
              <li className="flex items-start gap-2.5">
                <Check className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" />
                <span>Cores (principal, secundária e fundo), foto de capa, logo e galeria com até 4 fotos</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" />
                <span>Endereço que abre direto no Google Maps, mais links de WhatsApp e Instagram</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" />
                <span>Catálogo por categoria: o cliente escolhe vários serviços e vê preço e duração somados</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" />
                <span>Você define dias, horários, intervalo e antecedência mínima</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Client Flow vs Owner Control + Live Vitrine Examples */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-[#FFFBF7] border border-[#F0E2D4] rounded-[20px] p-6 sm:p-7">
            <p className="text-xs font-black tracking-[0.13em] uppercase text-[#1D4ED8]">
              O que o cliente faz
            </p>
            <ol className="mt-4 space-y-3.5">
              {CLIENT_STEPS.map((step, index) => (
                <li key={step.title} className="relative pl-11">
                  <span className="absolute left-0 top-0.5 w-8 h-8 rounded-full bg-[#1D4ED8] text-white font-display font-extrabold text-sm flex items-center justify-center">
                    {index + 1}
                  </span>
                  <strong className="block text-[0.98rem] font-extrabold text-[#1B1410]">
                    {step.title}
                  </strong>
                  <span className="text-sm text-[#5E554E]">{step.desc}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-[#FFFBF7] border border-[#F0E2D4] rounded-[20px] p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <p className="text-xs font-black tracking-[0.13em] uppercase text-[#1D4ED8]">
                O que você e sua equipe fazem
              </p>
              <ul className="mt-4 space-y-3 text-[0.95rem] text-[#1B1410]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" />
                  <span>Recebe o pedido em tempo real e aprova ou recusa em 1 toque, por segurança</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" />
                  <span>O cliente é cadastrado e o horário entra na agenda com checagem automática de conflito</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" />
                  <span>O WhatsApp abre com a mensagem de confirmação (ou recusa) já pronta</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Users className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" />
                  <span>Profissionais com cor na agenda e percentual de comissão automático</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Lock className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" />
                  <span>Modo Funcionário: cada profissional entra com Google e vê só sua agenda e comissões</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-[#F0E2D4]">
              <p className="text-sm text-[#5E554E] mb-3">
                Veja uma página de demonstração no ar (abre em nova aba):
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="https://marqeiagendamento.netlify.app/?p=conta2-7aadd7#agendar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-[#1B1410] bg-white border-2 border-[#F0E2D4] hover:border-[#1D4ED8] rounded-[14px] transition-colors"
                >
                  <span>Exemplo demonstrativo: barbearia</span>
                  <ExternalLink className="w-4 h-4 text-[#1D4ED8]" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <a
            href="https://painelmarqei.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-extrabold text-[#1B1410] bg-[#FF7A1A] hover:bg-[#FF9548] rounded-[14px] shadow-[0_10px_26px_rgba(255,122,26,0.32)] hover:-translate-y-0.5 transition-all"
          >
            <span>Testar 7 dias grátis</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
