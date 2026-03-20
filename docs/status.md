# Status

## Snapshot
- Current phase: Complete
- Plan file: `docs/plans.md`
- Status: green
- Last updated: 2026-03-20

## Done
- Осмотрены `package.json`, `src/App.tsx` и `src/index.css`.
- Подтверждено, что текущий лендинг почти полностью собран в одном файле `src/App.tsx`.
- Найдены все целевые вхождения `Nick`: brand-label, `alt`, подпись в quote-блоке, блок `Nick x Full cycle`, footer copyright.
- Подтверждено, что тёмная полоса навыков (`src/App.tsx`, секция около строк 252-266) сейчас представляет собой статический `flex-wrap` без карусели и без логотипных данных.
- Подтверждено, что floating-card паттерн уже используется в hero (`src/App.tsx`, строки около 174-241) и в stack/process секциях (`src/App.tsx`, строки около 313-328 и 450-476).
- Подтверждено, что подряд идут несколько светлых секций (`src/App.tsx`, блоки около 377-636), из-за чего страница визуально сливается.
- Подтверждено, что проект пока не зависит от `gsap`; текущая библиотека анимаций ограничена `motion/react`.
- `docs/plans.md`, `docs/status.md` и `docs/test-plan.md` перепривязаны с предыдущей задачи на текущую задачу внедрения анимаций и визуальной структуры.
- Пользователь подтвердил execution cycle и выбрал финальный бренд-лейбл `Nikita Trubaev` без приставки `AI`.
- Установлены `gsap` и `@gsap/react`.
- Установлен `simple-icons` для локальной отрисовки реальных брендовых SVG в карусели без runtime-зависимости на внешний CDN.
- `src/App.tsx` перепакован под GSAP: добавлены marquee-данные, section hooks, scroll reveal и floating-loop анимации.
- Тёмная полоса навыков заменена на бесшовную карусель, а светлые секции получили отдельные визуальные поверхности и границы.
- Все вхождения `Nick` в приложении заменены на `Nikita Trubaev`; `index.html` обновлён по `lang` и title.
- Пройдены `lint`, production `build` и браузерный smoke-check через локальный Vite preview; единственная консольная ошибка — 404 по `favicon.ico`.
- Повторно доработаны `services`, marquee и footer: кнопки услуг усилены как явные surface-card controls, CTA и контактные кнопки получили GSAP hover motion, карусель стала full-bleed с маской по краям, контакты обновлены на `nikitatrubaev92@gmail.com` и `@nikitatrubaev`, footer переведён в `© 2026 nikitatrubaev.ru. All rights reserved.`.
- Follow-up polish: hero / how I work / services / stack / approach переведены на локальные ассеты из `resourses`, в карусели и стеке `Gemini` заменён на `Vertex AI`, вернулся явный CTA-слой в `Услуги`, круглый stack-badge стал ссылкой на `#contact`, а тёмные overlay-градиенты вокруг marquee убраны, чтобы текст не перекрывался.
- Service CTA debug: сервисные карточки перепакованы так, чтобы `Услуги` содержали отдельные физические кнопки выбора, а не только кликабельные карточки или декоративные плашки внутри них.
- Reveal debug: GSAP scroll-reveal больше не прячет секции заранее через `from`-state; секции, открытые по hash/deep-link, не зависают в `opacity: 0`.
- Новый scope: требуется controlled animation flow для переключения в `Услуги` и performance review сайта, потому что пользователь наблюдает подлагивания.
- M5 закрыт: в `Услуги` добавлен controlled GSAP switch-flow; кнопки и правая service-panel теперь меняются через out/in-анимацию вместо мгновенного state swap.
- M6 закрыт: offscreen-loop анимации останавливаются вне viewport, тяжёлые эффекты в `services` упрощены, below-the-fold изображения переведены на `loading=\"lazy\"` / `decoding=\"async\"`, а post-fix trace зафиксировал остаточные bottleneck'и.
- Performance review summary: на свежем build trace всё ещё видны forced reflow в JS/animation setup и большой layout pass при DOM 549 элементов; после перевода portrait на `resourses/work.avif` (~164 kB) главным внешним residual cost остаются Google Fonts (~100.6 kB).
- Follow-up speed pass: service-switch в `Услуги` дополнительно ускорен до короткого motion-window, `Мой подход` переведён на `resourses/work.avif` (~164 kB вместо ~1.77 MB), favicon подключён из новой папки `favicon`, консольный `404` по favicon больше не ожидается.
- Deploy fix: добавлен новый entrypoint `src/main.jsx`, а `index.html` переведён на него после падения Vercel build на резолве `/src/main.tsx`.
- Git root analysis: текущая папка лендинга не была отдельным repo; git поднимался в родительский `C:\Users\nikita.trubaev\.git`, из-за чего GitHub repo `Roflochinsky/landing` не содержал фактический project tree.

## In Progress
- M8: инициализировать отдельный git-репозиторий для папки проекта и запушить deployable state в `Roflochinsky/landing`.

## Next
- Создать локальный `.git` в папке проекта, привязать `origin` к `github.com/Roflochinsky/landing` и синхронизировать историю.
- Запушить полный project tree и только после этого повторять Vercel deploy.
- При следующем perf-проходе можно рассмотреть self-hosting шрифтов вместо Google Fonts, если нужен ещё один шаг по perceived performance.
- После push в GitHub повторно запустить Vercel deploy и убедиться, что новый commit SHA попал в сборку.

## Decisions Made
- GSAP выбран основным инструментом для scroll reveal, бесшовной карусели и loop-анимаций floating cards.
- Для одной ноды должен быть один владелец анимации: либо GSAP, либо `motion/react`.
- В первой итерации карусель может использовать текстовые wordmarks/чипы вместо официальных бренд-логотипов, так как ассеты в репозитории отсутствуют.
- Визуальное разделение секций нужно делать не только анимацией, но и композиционно: фон, границы, подложки, интервалы.
- Предыдущий execution pack по MCP считается завершённым и архивированным по смыслу; текущие docs теперь отражают новую продуктовую задачу.
- Для снижения jank бесконечные GSAP-loop анимации должны играть только пока их секция находится во viewport.

## Assumptions In Force
- Все брендовые вхождения заменяются на `Nikita Trubaev` без приставки `AI`.
- `prefers-reduced-motion` будет обработан как обязательный fallback, а не как nice-to-have.
- Для smoke-проверки будет достаточно локального браузерного просмотра на desktop/mobile без отдельного e2e-раннера на первом проходе.

## Commands
```sh
npm install gsap @gsap/react
npm run lint
npm run build
Chrome DevTools performance trace on http://127.0.0.1:4174/
```

## Current Blockers
- None

## Audit Log
| Date | Milestone | Files | Commands | Result | Next |
| --- | --- | --- | --- | --- | --- |
| 2026-03-19 | Discovery | `package.json`, `src/App.tsx`, `src/index.css` | `Get-Content`, `Select-String` | pass | Зафиксировать точки внедрения GSAP и текстовые замены |
| 2026-03-19 | Planning migration | `docs/plans.md`, `docs/status.md`, `docs/test-plan.md` | `apply_patch` | pass | Ждать подтверждения на execution cycle |
| 2026-03-19 | Execution start | `docs/plans.md`, `docs/status.md` | `apply_patch` | pass | Ставить GSAP и перепаковывать `src/App.tsx` |
| 2026-03-19 | Implementation | `package.json`, `package-lock.json`, `src/App.tsx`, `src/index.css`, `index.html` | `node ...npm-cli.js install`, `apply_patch` | pass | Прогнать проверки и браузерный smoke |
| 2026-03-19 | Validation | `dist/*` | `node ...npm-cli.js run lint`, `node ...npm-cli.js run build`, `playwright` | pass | Закрыть задачу |
| 2026-03-19 | Follow-up polish | `package.json`, `package-lock.json`, `src/App.tsx`, `src/index.css`, `docs/status.md` | `node ...npm-cli.js install simple-icons`, `apply_patch`, `playwright` | pass | Закрыть обновлённый scope |
| 2026-03-19 | Local assets + CTA restore | `src/App.tsx`, `src/index.css`, `src/assets.d.ts`, `docs/plans.md`, `docs/status.md`, `docs/test-plan.md` | `apply_patch`, `node ...npm-cli.js run lint`, `node ...npm-cli.js run build`, `playwright` | pass | Закрыть follow-up scope |
| 2026-03-19 | Service CTA debug | `src/App.tsx`, `docs/plans.md`, `docs/status.md`, `docs/test-plan.md` | `apply_patch`, `node ...npm-cli.js run lint`, `node ...npm-cli.js run build`, `playwright` | pass | Закрыть debug scope по `Услуги` |
| 2026-03-19 | Hash reveal debug | `src/App.tsx`, `docs/plans.md`, `docs/status.md`, `docs/test-plan.md` | `apply_patch`, `node ...npm-cli.js run lint`, `node ...npm-cli.js run build`, `playwright` | pass | Закрыть debug scope по hidden sections |
| 2026-03-19 | Services motion + perf review | `src/App.tsx`, `src/index.css`, `docs/plans.md`, `docs/status.md`, `docs/test-plan.md` | `apply_patch`, `node ...npm-cli.js run lint`, `node ...npm-cli.js run build`, `playwright`, `Chrome DevTools performance trace` | pass | Оставить только asset/favicon follow-up |
| 2026-03-20 | Services speed + asset swap | `src/App.tsx`, `index.html`, `docs/plans.md`, `docs/status.md`, `docs/test-plan.md` | `apply_patch`, `node ...npm-cli.js run lint`, `node ...npm-cli.js run build`, `playwright` | pass | Оставить только optional font optimization |
| 2026-03-20 | Vercel deploy fix | `src/main.jsx`, `index.html`, `docs/plans.md`, `docs/status.md` | `apply_patch`, `node ...npm-cli.js run lint`, `node ...npm-cli.js run build` | pass | Повторить deploy на новом commit |
| 2026-03-20 | Git repo diagnosis | `docs/plans.md`, `docs/status.md` | `git config`, `git status`, `GitHub UI check` | pass | Поднять отдельный repo в папке проекта и запушить код |

## Smoke / Demo Checklist
- [x] В тёмной полосе есть бесшовная карусель навыков/логотипов без визуального шва.
- [x] Floating-card блоки в hero и смежных секциях двигаются мягко и не перекрывают контент.
- [x] Каждая крупная секция получает scroll reveal/stagger без однотипной "шаблонной" анимации.
- [x] Светлые секции больше не сливаются в один сплошной блок.
- [x] Все пользовательские вхождения `Nick` заменены на `Nikita Trubaev`.
- [x] Desktop/mobile smoke не показывает clipping, jump или серьёзного проседания UX.
- [x] В `Услуги` кнопки видимы, быстро переключаются подряд, а правая panel синхронно меняет текст и CTA.
