# Takt Site

Промостраница Takt для macOS и Android на React, TypeScript и Vite. Интерфейсные иконки взяты из Material UI.

## Локальный запуск

Нужны Node.js 20.19+ или 22.12+ и npm.

```sh
npm ci
npm run dev
```

Vite выведет адрес для просмотра. Команда `npm run build` проверяет типы и собирает сайт в `dist/`. Команда `npm run preview` открывает собранную версию локально.

## Публикация

[Промостраница Takt](https://alex-de-vep.github.io/takt-site/) публикуется на GitHub Pages. GitHub Actions собирает и выкладывает сайт при обновлении ветки `master`.

## Ссылки и материалы

Адреса установщиков обновляются в `src/pages/home/config/product-links.ts`. Они ведут к файлам [Releases приложения Takt](https://github.com/Alex-De-Vep/takt/releases). Номера версий и сведения о сборках указаны в разделе загрузок в `src/pages/home/ui/DownloadSection.tsx`.

Иконка Takt и снимки с демонстрационными данными взяты из [репозитория приложения](https://github.com/Alex-De-Vep/takt). Лицензия и уведомление об авторских правах находятся в `public/licenses/takt/`.

## Структура проекта

- `src/app/` — запуск React и глобальные стили.
- `src/pages/home/` — главная страница, её сценарии, ссылки и снимки интерфейса. Публичный вход — `index.ts`.
- `src/shared/ui/brand/` — общий логотип и иконка Takt.
