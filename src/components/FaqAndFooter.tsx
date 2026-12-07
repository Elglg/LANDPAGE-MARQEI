import { ArrowRight, ExternalLink, MessageCircle, Minus, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';

const WHATSAPP_SUPPORT_URL =
  'https://wa.me/553131575332?text=Ol%C3%A1%2C%20gostaria%20de%20tirar%20uma%20d%C3%BAvida%20sobre%20o%20MARQEI.';

const FAQ_ITEMS = [
  {
    q: 'Quanto custa?',
    a: 'O plano Individual custa R$ 29,90 por mês (ou R$ 279,00/ano), e o Business, R$ 49,90 por mês (ou R$ 397,00/ano), com pagamento simples via Pix e sem fidelidade. Antes de assinar, você tem 7 dias grátis para testar.',
  },
  {
    q: 'É difícil de usar?',
    a: 'No primeiro acesso, o sistema traz um checklist de configuração inicial e um tour interativo para você cadastrar serviços, horários e clientes aos poucos.',
  },
  {
    q: 'Funciona no meu celular? E no computador?',
    a: 'Funciona nos dois. Os dados ficam sincronizados na nuvem em tempo real, com opção de exportação e restauração de backup, e você usa pelo navegador ou instala como app.',
  },
  {
    q: 'Vou conseguir organizar meus clientes?',
    a: 'Sim. Você cadastra ou importa contatos e vê o histórico completo de atendimentos (concluídos, agendados e cancelados), total gasto, aniversariantes e atalho direto para o WhatsApp.',
  },
  {
    q: 'Posso usar se trabalho sozinho? E se tenho equipe?',
    a: 'O Individual foi pensado para quem trabalha sozinho(a). O Business permite vários profissionais, cada um com agenda, cor e login Google próprios (Modo Funcionário), além do cálculo automático de comissões.',
  },
  {
    q: 'Como funciona o agendamento por link?',
    a: 'No plano Business, o cliente acessa sua Vitrine 2.0 no navegador, escolhe múltiplos serviços, profissional, data e horário livre e envia a solicitação. Você aprova ou recusa em 1 toque, e o WhatsApp abre com a mensagem de confirmação pronta.',
  },
  {
    q: 'O MARQEI é só uma agenda?',
    a: 'Não. Além da agenda inteligente, reúne clientes, controle financeiro com fechamento automático, estoque de produtos com alerta mínimo, notificações configuráveis e painel com o resumo do dia.',
  },
];

export function FaqAndFooter() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('topo');
      const fin = document.getElementById('cta-final');
      if (!hero || !fin) return;
      const pastHero = window.scrollY > hero.offsetHeight * 0.7;
      const reachedEnd = fin.getBoundingClientRect().top < window.innerHeight;
      setShowSticky(pastHero && !reachedEnd);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* FAQ (#faq) */}
      <section id="faq" className="py-16 lg:py-20 bg-white border-t border-[#F0E2D4]">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
          <div className="max-w-[720px] mx-auto mb-10 text-center">
            <p className="text-xs font-black tracking-[0.13em] uppercase text-[#B84A06]">
              Dúvidas frequentes
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3.8vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.1] text-[#1B1410] mt-2.5 text-balance">
              Antes de começar.
            </h2>
          </div>

          <div className="max-w-[780px] mx-auto space-y-2.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white border border-[#F0E2D4] rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-5 py-4.5 text-left font-display font-extrabold text-[#1B1410] flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FFFBF7] transition-colors"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <Minus className="w-5 h-5 text-[#B84A06] shrink-0" />
                    ) : (
                      <Plus className="w-5 h-5 text-[#B84A06] shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-[0.95rem] text-[#5E554E] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="max-w-[780px] mx-auto mt-8 text-center">
            <a
              href={WHATSAPP_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#1B1410] bg-[#FFFBF7] border-2 border-[#F0E2D4] hover:border-[#FF7A1A] rounded-[14px] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#B84A06]" />
              <span>Ainda tem dúvidas? Fale no WhatsApp (31) 3157-5332</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#5E554E]" />
            </a>
          </div>
        </div>
      </section>

      {/* Final Orange Gradient CTA (.fin) */}
      <section
        id="cta-final"
        className="py-16 lg:py-20 text-center bg-[linear-gradient(135deg,#FF7A1A,#FFA05C)] text-[#1B1410]"
      >
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
          <h2 className="font-display text-[clamp(1.85rem,3.8vw,2.85rem)] font-extrabold tracking-[-0.035em] leading-[1.1] max-w-[760px] mx-auto mb-3.5 text-balance">
            Seu próximo cliente merece um horário que você não vai esquecer.
          </h2>
          <p className="max-w-[600px] mx-auto mb-7 text-[1.08rem] leading-relaxed">
            Não espere a agenda ficar ainda mais difícil de administrar. Comece o teste de 7 dias e veja agenda, clientes e caixa no mesmo painel.
          </p>
          <a
            href="https://painelmarqei.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-extrabold text-white bg-[#1B1410] hover:opacity-90 rounded-[14px] transition-all"
          >
            <span>Testar 7 dias grátis</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#FFFBF7] py-8 pb-24 sm:pb-8 text-sm text-[#5E554E]">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 flex flex-wrap gap-6 justify-between items-start">
          <a
            href="#topo"
            className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-[0.05em] text-[#1B1410]"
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

          <div className="flex flex-wrap gap-8 sm:gap-11">
            <div className="grid gap-2 font-semibold">
              <b className="text-xs tracking-[0.12em] uppercase text-[#1B1410]">Produto</b>
              <a href="#telas" className="hover:text-[#1B1410]">O sistema</a>
              <a href="#beneficios" className="hover:text-[#1B1410]">Benefícios</a>
              <a href="#agendamento-por-link" className="hover:text-[#1B1410]">Agendamento por link</a>
              <a href="#planos" className="hover:text-[#1B1410]">Planos</a>
            </div>
            <div className="grid gap-2 font-semibold">
              <b className="text-xs tracking-[0.12em] uppercase text-[#1B1410]">Saiba mais</b>
              <a href="#para-quem" className="hover:text-[#1B1410]">Para quem é</a>
              <a href="#como-funciona" className="hover:text-[#1B1410]">Como funciona</a>
              <a href="#faq" className="hover:text-[#1B1410]">Dúvidas</a>
            </div>
            <div className="grid gap-2 font-semibold">
              <b className="text-xs tracking-[0.12em] uppercase text-[#1B1410]">Acesso</b>
              <a
                href="https://painelmarqei.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1B1410]"
              >
                Entrar no painel
              </a>
              <a
                href="https://painelmarqei.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1B1410]"
              >
                Criar conta
              </a>
              <a
                href={WHATSAPP_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-left text-[#B84A06] hover:text-[#1B1410] transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp (31) 3157-5332</span>
              </a>
            </div>
          </div>

          <span className="text-xs text-[#5E554E]">© {new Date().getFullYear()} MARQEI</span>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <div
        className={`sm:hidden fixed left-0 right-0 bottom-0 z-40 px-3.5 py-2.5 bg-[#FFFBF7]/95 border-t border-[#F0E2D4] transition-transform duration-300 ${
          showSticky ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <a
          href="https://painelmarqei.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-extrabold text-[#1B1410] bg-[#FF7A1A] rounded-[14px] shadow-[0_10px_26px_rgba(255,122,26,0.32)]"
        >
          Quero organizar minha agenda
        </a>
      </div>
    </>
  );
}
