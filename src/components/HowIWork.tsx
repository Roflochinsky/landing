import { motion } from 'motion/react'
import { Search, Code, Users, Cog } from 'lucide-react'

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Анализ и проектирование',
    description: 'Разбираюсь в ваших данных и процессах, нахожу точки роста, проектирую решение',
  },
  {
    icon: Code,
    number: '02',
    title: 'Разработка и внедрение',
    description: 'Строю дашборд, настраиваю агентов, пишу SQL-логику — и внедряю в вашу среду',
  },
  {
    icon: Users,
    number: '03',
    title: 'Обучение и поддержка',
    description: 'Передаю знания вашей команде, документирую, остаюсь на связи',
  },
]

export default function HowIWork() {
  return (
    <section className="py-16 md:py-24 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Как я работаю</h2>
            <p className="text-muted-foreground text-lg mb-8">
              Полный цикл: от анализа задачи до работающего решения и обучения вашей команды
            </p>

            <div className="space-y-6">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <step.icon className="text-primary" size={24} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-sm text-primary font-mono">{step.number}</span>
                      <h3 className="font-semibold">{step.title}</h3>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-card border border-border rounded-2xl p-8 relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent-green rounded-full blur-3xl" />
              </div>

              <div className="relative">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-primary/10 rounded-xl">
                    <Cog className="text-primary" size={32} />
                  </div>
                  <div className="p-4 bg-accent-green/10 rounded-xl">
                    <Code className="text-accent-green" size={32} />
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-3">Практик, не теоретик</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Implementation engineer — строю работающие решения, а не презентации. 
                  Каждый проект — это код, который можно запустить, дашборд, который показывает данные, 
                  агент, который отвечает клиентам.
                </p>

                <div className="flex flex-wrap gap-2">
                  {['SQL', 'Python', 'AI', 'Автоматизация'].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-background border border-border rounded-full text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
