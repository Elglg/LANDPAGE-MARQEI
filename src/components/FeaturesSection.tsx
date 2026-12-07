import {
  Bell,
  Calendar,
  Cloud,
  DollarSign,
  Link2,
  Lock,
  Package,
  Users,
} from 'lucide-react';

const BENEFITS = [
  {
    icon: Calendar,
    title: 'Agenda sem conflito',
    desc: 'Visão diária proporcional à duração, aviso de horário em conflito, vários serviços no mesmo atendimento, recorrência e bloqueio de folgas.',
    business: false,
  },
  {
    icon: Users,
    title: 'Clientes com histórico',
    desc: 'Cadastro ou importação rápida de contatos, aniversariantes, histórico de visitas (concluídos, agendados e cancelados), total gasto e atalho no WhatsApp.',
    business: false,
  },
  {
    icon: DollarSign,
    title: 'Financeiro automático',
    desc: 'Entradas, saídas, fechamento em Pix, dinheiro ou cartão (inclusive parcial) com lançamento automático, relatórios por período e ranking mais rentável.',
    business: false,
  },
  {
    icon: Package,
    title: 'Serviços e estoque mínimo',
    desc: 'Catálogo de serviços com preço, duração, categoria, descrição e foto. Controle de produtos com alerta automático de estoque mínimo.',
    business: false,
  },
  {
    icon: Bell,
    title: 'Notificações configuráveis',
    desc: 'Lembretes configuráveis de próximos horários, aniversariantes, cancelamentos e novos agendamentos para não perder nenhum compromisso.',
    business: false,
  },
  {
    icon: Cloud,
    title: 'Celular, computador e nuvem',
    desc: 'Use no navegador ou instale como app. Dados sincronizados na nuvem em tempo real com exportação e restauração manual de backup.',
    business: false,
  },
  {
    icon: Link2,
    title: 'Agendamento por link (Vitrine 2.0)',
    desc: 'Vitrine online com logotipo, capa, galeria de fotos, cores personalizadas, Maps, Instagram e WhatsApp. Você aprova cada pedido em 1 toque.',
    business: true,
  },
  {
    icon: Users,
    title: 'Equipe, múltiplas agendas e comissões',
    desc: 'Cadastre profissionais com especialidade, foto, cor na agenda e percentual de comissão calculado automaticamente a cada atendimento.',
    business: true,
  },
  {
    icon: Lock,
    title: 'Modo Funcionário (Acesso restrito)',
    desc: 'Cada profissional entra com o próprio e-mail Google e visualiza apenas a própria agenda e comissões, sem ver o financeiro geral nem dados de colegas.',
    business: true,
  },
];

export function FeaturesSection() {
  return (
    <section id="beneficios" className="py-16 lg:py-20 bg-[#FFFBF7]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
        <div className="max-w-[720px] mx-auto mb-11 text-center">
          <p className="text-xs font-black tracking-[0.13em] uppercase text-[#B84A06]">
            Benefícios e funcionalidades
          </p>
          <h2 className="font-display text-[clamp(1.85rem,3.8vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.1] text-[#1B1410] mt-2.5 mb-3.5 text-balance">
            Menos improviso, mais controle.
          </h2>
          <p className="text-base sm:text-[1.05rem] text-[#5E554E] leading-relaxed">
            Tudo o que um negócio de atendimento com hora marcada precisa, sem planilha e sem caderno.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className={`bg-white border rounded-[20px] p-6 flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(80,35,0,0.08)] transition-all duration-200 ${
                  item.business ? 'border-blue-200' : 'border-[#F0E2D4]'
                }`}
              >
                <div>
                  <div
                    className={`w-[46px] h-[46px] rounded-[14px] flex items-center justify-center mb-4 ${
                      item.business
                        ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'bg-[#FFF1E4] text-[#B84A06]'
                    }`}
                  >
                    <Icon className="w-[22px] h-[22px]" />
                  </div>
                  <h3 className="font-display text-[1.08rem] font-extrabold text-[#1B1410] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-[0.94rem] text-[#5E554E] leading-relaxed">{item.desc}</p>
                </div>

                {item.business && (
                  <p className="mt-4 pt-3 border-t border-blue-100 text-xs font-extrabold tracking-[0.07em] uppercase text-[#1D4ED8]">
                    Plano Business
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
