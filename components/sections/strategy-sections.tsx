import { Reveal } from "@/components/reveal";

const process = [
  ["Conversa", "Pelo WhatsApp, você conta sobre o negócio, o público e o que espera do site."],
  ["Proposta", "Você recebe escopo, prazo e valor antes de qualquer trabalho começar."],
  ["Conteúdo", "Reunimos textos, fotos, logo e contatos. Se faltar algo, dizemos o que é preciso."],
  ["Criação", "Montamos o site e enviamos um link de prévia para você revisar no celular e no computador."],
  ["Publicação", "Com a sua aprovação, o site vai para o ar no seu domínio."],
];

export function ProcessSection() {
  return (
    <section className="section process-section" id="processo" aria-labelledby="process-title">
      <Reveal className="section-heading split-heading">
        <div><p className="section-kicker">Como funciona</p><h2 id="process-title">Do primeiro contato ao site no ar.</h2></div>
        <p>O prazo de 1 a 3 dias começa a contar quando o conteúdo está reunido.</p>
      </Reveal>
      <ol className="process-list">
        {process.map(([title, text], index) => (
          <li className="process-row" key={title}><span aria-hidden="true">{index + 1}</span><h3>{title}</h3><p>{text}</p></li>
        ))}
      </ol>
    </section>
  );
}
