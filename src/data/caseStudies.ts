export type CaseStudyStatus = 'em-construcao' | 'publicado'

export interface CaseStudy {
  id: number
  title: string
  context: string
  summary: string
  process: string[]
  status: CaseStudyStatus
  link?: string
}

export const caseStudies: CaseStudy[] = [
  {
    id: 1,
    title: 'Cofre pessoal',
    context: 'App Android com IA · projeto próprio',
    summary:
      'Um assistente pessoal local-first que cruza metas, hábitos e finanças. Do discovery às hipóteses, decisões e métricas, até o protótipo no Figma e o app construído.',
    process: ['Discovery', 'Hipóteses e métricas', 'Figma', 'React Native', 'IA'],
    status: 'em-construcao',
  },
  {
    id: 2,
    title: 'Ferramenta interna',
    context: 'Startup de tecnologia · estudo anonimizado',
    summary:
      'Entrevistas com usuários internos para entender dores do dia a dia e orientar a solução, da pesquisa ao desenho da experiência.',
    process: ['Entrevistas', 'Síntese', 'Fluxos', 'UX/UI'],
    status: 'em-construcao',
  },
]
