# Test Plan

## Source
- Task: внедрить GSAP-анимации и структурную переработку лендинга с фокусом на карусель навыков/логотипов, floating-card loops, scroll reveal, визуальное разделение секций и переименование `Nick` -> `Nikita Trubaev`.
- Plan file: `docs/plans.md`
- Status file: `docs/status.md`
- Repo context: React/Vite SPA в `src/App.tsx`; глобальные стили в `src/index.css`; текущий animation stack ограничен `motion/react`.
- Last updated: 2026-03-19

## Validation Scope
- In scope: подключение `gsap`/`@gsap/react`, регистрация `ScrollTrigger`, карусель навыков и логотипов, bounce/float loop для absolute-карточек, scroll-анимации секций, разделители между сливающимися блоками, полная замена `Nick` на `Nikita Trubaev`.
- Additional follow-up scope: локальная замена CDN-изображений на ассеты из `resourses`, возврат явных CTA в секции `Услуги`, замена `Gemini` на `Vertex AI`, ссылка с круглого stack-badge на `#contact`, снятие overlay-shadow с marquee edges.
- Debug addendum: проверить не только наличие CTA в DOM, но и то, что в секции `Услуги` они визуально читаются как отдельные кнопки, а не сливаются с карточками.
- Deep-link addendum: проверить сценарий загрузки сразу на `/#services` и других hash-секциях; reveal-анимация не должна оставлять элементы в скрытом состоянии.
- Services animation addendum: проверить быстрое переключение между несколькими service buttons подряд; правая panel и CTA не должны мигать, дублироваться или зависать в промежуточном состоянии.
- Performance addendum: проверить first interaction, scroll через hero/services и переключение service buttons под trace; зафиксировать, какие эффекты дают layout/paint/composite spikes.
- Out of scope: sourcing официальных бренд-логотипов, редизайн всего лендинга с нуля, e2e-автоматизация, performance-профилирование beyond basic smoke.

## Environment / Fixtures
- Main app file: `src/App.tsx`
- Global styles: `src/index.css`
- Package manifest: `package.json`
- Browser fixtures: desktop viewport, mobile viewport, сценарий со включённым `prefers-reduced-motion`

## Test Levels

### Static / Integration Validation
- Проверить, что зависимости `gsap` и `@gsap/react` корректно добавлены и проект собирается.
- Проверить, что новые hooks/refs/data-атрибуты не ломают JSX-структуру и не вводят конфликтующие анимации между GSAP и `motion/react`.
- Проверить, что после замены брендинга не осталось видимых строк `Nick` в коде интерфейса.

### Carousel Validation
- Проверить, что секция `bg-charcoal py-10 border-b border-white/10` больше не статическая, а представляет собой бесшовную карусель.
- Проверить, что повтор трека не создаёт заметного шва, скачка или пустого промежутка.
- Проверить, что длина брендинга/wordmarks не ломает высоту полосы и не вызывает горизонтальный clipping.
- Проверить, что fade по краям достигается прозрачностью/маской, а не затемняющим overlay, который режет читаемость текста на карточках.

### CTA / Asset Validation
- Проверить, что в `Услуги` снова есть явные CTA-элементы и hover-анимации применяются к ним так же, как к остальным кликабельным элементам.
- Проверить, что hero, `Как я работаю`, `Услуги`, `Стек` и `Мой подход` используют локальные файлы из `resourses`, а не CDN-URL.
- Проверить, что круглый stack-badge кликается и переводит к footer/contact секции.

### Floating Card Validation
- Проверить, что hero floating cards и аналогичные absolute-блоки в других секциях двигаются независимо и без дёрганий.
- Проверить, что амплитуда анимации не уводит карточки за границы контейнера на desktop и mobile.
- Проверить cleanup таймлайнов при размонтировании/перерендере, чтобы не копились дубли таймеров и transforms.

### Scroll Animation Validation
- Проверить, что каждая основная секция имеет предсказуемую scroll-анимацию: reveal, stagger или controlled parallax без случайного эффекта "всё одинаково всплыло".
- Проверить, что анимации запускаются в логичных точках viewport и не конфликтуют друг с другом при быстром скролле.
- Проверить, что при `prefers-reduced-motion` контент остаётся полностью читаемым и без скрытых элементов.

### Layout / Visual Separation Validation
- Проверить, что соседние светлые секции композиционно разделены: фон, бордер, подложка, интервал или иной визуальный приём.
- Проверить, что новые разделители не выглядят как случайные полосы и не ломают существующую иерархию.
- Проверить, что header/footer брендинг после замены имени остаётся читаемым и не упирается в контейнеры.

## Negative / Edge Cases
- Маленький mobile viewport: карусель и floating-card loops не должны перекрывать основной контент.
- Длинный бренд `Nikita Trubaev`: не должен ломать header/footer alignments.
- Быстрый скролл через несколько секций подряд: scroll triggers не должны оставлять элементы полускрытыми.
- Отключённая анимация/reduced-motion: контент должен оставаться доступным без JS-магии.

## Acceptance Gates
- [x] `gsap` и `@gsap/react` подключены, проект проходит `lint` и `build`.
- [x] Карусель навыков/логотипов работает бесшовно.
- [x] Floating-card loop-анимации реализованы минимум для hero и не создают overlap.
- [x] Основные секции получили scroll reveal/stagger и не выглядят как единый сплошной блок.
- [x] Во всех пользовательских строках `Nick` заменён на `Nikita Trubaev`.
- [x] Smoke-check на desktop/mobile не выявляет clipping, jump или критичных UX-дефектов.
- [x] Секция `Услуги` переживает быстрые переключения без пропадания кнопок, flashing и рассинхрона правой panel.
- [x] Post-fix performance trace выполнен и подтвердил, что главные остаточные риски сейчас — forced reflow в animation setup, DOM size и внешний cost от Google Fonts.
- [x] Follow-up speed pass сократил задержку service-switch и перевёл `Мой подход` на облегчённый `work.avif`, а favicon подключён без отдельного `404`.
- [x] HTML entrypoint переведён на существующий `src/main.jsx`, и production build больше не зависит от `src/main.tsx` как единственной точки входа.

## Release / Demo Readiness
- [ ] Можно показать hero с живыми floating cards и новой каруселью как первый визуальный акцент.
- [ ] Можно прокрутить страницу от начала до footer без ощущения, что секции слипаются.
- [ ] Можно объяснить, где GSAP используется для loop motion, а где для scroll-reveal.
- [ ] Можно показать, что fallback без анимации остаётся аккуратным.

## Command Matrix
```sh
npm install gsap @gsap/react
npm run lint
npm run build
```

## Open Risks
- Без финальных logo assets карусель может выглядеть технически правильно, но не дотягивать по brand polish.
- Параллельное существование GSAP и `motion/react` повышает риск конфликтов по `transform`.
- Длинное имя `Nikita Trubaev` может потребовать дополнительной типографической настройки в header/footer.
- Google Fonts остаются единственным внешним third-party ресурсом в perf trace (~100.6 kB transfer).

## Deferred Coverage
- Self-hosting или локальная оптимизация Google Fonts.
- Автоматизированные browser-smoke/e2e checks.
- Замена временных wordmarks на финальные логотипы, если пользователь даст ассеты.
