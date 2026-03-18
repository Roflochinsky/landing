import { motion } from 'motion/react'
import { ArrowRight, Zap, Layers } from 'lucide-react'

const techStack = ['SQL', 'Python', 'React', 'Next.js', 'Claude AI', 'Gemini']

export default function Hero() {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Автоматизация и{' '}
              <span className="text-primary">AI</span>
              {' '}для вашего бизнеса
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
              Построю дашборд, настрою AI-агентов, оптимизирую процессы — от данных до готового решения
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-full transition-colors duration-200"
              >
                Обсудить проект
                <ArrowRight size={18} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-border hover:bg-card text-foreground font-medium rounded-full transition-colors duration-200"
              >
                Узнать больше
              </a>
            </div>

            {/* Tech Stack */}
            <div className="mt-12" id="stack">
              <p className="text-sm text-muted mb-4">Стек технологий</p>
              <div className="flex flex-wrap gap-3">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-card border border-border rounded-full text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Stats Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="grid gap-4">
              {/* Main Stat Card */}
              <div className="bg-card border border-border rounded-2xl p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <p className="text-5xl md:text-6xl font-bold text-accent-green">40+</p>
                    <p className="text-muted-foreground mt-2">проектов</p>
                  </div>
                  <div className="p-3 bg-accent-green/10 rounded-xl">
                    <Zap className="text-accent-green" size={24} />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Автоматизация и аналитика
                </p>
              </div>

              {/* Feature Cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-card border border-border rounded-2xl p-6">
                  <div className="p-3 bg-primary/10 rounded-xl w-fit mb-4">
                    <Zap className="text-primary" size={20} />
                  </div>
                  <h3 className="font-semibold mb-2">Быстрый старт</h3>
                  <p className="text-sm text-muted-foreground">
                    От идеи до работающего решения за дни, не месяцы
                  </p>
                </div>
                <div className="bg-card border border-border rounded-2xl p-6">
                  <div className="p-3 bg-accent-yellow/10 rounded-xl w-fit mb-4">
                    <Layers className="text-accent-yellow" size={20} />
                  </div>
                  <h3 className="font-semibold mb-2">Полный цикл</h3>
                  <p className="text-sm text-muted-foreground">
                    Данные, логика, визуализация, внедрение
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
