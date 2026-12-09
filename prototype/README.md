# Абитуриенты B&D — HTML-прототип

## Запуск

В корне проекта выполните:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Откройте [прототип](http://127.0.0.1:8765/prototype/#/user/auth) или [styleguide](http://127.0.0.1:8765/prototype/#/styleguide). При запуске сервера внутри `prototype/` уберите `/prototype/` из адреса. Для HTTPS разместите содержимое папки на статическом хостинге, в том числе в подпапке. Все пути к модулям, стилям и данным относительные. Сборка и rewrite-правила не нужны.

## Сквозная проверка

1. Пользователь вводит тестовый email и принимает условное согласие. Код email — `246810`, код телефона — `135790`. Письма и SMS не отправляются.
2. Пользователь заполняет или пропускает профиль, открывает День открытых дверей и подтверждает запись в заглушке внешней формы.
3. Переключитесь на сотрудника, найдите тестовый email и откройте «События». Симуляция завершения делает доступной отметку посещения.
4. Вернитесь в историю пользователя. Проверьте, что посещение подтверждено. В карточке сотрудника отдельно доступны информация, выделение и заметки.
5. В чате отправьте вопрос. Ответы двух сотрудников появятся в переписке и уведомлениях. Кнопка симуляции проверяет сохранение текста при сбое.

Новости и центр уведомлений — сценарии для согласования, см. [REQUIREMENTS.md](REQUIREMENTS.md). Администратор может переключать таблицу и карточки учётных записей, создавать роли, редактировать права и назначать роли сотрудникам. CRM и внешние системы работают через локальные сценарии или остаются вне первого среза. Данные и замечания сохраняются в localStorage текущего браузера. Используйте вымышленные значения.

## Deep links и ревью

- `#/user/auth?step=code&notes=on` — код с аннотациями.
- `#/user/history?preview=on&state=empty&notes=on` — пустая история.
- `#/staff/profiles?fixture=many` — 1 008 профилей с пагинацией.
- `#/staff/person/p-001?tab=events&access=read` — события с правом чтения.
- `#/staff/person/p-001?tab=comments&fixture=many&review=on` — заметки в режиме ревью.
- `#/staff/person/p-001?tab=highlight&state=default&review=FB-001` — формат ссылки на локальный или импортированный комментарий. Конкретный адрес выдаёт панель «Комментарии».

`state=empty|loading|error|forbidden` задаёт состояние напрямую. `fixture=zero|one|many` меняет данные на ключевых экранах, `access=read|attendance|highlight|notes|none` меняет разрешения сотрудника, `preview=on` открывает представление с моками без локального входа. Для комментария к результату ввода или записи сначала воспроизведите эти данные в новом браузере. Сам комментарий можно перенести экспортом JSON.

Клавиша `R` переключает ревью. Клик по элементу открывает редактор, Alt+клик выбирает ближайший родительский `data-ui`, Esc закрывает редактор или завершает ревью. `notes=on` можно оставить включённым одновременно. Панель «Вопросы» доступна в шапке после включения требований. Повторяющиеся строки имеют общий ID шаблона, экземпляр сохраняется в комментарии через `data-record`.

## Дизайн и зависимости

Цвета и компоненты ориентированы на **Carbon v11 White**. DLL, npm и сетевые обращения во время работы отсутствуют. Закреплённые CDN-файлы Carbon и IBM Plex не удалось получить в этой среде, поэтому сторонние URL не включены в import map. `@core/` и `@screens/` — локальные алиасы.

Заменены локальной реализацией: UI Shell, кнопки, текстовые поля, select, checkbox, уведомления, вкладки, состояния загрузки, таблица с пагинацией и редактор комментариев на нативном `dialog`. IBM Plex используется при наличии установленного шрифта, резервный шрифт — Segoe UI. Styleguide отражает именно подключённые локальные компоненты. Токены в `css/tokens.css`. Слои ревью и требований используют отдельные цвета.

## Реестр data-ui

Вспомогательные подписи и ошибки текстовых полей используют суффиксы `.label` и `.error`. ID нижнего регистра стабильны. В этой версии переименований нет.

<details><summary>Вход и регистрация</summary>

| data-ui | Назначение |
| --- | --- |
| `auth.code.back` | возврат |
| `auth.code.example` | Код и отправка моделируются |
| `auth.code.form` | форма действия |
| `auth.code.submit` | подтверждение формы |
| `auth.code.value` | Проверка кода подтверждения |
| `auth.code.value.error` | сообщение об ошибке |
| `auth.code.value.label` | подпись поля |
| `auth.entry.card` | контейнер раздела |
| `auth.entry.consent` | Согласие при создании профиля |
| `auth.entry.consent.error` | сообщение об ошибке |
| `auth.entry.consent.label` | подпись поля |
| `auth.entry.email` | Регистрация начинается с email |
| `auth.entry.email.error` | сообщение об ошибке |
| `auth.entry.email.label` | подпись поля |
| `auth.entry.form` | форма действия |
| `auth.entry.submit` | подтверждение формы |
| `auth.page.title` | заголовок |
| `auth.state.empty` | пустое состояние |
| `auth.state.error` | сообщение об ошибке |
| `auth.state.forbidden` | отказ доступа |
| `auth.state.loading` | загрузка |
| `auth.state.login` | переход к входу |
| `auth.state.retry` | повтор загрузки |

</details>

<details><summary>Профиль</summary>

| data-ui | Назначение |
| --- | --- |
| `profile.details.birth` | Дата рождения необязательна |
| `profile.details.birth.error` | сообщение об ошибке |
| `profile.details.birth.label` | подпись поля |
| `profile.details.card` | контейнер раздела |
| `profile.details.email` | details → email |
| `profile.details.form` | форма действия |
| `profile.details.name` | ФИО заполняется после регистрации |
| `profile.details.name.error` | сообщение об ошибке |
| `profile.details.name.label` | подпись поля |
| `profile.details.prompt` | details → prompt |
| `profile.details.save` | сохранение |
| `profile.details.skip` | Пропустить заполнение профиля |
| `profile.page.title` | заголовок |
| `profile.phone.card` | контейнер раздела |
| `profile.phone.code` | phone → code |
| `profile.phone.code.error` | сообщение об ошибке |
| `profile.phone.code.label` | подпись поля |
| `profile.phone.confirm` | phone → confirm |
| `profile.phone.example` | phone → example |
| `profile.phone.form` | форма действия |
| `profile.phone.number` | Телефон подтверждается отдельно |
| `profile.phone.number.error` | сообщение об ошибке |
| `profile.phone.number.label` | подпись поля |
| `profile.phone.verified` | phone → verified |
| `profile.state.empty` | пустое состояние |
| `profile.state.error` | сообщение об ошибке |
| `profile.state.forbidden` | отказ доступа |
| `profile.state.loading` | загрузка |
| `profile.state.login` | переход к входу |
| `profile.state.retry` | повтор загрузки |

</details>

<details><summary>Мероприятия</summary>

| data-ui | Назначение |
| --- | --- |
| `events.form.back` | возврат |
| `events.form.confirm` | Возврат подтверждённой записи |
| `events.form.stub` | form → stub |
| `events.item.card` | контейнер раздела |
| `events.item.date` | item → date |
| `events.item.description` | описание |
| `events.item.history` | item → history |
| `events.item.name` | имя или название |
| `events.item.open` | Переход к внешней форме |
| `events.item.source` | источник сведений |
| `events.item.status` | состояние |
| `events.page.title` | заголовок |
| `events.state.empty` | пустое состояние |
| `events.state.error` | сообщение об ошибке |
| `events.state.forbidden` | отказ доступа |
| `events.state.loading` | загрузка |
| `events.state.login` | переход к входу |
| `events.state.retry` | повтор загрузки |

</details>

<details><summary>История активности</summary>

| data-ui | Назначение |
| --- | --- |
| `history.events.browse` | events → browse |
| `history.events.card` | контейнер раздела |
| `history.events.list` | История показывает связанные события |
| `history.events.row` | шаблон записи |
| `history.events.status` | Завершение и посещение — разные факты |
| `history.page.title` | заголовок |
| `history.state.empty` | пустое состояние |
| `history.state.error` | сообщение об ошибке |
| `history.state.forbidden` | отказ доступа |
| `history.state.loading` | загрузка |
| `history.state.login` | переход к входу |
| `history.state.retry` | повтор загрузки |

</details>

<details><summary>Поиск профилей</summary>

| data-ui | Назначение |
| --- | --- |
| `profiles.columns.email` | columns → email |
| `profiles.columns.id` | columns → id |
| `profiles.columns.name` | имя или название |
| `profiles.columns.phone` | columns → phone |
| `profiles.page.title` | заголовок |
| `profiles.results.card` | контейнер раздела |
| `profiles.results.count` | число результатов |
| `profiles.results.email` | results → email |
| `profiles.results.id` | results → id |
| `profiles.results.name` | имя или название |
| `profiles.results.next` | results → next |
| `profiles.results.open` | Открытие профиля с проверкой права |
| `profiles.results.page` | results → page |
| `profiles.results.pagination` | Навигация по большому результату |
| `profiles.results.phone` | results → phone |
| `profiles.results.previous` | results → previous |
| `profiles.results.row` | шаблон записи |
| `profiles.results.table` | results → table |
| `profiles.results.wrap` | results → wrap |
| `profiles.search.form` | форма действия |
| `profiles.search.query` | Поиск по разрешённым критериям |
| `profiles.search.query.error` | сообщение об ошибке |
| `profiles.search.query.label` | подпись поля |
| `profiles.search.submit` | подтверждение формы |
| `profiles.state.empty` | пустое состояние |
| `profiles.state.error` | сообщение об ошибке |
| `profiles.state.forbidden` | отказ доступа |
| `profiles.state.loading` | загрузка |
| `profiles.state.retry` | повтор загрузки |

</details>

<details><summary>Карточка сотрудника</summary>

| data-ui | Назначение |
| --- | --- |
| `person.comments.author` | У каждой заметки отображается автор |
| `person.comments.card` | контейнер раздела |
| `person.comments.edit` | Исправление собственной заметки |
| `person.comments.empty` | пустое состояние |
| `person.comments.error` | сообщение об ошибке |
| `person.comments.form` | форма действия |
| `person.comments.input` | comments → input |
| `person.comments.label` | подпись поля |
| `person.comments.list` | список |
| `person.comments.readonly` | режим чтения |
| `person.comments.row` | шаблон записи |
| `person.comments.save` | Создание заметки с автором |
| `person.comments.text` | comments → text |
| `person.details.birth` | details → birth |
| `person.details.card` | Сотрудник видит разрешённые поля |
| `person.details.email` | details → email |
| `person.details.id` | details → id |
| `person.details.missing` | details → missing |
| `person.details.name` | имя или название |
| `person.details.phone` | details → phone |
| `person.events.attend` | Посещение после завершения |
| `person.events.card` | контейнер раздела |
| `person.events.empty` | пустое состояние |
| `person.events.name` | имя или название |
| `person.events.readonly` | режим чтения |
| `person.events.simulate` | Смоделировать завершение мероприятия |
| `person.events.source` | Активность показывает источник |
| `person.events.status` | состояние |
| `person.highlight.card` | контейнер раздела |
| `person.highlight.color` | Список цветов требует согласования |
| `person.highlight.current` | highlight → current |
| `person.highlight.form` | форма действия |
| `person.highlight.label` | подпись поля |
| `person.highlight.readonly` | режим чтения |
| `person.highlight.save` | Изменение цвета по отдельному праву |
| `person.nav.back` | возврат |
| `person.nav.comments` | заметки или список комментариев |
| `person.nav.events` | nav → events |
| `person.nav.highlight` | nav → highlight |
| `person.nav.info` | nav → info |
| `person.nav.tabs` | nav → tabs |
| `person.page.description` | описание |
| `person.page.title` | заголовок |
| `person.state.empty` | пустое состояние |
| `person.state.error` | сообщение об ошибке |
| `person.state.forbidden` | отказ доступа |
| `person.state.loading` | загрузка |
| `person.state.retry` | повтор загрузки |

</details>

<details><summary>Чат</summary>

| data-ui | Назначение |
| --- | --- |
| `chat.compose.error` | сообщение об ошибке |
| `chat.compose.failure` | compose → failure |
| `chat.compose.form` | форма действия |
| `chat.compose.label` | подпись поля |
| `chat.compose.send` | Сообщение отправляется в канал поддержки |
| `chat.compose.simulate` | Сбой отправки в прототипе |
| `chat.compose.text` | compose → text |
| `chat.page.description` | описание |
| `chat.page.title` | заголовок |
| `chat.state.empty` | пустое состояние |
| `chat.state.error` | сообщение об ошибке |
| `chat.state.forbidden` | отказ доступа |
| `chat.state.loading` | загрузка |
| `chat.state.login` | переход к входу |
| `chat.state.retry` | повтор загрузки |
| `chat.thread.card` | контейнер раздела |
| `chat.thread.empty` | пустое состояние |
| `chat.thread.list` | список |
| `chat.thread.message` | Несколько сотрудников в одном канале |

</details>

<details><summary>Уведомления</summary>

| data-ui | Назначение |
| --- | --- |
| `notifications.inbox.card` | контейнер раздела |
| `notifications.inbox.list` | список |
| `notifications.inbox.open` | Уведомление ведёт к ответу поддержки |
| `notifications.inbox.row` | шаблон записи |
| `notifications.inbox.status` | Общий список и статус прочтения |
| `notifications.page.title` | заголовок |
| `notifications.state.empty` | пустое состояние |
| `notifications.state.error` | сообщение об ошибке |
| `notifications.state.forbidden` | отказ доступа |
| `notifications.state.loading` | загрузка |
| `notifications.state.login` | переход к входу |
| `notifications.state.retry` | повтор загрузки |

</details>

<details><summary>Новости</summary>

| data-ui | Назначение |
| --- | --- |
| `news.article.back` | возврат |
| `news.article.card` | контейнер раздела |
| `news.article.date` | article → date |
| `news.article.events` | article → events |
| `news.article.missing` | article → missing |
| `news.article.text` | Состав отдельной новости |
| `news.article.title` | заголовок |
| `news.list.card` | контейнер раздела |
| `news.list.items` | список материалов |
| `news.list.open` | Нужна ли новостная лента в кабинете |
| `news.list.row` | шаблон записи |
| `news.page.title` | заголовок |
| `news.state.empty` | пустое состояние |
| `news.state.error` | сообщение об ошибке |
| `news.state.forbidden` | отказ доступа |
| `news.state.loading` | загрузка |
| `news.state.login` | переход к входу |
| `news.state.retry` | повтор загрузки |

</details>

<details><summary>Управление доступом</summary>

| data-ui | Назначение |
| --- | --- |
| `access.page.title` | заголовок |
| `access.state.empty` | пустое состояние |
| `access.state.error` | сообщение об ошибке |
| `access.state.forbidden` | отказ доступа |
| `access.state.loading` | загрузка |
| `access.state.retry` | повтор загрузки |
| `access.stub.card` | контейнер раздела |
| `access.stub.scope` | Контейнер управления доступом, сохранённый для ссылок ревью |

</details>

<details><summary>Styleguide</summary>

| data-ui | Назначение |
| --- | --- |
| `styleguide.controls.buttons` | controls → buttons |
| `styleguide.controls.disabled` | controls → disabled |
| `styleguide.controls.fields` | controls → fields |
| `styleguide.controls.link` | controls → link |
| `styleguide.controls.primary` | controls → primary |
| `styleguide.controls.secondary` | controls → secondary |
| `styleguide.fields.check` | fields → check |
| `styleguide.fields.email` | fields → email |
| `styleguide.fields.email.error` | сообщение об ошибке |
| `styleguide.fields.email.label` | подпись поля |
| `styleguide.fields.empty` | пустое состояние |
| `styleguide.fields.empty.error` | сообщение об ошибке |
| `styleguide.fields.empty.label` | подпись поля |
| `styleguide.fields.invalid` | fields → invalid |
| `styleguide.fields.select` | fields → select |
| `styleguide.layout.active` | layout → active |
| `styleguide.layout.examples` | layout → examples |
| `styleguide.layout.inactive` | layout → inactive |
| `styleguide.layout.table` | layout → table |
| `styleguide.layout.tabs` | layout → tabs |
| `styleguide.page.description` | описание |
| `styleguide.page.title` | заголовок |
| `styleguide.states.card` | контейнер раздела |
| `styleguide.states.empty` | пустое состояние |
| `styleguide.states.error` | сообщение об ошибке |
| `styleguide.states.info` | states → info |
| `styleguide.states.loading` | загрузка |
| `styleguide.states.success` | states → success |
| `styleguide.states.tag` | states → tag |
| `styleguide.tokens.palette` | tokens → palette |
| `styleguide.tokens.swatch` | tokens → swatch |

</details>

<details><summary>Оболочка и настройки</summary>

| data-ui | Назначение |
| --- | --- |
| `shell.data.error` | сообщение об ошибке |
| `shell.dev.access` | сценарий управления доступом |
| `shell.dev.fixture` | набор граничных данных |
| `shell.dev.panel` | dev → panel |
| `shell.dev.reset-data` | dev → reset-data |
| `shell.dev.reset-view` | dev → reset-view |
| `shell.dev.state` | переключатель состояния |
| `shell.dev.styleguide` | dev → styleguide |
| `shell.header.skip` | header → skip |
| `shell.nav.access` | сценарий управления доступом |
| `shell.nav.auth` | nav → auth |
| `shell.nav.chat` | nav → chat |
| `shell.nav.events` | nav → events |
| `shell.nav.history` | nav → history |
| `shell.nav.news` | nav → news |
| `shell.nav.notifications` | nav → notifications |
| `shell.nav.person` | nav → person |
| `shell.nav.profile` | nav → profile |
| `shell.nav.profiles` | nav → profiles |
| `shell.page.title` | заголовок |
| `shell.preview.notice` | preview → notice |
| `shell.tools.comments` | заметки или список комментариев |
| `shell.tools.notes` | tools → notes |
| `shell.tools.questions` | tools → questions |
| `shell.tools.review` | tools → review |
| `shell.tools.role` | выбор роли |

</details>

<details><summary>Панель требований</summary>

| data-ui | Назначение |
| --- | --- |
| `panel.markers.feedback` | markers → feedback |
| `panel.markers.requirement` | markers → requirement |
| `panel.notes.questions` | notes → questions |
| `panel.notes.requirements` | notes → requirements |
| `panel.shell.close` | shell → close |
| `panel.shell.title` | заголовок |

</details>

<details><summary>Редактор и список комментариев</summary>

| data-ui | Назначение |
| --- | --- |
| `feedback.editor.author` | editor → author |
| `feedback.editor.author.error` | сообщение об ошибке |
| `feedback.editor.author.label` | подпись поля |
| `feedback.editor.cancel` | editor → cancel |
| `feedback.editor.comment` | editor → comment |
| `feedback.editor.comment.label` | подпись поля |
| `feedback.editor.error` | сообщение об ошибке |
| `feedback.editor.form` | форма действия |
| `feedback.editor.priority` | editor → priority |
| `feedback.editor.priority.label` | подпись поля |
| `feedback.editor.save` | сохранение |
| `feedback.editor.type` | editor → type |
| `feedback.editor.type.label` | подпись поля |
| `feedback.list.clear` | list → clear |
| `feedback.list.empty` | пустое состояние |
| `feedback.list.file` | list → file |
| `feedback.list.import` | list → import |
| `feedback.list.item` | list → item |
| `feedback.list.json` | list → json |
| `feedback.list.jump` | ссылка на замечание |
| `feedback.list.markdown` | list → markdown |
| `feedback.list.role` | выбор роли |
| `feedback.list.role.label` | подпись поля |
| `feedback.list.screen` | list → screen |
| `feedback.list.screen.label` | подпись поля |
| `feedback.list.status` | состояние |
| `feedback.list.type` | list → type |
| `feedback.list.type.label` | подпись поля |

</details>

### Элементы, добавленные по FB-002 и FB-003

| data-ui | Назначение |
| --- | --- |
| `profiles.columns.admission` | Заголовок колонки ID системы приёма |
| `profiles.results.admission` | Связанные ID системы приёма |
| `profiles.columns.birth` | Заголовок колонки даты рождения |
| `profiles.results.birth` | Дата рождения в строке |
| `profiles.colors.menu` | Меню цветовой пометки строки |
| `profiles.colors.none` | Выбор цветовой пометки: none |
| `profiles.colors.red` | Выбор цветовой пометки: red |
| `profiles.colors.yellow` | Выбор цветовой пометки: yellow |
| `profiles.colors.green` | Выбор цветовой пометки: green |
| `person.overview.layout` | Двухколоночное представление карточки |
| `person.timeline.card` | Блок истории событий |
| `person.timeline.label` | Подпись поиска |
| `person.timeline.query` | Быстрый фильтр истории |
| `person.timeline.results` | Результаты фильтра |
| `person.timeline.empty` | Пустая история или результат поиска |
| `person.timeline.list` | Хронологический список |
| `person.timeline.row` | Шаблон события |
| `person.timeline.date` | Дата события |
| `person.timeline.name` | Название события |
| `person.timeline.status` | Статус события |
| `person.timeline.source` | Источник события |

Правый клик по строке или Shift+F10 на её ссылке открывает выбор цвета в обычном режиме. В режиме ревью выбор цвета отключён. В карточке быстрый фильтр сохраняется в параметре `history-q`.


### Администрирование RBAC

Маршруты: `#/admin/access?view=cards`, `#/admin/access?tab=roles`, `#/admin/access?tab=roles&edit=new`. Начальные роли, каталог прав и сотрудники заданы в `data/rbac.json`. Изменения хранятся в localStorage. Доступ к профилям проверяется по ссылке из назначения роли.

| data-ui | Назначение |
| --- | --- |
| `access.accounts.card` | accounts → card |
| `access.accounts.cards` | accounts → cards |
| `access.accounts.count` | accounts → count |
| `access.accounts.email` | accounts → email |
| `access.accounts.employee` | accounts → employee |
| `access.accounts.grid` | accounts → grid |
| `access.accounts.list` | accounts → list |
| `access.accounts.noresults` | accounts → noresults |
| `access.accounts.open` | accounts → open |
| `access.accounts.operation` | accounts → operation |
| `access.accounts.query` | accounts → query |
| `access.accounts.query.error` | accounts → query → error |
| `access.accounts.query.label` | accounts → query → label |
| `access.accounts.roles` | accounts → roles |
| `access.accounts.row` | accounts → row |
| `access.accounts.search` | accounts → search |
| `access.accounts.searchform` | accounts → searchform |
| `access.accounts.table` | accounts → table |
| `access.accounts.tabledata` | accounts → tabledata |
| `access.accounts.views` | accounts → views |
| `access.assignment.cancel` | assignment → cancel |
| `access.assignment.card` | assignment → card |
| `access.assignment.effective` | assignment → effective |
| `access.assignment.email` | assignment → email |
| `access.assignment.form` | assignment → form |
| `access.assignment.list` | assignment → list |
| `access.assignment.option` | assignment → option |
| `access.assignment.permission` | assignment → permission |
| `access.assignment.preview` | assignment → preview |
| `access.assignment.role` | assignment → role |
| `access.assignment.save` | assignment → save |
| `access.editor.cancel` | editor → cancel |
| `access.editor.card` | editor → card |
| `access.editor.form` | editor → form |
| `access.editor.group` | editor → group |
| `access.editor.name` | editor → name |
| `access.editor.name.error` | editor → name → error |
| `access.editor.name.label` | editor → name → label |
| `access.editor.option` | editor → option |
| `access.editor.permission` | editor → permission |
| `access.editor.save` | editor → save |
| `access.feedback.missing` | feedback → missing |
| `access.feedback.saved` | feedback → saved |
| `access.nav.accounts` | nav → accounts |
| `access.nav.roles` | nav → roles |
| `access.nav.tabs` | nav → tabs |
| `access.roles.create` | roles → create |
| `access.roles.items` | roles → items |
| `access.roles.list` | roles → list |
| `access.roles.open` | roles → open |
| `access.roles.row` | roles → row |
| `access.stub.card` | stub → card |
| `access.stub.scope` | stub → scope |
