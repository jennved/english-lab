# English Lab

Интерактивный прототип для изучения английского языка. Откройте [frontend/index.html](frontend/index.html) в браузере. Сначала распакуйте архив целиком. Сохраните расположение папок рядом с index.html. Для просмотра не нужны сервер и сборка.

Начните с разбора предложения в каталоге грамматики. Нажмите She и замените на They. Сравните reads и read, затем ответьте на вопрос о дополнении.

## Условные предложения

В [обзоре](https://jennved.github.io/english-lab/#conditionals) выберите «План на сегодня» и «Вчера». Сравните глаголы в обеих частях фразы. Переключите порядок частей и обратите внимание на запятую. В таблице подсвечивается подходящая строка. Название типа ведёт к статье.

[Сравнение на компьютере](docs/screenshots/conditionals.png) · [Обзор на телефоне](docs/screenshots/conditional-mobile.png) · [In case и if](docs/screenshots/conditional-comparison.png) · [12 заданий](https://jennved.github.io/english-lab/#conditionalPractice)

## Статьи с самопроверкой

[Would rather](https://jennved.github.io/english-lab/#wouldRather) · [Had better](https://jennved.github.io/english-lab/#hadBetter) · [Be supposed to](https://jennved.github.io/english-lab/#supposedTo) · [Have to и must](https://jennved.github.io/english-lab/#haveTo) · [Make, let, allow](https://jennved.github.io/english-lab/#makeLet) · [So и such](https://jennved.github.io/english-lab/#soSuch) · [I wish и if only](https://jennved.github.io/english-lab/#wishIfOnly)

Правило, примеры и пояснения можно прочитать по порядку. В конце каждого урока есть короткий вопрос. В [общей практике](https://jennved.github.io/english-lab/#expressionPractice) все семь конструкций встречаются в новых ситуациях.

[Таблица на компьютере](docs/screenshots/wish.png) · [Та же таблица на телефоне](docs/screenshots/wish-mobile.png) · [Схема на телефоне](docs/screenshots/would-rather-mobile.png) · [Вопрос с do и does](docs/screenshots/do-does.png)

## Конструкции, прилагательные и наречия

[Как различать used to, be used to и get used to](https://jennved.github.io/english-lab/#usedTo) · [Практика с used to и get](https://jennved.github.io/english-lab/#constructionPractice) · [Сравнение трёх учебных сайтов](docs/research/teaching.md)

Снимки уроков · [Used to](docs/screenshots/used-to.png) · [Ремонт телефона](docs/screenshots/get-done-mobile.png) · [Степени сравнения](docs/screenshots/adjective-comparison.png) · [Hard и hardly](docs/screenshots/adverbs.png)

## Базовый порядок слов

[Урок на компьютере](docs/screenshots/word-order.png) · [Урок на телефоне](docs/screenshots/word-order-mobile.png)

В каталоге откройте «Основы» → «Базовый порядок слов». Поменяйте имена местами и сравните смысл предложений. В трёх заданиях проверяется нейтральный порядок слов и соответствие переводу.

Источник правила — [Cambridge English Grammar Today, Clauses](https://dictionary.cambridge.org/grammar/british-grammar/clauses). Примеры и переводы составлены для проекта. Проверка перестановок запускается командой `python tests/order.py`.

## Интерфейс

![Каталог грамматики на компьютере](docs/screenshots/grammar.png)

[Открыть методичку Present Simple на весь экран](docs/screenshots/tenses.png)

| Разбор предложения | Вопрос с can |
| --- | --- |
| <img src="docs/screenshots/sentence.png" width="290" alt="Изменение подлежащего и формы глагола"> | <img src="docs/screenshots/lesson.png" width="290" alt="Проверка ответа в светлой теме"> |

Обновить снимки после изменений интерфейса можно командой `python tests/screenshots.py`. Используются те же зависимости, что для проверок.

## GitHub Pages

Для публикации соберите `python scripts/build.py dist/index.html` и перенесите полученный index.html в корень gh-pages. Исходные модули остаются в frontend/. Для публикации выберите в [настройках Pages](https://github.com/jennved/english-lab/settings/pages) пункт Deploy from a branch, ветку gh-pages и папку / (root). После включения Pages ожидаемый адрес — https://jennved.github.io/english-lab/. Изменения в main нужно переносить в ветку публикации отдельно.

## Состояние проекта

Первый прототип хранит учебные данные, стили и логику в одном HTML-файле для просмотра без сборки. Словарь работает на локальных примерах. Тема и закладки сохраняются в браузере, если доступно локальное хранилище. Сервер и синхронизация пока не реализованы. Учебный материал находится на этапе проверки.

[Карта навигации](docs/architecture/navigation.md) описывает основные сценарии и планы проверки с учениками.

## Где вносить изменения

Исходный [прототип](prototypes/sidebar.html) сохранён как образец версии v0.1.0. Рабочая версия находится в frontend.

| Что изменить | Файл внутри frontend |
| --- | --- |
| Цвета тем и оформление | styles/theme.css и styles/layout.css |
| Базовые методички и общие функции | data/guides.js, data/guide-format.js |
| Уроки по разделам | data/nouns.js, data/constructions.js, data/expressions.js, data/conditionals.js, data/adjectives.js, data/adverbs.js |
| Сравнительные таблицы и схемы | data/guide-visuals.js |
| Оформление статей | styles/study.css |
| Наборы заданий | data/drills.js |
| Содержание 12 времён и формы глаголов | data/tenses.js |
| Группы и адреса страниц | data/navigation.js |
| Согласование глаголов | js/grammar.js |
| Показ уроков и проверку ответа | js/lessons.js |
| Открытие страницы по адресу | js/app.js |

[Как добавить методичку](docs/architecture/guides.md) · [Личные местоимения](docs/screenshots/pronouns.png) · [Притяжательные формы на телефоне](docs/screenshots/pronouns-mobile.png)

Скрипты подключены в порядке зависимостей в index.html и пока пользуются общими переменными. Так приложение открывается локально без установки Node.js. Часть пояснений и шаблонов ещё находится внутри функций отображения.

## Проверки

Команда `python tests/smoke.py` проверяет изменение предложения, сохранение настроек, словарь, переход к времени и ответ на задание. Обе проверки запускайте из корня проекта.

В Linux с Python, установленным пакетом playwright и Chromium по пути /usr/bin/chromium выполните `python tests/contrast.py`. Тест сравнивает вычисленные цвета текста и ближайшего непрозрачного фона в Chromium при ширине 375 и 1440 пикселей. Порог составляет 4,5 к 1. Проверка не покрывает все состояния и браузеры.

[Возвратные местоимения](docs/screenshots/reflexive.png) · [Залог на телефоне](docs/screenshots/voice-mobile.png)

## Существительные и артикли

[Множественное число](docs/screenshots/noun-number.png) · [Примеры с переводом](docs/screenshots/countability.png) · [Артикли на телефоне](docs/screenshots/article-mobile.png) · [Практика](docs/screenshots/noun-practice.png)

Для проверки переключения контекста, результатов заданий и повторения ошибок выполните `python tests/noun_lessons.py`.
