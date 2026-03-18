import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, Bot, BarChart3, FileSearch, Globe, GraduationCap } from 'lucide-react'

const services = [
  {
    id: 1,
    icon: Bot,
    title: 'AI-агенты под ваши задачи',
    description: 'Спроектирую и настрою AI-агента для автоматизации рутины: поддержка клиентов, обработка данных, уведомления. Telegram, WhatsApp, веб-интерфейс.',
    color: 'primary',
  },
  {
    id: 2,
    icon: BarChart3,
    title: 'Интерактивные дашборды',
    description: 'Построю интерактивный дашборд с визуализацией ваших данных. SQL-запросы, бизнес-логика, автоматические отчёты. От сырых данных до понятных графиков.',
    color: 'accent-green',
  },
  {
    id: 3,
    icon: FileSearch,
    title: 'Аудит и консалтинг процессов',
    description: 'Проанализирую текущие бизнес-процессы, найду точки для автоматизации, составлю план внедрения AI и аналитики. BPMN-диаграммы, техническое задание.',
    color: 'accent-yellow',
  },
  {
    id: 4,
    icon: Globe,
    title: 'Веб-разработка (Next.js, React)',
    description: 'Создам современное веб-приложение или лендинг на React/Next.js. Адаптивный дизайн, быстрая загрузка, интеграция с вашими системами.',
    color: 'primary',
  },
  {
    id: 5,
    icon: GraduationCap,
    title: 'Обучение и менторинг по AI',
    description: 'Научу вашу команду работать с AI-инструментами и промптами. Практические воркшопы, индивидуальный менторинг, документация.',
    color: 'accent-green',
  },
]

const colorClasses = {
  primary: {
    bg: 'bg-primary/10',
    text: 'text-primary',
  },
  'accent-green': {
    bg: 'bg-accent-green/10',
    text: 'text-accent-green',
  },
  'accent-yellow': {
    bg: 'bg-accent-yellow/10',
    text: 'text-accent-yellow',
  },
}

export default function Services() {
  const [activeService, setActiveService] = useState(services[0])

  return (
    <section className="py-16 md:py-24 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Услуги</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Service List */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-2"
          >
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveService(service)}
                className={`w-full flex items-center justify-between p-4 rounded-xl text-left transition-all duration-200 group ${
                  activeService.id === service.id
                    ? 'bg-card border border-primary/50'
                    : 'hover:bg-card border border-transparent hover:border-border'
                }`}
              >
                <span className={`font-medium ${activeService.id === service.id ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
                  {service.title}
                </span>
                <ArrowRight 
                  size={18} 
                  className={`transition-all duration-200 ${
                    activeService.id === service.id 
                      ? 'text-primary translate-x-0' 
                      : 'text-muted -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                  }`}
                />
              </button>
            ))}
          </motion.div>

          {/* Right Column - Active Service Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="bg-card border border-border rounded-2xl p-8 h-full"
              >
                {(() => {
                  const colors = colorClasses[activeService.color as keyof typeof colorClasses]
                  return (
                    <>
                      <div className={`p-4 rounded-xl w-fit mb-6 ${colors.bg}`}>
                        <activeService.icon className={colors.text} size={32} />
                      </div>
                      <h3 className="text-2xl font-bold mb-4">{activeService.title}</h3>
                      <p className="text-muted-foreground leading-relaxed text-lg">
                        {activeService.description}
                      </p>
                    </>
                  )
                })()}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
