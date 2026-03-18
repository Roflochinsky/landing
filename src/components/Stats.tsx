import { motion } from 'motion/react'

const stats = [
  {
    value: '5',
    label: 'направлений',
    sublabel: 'услуг для бизнеса',
    color: 'text-primary',
  },
  {
    value: 'SQL + AI + Web',
    label: '',
    sublabel: 'уникальный стек',
    color: 'text-accent-green',
    isText: true,
  },
  {
    value: 'Full cycle',
    label: '',
    sublabel: 'от данных до продукта',
    color: 'text-accent-yellow',
    isText: true,
  },
]

export default function Stats() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-2xl md:text-3xl font-medium leading-relaxed text-balance">
              Каждый проект — это{' '}
              <span className="text-primary">работающее решение</span>, а не презентация. 
              Данные, логика, автоматизация — всё под ключ.
            </p>
          </motion.div>

          {/* Right Column - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.value}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl"
              >
                <div className="flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className={`${stat.isText ? 'text-xl md:text-2xl' : 'text-3xl md:text-4xl'} font-bold ${stat.color}`}>
                      {stat.value}
                    </span>
                    {stat.label && (
                      <span className="text-muted-foreground">{stat.label}</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{stat.sublabel}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
