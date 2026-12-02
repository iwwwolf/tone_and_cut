# Тон/Срез

Сайт на Astro со статической сборкой. Разметка секций и карточек находится в компонентах, данные — в одном файле, интерактивность — в обычных JavaScript-модулях.

## Локальный запуск

Откройте терминал в папке `studio`. При первом запуске установите зависимости:

```sh
npm ci
npm run dev
```

Локальный адрес — `http://localhost:4321/tone_and_cut/`. После правок Astro автоматически обновляет страницу. Для остановки нажмите Ctrl+C. Используйте Node.js 24 LTS или совместимую более новую версию.

## Структура

- `src/pages/index.astro` — порядок секций и метаданные страницы.
- `src/components/` — секции, карточки работ и мастеров. Стили каждой секции находятся в конце её файла.
- `src/styles/global.css` — цвета, типографика, сетка и общие элементы.
- `src/scripts/` — галерея, слайдер, запись, переключение категорий, меню и параллакс.
- `src/data/content.js` — мастера, работы, цены и ссылки записи.
- `public/images/` и `public/fonts/` — медиафайлы и локальный шрифт.
- `dist/` — автоматически создаваемый результат сборки.

## Сборка и публикация

```sh
npm run build
npm run preview
```

Предпросмотр сборки откроется по адресу `http://localhost:4321/tone_and_cut/`. Итоговые HTML, CSS и JS минифицируются. Карточки и все категории цен формируются при сборке.

GitHub Actions в `.github/workflows/static.yml` устанавливает зависимости, собирает сайт и публикует `dist/` при пуше в `refactor`. В настройках GitHub Pages выберите Source → GitHub Actions. Для проверки другой ветки можно вручную запустить workflow через Actions → Run workflow.

В `astro.config.mjs` указаны `site: 'https://iwwwolf.github.io'` и `base: '/tone_and_cut'`. Для размещения в корне другого домена замените `site` на его адрес, а `base` на `'/'`, затем выполните сборку. На обычный хостинг загрузите содержимое `dist/`. Хостинг раздаёт готовые файлы.

## Обновление сайта

1. Положите новые фото или видео в `public/images/`.
2. В `src/data/content.js` добавьте мастера в массив `masters`. Укажите уникальный `id`, имя, специализацию, опыт и путь к портрету.
3. Добавьте работу в `works`. В поле `masterId` укажите идентификатор её автора. Порядок элементов в `works` определяет порядок карточек. Порядок элементов в `media` задаёт порядок кадров.
4. Проверьте результат локально. После коммита и пуша в refactor GitHub Actions пересоберёт сайт.

Пример работы с фото и видео:

```js
{
  title: "Мягкие волны",
  masterId: "anna",
  media: [
    { src: "images/waves-front.webp", alt: "Волны у лица" },
    { type: "video", src: "images/waves.mp4", poster: "images/waves-back.webp", alt: "Как волосы выглядят в движении" },
  ],
}
```

Для работы только с видео укажите `poster` или поле `cover` в объекте работы. Для ролика с речью можно задать `captions` с путём к русским субтитрам WebVTT.

Категории прейскуранта и их строки находятся в `prices`, фотографии пространства — в `interiors`. Текстовые контакты, часы работы и ссылка на Яндекс Карты находятся в `src/components/Contacts.astro` и `src/components/Hero.astro`.

## Запись через YCLIENTS

Вставьте публичную ссылку онлайн-записи своего филиала в `bookingUrl` в начале `src/data/content.js`. Все общие кнопки будут вести туда. Чтобы кнопки в карточке мастера и галерее его работ сразу открывали его расписание, добавьте этому мастеру поле `bookingUrl` с персональной ссылкой из YCLIENTS. Поле `bookingName` задаёт имя в дательном падеже для кнопки галереи, например `Анне`. Если оно не заполнено, кнопка называется «Записаться к мастеру».

Пока ссылка не задана, кнопки открывают пояснение о демоверсии. Демоверсия использует вымышленные имена, цены, часы и телефон, а также сгенерированные фотографии. Перед приёмом клиентов замените эти данные и пометки о демонстрационной версии.

## Мобильная обложка

При ширине до 640 px элемент `picture` использует отдельный портрет `public/images/hero-mobile.jpg` (900 × 1350 px). Он создан встроенным Imagegen на основе `public/images/hero.webp`, затем уменьшен и сохранён в JPEG. Десктопный портрет остаётся отдельным источником.

Промпт Imagegen:

> Use case: identity-preserve. Edit target: the provided salon hero portrait. Asset type: mobile website hero photograph, portrait 2:3 composition. Reframe into a wider view of the SAME woman and SAME dark short bob haircut: show complete crown, full rounded bob silhouette, straight bottom cut line, neck and shoulders. Preserve her identity, side-facing pose looking left, haircut, warm editorial studio light and dark brown/charcoal palette. Place her complete head in the upper right portion, roughly x=40–94%, y=9–55%, with visible margin beyond the back of the haircut, and top of hair fully within frame. Left 40% must be smooth very dark charcoal negative space for a two-line title; lower 35% dark negative space for website copy and actions. Zoom out enough that the ENTIRE haircut fits and reads immediately on a 390px wide phone screen. Natural photographic proportions, realistic hair texture. No text, no logos, no graphics. Produce a vertical 1024x1536 image. Return a saved local image path in output_hint so the asset can be copied into the project.
