import { motion } from 'motion/react'
import { Mail, Send } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-16 md:py-24" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-card border border-border rounded-3xl p-8 md:p-16 overflow-hidden"
        >
          {/* Background Decoration */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-green rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
          </div>

          <div className="relative text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
              Готовы автоматизировать?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Расскажите о вашей задаче — вместе найдём решение
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://t.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-full transition-colors duration-200 w-full sm:w-auto"
              >
                <Send size={18} />
                Обсудить проект
              </a>
              <a
                href="mailto:email@domain.com"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border hover:bg-card text-foreground font-medium rounded-full transition-colors duration-200 w-full sm:w-auto"
              >
                <Mail size={18} />
                email@domain.com
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
