<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Adminko 2.0 — правила проекта (читать перед работой)

Новая админка магазина HWS, технически независима от hws.shopping (ADR-012). Репозиторий: `digitalcluster25/adminko`. Outline больше НЕ используется: вся документация — в `docs/`, задачи — в GitHub Issues.

## Где что лежит
- `docs/README.md` — индекс документации и статус.
- `docs/adr.md` — журнал архитектурных решений (ADR-001…022; новые добавлять в конец, не править старые — пересматривать новой записью).
- `docs/screen-specs.md` — экранные спецификации; `docs/tz-rebuild.md` — ТЗ и порядок работ; `docs/architecture.md` — модель данных; `docs/glossary.md` — термины.
- Задачи: `gh issue list -R digitalcluster25/adminko` (метки `screen`, `primitive`, `infra`, `docs`).

## Запуск и проверки
- В shell стоит `NODE_ENV=production` → всегда `NODE_ENV=development npm install | npm run dev | npx tsc --noEmit | npx eslint app components lib`.
- Dev: `http://localhost:3010` (порт зафиксирован). Тесты: `npm run test:ui` (Playwright; `tests/requirements.spec.ts` — дословные требования владельца, ломать их нельзя; визуальные эталоны — `tests/visual.spec.ts`).
- После `npx shadcn@latest add <x>`: импорт `from "cn"` подменяет локальный `@/lib/utils` → `grep -rl 'from "cn"' components/ | xargs sed -i '' 's/from "cn"/from "@\/lib\/utils"/'`, удалить `cn` из `package.json`, `NODE_ENV=development npm install`; проверить, что `button.tsx`/`dialog.tsx` не откатились.
- Каждое визуальное изменение проверять скриншотом в браузере до отчёта.

## Жёсткие правила (решения владельца)
1. Палитра только shadcn Neutral, без акцентного цвета. Никаких теней нигде (глобально `box-shadow: none !important`).
2. Никаких `window.confirm/alert/prompt` — только `ConfirmDialog` (ADR-016).
3. Числовые поля с посимвольным вводом клампятся на blur/Enter, не на каждое нажатие (ADR-017).
4. Не переименовывать существующее и не добавлять функциональность/внешний вид без явной просьбы. Незаказанное изменение внешнего вида роняет визуальные тесты.
5. Мок-подписей вроде «Мок-данные» в интерфейсе быть не должно — это чистовик.
6. Отступ 25px от края экрана, текстовый логотип «Adminko V2» (см. `tests/requirements.spec.ts`).
7. Отвечать владельцу очень коротко; итог — в конце; не врать — если не знаешь, сказать и предложить варианты.

## Примитивы (`components/data-table/`)
`sortable-header`, `row-actions`, `bulk-actions-bar`, `table-bulk-bar-anchor` (панель массовых действий sticky + 15px от низа таблицы, ADR-021/022), `table-states`, `confirm-dialog`, `multi-select-filter`, `price-range-filter`, `pagination-bar`, `active-filters-bar`. Новые таблицы (Категории, Бренды, Атрибуты…) собирать из них, а не писать заново. Эталонный экран — `app/catalog/page.tsx`.

## Порядок работ
Экран → примитивы → фронт по ТЗ. Сделано: Каталог (таблица). Дальше: Категории → Бренды → Атрибуты → Публикации → Страницы → Пользователи → История; редактор товара — после миграции атрибутов (см. `docs/tz-rebuild.md` §6).
