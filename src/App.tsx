/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { startTransition, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  BrainCircuit,
  Briefcase,
  Clock,
  Code,
  Database,
  Lightbulb,
  Mail,
  MessageSquare,
  Send,
  Settings2,
} from 'lucide-react';
import {
  siAnthropic,
  siGooglecloud,
  siNextdotjs,
  siPostgresql,
  siPython,
  siReact,
  siTelegram,
  siWhatsapp,
} from 'simple-icons';
import heroImage from '../resourses/hero.jpg';
import howIWorkImage from '../resourses/howIwork.avif';
import robotImage from '../resourses/robot.avif';
import stackImage from '../resourses/stack.avif';
import workImage from '../resourses/work.avif';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const marqueeItems = [
  { label: 'PostgreSQL / SQL', sublabel: 'analytics logic', icon: siPostgresql, tone: 'white' },
  { label: 'Python', sublabel: 'automations', icon: siPython, tone: 'lime' },
  { label: 'React', sublabel: 'interfaces', icon: siReact, tone: 'purple' },
  { label: 'Next.js', sublabel: 'web products', icon: siNextdotjs, tone: 'charcoal' },
  { label: 'Anthropic', sublabel: 'Claude workflows', icon: siAnthropic, tone: 'white' },
  { label: 'Vertex AI', sublabel: 'Google Cloud', icon: siGooglecloud, tone: 'lime' },
  { label: 'Telegram', sublabel: 'bot delivery', icon: siTelegram, tone: 'white' },
  { label: 'WhatsApp', sublabel: 'client support', icon: siWhatsapp, tone: 'charcoal' },
] as const;

const features = [
  {
    icon: Bot,
    title: 'AI-агенты',
    description:
      'Проектирую и внедряю AI-агентов под ваши задачи: автоматизация поддержки, аналитика, продуктивность. Telegram, WhatsApp, веб.',
  },
  {
    icon: BarChart3,
    title: 'Дашборды и аналитика',
    description:
      'Интерактивные дашборды с нуля: SQL-логика, бизнес-правила, визуализация данных. От сырых чисел до инсайтов.',
  },
  {
    icon: Briefcase,
    title: 'Консалтинг процессов',
    description:
      'Аудит текущих процессов, поиск точек автоматизации, BPMN-диаграммы, план внедрения AI и аналитики.',
  },
];

const workflow = [
  {
    title: 'Анализ и проектирование',
    description:
      'Разбираюсь в ваших данных и процессах, нахожу точки роста и проектирую решение без лишней теории.',
  },
  {
    title: 'Разработка и внедрение',
    description:
      'Строю дашборд, настраиваю агентов, пишу SQL-логику и внедряю решение в вашу среду без длинных циклов согласования.',
  },
  {
    title: 'Обучение и поддержка',
    description:
      'Передаю знания команде, документирую изменения и остаюсь на связи после запуска, чтобы решение действительно прижилось.',
  },
];

const services = [
  {
    icon: Bot,
    title: 'AI-агенты под ваши задачи',
    teaser:
      'Автоматизация поддержки, аналитики и рутины через Telegram, WhatsApp и веб.',
    description:
      'Спроектирую и настрою AI-агента для автоматизации рутины: поддержка клиентов, обработка данных, уведомления. Telegram, WhatsApp, веб-интерфейсы.',
  },
  {
    icon: BarChart3,
    title: 'Интерактивные дашборды',
    teaser:
      'Собираю визуализацию и SQL-логику так, чтобы команда видела бизнес в цифрах.',
    description:
      'Соберу интерактивный дашборд с нуля: метрики, SQL-запросы, бизнес-правила, фильтры и понятная визуализация для команды и руководства.',
  },
  {
    icon: Settings2,
    title: 'Аудит и консалтинг процессов',
    teaser:
      'Нахожу узкие места, точки автоматизации и формирую план внедрения без воды.',
    description:
      'Проведу аудит текущих процессов, опишу проблемные зоны, подготовлю BPMN-диаграммы и реалистичный план внедрения AI и аналитики.',
  },
  {
    icon: Code,
    title: 'Веб-разработка (Next.js, React)',
    teaser:
      'Довожу идею до интерфейса: от прототипа и данных до рабочего веб-продукта.',
    description:
      'Разрабатываю интерфейсы и внутренние инструменты на Next.js и React, чтобы автоматизация и аналитика были встроены в привычный продуктовый контур.',
  },
  {
    icon: BrainCircuit,
    title: 'Обучение и менторинг по AI',
    teaser:
      'Помогаю команде быстрее разобраться в AI-инструментах и встроить их в работу.',
    description:
      'Проведу обучение, разберу сценарии использования AI, помогу выстроить практику и подготовлю материалы для самостоятельной работы команды.',
  },
];

const stats = [
  { main: '5', accent: '+', label: 'направлений услуг для бизнеса', accentClass: 'text-purple' },
  { main: 'SQL', accent: '+', label: 'AI + Web как единый стек', accentClass: 'text-charcoal' },
  { main: 'Full', accent: 'cycle', label: 'от данных до продукта', accentClass: 'text-purple' },
] as const;

const marqueeToneClasses: Record<(typeof marqueeItems)[number]['tone'], string> = {
  lime: 'bg-lime text-charcoal',
  purple: 'bg-purple text-white',
  white: 'bg-white text-charcoal border border-white/15',
  charcoal: 'bg-[#2B2B2B] text-white border border-white/10',
};

function BrandGlyph({
  path,
  title,
  color,
}: {
  path: string;
  title: string;
  color: string;
}) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" style={{ color }}>
      <title>{title}</title>
      <path d={path} fill="currentColor" />
    </svg>
  );
}

export default function App() {
  const [activeService, setActiveService] = useState(0);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const marqueeTrackRef = useRef<HTMLDivElement | null>(null);
  const servicesSectionRef = useRef<HTMLElement | null>(null);
  const servicePanelRef = useRef<HTMLDivElement | null>(null);
  const serviceCardsRef = useRef<Array<HTMLElement | null>>([]);
  const serviceTransitionRef = useRef<gsap.core.Timeline | null>(null);
  const pendingServiceRef = useRef<number | null>(null);
  const activeServiceRef = useRef(activeService);

  const activeServiceData = services[activeService];
  const marqueeLoopItems = [...marqueeItems, ...marqueeItems];
  activeServiceRef.current = activeService;

  const handleServiceSelect = (nextIndex: number) => {
    if (nextIndex === activeServiceRef.current) {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      pendingServiceRef.current = null;
      startTransition(() => setActiveService(nextIndex));
      return;
    }

    pendingServiceRef.current = nextIndex;

    if (serviceTransitionRef.current?.isActive()) {
      return;
    }

    const targetIndex = pendingServiceRef.current;
    if (targetIndex == null || targetIndex === activeServiceRef.current) {
      pendingServiceRef.current = null;
      return;
    }

    const panel = servicePanelRef.current;
    const currentCard = serviceCardsRef.current[activeServiceRef.current];
    const currentButton = currentCard?.querySelector<HTMLElement>('[data-service-trigger]');
    const panelMedia = panel?.querySelector<HTMLElement>('[data-service-panel-media]');
    const panelItems = panel ? Array.from(panel.querySelectorAll<HTMLElement>('[data-service-panel-item]')) : [];

    if (!panel || !currentCard || !currentButton || !panelMedia || !panelItems.length) {
      pendingServiceRef.current = null;
      startTransition(() => setActiveService(targetIndex));
      return;
    }

    const transition = gsap.timeline({
      defaults: { ease: 'power2.out' },
      onComplete: () => {
        serviceTransitionRef.current = null;
      },
    });

    serviceTransitionRef.current = transition;

    transition
      .to(
        panelItems,
        {
          y: -12,
          opacity: 0,
          duration: 0.12,
          stagger: 0.02,
          overwrite: 'auto',
        },
        0
      )
      .to(
        panelMedia,
        {
          scale: 0.982,
          opacity: 0.36,
          duration: 0.14,
          overwrite: 'auto',
        },
        0
      )
      .to(
        currentCard,
        {
          y: 6,
          scale: 0.992,
          duration: 0.12,
          overwrite: 'auto',
        },
        0
      )
      .to(
        currentButton,
        {
          scale: 0.97,
          duration: 0.1,
          overwrite: 'auto',
        },
        0
      )
      .add(() => {
        startTransition(() => setActiveService(targetIndex));
        if (pendingServiceRef.current === targetIndex) {
          pendingServiceRef.current = null;
        }
      });
  };

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      const isMobile = window.matchMedia('(max-width: 767px)').matches;
      const ambientCleanups: Array<() => void> = [];

      if (marqueeTrackRef.current) {
        const loopWidth = marqueeTrackRef.current.scrollWidth / 2;
        const marqueeTrigger =
          marqueeTrackRef.current.closest<HTMLElement>('[data-marquee-section]') ?? marqueeTrackRef.current;

        gsap.set(marqueeTrackRef.current, { x: 0 });
        const marqueeTween = gsap.to(marqueeTrackRef.current, {
          x: -loopWidth,
          duration: 26,
          ease: 'none',
          repeat: -1,
          paused: true,
        });

        const visibilityTrigger = ScrollTrigger.create({
          trigger: marqueeTrigger,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: ({ isActive }) => {
            if (isActive) {
              marqueeTween.play();
              return;
            }

            marqueeTween.pause();
          },
        });

        if (marqueeTrigger.getBoundingClientRect().top < window.innerHeight) {
          marqueeTween.play();
        }

        ambientCleanups.push(() => {
          visibilityTrigger.kill();
          marqueeTween.kill();
        });
      }

      gsap.utils.toArray<HTMLElement>('[data-float]').forEach((card, index) => {
        const direction = index % 2 === 0 ? 1 : -1;

        const floatTween = gsap.to(card, {
          y: direction * (isMobile ? -8 : -14),
          x: direction * (isMobile ? 4 : 6),
          rotation: direction * -1.2,
          duration: 3 + index * 0.35,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          paused: true,
        });

        const floatTrigger = ScrollTrigger.create({
          trigger: card,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: ({ isActive }) => {
            if (isActive) {
              floatTween.play();
              return;
            }

            floatTween.pause();
          },
        });

        const bounds = card.getBoundingClientRect();
        if (bounds.top < window.innerHeight && bounds.bottom > 0) {
          floatTween.play();
        }

        ambientCleanups.push(() => {
          floatTrigger.kill();
          floatTween.kill();
        });
      });

      const interactiveCleanups: Array<() => void> = [];
      gsap.utils.toArray<HTMLElement>('[data-clickable]').forEach((element) => {
        const icon = element.querySelector<HTMLElement>('[data-click-icon]');
        const shadow =
          element.dataset.clickable === 'service'
            ? '0 28px 55px rgba(28, 28, 28, 0.12)'
            : '0 18px 36px rgba(28, 28, 28, 0.16)';

        const onEnter = () => {
          gsap.to(element, {
            y: -3,
            scale: 1.012,
            duration: 0.22,
            ease: 'power2.out',
            boxShadow: shadow,
          });

          if (icon) {
            gsap.to(icon, {
              x: 4,
              duration: 0.22,
              ease: 'power2.out',
            });
          }
        };

        const onLeave = () => {
          gsap.to(element, {
            y: 0,
            scale: 1,
            duration: 0.22,
            ease: 'power2.out',
            clearProps: 'boxShadow',
          });

          if (icon) {
            gsap.to(icon, {
              x: 0,
              duration: 0.22,
              ease: 'power2.out',
            });
          }
        };

        element.addEventListener('mouseenter', onEnter);
        element.addEventListener('mouseleave', onLeave);
        element.addEventListener('focus', onEnter);
        element.addEventListener('blur', onLeave);

        interactiveCleanups.push(() => {
          element.removeEventListener('mouseenter', onEnter);
          element.removeEventListener('mouseleave', onLeave);
          element.removeEventListener('focus', onEnter);
          element.removeEventListener('blur', onLeave);
        });
      });

      const revealCleanups: Array<() => void> = [];
      gsap.utils.toArray<HTMLElement>('[data-section]').forEach((section) => {
        const revealItems = section.querySelectorAll<HTMLElement>('[data-reveal]');
        if (!revealItems.length) return;

        let revealed = false;
        let revealTrigger: ScrollTrigger | null = null;
        const revealSection = () => {
          if (revealed) return;
          revealed = true;

          gsap.fromTo(
            revealItems,
            {
              opacity: 0,
              y: isMobile ? 28 : 40,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.11,
              ease: 'power3.out',
              overwrite: 'auto',
              clearProps: 'opacity,transform',
            }
          );

          revealTrigger?.kill();
        };

        if (section.getBoundingClientRect().top <= window.innerHeight * 0.78) {
          revealSection();
          return;
        }

        revealTrigger = ScrollTrigger.create({
          trigger: section,
          start: 'top 78%',
          once: true,
          onEnter: revealSection,
          onEnterBack: revealSection,
        });

        revealCleanups.push(() => {
          revealTrigger?.kill();
        });
      });

      return () => {
        ambientCleanups.forEach((cleanup) => cleanup());
        interactiveCleanups.forEach((cleanup) => cleanup());
        revealCleanups.forEach((cleanup) => cleanup());
      };
    },
    { scope: rootRef }
  );

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      const activeCard = serviceCardsRef.current[activeService];
      const activeButton = activeCard?.querySelector<HTMLElement>('[data-service-trigger]');
      const panel = servicePanelRef.current;
      const panelMedia = panel?.querySelector<HTMLElement>('[data-service-panel-media]');
      const panelItems = panel ? Array.from(panel.querySelectorAll<HTMLElement>('[data-service-panel-item]')) : [];

      if (!activeCard || !activeButton || !panel || !panelMedia || !panelItems.length) {
        return;
      }

      const transition = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          const queuedIndex = pendingServiceRef.current;
          if (queuedIndex != null && queuedIndex !== activeServiceRef.current) {
            handleServiceSelect(queuedIndex);
          }
        },
      });

      transition
        .fromTo(
          activeCard,
          { y: 16, scale: 0.985 },
          {
            y: 0,
            scale: 1,
            duration: 0.28,
            clearProps: 'transform',
          },
          0
        )
        .fromTo(
          activeButton,
          { scale: 0.92 },
          {
            scale: 1,
            duration: 0.22,
            ease: 'back.out(1.8)',
            clearProps: 'transform',
          },
          0.04
        )
        .fromTo(
          panelMedia,
          { scale: 1.03, opacity: 0.36 },
          {
            scale: 1,
            opacity: 0.6,
            duration: 0.32,
            clearProps: 'transform,opacity',
          },
          0
        )
        .fromTo(
          panelItems,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.26,
            stagger: 0.04,
            clearProps: 'transform,opacity',
          },
          0.04
        );

      return () => {
        transition.kill();
      };
    },
    { dependencies: [activeService], scope: servicesSectionRef }
  );

  return (
    <div ref={rootRef} className="min-h-screen bg-ivory text-charcoal font-sans overflow-x-hidden">
      <header className="container mx-auto px-6 py-6 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3">
          <div className="grid grid-cols-2 gap-1">
            <div className="w-3 h-3 rounded-full border-2 border-charcoal"></div>
            <div className="w-3 h-3 rounded-full bg-lime"></div>
            <div className="w-3 h-3 rounded-full bg-purple"></div>
            <div className="w-3 h-3 rounded-full border-2 border-charcoal"></div>
          </div>
          <span className="font-display font-bold text-xl tracking-tight">Nikita Trubaev</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 font-medium text-sm">
          <a href="#services" className="hover:text-purple transition-colors">Услуги</a>
          <a href="#approach" className="hover:text-purple transition-colors">Подход</a>
          <a href="#stack" className="hover:text-purple transition-colors">Стек</a>
          <a href="#contact" className="hover:text-purple transition-colors">Контакт</a>
        </nav>

        <a
          href="#contact"
          data-clickable="button"
          className="rounded-full bg-purple px-5 py-3 text-sm font-medium text-white transition-transform whitespace-nowrap"
        >
          Обсудить проект
        </a>
      </header>

      <section data-section className="container mx-auto px-6 pt-12 pb-24 relative">
        <div className="text-center max-w-5xl mx-auto relative z-10">
          <p
            data-reveal
            className="inline-flex items-center gap-2 rounded-full border border-charcoal/10 bg-white/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-charcoal/70"
          >
            Data • Automation • AI
          </p>
          <h1
            data-reveal
            className="mt-8 text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.05] tracking-tight"
          >
            Автоматизация и{' '}
            <span className="relative inline-block bg-lime px-6 py-2 border-2 border-dashed border-charcoal mb-4">
              AI
              <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-purple rounded-full"></div>
              <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-charcoal rounded-full"></div>
              <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-charcoal rounded-full"></div>
              <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-purple rounded-full"></div>
            </span>
            <br />
            для вашего бизнеса
          </h1>
          <p
            data-reveal
            className="mt-8 text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto"
          >
            Построю дашборд, настрою AI-агентов и упакую процессы в рабочую систему: от
            данных и логики до интерфейса, который команда сможет использовать каждый
            день.
          </p>
        </div>

        <div className="relative mt-16 max-w-5xl mx-auto min-h-[640px] md:min-h-[680px] flex justify-center items-end">
          <div className="absolute top-8 w-[320px] md:w-[420px] h-[480px] md:h-[540px] bg-purple rounded-[40px] rounded-br-[120px] rounded-tl-[120px] -z-10"></div>
          <div className="absolute inset-x-10 top-12 bottom-10 rounded-[48px] border border-charcoal/10 bg-white/20 blur-3xl -z-20"></div>

          <img
            data-reveal
            src={heroImage}
            alt="Nikita Trubaev"
            decoding="async"
            fetchPriority="high"
            className="h-[520px] md:h-[620px] object-cover grayscale drop-shadow-2xl z-10"
          />

          <div
            data-reveal
            data-float
            className="float-card absolute top-10 left-2 md:-left-12 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-[240px] z-20"
          >
            <div className="absolute inset-0 opacity-5 bg-[linear-gradient(#000_1px,transparent_1px),linear-gradient(90deg,#000_1px,transparent_1px)] bg-[size:20px_20px] rounded-2xl pointer-events-none"></div>
            <p className="text-sm font-medium mb-4 relative z-10">Автоматизация и аналитика</p>
            <p className="text-5xl font-display font-bold relative z-10">40+</p>
            <p className="text-sm text-gray-500 relative z-10">проектов и запусков</p>
          </div>

          <div
            data-reveal
            data-float
            className="float-card absolute top-32 right-0 md:-right-12 bg-white p-5 rounded-2xl shadow-xl border border-gray-100 flex items-start gap-4 z-20 max-w-[300px]"
          >
            <div className="w-12 h-12 rounded-full bg-purple flex items-center justify-center text-white shrink-0">
              <Clock size={20} />
            </div>
            <div>
              <p className="font-display font-bold leading-tight mb-1">Быстрый старт</p>
              <p className="text-sm text-gray-500 leading-relaxed">
                От идеи до работающего решения за дни, а не за месяцы.
              </p>
            </div>
          </div>

          <div
            data-reveal
            data-float
            className="float-card absolute bottom-20 right-0 md:-right-24 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-[280px] z-20"
          >
            <div className="flex justify-end mb-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                <BrainCircuit size={20} className="text-charcoal" />
              </div>
            </div>
            <h3 className="font-display font-bold text-lg mb-2 text-right">Полный цикл</h3>
            <p className="text-sm text-gray-500 text-right">
              Данные, логика, визуализация и внедрение в одном контуре.
            </p>
          </div>

          <div
            data-reveal
            data-float
            className="float-card absolute bottom-28 left-0 md:-left-20 flex flex-col items-center z-20"
          >
            <div className="flex flex-col -space-y-3 mb-2">
              {['SQL', 'AI', 'WEB'].map((label, index) => (
                <div
                  key={label}
                  className={`w-12 h-12 rounded-full border-2 border-ivory flex items-center justify-center text-[10px] font-bold ${
                    index === 1 ? 'bg-lime text-charcoal' : 'bg-white text-charcoal'
                  }`}
                >
                  {label}
                </div>
              ))}
            </div>
            <p className="text-xs font-medium uppercase tracking-widest -rotate-90 absolute -left-12 top-1/2">
              Stack
            </p>
          </div>

          <svg className="absolute inset-0 w-full h-full pointer-events-none -z-20" style={{ overflow: 'visible' }}>
            <path d="M -100 100 L 200 100" stroke="#1C1C1C" strokeWidth="1" strokeDasharray="4 4" opacity="0.2" />
            <path d="M 800 50 L 800 300" stroke="#1C1C1C" strokeWidth="1" strokeDasharray="4 4" opacity="0.2" />
            <circle cx="200" cy="100" r="4" fill="#7E40FF" />
            <circle cx="800" cy="50" r="4" fill="#1C1C1C" />
          </svg>
        </div>
      </section>

      <section
        data-section
        data-marquee-section
        className="bg-charcoal py-10 border-y border-white/10 relative overflow-hidden"
      >
        <div data-reveal className="relative z-20 mb-5 px-6 text-white/65 text-[11px] font-semibold tracking-[0.22em]">
          мои навыки
        </div>
        <div className="marquee-viewport relative left-1/2 z-10 w-screen -translate-x-1/2 overflow-hidden">
          <div ref={marqueeTrackRef} className="marquee-track flex w-max gap-4">
              {marqueeLoopItems.map((item, index) => (
                <div
                  key={`${item.label}-${index}`}
                  className={`marquee-pill flex min-w-[250px] items-center gap-4 rounded-full px-5 py-4 ${marqueeToneClasses[item.tone]}`}
                  aria-hidden={index >= marqueeItems.length}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15">
                    <BrandGlyph
                      path={item.icon.path}
                      title={item.icon.title}
                      color={`#${item.icon.hex}`}
                    />
                  </span>
                  <div className="flex flex-col">
                    <span className="font-display text-lg font-bold leading-none">{item.label}</span>
                    <span className="text-[10px] uppercase tracking-[0.28em] opacity-70">
                      {item.sublabel}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      <section data-section className="bg-charcoal text-white py-24 relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-8">
            <h2 data-reveal className="text-4xl md:text-5xl font-display font-bold max-w-md leading-tight">
              Что я делаю
            </h2>
            <p data-reveal className="text-gray-400 max-w-sm text-sm leading-relaxed">
              Помогаю бизнесу использовать данные и AI для роста эффективности без
              перегруза команды сложной инфраструктурой.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  data-reveal
                  className="group rounded-[28px] border border-white/6 bg-[#202020] p-6"
                >
                  <div className="h-56 bg-[#232323] rounded-2xl mb-6 flex items-center justify-center border border-white/5 group-hover:border-white/20 transition-colors relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
                    <div className="w-20 h-20 bg-gradient-to-b from-gray-300 to-gray-500 rounded-xl flex items-center justify-center shadow-2xl">
                      <Icon size={32} className="text-charcoal" />
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-xl mb-3">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section data-section className="bg-charcoal text-white py-24 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div data-reveal className="relative">
              <div className="absolute inset-0 bg-lime rounded-tl-[100px] rounded-br-[100px] transform -translate-x-6 translate-y-6 -z-10"></div>
              <img
                src={howIWorkImage}
                alt="Процессы и инфраструктура"
                loading="lazy"
                decoding="async"
                className="w-full h-[600px] object-cover rounded-tl-[100px] rounded-br-[100px] grayscale"
              />

              <div
                data-float
                className="float-card absolute bottom-12 right-0 md:-right-12 bg-white text-charcoal p-6 rounded-2xl shadow-xl max-w-[220px]"
              >
                <div className="absolute inset-0 opacity-5 bg-[linear-gradient(#000_1px,transparent_1px),linear-gradient(90deg,#000_1px,transparent_1px)] bg-[size:10px_10px] rounded-2xl pointer-events-none"></div>
                <div className="flex items-center gap-2 mb-4 relative z-10">
                  <div className="w-10 h-10 rounded-full bg-purple flex items-center justify-center text-white">
                    <Settings2 size={18} />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-lime flex items-center justify-center text-charcoal">
                    <Bot size={18} />
                  </div>
                </div>
                <h4 className="font-display font-bold text-xl leading-tight relative z-10">
                  Практик,
                  <br />
                  не теоретик
                </h4>
              </div>
            </div>

            <div>
              <h2 data-reveal className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6">
                Как я работаю
              </h2>
              <p data-reveal className="text-gray-400 mb-12 text-lg leading-relaxed">
                Полный цикл: от анализа задачи до работающего решения и обучения вашей
                команды.
              </p>

              <div className="space-y-6">
                {workflow.map((item, index) => (
                  <div
                    key={item.title}
                    data-reveal
                    className={
                      index === 0
                        ? 'bg-[#232323] p-6 rounded-2xl border border-white/10'
                        : 'p-6 rounded-2xl border border-transparent hover:bg-[#232323] hover:border-white/10 transition-colors'
                    }
                  >
                    <div className="flex items-center gap-4 mb-3">
                      <div
                        className={
                          index === 0
                            ? 'w-3 h-3 rounded-full bg-purple'
                            : 'w-3 h-3 rounded-full bg-transparent border border-gray-500'
                        }
                      ></div>
                      <h4
                        className={`font-display font-bold text-lg ${
                          index === 0 ? 'text-white' : 'text-gray-300'
                        }`}
                      >
                        {item.title}
                      </h4>
                    </div>
                    <p className={`text-sm pl-7 ${index === 0 ? 'text-gray-400' : 'text-gray-500'}`}>
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section data-section className="section-shell section-shell-soft py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 items-start mb-20">
            <h2
              data-reveal
              className="text-3xl md:text-4xl lg:text-5xl font-display font-bold leading-tight flex-1"
            >
              Каждый проект это работающее решение, а не презентация. Данные, логика и
              автоматизация собираются в один понятный продуктовый контур.
            </h2>
            <div
              data-reveal
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center shrink-0 w-64 relative overflow-hidden"
            >
              <div className="absolute inset-0 opacity-5 bg-[linear-gradient(#000_1px,transparent_1px),linear-gradient(90deg,#000_1px,transparent_1px)] bg-[size:15px_15px] pointer-events-none"></div>
              <div className="w-16 h-16 mb-4 relative z-10">
                <Lightbulb className="w-full h-full text-charcoal" strokeWidth={1.5} />
              </div>
              <p className="font-display font-bold text-xl text-center relative z-10">
                Nikita Trubaev
                <br />
                <span className="bg-lime px-2 py-0.5 mt-1 inline-block">Full cycle</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-gray-200 pt-16">
            {stats.map((item) => (
              <div key={item.label} data-reveal className="flex items-baseline gap-4">
                <span className="text-6xl md:text-7xl font-display font-bold tracking-tighter">
                  {item.main}
                  <span className={`text-4xl ${item.accentClass}`}>{item.accent}</span>
                </span>
                <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="stack" data-section className="section-shell section-shell-warm py-28">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
            <h2 data-reveal className="text-4xl md:text-5xl font-display font-bold">
              Стек
            </h2>
            <p data-reveal className="text-gray-500 max-w-xl text-sm leading-relaxed">
              SQL, Python, React, Next.js, Claude и Vertex AI. Это стек, с которым можно
              пройти путь от данных и логики до интерфейса, автоматизации и поддержки.
            </p>
          </div>

          <div data-reveal className="relative rounded-[40px] overflow-hidden border border-charcoal/8 shadow-[0_20px_80px_rgba(28,28,28,0.08)]">
            <img
              src={stackImage}
              alt="Технологический стек"
              loading="lazy"
              decoding="async"
              className="w-full h-[500px] object-cover grayscale"
            />

            <div
              data-float
              className="float-card absolute top-12 left-6 md:left-12 bg-white p-5 rounded-2xl shadow-xl flex items-center gap-4 max-w-[280px]"
            >
              <div className="w-10 h-10 rounded-full bg-purple flex items-center justify-center text-white shrink-0">
                <Database size={20} />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm leading-tight mb-1">
                  SQL и аналитика
                </h4>
                <p className="text-[10px] text-gray-500">
                  Логика метрик, запросы и структура данных для дашбордов.
                </p>
              </div>
            </div>

            <div
              data-float
              className="float-card absolute top-12 right-6 md:right-12 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 max-w-[260px]"
            >
              <div className="w-10 h-10 rounded-full bg-charcoal flex items-center justify-center text-white shrink-0">
                <Code size={20} />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm leading-tight">React и Next.js</h4>
                <p className="text-[10px] text-gray-500">
                  Интерфейсы и внутренние продукты под реальные процессы команды.
                </p>
              </div>
            </div>

            <a
              href="#contact"
              data-clickable="button"
              aria-label="Перейти к контактам"
              className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-32 h-32 bg-lime rounded-full flex items-center justify-center shadow-lg border-4 border-ivory z-10"
            >
              <div className="relative w-full h-full animate-[spin_10s_linear_infinite]">
                <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                  <path id="curve" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent" />
                  <text className="text-[11px] font-bold uppercase tracking-[0.2em]" fill="#1C1C1C">
                    <textPath href="#curve" startOffset="0%">
                      SQL - Python - React - Vertex -
                    </textPath>
                  </text>
                </svg>
              </div>
              <ArrowUpRight size={24} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-charcoal" />
            </a>
          </div>
        </div>
      </section>

      <section
        id="services"
        ref={servicesSectionRef}
        data-section
        className="section-shell py-28 bg-ivory"
      >
        <div className="container mx-auto px-6">
          <div className="mb-16 flex flex-col md:flex-row items-start justify-between gap-8">
            <h2 data-reveal className="text-4xl md:text-5xl font-display font-bold text-center md:text-left">
              Услуги
            </h2>
            <p data-reveal className="max-w-xl text-sm leading-relaxed text-gray-500">
              Каждая услуга раскрывается как отдельный блок: не просто список компетенций,
              а разные сценарии, которые можно включить в ваш бизнес-контур.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              {services.map((service, index) => {
                const Icon = service.icon;
                const isActive = index === activeService;

                return (
                  <article
                    key={service.title}
                    ref={(node) => {
                      serviceCardsRef.current[index] = node;
                    }}
                    data-reveal
                    data-service-active={isActive}
                    className={`w-full rounded-3xl border p-8 text-left transition-all ${
                      isActive
                        ? 'bg-charcoal text-white shadow-[0_24px_50px_rgba(28,28,28,0.14)] border-charcoal'
                        : 'bg-white border-gray-200'
                    }`}
                  >
                    <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-2">
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                              isActive ? 'bg-lime text-charcoal' : 'bg-white text-charcoal border border-gray-200'
                            }`}
                          >
                            <Icon size={20} />
                          </div>
                          <h3 className="font-display font-bold text-2xl">{service.title}</h3>
                        </div>
                        <p
                          className={`text-sm leading-relaxed pl-16 ${
                            isActive ? 'text-white/75' : 'text-gray-500'
                          }`}
                        >
                          {service.teaser}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-4 md:min-w-[210px] md:flex-col md:items-end">
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-[0.34em] ${
                            isActive ? 'text-lime/90' : 'text-charcoal/35'
                          }`}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          data-clickable="button"
                          data-service-trigger
                          aria-pressed={isActive}
                          onClick={() => handleServiceSelect(index)}
                          className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] transition-colors duration-300 ${
                            isActive
                              ? 'bg-lime text-charcoal'
                              : 'bg-charcoal text-white'
                          }`}
                        >
                          {isActive ? 'Выбрано' : 'Выбрать услугу'}
                          <ArrowRight size={14} data-click-icon />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div
              ref={servicePanelRef}
              data-reveal
              className="bg-purple rounded-[40px] rounded-tl-[100px] rounded-br-[100px] p-8 md:p-12 text-white relative overflow-hidden h-[500px] flex flex-col justify-end shadow-[0_24px_90px_rgba(126,64,255,0.28)]"
            >
              <img
                data-service-panel-media
                src={robotImage}
                alt={activeServiceData.title}
                loading="lazy"
                decoding="async"
                className="service-panel-media absolute inset-0 w-full h-full object-cover grayscale opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent"></div>

              <div className="relative z-10">
                <p
                  data-service-panel-item
                  className="service-switch-target text-sm uppercase tracking-[0.3em] text-lime mb-3"
                >
                  Фокус услуги
                </p>
                <h3
                  data-service-panel-item
                  className="service-switch-target font-display font-bold text-3xl mb-4"
                >
                  {activeServiceData.title}
                </h3>
                <p
                  data-service-panel-item
                  className="service-switch-target text-gray-300 leading-relaxed max-w-md"
                >
                  {activeServiceData.description}
                </p>
                <a
                  href="#contact"
                  data-clickable="button"
                  data-service-panel-item
                  className="service-switch-target mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-semibold text-charcoal"
                >
                  Обсудить услугу
                  <ArrowRight size={16} data-click-icon />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="approach" data-section className="section-shell section-shell-soft py-28">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 data-reveal className="text-4xl md:text-5xl font-display font-bold mb-6">
              Мой подход
            </h2>
            <p data-reveal className="text-gray-500 text-sm leading-relaxed">
              Я работаю полным циклом: от смысла и логики до запуска, документации и
              передачи решения в команду.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
            <div data-reveal className="md:col-span-4 relative">
              <img
                src={workImage}
                alt="Nikita Trubaev portrait"
                loading="lazy"
                decoding="async"
                className="w-full aspect-square object-cover rounded-2xl grayscale"
              />
              <div
                data-float
                className="float-card absolute -top-6 -right-6 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center"
              >
                <MessageSquare size={24} className="text-gray-300" fill="currentColor" />
              </div>
            </div>

            <div className="md:col-span-8">
              <blockquote
                data-reveal
                className="text-2xl md:text-4xl font-display font-bold leading-tight mb-8"
              >
                "Я верю, что данные без визуализации это шум, AI без понимания процессов
                это игрушка, а автоматизация без обучения команды это временное решение.
                Поэтому я работаю полным циклом."
              </blockquote>
              <div data-reveal className="flex items-center justify-between gap-6">
                <div>
                  <h4 className="font-display font-bold text-xl">Nikita Trubaev</h4>
                  <p className="text-gray-500">Implementation Engineer</p>
                </div>
                <div className="flex gap-2">
                  <div className="w-8 h-2 rounded-full bg-purple"></div>
                  <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                  <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section data-section className="py-16 bg-ivory">
        <div className="container mx-auto px-6">
          <div className="bg-lime rounded-[40px] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12 shadow-[0_18px_60px_rgba(212,248,74,0.35)]">
            <h2 data-reveal className="text-4xl md:text-6xl font-display font-bold leading-tight max-w-xl">
              Готовы автоматизировать?
            </h2>
            <div className="max-w-sm">
              <p data-reveal className="text-charcoal/80 mb-6 text-sm leading-relaxed">
                Расскажите о вашей задаче. Вместе найдём решение и соберём понятный план
                внедрения без воды.
              </p>
              <p data-reveal className="text-sm font-medium mb-8">
                Email:{' '}
                <a href="mailto:nikitatrubaev92@gmail.com" className="underline underline-offset-4">
                  nikitatrubaev92@gmail.com
                </a>
              </p>
              <a
                data-reveal
                href="#contact"
                data-clickable="button"
                className="inline-flex items-center gap-2 bg-purple text-white px-8 py-4 rounded-full font-medium hover:bg-purple/90 transition-colors"
              >
                Обсудить проект
                <ArrowRight size={18} data-click-icon />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" data-section className="bg-charcoal text-white pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
            <div className="md:col-span-4">
              <div data-reveal className="flex items-center gap-3 mb-6">
                <div className="grid grid-cols-2 gap-1">
                  <div className="w-3 h-3 rounded-full border-2 border-white"></div>
                  <div className="w-3 h-3 rounded-full bg-lime"></div>
                  <div className="w-3 h-3 rounded-full bg-purple"></div>
                  <div className="w-3 h-3 rounded-full border-2 border-white"></div>
                </div>
                <span className="font-display font-bold text-xl tracking-tight">Nikita Trubaev</span>
              </div>
              <p data-reveal className="text-gray-400 text-sm leading-relaxed max-w-xs">
                Специалист на стыке данных, автоматизации и AI. Строю дашборды, настраиваю
                агентов и довожу решения до рабочего запуска.
              </p>
            </div>

            <div className="md:col-span-2">
              <h4 data-reveal className="font-display font-bold mb-6">Услуги</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li data-reveal><a href="#services" className="hover:text-white transition-colors">AI-агенты</a></li>
                <li data-reveal><a href="#services" className="hover:text-white transition-colors">Дашборды</a></li>
                <li data-reveal><a href="#services" className="hover:text-white transition-colors">Консалтинг</a></li>
                <li data-reveal><a href="#services" className="hover:text-white transition-colors">Веб-разработка</a></li>
                <li data-reveal><a href="#services" className="hover:text-white transition-colors">Менторинг</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h4 data-reveal className="font-display font-bold mb-6">Навигация</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li data-reveal><a href="#services" className="hover:text-white transition-colors">Услуги</a></li>
                <li data-reveal><a href="#approach" className="hover:text-white transition-colors">Подход</a></li>
                <li data-reveal><a href="#stack" className="hover:text-white transition-colors">Стек</a></li>
                <li data-reveal><a href="#contact" className="hover:text-white transition-colors">Контакт</a></li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 data-reveal className="font-display font-bold mb-6">Связаться</h4>
              <div className="space-y-4">
                <a
                  data-reveal
                  data-clickable="button"
                  href="mailto:nikitatrubaev92@gmail.com"
                  className="flex items-center gap-3 bg-[#2A2A2A] border border-white/10 rounded-full py-3 px-5 text-sm text-gray-300 hover:border-lime hover:text-white transition-colors"
                >
                  <Mail size={16} />
                  nikitatrubaev92@gmail.com
                </a>
                <a
                  data-reveal
                  data-clickable="button"
                  href="https://t.me/nikitatrubaev"
                  className="flex items-center gap-3 bg-[#2A2A2A] border border-white/10 rounded-full py-3 px-5 text-sm text-gray-300 hover:border-lime hover:text-white transition-colors"
                >
                  <Send size={16} />
                  @nikitatrubaev
                </a>
              </div>
            </div>
          </div>

          <div data-reveal className="border-t border-white/10 pt-8 text-center text-sm text-gray-500">
            © 2026 nikitatrubaev.ru. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
