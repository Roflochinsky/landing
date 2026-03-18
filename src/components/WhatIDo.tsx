import { motion } from 'motion/react'
import { Bot, BarChart3, Settings } from 'lucide-react'

const services = [
  {
    icon: Bot,
    title: 'AI-агенты',
    description: 'Проектирую и внедряю AI-агентов под ваши задачи: автоматизация поддержки, аналитика, продуктивность. Telegram, WhatsApp, веб.',
    color: 'primary',
  },
  {
    icon: BarChart3,
    title: 'Дашборды и аналитика',
    description: 'Интерактивные дашборды с нуля: SQL-логика, бизнес-правила, визуализация данных. От сырых чисел до инсайтов.',
    color: 'accent-green',
  },
  {
    icon: Settings,
    title: 'Консалтинг процессов',
    description: 'Аудит текущих процессов, поиск точек автоматизации, BPMN-диаграммы, план внедрения AI и аналитики.',
    color: 'accent-yellow',
  },
]

const colorClasses = {
  primary: {
    bg: 'bg-primary/10',
    text: 'text-primary',
    border: 'hover:border-primary/50',
  },
  'accent-green': {
    bg: 'bg-accent-green/10',
    text: 'text-accent-green',
    border: 'hover:border-accent-green/50',
  },
  'accent-yellow': {
    bg: 'bg-accent-yellow/10',
    text: 'text-accent-yellow',
    border: 'hover:border-accent-yellow/50',
  },
}

export default function WhatIDo() {
  return (
    <section className="py-16 md:py-24" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Что я делаю</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Помогаю бизнесу использовать данные и AI для роста эффективности
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const colors = colorClasses[service.color as keyof typeof colorClasses]
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`bg-card border border-border rounded-2xl p-8 transition-colors duration-200 ${colors.border}`}
              >
                <div className={`p-4 rounded-xl w-fit mb-6 ${colors.bg}`}>
                  <service.icon className={colors.text} size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
