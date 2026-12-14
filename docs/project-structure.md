# Файловая структура

[К документам проекта](../WORKFLOW.md)

Монорепозиторий на Yarn Workspaces и Lerna. Корневые команды запускают скрипты пакетов `client` и `server`.

## Клиент — `packages/client/`

| Путь                                               | Назначение                                                                                                  |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `src/main.tsx`                                     | Точка входа React, создаёт роутер и подключает общие стили.                                                 |
| `src/routes.tsx`                                   | Маршруты приложения. Сейчас `/` открывает `MainPage`.                                                       |
| `src/pages/`                                       | Страницы `MainPage` и `SecondPage`. В роутер подключена `MainPage`.                                         |
| `src/components/`, `src/hooks/`, `src/slices/`     | Каталоги для UI-компонентов, хуков и Redux-логики. Пока содержат только `.keep`.                            |
| `src/api/`                                         | Каталог для запросов API, пока содержит файл-заглушку.                                                      |
| `src/assets/`, `public/`                           | Импортируемые ресурсы и статика по URL. `.keep` сохраняет пустую папку в Git.                               |
| `src/index.scss`                                   | Общие стили, подключённые в `main.tsx`.                                                                     |
| `src/constants.tsx`, `src/client.d.ts`             | Выбор адреса API и типы глобальных констант с URL сервера.                                                  |
| `src/vite-env.d.ts`                                | Типы Vite.                                                                                                  |
| `src/App.tsx`, `src/App.css`                       | Оставшиеся файлы демонстрационного компонента. В `App.tsx` сохранились импорты удалённых store и userSlice. |
| `server/index.ts`, `server/package.json`           | Express-обвязка клиента и настройка ESM. В разработке запускает Vite, в production раздаёт сборку.          |
| `index.html`, `vite.config.ts`                     | HTML-точка входа и настройки сборки Vite.                                                                   |
| `tsconfig*.json`, `jest.config.js`, `package.json` | TypeScript, тесты, зависимости и команды. Jest ищет `*.test.ts(x)` в `src`.                                 |
| `nginx.conf`, `.gitignore`                         | Конфигурация nginx и исключения Git. Текущий Dockerfile запускает клиент через Express.                     |

## API — `packages/server/`

| Путь                                                  | Назначение                                                                         |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `index.ts`                                            | Express API с маршрутами `/`, `/user`, `/friends`. Ответы пока заданы демоданными. |
| `db.ts`                                               | Проверка подключения к PostgreSQL через `SELECT NOW()`.                            |
| `__tests__/`, `jest.config.js`                        | Серверные тесты и конфигурация Jest.                                               |
| `tsconfig.json`, `tsconfig.prod.json`, `package.json` | Проверка типов, production-сборка, зависимости и команды.                          |

## Корень проекта

| Путь                                                           | Назначение                                                                                     |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `package.json`, `yarn.lock`, `lerna.json`                      | Workspaces, общие команды и версии зависимостей.                                               |
| `.eslintrc.js`, `.prettierrc`, `.editorconfig`, `lefthook.yml` | Линтинг, форматирование, настройки редактора и Git-хуки.                                       |
| `.github/`                                                     | CI в `workflows/checks.yml`, шаблон PR и `CODEOWNERS`.                                         |
| `.env.sample`, `init.js`                                       | Пример окружения и инициализация. Повторный запуск `init.js` перезаписывает `.env`.            |
| `docker-compose.yml`, `Dockerfile.client`, `Dockerfile.server` | Контейнеры клиента, API и PostgreSQL.                                                          |
| `README.md`, `WORKFLOW.md`, `docs/`                            | Запуск проекта и командные правила.                                                            |
| `.gitignore`                                                   | Исключает локальные `.env`, `node_modules/`, `tmp/`, результаты сборки и настройки редакторов. |

Сборка клиента находится в `packages/client/dist/client/`, API — в `packages/server/dist/`. Исходники клиентской Express-обвязки редактируем в `packages/client/server/index.ts`.
