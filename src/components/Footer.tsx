import { Send, Mail } from 'lucide-react'

const servicesLinks = [
  { label: 'AI-агенты', href: '#services' },
  { label: 'Дашборды', href: '#services' },
  { label: 'Консалтинг', href: '#services' },
  { label: 'Веб-разработка', href: '#services' },
  { label: 'Менторинг', href: '#services' },
]

const navLinks = [
  { label: 'Услуги', href: '#services' },
  { label: 'Подход', href: '#approach' },
  { label: 'Стек', href: '#stack' },
  { label: 'Контакт', href: '#contact' },
]

const contactLinks = [
  { label: 'Telegram', href: 'https://t.me/', icon: Send },
  { label: 'Email', href: 'mailto:email@domain.com', icon: Mail },
]

export default function Footer() {
  return (
    <footer className="py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="inline-block mb-4">
              <span className="text-2xl font-bold">
                Nick<span className="text-primary">.</span>AI
              </span>
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Автоматизация и AI для вашего бизнеса. От данных до готового решения.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Услуги</h4>
            <ul className="space-y-2">
              {servicesLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-4">Навигация</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Связаться</h4>
            <ul className="space-y-2">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    <link.icon size={14} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; 2026 Nick. Все права защищены.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://t.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
              aria-label="Telegram"
            >
              <Send size={18} />
            </a>
            <a
              href="mailto:email@domain.com"
              className="p-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
