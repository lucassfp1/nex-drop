import { projects } from "@/lib/content";
import { siteConfig, siteUrl } from "@/lib/site";

export function GET() {
  const hasProjects = projects.length > 0;
  const projectsPageLine = hasProjects ? `- Projetos: ${siteUrl}/projetos\n` : "";
  const projectsSection = hasProjects
    ? `## Projetos públicos\n${projects
        .map((project) => `- ${project.name} (${project.status}): ${siteUrl}/projetos/${project.slug}`)
        .join("\n")}\n\n`
    : "";

  const content = `# NexDrop

NexDrop cria sites profissionais para negócios de serviço, com WhatsApp integrado. O prazo comunicado é de 1 a 3 dias, contados a partir do conteúdo reunido.

## Serviços
- Estrutura de páginas e organização dos textos
- Layout para celular e computador
- Botão de WhatsApp com mensagem pronta e links para Instagram e e-mail
- Estrutura técnica para o Google (sem promessa de posição)
- Configuração de domínio, hospedagem e publicação

## Públicos atendidos
Advogados, dentistas, clínicas, personal trainers, contadores, arquitetos, consultores, negócios locais e outros prestadores de serviço.

## Páginas principais
- Início: ${siteUrl}
${projectsPageLine}- Serviços: ${siteUrl}/servicos
- Contato: ${siteUrl}/contato
- Política de privacidade: ${siteUrl}/politica-de-privacidade

${projectsSection}## Contato público
- WhatsApp: https://wa.me/${siteConfig.whatsappNumber}
- Instagram: ${siteConfig.instagram}
- E-mail: mailto:${siteConfig.email}

Este arquivo é complementar e experimental. Ele não substitui robots.txt, sitemap.xml, dados estruturados ou SEO tradicional.
`;

  return new Response(content, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
