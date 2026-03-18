import { motion } from 'motion/react'
import { Quote } from 'lucide-react'

export default function Approach() {
  return (
    <section className="py-16 md:py-24" id="approach">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Мой подход</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-card border border-border rounded-2xl p-8 md:p-12 relative">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-8 p-4 bg-primary rounded-xl">
              <Quote className="text-primary-foreground" size={24} />
            </div>

            {/* Quote Text */}
            <blockquote className="mt-4">
              <p className="text-xl md:text-2xl leading-relaxed text-balance">
                Я верю, что <span className="text-primary font-medium">данные без визуализации</span> — это шум, 
                <span className="text-accent-green font-medium"> AI без понимания процессов</span> — это игрушка, 
                а <span className="text-accent-yellow font-medium">автоматизация без обучения команды</span> — это временное решение. 
                Поэтому я работаю полным циклом.
              </p>
            </blockquote>

            {/* Author */}
            <div className="mt-8 flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                <span className="text-primary font-bold text-lg">N</span>
              </div>
              <div>
                <p className="font-semibold">Nick</p>
                <p className="text-sm text-muted-foreground">AI-инженер и аналитик</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
