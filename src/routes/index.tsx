import { createFileRoute } from "@tanstack/react-router";
import heroTv from "@/assets/hero-tv.jpg";
import pratikboxLogo from "@/assets/pratikbox-logo.png.asset.json";
import pratikMidiaLogo from "@/assets/pratikmidia-logo.jpg.asset.json";
import signage from "@/assets/signage.jpg";
import { trackWhatsAppClick } from "@/lib/tracking";
import {
  MessageCircle,
  Dumbbell,
  ShoppingBag,
  Stethoscope,
  Ticket,
  Check,
  ArrowRight,
  MapPin,
  Phone,
  Tv,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

const WHATSAPP_URL =
  "https://wa.me/5562994348269?text=Ol%C3%A1%2C%20quero%20saber%20mais%20sobre%20a%20PratikM%C3%ADdia";

function Index() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans selection:bg-brand/10 selection:text-brand">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full bg-zinc-50/80 backdrop-blur-md border-b border-zinc-200/50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src={pratikMidiaLogo.url}
              alt="PratikMídia Digital"
              className="size-9 rounded-lg object-cover"
            />
            <span className="text-lg font-semibold tracking-tight text-navy">
              Pratik<span className="text-brand">Mídia</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#como-funciona" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">
              Como funciona
            </a>
            <a href="#para-quem" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">
              Para quem
            </a>
            <a href="#beneficios" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">
              Benefícios
            </a>
            <a href="#faq" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">
              Perguntas
            </a>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("nav", "Falar com Consultor")}
            className="inline-flex items-center justify-center gap-2 text-sm font-medium px-4 py-2 bg-brand text-white rounded-full ring-1 ring-brand hover:bg-brand-light transition-colors"
          >
            <MessageCircle className="size-4" />
            Falar com Consultor
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center text-center">
            <span className="inline-block py-1 px-3 bg-brand/10 text-brand text-xs font-semibold tracking-wide uppercase rounded-full mb-6">
              TVs Indoor em Comodato
            </span>
            <h1 className="text-4xl md:text-6xl font-semibold text-zinc-950 leading-tight text-balance max-w-[20ch] md:max-w-[24ch] mb-8">
              Instale TVs Indoor no seu espaço{" "}
              <span className="text-brand italic font-serif">sem custo</span>
            </h1>
            <p className="text-lg text-zinc-600 text-pretty max-w-[56ch] mb-10">
              Ofereça mais informação e comodidade aos seus clientes enquanto aguardam.
              Você divulga suas próprias comunicações e ainda ganha comissão sobre os
              patrocínios que rodam nas telas do seu local.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-16">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("hero", "Começar a faturar agora")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-base font-medium px-5 py-3 bg-brand text-white rounded-lg ring-1 ring-brand hover:bg-brand-light transition-colors"
              >
                <MessageCircle className="size-5" />
                Quero instalar no meu espaço
              </a>
              <p className="text-sm text-zinc-500 font-medium flex items-center gap-1.5">
                <MapPin className="size-4" />
                Instalação em Goiânia e RM · Gestão remota em todo GO e DF
              </p>
            </div>

            <div className="w-full max-w-5xl">
              <img
                src={heroTv}
                alt="Tela PratikBox instalada em uma academia moderna exibindo anúncios de suplementos"
                width={1280}
                height={720}
                className="w-full aspect-video object-cover rounded-xl outline outline-1 -outline-offset-1 outline-black/5 shadow-2xl shadow-black/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Band */}
      <section className="py-12 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              { n: "+200", l: "Pessoas/dia (fluxo varia conforme o tipo de local)" },
              { n: "R$ 0,00", l: "Custo de instalação e manutenção" },
              { n: "Até 15%", l: "Comissão sobre patrocínios que você indicar" },
            ].map((s) => (
              <div key={s.l} className="flex flex-col items-center md:items-start text-white/90">
                <span className="text-3xl font-semibold mb-1">{s.n}</span>
                <span className="text-sm font-medium text-white/70">{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section id="como-funciona" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl font-semibold text-zinc-950 mb-4">
              Como funciona o modelo de parceria
            </h2>
            <div className="h-1 w-20 bg-brand rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                n: "01",
                t: "Instalação Gratuita",
                d: "Cedemos o equipamento em regime de comodato. Você apenas disponibiliza o espaço, a energia e o Wi-Fi — nossa equipe cuida da instalação sem interferir na sua operação.",
              },
              {
                n: "02",
                t: "Conteúdo & Patrocínios",
                d: "As telas exibem suas comunicações, conteúdos informativos e patrocínios de marcas que querem falar com o seu público — tudo gerenciado remotamente por nós.",
              },
              {
                n: "03",
                t: "Comissão Recorrente",
                d: "Você recebe 15% de comissão sobre patrocínios que indicar e 5% sobre os demais patrocínios veiculados no seu local. Sem manutenção, sem operação — você foca no atendimento.",
              },
            ].map((s) => (
              <div key={s.n} className="relative flex flex-col">
                <span className="text-5xl font-serif italic text-brand/20 mb-4">{s.n}</span>
                <h3 className="text-lg font-semibold mb-2">{s.t}</h3>
                <p className="text-sm text-zinc-600 text-pretty">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Para Quem */}
      <section id="para-quem" className="py-24 bg-zinc-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold text-zinc-950 text-balance">
              Ideal para locais com alto volume de atenção
            </h2>
            <p className="mt-4 text-sm text-zinc-600">
              Instalação presencial em Goiânia e RM. Como a gestão é 100% remota, atendemos todo o Goiás e Distrito Federal.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { Icon: Dumbbell, t: "Academias", d: "Público qualificado com permanência superior a 60 minutos por visita." },
              { Icon: Stethoscope, t: "Clínicas e Hospitais", d: "Sala de espera vira canal de comunicação e informação útil." },
              { Icon: Ticket, t: "Lotéricas", d: "Público em espera constante e alto volume diário de atendimentos." },
              { Icon: ShoppingBag, t: "Condomínios e Shoppings", d: "A partir de 200 pessoas/dia, com comunicação segmentada por local." },
            ].map(({ Icon, t, d }) => (
              <div key={t} className="p-6 bg-white ring-1 ring-black/5 rounded-2xl flex flex-col gap-4">
                <div className="size-10 bg-zinc-50 rounded-lg flex items-center justify-center border border-zinc-100">
                  <Icon className="size-5 text-brand" />
                </div>
                <h3 className="font-semibold">{t}</h3>
                <p className="text-xs text-zinc-500 text-pretty">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefícios / Split */}
      <section id="beneficios" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div className="p-8 border border-zinc-200 rounded-3xl">
            <span className="text-xs font-semibold uppercase tracking-wide text-brand">Dono do Local</span>
            <h3 className="text-2xl font-semibold mt-3 mb-6">Rentabilize seu espaço sem esforço</h3>
            <ul className="space-y-3 text-sm text-zinc-700">
              {["Divulgue suas próprias comunicações, promoções e avisos","15% de comissão sobre patrocínios que você indicar","5% de comissão sobre os demais patrocínios veiculados no local","Exclusividade de segmento: não veiculamos concorrentes diretos","Zero custo de equipamento, instalação e manutenção"].map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <Check className="size-4 text-brand shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-8 bg-zinc-950 text-white rounded-3xl">
            <span className="text-xs font-semibold uppercase tracking-wide text-brand-light">Marcas Patrocinadoras</span>
            <h3 className="text-2xl font-semibold mt-3 mb-6">Patrocine em ambientes de alta atenção</h3>
            <ul className="space-y-3 text-sm text-white/80">
              {["Segmentação por perfil de local e região em GO e DF","Alta lembrança de marca em telas premium","Relatórios de veiculação mensais","Formatos em vídeo e imagem, gestão 100% remota"].map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <Check className="size-4 text-brand-light shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Lead Qualification */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-brand rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 ring-1 ring-black/5">
            <div className="flex-1">
              <h2 className="text-3xl font-semibold text-white mb-6 text-balance">
                Seu local tem fluxo qualificado de clientes?
              </h2>
              <ul className="space-y-4 mb-8">
                {["Atendemos Goiânia, RM e DF · gestão online em todo GO e DF","Custo zero de equipamento, instalação e manutenção","15% de comissão em patrocínios indicados · 5% nos demais"].map((i) => (
                  <li key={i} className="flex items-start gap-3 text-white/85">
                    <span className="shrink-0 size-5 rounded-full bg-white/20 flex items-center justify-center">
                      <Check className="size-3 text-white" />
                    </span>
                    <span className="text-sm font-medium">{i}</span>
                  </li>
                ))}
              </ul>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("lead_qualification", "Verificar Viabilidade")}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brand font-semibold rounded-xl hover:bg-zinc-100 transition-colors shadow-xl shadow-black/10"
              >
                Verificar Viabilidade via WhatsApp
                <ArrowRight className="size-4" />
              </a>
            </div>
            <div className="w-full md:w-1/3">
              <img
                src={signage}
                alt="Tela de sinalização digital PratikBox exibindo anúncios profissionais"
                loading="lazy"
                width={640}
                height={832}
                className="w-full aspect-[3/4] object-cover rounded-2xl outline outline-1 -outline-offset-1 outline-white/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-3xl font-semibold text-zinc-950 mb-4">Perguntas frequentes</h2>
            <div className="h-1 w-20 bg-brand rounded-full" />
          </div>
          <div className="divide-y divide-zinc-200 border-y border-zinc-200">
            {[
              {
                q: "Preciso pagar alguma coisa para instalar?",
                a: "Não. O equipamento é cedido em comodato. Instalação, manutenção e gestão de conteúdo por nossa conta.",
              },
              {
                q: "Vocês veiculam concorrentes do meu segmento no meu local?",
                a: "Não. Garantimos exclusividade de segmento: nenhum concorrente direto do seu negócio será veiculado nas telas instaladas no seu espaço.",
              },
              {
                q: "Existe fluxo mínimo de pessoas para ter uma tela?",
                a: "Não há fluxo mínimo rígido. O que importa é o perfil do local (academia, clínica, hospital, condomínio, etc.). Para condomínios, por exemplo, trabalhamos a partir de 200 pessoas/dia.",
              },
              {
                q: "Como funciona a comissão?",
                a: "Você recebe 15% sobre patrocínios que indicar e fecharem conosco, e 5% sobre os demais patrocínios veiculados nas telas do seu local. Pagamento recorrente enquanto o patrocínio rodar.",
              },
              {
                q: "Em que regiões vocês atendem?",
                a: "Atendemos Goiânia, Região Metropolitana e Distrito Federal. A gestão das telas é 100% online.",
              },
              {
                q: "Posso divulgar minhas próprias informações e promoções?",
                a: "Sim. Uma parte da grade é reservada para as comunicações do próprio local — avisos, novidades, promoções e conteúdo institucional.",
              },
            ].map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex justify-between items-start gap-4 cursor-pointer list-none text-base font-medium text-zinc-900">
                  <span>{f.q}</span>
                  <span className="shrink-0 size-6 rounded-full bg-brand/10 text-brand flex items-center justify-center group-open:rotate-45 transition-transform text-lg leading-none">+</span>
                </summary>
                <p className="mt-3 text-sm text-zinc-600 text-pretty">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-200 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <img
                    src={pratikMidiaLogo.url}
                    alt="PratikMídia Digital"
                    className="size-7 rounded-md object-cover"
                  />
                  <span className="text-sm font-semibold tracking-tight text-navy">
                    Pratik<span className="text-brand">Mídia</span> Digital
                  </span>
                </div>
                <div className="hidden sm:block h-4 w-px bg-zinc-300" />
                <div className="flex items-center gap-2">
                  <img
                    src={pratikboxLogo.url}
                    alt="PratikBox"
                    className="h-5 w-auto"
                  />
                  <span className="text-xs font-medium text-zinc-500">
                    Uma empresa PratikBox
                  </span>
                </div>
              </div>
              <p className="text-xs text-zinc-500 mb-1">
                TVs Indoor em comodato · uma linha de produto do grupo PratikBox.
              </p>
              <p className="text-xs text-zinc-500 flex items-center gap-1.5">
                <Phone className="size-3" /> (62) 99434-8269 · Goiânia, RM e DF
              </p>
              <p className="text-[11px] text-zinc-400 mt-3">
                © 2026 PratikMídia Digital. Todos os direitos reservados.
              </p>
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-xs font-medium text-zinc-500 hover:text-brand transition-colors">Privacidade</a>
              <a href="#" className="text-xs font-medium text-zinc-500 hover:text-brand transition-colors">Termos de Comodato</a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick("footer", "Contato")} className="text-xs font-medium text-zinc-500 hover:text-brand transition-colors">Contato</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
