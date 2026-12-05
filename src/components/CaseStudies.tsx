import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { caseStudies } from '../data/caseStudies'
import { useScrollReveal } from '../hooks/useScrollReveal'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const cardVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export function CaseStudies() {
  const [ref, controls] = useScrollReveal()

  return (
    <section id="estudos" className="py-32 px-6 bg-white">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-xs tracking-[0.3em] text-gray-400 uppercase">Estudos de caso</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>
        <p className="text-sm text-gray-500 leading-relaxed max-w-2xl mb-16">
          O processo por trás de cada projeto: o problema, o que aprendi com as pessoas, as decisões e o que mudou.
        </p>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {caseStudies.map((study) => {
            const isPublished = study.status === 'publicado' && study.link
            const Wrapper = isPublished ? 'a' : 'div'
            return (
              <motion.article key={study.id} variants={cardVariants}>
                <Wrapper
                  {...(isPublished ? { href: study.link } : {})}
                  className="group flex flex-col h-full p-8 border border-gray-200 rounded-xl hover:border-gray-400 transition-colors duration-300"
                >
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-xs font-mono text-gray-400">
                      {String(study.id).padStart(2, '0')}
                    </span>
                    {isPublished ? (
                      <ArrowUpRight size={18} className="text-gray-400 group-hover:text-gray-900 transition-colors" />
                    ) : (
                      <span className="text-xs tracking-wider text-gray-500 bg-gray-100 border border-gray-200 px-2.5 py-1 rounded-full">
                        Em construção
                      </span>
                    )}
                  </div>

                  <p className="text-xs tracking-wider text-gray-400 uppercase mb-2">{study.context}</p>
                  <h3 className="text-2xl font-light text-gray-900 mb-4">{study.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-6 flex-1">{study.summary}</p>

                  <ul className="flex flex-wrap gap-2">
                    {study.process.map((step) => (
                      <li
                        key={step}
                        className="text-xs font-mono text-gray-600 bg-gray-100 border border-gray-300 px-2.5 py-1 rounded-full"
                      >
                        {step}
                      </li>
                    ))}
                  </ul>
                </Wrapper>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
