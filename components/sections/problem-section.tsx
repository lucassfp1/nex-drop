import { FileQuestion, History, MousePointerClick, Smartphone } from "lucide-react";
import { Reveal } from "@/components/reveal";

const problems = [
  { title: "Não abre direito no celular", text: "Texto pequeno, botão difícil de tocar, página que só dá para ler com zoom.", icon: Smartphone },
  { title: "Contato difícil de achar", text: "Se o WhatsApp está escondido no rodapé, o cliente desiste antes de mandar mensagem.", icon: MousePointerClick },
  { title: "Falta o básico", text: "Serviços, região de atendimento e forma de contato precisam estar claros na primeira tela.", icon: FileQuestion },
  { title: "Visual desatualizado", text: "Um site antigo passa a impressão de um negócio parado, mesmo quando o atendimento é bom.", icon: History },
];

export function ProblemSection() {
  return (
    <section className="section problem-section" aria-labelledby="problem-title">
      <Reveal className="section-heading split-heading">
        <div><p className="section-kicker">Antes do primeiro contato</p><h2 id="problem-title">Antes de chamar, o cliente abre o seu site.</h2></div>
        <p>É ali que ele decide se manda mensagem ou procura outra opção. Estes são os problemas que mais afastam quem já estava interessado.</p>
      </Reveal>
      <div className="problem-list">
        {problems.map(({ title, text, icon: Icon }) => (
          <Reveal className="problem-row" key={title}>
            <span className="problem-icon"><Icon aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
