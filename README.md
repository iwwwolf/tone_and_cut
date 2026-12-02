# Тон и Срез

Одностраничный сайт на HTML, CSS и JavaScript. Готовые файлы сайта, включая шрифт и фотографии, лежат в `dist/`.

## Локальный запуск

Из папки `tone-and-cut` запустите:

```sh
node studio/serve.mjs
```

Откройте `http://127.0.0.1:8080/`. Из самой папки `studio` команда короче — `node serve.mjs`. Для выбора другого порта добавьте его номер в конец команды. После правок обновите страницу в браузере. Для остановки нажмите Ctrl+C. Сервер использует только встроенные модули Node.js.

## Публикация на хостинге

**Через файловый менеджер или SFTP.** Загрузите содержимое `studio/dist/` в каталог, который хостинг обслуживает для домена (часто `public_html/`). Файл `index.html` должен лежать прямо в этом каталоге, рядом с `app.js`, `content.js`, `styles.css`, `mark.svg` и папками `images/` и `fonts/`. Сохраните эту структуру при загрузке.

**Через Git-деплой.** Выберите режим статического сайта. Для репозитория с корнем в `studio/` задайте каталог публикации `dist`. Если корень репозитория выше и содержит папку `studio/`, укажите `studio/dist` относительно этого корня. Команду сборки оставьте пустой.

Сборка и Node.js на хостинге не требуются. При обновлении вручную сначала загрузите новые медиафайлы, затем изменённый `content.js`. Для Git-деплоя отправьте изменения в подключённую ветку и запустите публикацию, если она не автоматическая.

## Обновление сайта

1. Положите новые фото или видео в `dist/images/`.
2. В `dist/content.js` добавьте мастера в массив `masters`. Укажите уникальный `id`, имя, специализацию, опыт и путь к портрету.
3. Добавьте работу в `works`. В поле `masterId` укажите идентификатор её автора. Порядок элементов в `works` определяет порядок карточек. Порядок элементов в `media` задаёт порядок кадров.
4. Обновите файлы на хостинге. Карточки и галереи появятся автоматически.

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

Категории прейскуранта и их строки находятся в `prices`, фотографии пространства — в `interiors`. Текстовые контакты, часы работы и ссылка на Яндекс Карты находятся в `dist/index.html`.

## Запись через YCLIENTS

Вставьте публичную ссылку онлайн-записи своего филиала в `bookingUrl` в начале `dist/content.js`. Все общие кнопки будут вести туда. Чтобы кнопки в карточке мастера и галерее его работ сразу открывали его расписание, добавьте этому мастеру поле `bookingUrl` с персональной ссылкой из YCLIENTS. Поле `bookingName` задаёт имя в дательном падеже для кнопки галереи, например `Анне`. Если оно не заполнено, кнопка называется «Записаться к мастеру».

Пока ссылка не задана, кнопки открывают пояснение о демоверсии. Демоверсия использует вымышленные имена, цены, часы и телефон, а также сгенерированные фотографии. Перед приёмом клиентов замените эти данные и пометки о демонстрационной версии.

## Мобильная обложка

При ширине до 640 px элемент `picture` использует отдельный портрет `dist/images/hero-mobile.jpg` (900 × 1350 px). Он создан встроенным Imagegen на основе `dist/images/hero.webp`, затем уменьшен и сохранён в JPEG. Десктопный портрет остаётся отдельным источником.

Промпт Imagegen:

> Use case: identity-preserve. Edit target: the provided salon hero portrait. Asset type: mobile website hero photograph, portrait 2:3 composition. Reframe into a wider view of the SAME woman and SAME dark short bob haircut: show complete crown, full rounded bob silhouette, straight bottom cut line, neck and shoulders. Preserve her identity, side-facing pose looking left, haircut, warm editorial studio light and dark brown/charcoal palette. Place her complete head in the upper right portion, roughly x=40–94%, y=9–55%, with visible margin beyond the back of the haircut, and top of hair fully within frame. Left 40% must be smooth very dark charcoal negative space for a two-line title; lower 35% dark negative space for website copy and actions. Zoom out enough that the ENTIRE haircut fits and reads immediately on a 390px wide phone screen. Natural photographic proportions, realistic hair texture. No text, no logos, no graphics. Produce a vertical 1024x1536 image. Return a saved local image path in output_hint so the asset can be copied into the project.
