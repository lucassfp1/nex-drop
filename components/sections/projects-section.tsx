import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PortfolioNotice } from "@/components/portfolio-notice";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { projects } from "@/lib/content";

// Larguras reais do card na grade da home (ver .projects-list no globals.css):
// margem de 16px por lado até 640px e de 20px acima; 1 coluna até 1023px;
// a partir de 1024px, 2 colunas com 32px entre elas, até o conteúdo chegar a 1200px.
const halfSizes =
  "(max-width: 640px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 40px), (max-width: 1240px) calc(50vw - 36px), 584px";
// Último card quando o total é ímpar: ocupa a linha toda.
const fullSizes = "(max-width: 640px) calc(100vw - 32px), (max-width: 1240px) calc(100vw - 40px), 1200px";

export function ProjectsSection() {
  if (projects.length === 0) {
    return (
      <section className="section projects-section" id="projetos" aria-labelledby="projects-title">
        <Reveal>
          <PortfolioNotice titleId="projects-title" />
        </Reveal>
      </section>
    );
  }

  return (
    <section className="section projects-section" id="projetos" aria-labelledby="projects-title">
      <Reveal className="section-heading projects-heading">
        <div><p className="section-kicker">Portfólio</p><h2 id="projects-title">Projetos selecionados</h2></div>
        <Link href="/projetos" className="text-link">Ver todos os projetos <ArrowRight aria-hidden="true" /></Link>
      </Reveal>
      <div className="projects-list">
        {projects.map((project, index) => {
          const spansFullRow = projects.length % 2 === 1 && index === projects.length - 1;
          return <Reveal key={project.slug}><ProjectCard project={project} sizes={spansFullRow ? fullSizes : halfSizes} /></Reveal>;
        })}
      </div>
    </section>
  );
}
