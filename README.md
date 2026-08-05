# Терраццо Сфера

Одностраничный лендинг компании по монолитным бесшовным полам terrazzo.
React + Vite + TypeScript + Tailwind CSS. Вся разметка — в одном файле `src/App.tsx`,
без внешних UI- и icon-библиотек.

## Запуск

```bash
npm install
npm run dev
```

Сборка: `npm run build` → `dist/`.

## Деплой

Сайт опубликован на GitHub Pages из ветки `gh-pages` — туда кладётся содержимое `dist/`.
Обновить после правок:

```bash
npm run build
cd dist
git init -b gh-pages
git add -A
git commit -m "deploy"
git push --force https://github.com/goodrojh/terrazzo-sfera.git gh-pages
```

**Лучше — автодеплой.** В репозитории лежит готовый workflow `.github/pages-workflow.yml.example`.
Чтобы включить автосборку при каждом push в `main`, дайте токену scope `workflow`
(`gh auth refresh -s workflow`), переместите файл в `.github/workflows/deploy.yml`,
запушьте и в Settings → Pages переключите Source на «GitHub Actions».

В `vite.config.ts` задан `base: '/terrazzo-sfera/'` — если репозиторий переименуют
или подключат свой домен, значение нужно поменять (для своего домена — на `'/'`).

## Что поправить перед запуском рекламы

| Где | Что |
| --- | --- |
| `src/App.tsx`, константа `CONTACT` | Телефон, e-mail, Telegram, WhatsApp, адрес — сейчас заглушки |
| `src/App.tsx`, функция `submit` в `LeadForm` | Форма показывает успех локально; подключите отправку в CRM / Telegram-бота / на почту |
| `src/App.tsx`, массив `cases` | Реальные объекты, площади и сроки вместо примеров |
| `src/App.tsx`, массивы `models` и `collections` | Реальные цены и рецептуры |
| Секция «Объекты» | Цифры 340+ / 48 000 м² / 0 рекламаций — плейсхолдеры |

## Визуальный контент

Все изображения и видео сгенерированы в Higgsfield: изображения — Nano Banana,
видео — Kling 3.0. Файлы отдаются с CDN Higgsfield; картинки проходят через
image-прокси `images.higgs.ai` с конвертацией в WebP и ресайзом под нужную ширину.
