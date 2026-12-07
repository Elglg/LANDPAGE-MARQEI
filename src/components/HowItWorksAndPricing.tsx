import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';

type BillingCycle = 'mensal' | 'anual';

const STEPS = [
  {
    num: '1',
    title: 'Crie sua conta com Google',
    desc: 'Acesse o painel em segundos e comece o teste grátis de 7 dias no Plano Individual.',
  },
  {
    num: '2',
    title: 'Configure com o passo a passo',
    desc: 'Siga o checklist de configuração inicial e o tour interativo: serviços, estoque, horários e clientes.',
  },
  {
    num: '3',
    title: 'Faça seu primeiro agendamento',
    desc: 'Controle agenda e financeiro no celular ou web — e ative o Business quando quiser liberar equipe e link.',
  },
];

export function HowItWorksAndPricing() {
  const [billing, setBilling] = useState<BillingCycle>('mensal');
  const isAnnual = billing === 'anual';

  return (
    <>
      {/* Como funciona (#como-funciona) */}
      <section id="como-funciona" className="py-16 lg:py-20 bg-[#FFFBF7]">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
          <div className="max-w-[720px] mx-auto mb-11 text-center">
            <p className="text-xs font-black tracking-[0.13em] uppercase text-[#B84A06]">Como funciona</p>
            <h2 className="font-display text-[clamp(1.85rem,3.8vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.1] text-[#1B1410] mt-2.5 mb-3.5 text-balance">
              Três passos para colocar a casa em ordem.
            </h2>
            <p className="text-base sm:text-[1.05rem] text-[#5E554E]">
              Comece pelo essencial e avance no seu ritmo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {STEPS.map((step) => (
              <article
                key={step.num}
                className="bg-white border border-[#F0E2D4] rounded-[20px] p-6 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(80,35,0,0.08)] transition-all duration-200"
              >
                <div className="font-display text-[2.6rem] font-black tracking-[-0.06em] text-[#FF7A1A] leading-none mb-2.5">
                  {step.num}
                </div>
                <h3 className="font-display text-[1.08rem] font-extrabold text-[#1B1410] mb-1.5">
                  {step.title}
                </h3>
                <p className="text-[0.94rem] text-[#5E554E] leading-relaxed">{step.desc}</p>
              </article>
            ))}
          </div>

          <div className="text-center mt-8">
            <a
              href="https://painelmarqei.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-extrabold text-[#1B1410] bg-[#FF7A1A] hover:bg-[#FF9548] rounded-[14px] shadow-[0_10px_26px_rgba(255,122,26,0.32)] hover:-translate-y-0.5 transition-all"
            >
              <span>Criar minha conta</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Planos (#planos) */}
      <section id="planos" className="py-16 lg:py-20 bg-[#FFFBF7] border-t border-[#F0E2D4]">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
          <div className="max-w-[720px] mx-auto mb-8 text-center">
            <p className="text-xs font-black tracking-[0.13em] uppercase text-[#B84A06]">Planos</p>
            <h2 className="font-display text-[clamp(1.85rem,3.8vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.1] text-[#1B1410] mt-2.5 mb-3.5 text-balance">
              Comece do seu tamanho. Cresça quando precisar.
            </h2>
            <p className="text-base sm:text-[1.05rem] text-[#5E554E] mb-6">
              Um plano para quem atende sozinho, outro para quem tem equipe e quer agendamento por link. Assinatura simples via Pix, sem fidelidade.
            </p>

            {/* Mensal / Anual Toggle */}
            <div
              className="inline-flex items-center p-1 bg-white border border-[#F0E2D4] rounded-2xl shadow-xs"
              role="group"
              aria-label="Ciclo de cobrança"
            >
              <button
                type="button"
                onClick={() => setBilling('mensal')}
                className={`px-4 py-2 text-xs sm:text-sm font-extrabold rounded-xl transition-colors cursor-pointer ${
                  !isAnnual ? 'bg-[#1B1410] text-white' : 'text-[#5E554E] hover:text-[#1B1410]'
                }`}
              >
                Mensal
              </button>
              <button
                type="button"
                onClick={() => setBilling('anual')}
                className={`px-4 py-2 text-xs sm:text-sm font-extrabold rounded-xl transition-colors cursor-pointer ${
                  isAnnual ? 'bg-[#FF7A1A] text-[#1B1410]' : 'text-[#5E554E] hover:text-[#1B1410]'
                }`}
              >
                Anual · Com desconto
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[860px] mx-auto items-stretch">
            {/* Plano Individual */}
            <article className="bg-white border border-[#F0E2D4] rounded-[20px] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-black tracking-[0.13em] uppercase text-[#B84A06]">
                  Para quem trabalha sozinho(a)
                </p>
                <h3 className="font-display text-[1.6rem] font-extrabold text-[#1B1410] mt-2 mb-1.5">
                  Individual
                </h3>

                <p className="font-display text-[2.5rem] font-black tracking-[-0.05em] leading-[1.1] text-[#1B1410] mt-2 tabular-nums">
                  {isAnnual ? 'R$ 279,00' : 'R$ 29,90'}
                  <small className="text-base font-bold tracking-normal text-[#5E554E] ml-1">
                    {isAnnual ? '/ano' : '/mês'}
                  </small>
                </p>
                <p className="text-sm font-extrabold text-[#B84A06] mt-1 mb-2.5 tabular-nums">
                  {isAnnual ? 'Equivale a R$ 23,25/mês via Pix' : 'Menos de R$ 1 por dia · ou R$ 279,00/ano'}
                </p>

                <p className="flex items-center gap-2 font-extrabold text-[0.92rem] text-[#B84A06]">
                  <Check className="w-[18px] h-[18px] shrink-0" />
                  <span>7 dias grátis para testar</span>
                </p>

                <ul className="my-5 space-y-2.5 text-[0.94rem] text-[#1B1410]">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-[19px] h-[19px] text-[#B84A06] mt-0.5 shrink-0" />
                    <span>Painel inicial com saldo, próximos horários e aniversariantes</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-[19px] h-[19px] text-[#B84A06] mt-0.5 shrink-0" />
                    <span>Agenda com aviso de conflito, múltiplos serviços, recorrência e bloqueios</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-[19px] h-[19px] text-[#B84A06] mt-0.5 shrink-0" />
                    <span>Fechamento de conta (Pix, dinheiro ou cartão, inclusive parcial)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-[19px] h-[19px] text-[#B84A06] mt-0.5 shrink-0" />
                    <span>Clientes com histórico de visitas e gastos + importação de contatos</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-[19px] h-[19px] text-[#B84A06] mt-0.5 shrink-0" />
                    <span>Financeiro, serviços com foto, estoque mínimo e notificações</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-[19px] h-[19px] text-[#B84A06] mt-0.5 shrink-0" />
                    <span>Celular e computador sincronizados na nuvem, com backup e app instalável</span>
                  </li>
                </ul>
              </div>

              <a
                href="https://painelmarqei.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center px-5 py-3.5 text-base font-extrabold text-white bg-[#1B1410] hover:opacity-90 rounded-[14px] transition-all"
              >
                Testar 7 dias grátis
              </a>
            </article>

            {/* Plano Business */}
            <article className="relative bg-white border-2 border-[#FF7A1A] rounded-[20px] p-6 sm:p-7 shadow-[0_18px_44px_rgba(255,122,26,0.15)] flex flex-col justify-between">
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#FF7A1A] text-[#1B1410] font-extrabold text-xs tracking-[0.08em] uppercase px-4 py-1.5 rounded-xl shadow-[0_8px_20px_rgba(255,122,26,0.35)] whitespace-nowrap">
                Mais completo
              </span>

              <div>
                <p className="text-xs font-black tracking-[0.13em] uppercase text-[#1D4ED8]">
                  Para salões, clínicas e equipes
                </p>
                <h3 className="font-display text-[1.6rem] font-extrabold text-[#1B1410] mt-2 mb-1.5">
                  Business
                </h3>

                <p className="font-display text-[2.5rem] font-black tracking-[-0.05em] leading-[1.1] text-[#1B1410] mt-2 tabular-nums">
                  {isAnnual ? 'R$ 397,00' : 'R$ 49,90'}
                  <small className="text-base font-bold tracking-normal text-[#5E554E] ml-1">
                    {isAnnual ? '/ano' : '/mês'}
                  </small>
                </p>
                <p className="text-sm font-extrabold text-[#1D4ED8] mt-1 mb-2.5 tabular-nums">
                  {isAnnual ? 'Equivale a R$ 33,08/mês via Pix' : 'Menos de R$ 1,70 por dia · ou R$ 397,00/ano'}
                </p>

                <p className="flex items-center gap-2 font-extrabold text-[0.92rem] text-[#1D4ED8]">
                  <ArrowRight className="w-[18px] h-[18px] shrink-0" />
                  <span>Tudo do Individual, e mais:</span>
                </p>

                <ul className="my-5 space-y-2.5 text-[0.94rem] text-[#1B1410]">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-[19px] h-[19px] text-[#1D4ED8] mt-0.5 shrink-0" />
                    <span>Link público de agendamento (Vitrine 2.0) com cores, logo, capa, galeria, Maps e redes</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-[19px] h-[19px] text-[#1D4ED8] mt-0.5 shrink-0" />
                    <span>Pedidos online aprovados em 1 toque, com mensagem pronta no WhatsApp</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-[19px] h-[19px] text-[#1D4ED8] mt-0.5 shrink-0" />
                    <span>Vários profissionais com especialidade, foto, agenda e cor próprias</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-[19px] h-[19px] text-[#1D4ED8] mt-0.5 shrink-0" />
                    <span>Cálculo automático de comissões por profissional e líquido do salão</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-[19px] h-[19px] text-[#1D4ED8] mt-0.5 shrink-0" />
                    <span>Modo Funcionário com login Google restrito, sem acesso ao faturamento geral</span>
                  </li>
                </ul>
              </div>

              <a
                href="https://painelmarqei.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center px-5 py-3.5 text-base font-extrabold text-[#1B1410] bg-[#FF7A1A] hover:bg-[#FF9548] rounded-[14px] shadow-[0_10px_26px_rgba(255,122,26,0.32)] transition-all"
              >
                Conhecer o Business
              </a>
            </article>
          </div>

          <p className="text-center text-sm text-[#5E554E] mt-5 max-w-[640px] mx-auto">
            Pagamento simples via Pix, sem fidelidade. Comece pelo teste grátis de 7 dias no Individual e escolha o plano na hora de assinar.
          </p>
        </div>
      </section>
    </>
  );
}
