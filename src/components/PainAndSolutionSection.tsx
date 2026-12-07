import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  DollarSign,
  MessageSquare,
  MonitorSmartphone,
  Search,
  Users,
} from 'lucide-react';

const PAIN_CARDS = [
  {
    icon: MessageSquare,
    title: 'Responder mensagem para marcar horário',
    desc: 'Cada “tem vaga amanhã?” vira uma conversa, e você atende com o celular na mão.',
  },
  {
    icon: Clock,
    title: 'Esquecer ou confundir horários',
    desc: 'Dois clientes no mesmo horário ou um atendimento que ninguém lembrou de anotar.',
  },
  {
    icon: Search,
    title: 'Procurar dados em várias conversas',
    desc: 'Telefone, serviço combinado e valor ficam soterrados no histórico do WhatsApp.',
  },
  {
    icon: Users,
    title: 'Não saber quem é seu melhor cliente',
    desc: 'Sem cadastro organizado, é difícil ver quem volta e quanto cada um já gastou.',
  },
  {
    icon: DollarSign,
    title: 'Fechar o mês sem saber o saldo',
    desc: 'O dinheiro entra e sai, mas ninguém tem o número exato de entradas, saídas e saldo.',
  },
  {
    icon: BookOpen,
    title: 'Depender do caderno',
    desc: 'Folha rabiscada, página perdida e nenhum jeito de consultar de outro lugar.',
  },
];

const TRANSFORMATIONS = [
  {
    from: 'Agenda desorganizada',
    to: 'Agenda diária com horários, duração e conflitos avisados',
    icon: Calendar,
  },
  {
    from: 'Conversas espalhadas',
    to: 'Clientes centralizados com histórico e aniversariantes',
    icon: Users,
  },
  {
    from: 'Caixa no escuro',
    to: 'Entradas, saídas, saldo e ranking de serviços à vista',
    icon: DollarSign,
  },
  {
    from: 'Caderno e anotações',
    to: 'Tudo sincronizado na nuvem, no celular e no computador',
    icon: MonitorSmartphone,
  },
];

const SEGMENTS = [
  'Barbearias',
  'Salões de beleza',
  'Manicures e nail designers',
  'Sobrancelha e depilação',
  'Lash designers',
  'Clínicas de estética',
  'Profissionais autônomos',
];

export function PainAndSolutionSection() {
  return (
    <>
      {/* Dores (#dores) */}
      <section id="dores" className="py-16 lg:py-20 bg-white border-y border-[#F0E2D4]">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
          <div className="max-w-[720px] mx-auto mb-11 text-center">
            <p className="text-xs font-black tracking-[0.13em] uppercase text-[#B84A06]">
              A rotina que você conhece
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3.8vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.1] text-[#1B1410] mt-2.5 mb-3.5 text-balance">
              Quantas vezes você parou um atendimento só para responder “tem horário?”
            </h2>
            <p className="text-base sm:text-[1.05rem] text-[#5E554E] leading-relaxed">
              Entre mensagens, caderno e horários esquecidos, administrar o negócio acaba dando mais trabalho que atender.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PAIN_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="bg-white border border-[#F0E2D4] rounded-[20px] p-6 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(80,35,0,0.08)] transition-all duration-200"
                >
                  <div className="w-[46px] h-[46px] rounded-[14px] bg-[#FFF1E4] text-[#B84A06] flex items-center justify-center mb-4">
                    <Icon className="w-[22px] h-[22px]" />
                  </div>
                  <h3 className="font-display text-[1.08rem] font-extrabold text-[#1B1410] mb-1.5">
                    {card.title}
                  </h3>
                  <p className="text-[0.94rem] text-[#5E554E] leading-relaxed">{card.desc}</p>
                </article>
              );
            })}
          </div>

          <p className="text-center mx-auto mt-8 max-w-[620px] font-display font-extrabold text-[1.08rem] text-[#1B1410]">
            Se você se reconheceu, o problema não é falta de esforço. É não ter um lugar só para tudo isso.
          </p>
        </div>
      </section>

      {/* A Virada (#solucao) */}
      <section id="solucao" className="py-16 lg:py-20 bg-[#FFFBF7]">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
          <div className="max-w-[720px] mx-auto mb-11 text-center">
            <p className="text-xs font-black tracking-[0.13em] uppercase text-[#B84A06]">A virada</p>
            <h2 className="font-display text-[clamp(1.85rem,3.8vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.1] text-[#1B1410] mt-2.5 mb-3.5 text-balance">
              Da bagunça para uma rotina que você controla.
            </h2>
            <p className="text-base sm:text-[1.05rem] text-[#5E554E] leading-relaxed">
              O MARQEI põe cada informação no seu lugar, e você acessa tudo do celular ou do computador.
            </p>
          </div>

          <div className="max-w-[900px] mx-auto space-y-3.5">
            <div className="hidden md:grid grid-cols-[1fr_auto_1fr] gap-4 items-center">
              <p className="text-xs font-black tracking-[0.12em] uppercase text-center text-[#8a7d73]">Hoje</p>
              <span className="w-5" aria-hidden="true" />
              <p className="text-xs font-black tracking-[0.12em] uppercase text-center text-[#B84A06]">Com o MARQEI</p>
            </div>

            {TRANSFORMATIONS.map((row) => {
              const Icon = row.icon;
              return (
                <div
                  key={row.from}
                  className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 md:gap-4 items-center"
                >
                  <div className="rounded-2xl px-4 py-4 font-bold text-[0.97rem] bg-[#F6F1EC] text-[#6a5f57] border border-dashed border-[#D9CDC1] line-through decoration-[#6a5f57]/45 flex items-center justify-center md:justify-start">
                    {row.from}
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#B84A06] justify-self-center rotate-90 md:rotate-0 shrink-0" />
                  <div className="rounded-2xl px-4 py-4 font-bold text-[0.97rem] bg-[#FFF1E4] text-[#1B1410] border border-[#FFD2AC] flex items-center gap-2.5">
                    <Icon className="w-5 h-5 text-[#B84A06] shrink-0" />
                    <span>{row.to}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-9">
            <a
              href="https://painelmarqei.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-extrabold text-[#1B1410] bg-[#FF7A1A] hover:bg-[#FF9548] rounded-[14px] shadow-[0_10px_26px_rgba(255,122,26,0.32)] hover:-translate-y-0.5 transition-all duration-150"
            >
              <span>Começar agora</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Para quem é (#para-quem) */}
      <section id="para-quem" className="py-14 lg:py-16 bg-[#FFFBF7] border-t border-[#F0E2D4]">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
          <div className="max-w-[720px] mx-auto mb-9 text-center">
            <p className="text-xs font-black tracking-[0.13em] uppercase text-[#B84A06]">Para quem é</p>
            <h2 className="font-display text-[clamp(1.85rem,3.8vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.1] text-[#1B1410] mt-2.5 mb-3.5 text-balance">
              Feito para quem vive de hora marcada.
            </h2>
            <p className="text-base sm:text-[1.05rem] text-[#5E554E] leading-relaxed">
              Se o seu dia gira em torno de horários e clientes, o MARQEI organiza a rotina.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 max-w-[860px] mx-auto">
            {SEGMENTS.map((seg) => (
              <div
                key={seg}
                className="inline-flex items-center gap-2.5 bg-white border border-[#F0E2D4] rounded-xl px-4 py-3 font-extrabold text-[0.95rem] text-[#1B1410]"
              >
                <Calendar className="w-[18px] h-[18px] text-[#B84A06] shrink-0" />
                <span>{seg}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
