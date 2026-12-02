import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { PortfolioNotice } from "@/components/portfolio-notice";
import { ProjectCard } from "@/components/project-card";
import { createMetadata } from "@/lib/metadata";
import { projects } from "@/lib/content";

const hasProjects = projects.length > 0;

export const metadata: Metadata = createMetadata({
  title: hasProjects ? "Projetos de sites e experiências digitais" : "Portfólio em preparação",
  description: hasProjects
    ? "Projetos de sites criados pela NexDrop para profissionais e negócios de serviço."
    : "O portfólio da NexDrop está em preparação. As primeiras demonstrações serão publicadas em breve.",
  path: "/projetos",
  noIndex: !hasProjects,
});

export default function ProjectsPage() {
  return (
    <main id="conteudo">
      <PageIntro
        eyebrow="Portfólio NexDrop"
        title={hasProjects ? "Projetos feitos para comunicar valor antes da primeira conversa." : "Projetos da NexDrop."}
        description={
          hasProjects
            ? "Uma seleção de páginas publicadas e estudos conceituais. Cada projeto é identificado com clareza — sem apresentar conceitos como clientes reais."
            : "Esta página vai reunir as demonstrações e os sites publicados pela NexDrop."
        }
        currentLabel="Projetos"
      />
      {hasProjects ? (
        <section className="section internal-projects" aria-label="Lista de projetos">
          {projects.map((project) => <ProjectCard project={project} key={project.slug} />)}
        </section>
      ) : (
        <section className="section" aria-labelledby="portfolio-notice-title">
          <PortfolioNotice titleId="portfolio-notice-title" />
        </section>
      )}
    </main>
  );
}
