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
    title: 'Brasil Quest',
    context: 'App de ensino de história · projeto próprio',
    summary:
      'Aprender história do Brasil no ritmo de um jogo: trilhas por era histórica, perguntas que viram batalhas, XP, ofensiva diária e ranking entre amigos.',
    process: ['Discovery', 'Gamificação', 'Fluxos', 'UX/UI', 'React'],
    status: 'em-construcao',
  },
]
