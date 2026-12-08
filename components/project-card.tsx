import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/content";

// Larguras reais do card (ver .section, --page-gutter e o grid de .projects-list):
// até 640px a seção tem 16px de margem em cada lado; acima disso, 20px até o
// conteúdo chegar a 1200px. Em duas colunas, o espaço entre elas é de 32px.
const featuredSizes = "(max-width: 640px) calc(100vw - 32px), (max-width: 1240px) calc(100vw - 40px), 1200px";
const gridSizes = "(max-width: 640px) calc(100vw - 32px), (max-width: 1240px) calc(50vw - 36px), 584px";

// `sizes` opcional: a home usa uma grade própria e informa a largura real do card.
export function ProjectCard({ project, featured = false, minimal = false, sizes }: { project: Project; featured?: boolean; minimal?: boolean; sizes?: string }) {
  return (
    <article className={`project-card${featured ? " is-featured" : ""}${minimal ? " is-minimal" : ""}${project.trimArtboard ? " has-artboard-trim" : ""}${project.wideArtwork ? " has-wide-artwork" : ""}`}>
      <Link href={`/projetos/${project.slug}`} className="project-image" style={project.wideArtwork ? { aspectRatio: `${project.image.width} / ${project.image.height}` } : undefined} aria-label={`Ver case ${project.name}`}>
        <Image
          src={project.image}
          alt={project.imageAlt}
          sizes={sizes ?? (featured ? featuredSizes : gridSizes)}
          quality={90}
          placeholder="blur"
        />
        <span>Ver case</span>
      </Link>
      <div className="project-meta">
        <p>{project.category}</p>
        <p>{project.status}</p>
      </div>
      <div className="project-copy">
        <div>
          <h3>{project.name}</h3>
          {minimal ? null : <p>{project.summary}</p>}
        </div>
        <Link href={`/projetos/${project.slug}`} aria-label={`Ler detalhes do projeto ${project.name}`}>
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
      {minimal ? null : <ul className="tag-list" aria-label={`Entregas do projeto ${project.name}`}>
        {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
      </ul>}
    </article>
  );
}
