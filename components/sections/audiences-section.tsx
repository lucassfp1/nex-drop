import Link from "next/link";
import { ArrowUpRight, FileText, Globe, LayoutTemplate, MessageCircle, Search } from "lucide-react";
import { Reveal } from "@/components/reveal";

const audiences = [
  "Advocacia",
  "Odontologia",
  "Clínicas",
  "Personal trainers",
  "Contabilidade",
  "Arquitetura",
  "Consultoria",
  "Negócios locais",
];

const capabilities = [
  { title: "Estrutura e textos", text: "Organizamos as páginas e os textos para o cliente entender o que você faz e como contratar.", icon: FileText },
  { title: "Layout para o seu negócio", text: "Criado a partir da sua marca e do seu público, montado primeiro para o celular.", icon: LayoutTemplate },
  { title: "WhatsApp e contatos", text: "Botão de WhatsApp com mensagem pronta, além de Instagram e e-mail quando fizer sentido.", icon: MessageCircle },
  { title: "Estrutura para o Google", text: "Títulos, descrições, sitemap e marcação técnica para o Google ler as páginas. Posição nos resultados não é garantida.", icon: Search },
  { title: "Domínio e publicação", text: "Ajudamos a escolher e configurar domínio e hospedagem e colocamos o site no ar.", icon: Globe },
];

export function AudiencesSection() {
  return (
    <section className="section audiences-section" id="servicos" aria-labelledby="audiences-title">
      <Reveal className="section-heading split-heading">
        <div><p className="section-kicker">Serviços</p><h2 id="audiences-title">O que entra no seu site.</h2></div>
        <p>O escopo é combinado na primeira conversa, de acordo com o que o seu negócio precisa.</p>
      </Reveal>
      <Reveal className="expertise-layout">
        <div className="audience-summary">
          <p className="card-label">Para quem criamos</p>
          <h3>Profissionais e negócios de serviço em que o cliente precisa confiar antes de contratar.</h3>
          <ul>{audiences.map((audience) => <li key={audience}>{audience}</li>)}</ul>
          <Link href="/servicos">Ver os serviços em detalhe <ArrowUpRight aria-hidden="true" /></Link>
        </div>
        <div className="capability-list">
          {capabilities.map(({ title, text, icon: Icon }) => (
            <article key={title}>
              <span className="capability-icon"><Icon aria-hidden="true" /></span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
