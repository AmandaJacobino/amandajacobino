export interface Skill {
  id: number
  title: string
  description: string
  icon: string
}

export const skills: Skill[] = [
  {
    id: 1,
    title: 'Discovery e pesquisa',
    description: 'Entrevistas com usuários, síntese de achados, hipóteses e métricas para decidir o que construir.',
    icon: 'Search',
  },
  {
    id: 2,
    title: 'UX/UI e prototipação',
    description: 'Fluxos, wireframes e protótipos no Figma, com foco em usabilidade e acessibilidade.',
    icon: 'PenTool',
  },
  {
    id: 3,
    title: 'Design systems',
    description: 'Componentes reutilizáveis que conectam o Figma ao código e mantêm a interface consistente.',
    icon: 'Layers',
  },
  {
    id: 4,
    title: 'Front-end',
    description: 'Interfaces responsivas com React, Next.js, TypeScript e Tailwind CSS, do protótipo ao produto publicado.',
    icon: 'Monitor',
  },
  {
    id: 5,
    title: 'IA aplicada a produtos',
    description: 'Engenharia de prompts, RAG e agentes para criar experiências com inteligência artificial.',
    icon: 'Bot',
  },
  {
    id: 6,
    title: 'Integrações e automação',
    description: 'APIs REST, webhooks e Google Apps Script para conectar sistemas e eliminar trabalho manual.',
    icon: 'Plug',
  },
]
