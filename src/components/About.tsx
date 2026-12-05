import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export function About() {
  const [ref, controls] = useScrollReveal()

  return (
    <section id="sobre" className="py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader label="Sobre" />

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-0"
        >
          {/* Photo placeholder */}
          <motion.div variants={itemVariants} className="flex justify-center">
            <img
              src={`${import.meta.env.BASE_URL}images/photo-about.webp`}
              alt="Amanda Jacobino"
              className="w-80 h-80 rounded-full object-cover"
            />
          </motion.div>

          {/* Bio */}
          <motion.div variants={itemVariants} className="space-y-5">
            <h2 className="text-3xl font-light text-foreground leading-snug">
              Olá, Mundo!
            </h2>

            <p className="text-base text-muted leading-relaxed text-justify">
              Sou Product Designer com base sólida em front-end. Formada em Análise e Desenvolvimento de Sistemas, hoje atuo na Stattus4 em transição para Produto: converso com usuários, mapeio fluxos e transformo necessidades em soluções. Quando preciso, construo eu mesma as interfaces, com React e TypeScript.
            </p>

            <p className="text-base text-muted leading-relaxed text-justify">
              Também trabalho com IA aplicada a produtos: engenharia de prompts, RAG e agentes. Fui 1º lugar individual no Bootcamp de IA da Stattus4, com um agente autônomo para detecção e correção de bugs.
            </p>

            <p className="text-base text-muted leading-relaxed text-justify">
              Gosto de entender o problema antes de desenhar a solução. Por isso aplico o processo completo de produto (discovery, hipóteses, métricas e prototipação) nos meus projetos, documentados nos estudos de caso.
            </p>

            <p className="text-xs text-muted/60 leading-relaxed">
              Localizada em Sorocaba, SP.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function SectionHeader({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4 mb-16">
      <span className="text-xs tracking-[0.3em] text-muted uppercase">{label}</span>
      <div className="flex-1 h-px bg-border" />
    </div>
  )
}
