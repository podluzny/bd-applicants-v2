---
id: DOC-TASKS
status: draft
version: '0.1'
depends_on: [DOC-BL, DOC-ACCEPTANCE]
traces_to: [SPEC-AUTH-002, SPEC-AUTH-003, SPEC-AUTH-004, SPEC-AUTH-001, SPEC-PROF-001, SPEC-EVT-001, SPEC-EVT-002, SPEC-EVT-003, SPEC-EVT-004, SPEC-STAFF-001, SPEC-STAFF-002, SPEC-STAFF-003, SPEC-STAFF-004, SPEC-CHAT-001, SPEC-CRM-001, SPEC-CRM-002, SPEC-ADM-001, SPEC-ADM-002, SPEC-ADM-003, SPEC-ADM-004, SPEC-ADM-005, SPEC-API-001, SPEC-AUTH-005]
owner:
updated: 2026-12-09
---

# Начальный реестр задач

G4 согласован для MVP. Для заблокированных задач перечислены оставшиеся условия. Колонка зависимостей задаёт порядок в рамках принятой архитектуры. Статус будущего API относится к будущему этапу.

| ID | Действие | Тип | SPEC | AC | Блок | Зависит от | Статус | Блокирует |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T-023 | Применить права матрицы к серверным операциям | security | SPEC-AUTH-005 | AC-SPEC-AUTH-005.5, AC-SPEC-AUTH-005.6, AC-SPEC-AUTH-005.7, AC-SPEC-AUTH-005.8, AC-SPEC-AUTH-005.9, AC-SPEC-AUTH-005.10, AC-SPEC-AUTH-005.11, AC-SPEC-AUTH-005.12, AC-SPEC-AUTH-005.13, AC-SPEC-AUTH-005.14, AC-SPEC-AUTH-005.15, AC-SPEC-AUTH-005.16, AC-SPEC-AUTH-005.17, AC-SPEC-AUTH-005.18, AC-SPEC-AUTH-005.19, AC-SPEC-AUTH-005.20, AC-SPEC-AUTH-005.21, AC-SPEC-AUTH-005.22, AC-SPEC-AUTH-005.23, AC-SPEC-AUTH-005.24, AC-SPEC-AUTH-005.25, AC-SPEC-AUTH-005.26 | BL-01 | T-025 | blocked | Назначения прав и интеграционные проверки по OQ-002, OQ-005, OQ-008, OQ-009, OQ-011 |
| T-001 | Войти в кабинет и восстановить доступ к существующему профилю | implementation | SPEC-AUTH-002 | AC-SPEC-AUTH-002.1, AC-SPEC-AUTH-002.2 | BL-01 | T-023 | blocked | OQ-005 |
| T-002 | Разрешить уполномоченному менеджеру помочь с восстановлением доступа | implementation | SPEC-AUTH-003 | AC-SPEC-AUTH-003.1, AC-SPEC-AUTH-003.2 | BL-01 | T-001, T-023 | blocked | OQ-005, OQ-011 |
| T-003 | Реализовать просмотр учётных записей и управление ролями RBAC | implementation | SPEC-AUTH-004 | AC-SPEC-AUTH-004.1, AC-SPEC-AUTH-004.2, AC-SPEC-AUTH-004.3, AC-SPEC-AUTH-004.4, AC-SPEC-AUTH-004.5, AC-SPEC-AUTH-004.6 | BL-01 | T-023 | blocked | OQ-011 |
| T-004 | Создать кабинет после принятия согласия и подтверждения email. Телефон можно добавить при регистрации или позже; при добавлении он подлежит подтверждению | implementation | SPEC-AUTH-001 | AC-SPEC-AUTH-001.1, AC-SPEC-AUTH-001.2, AC-SPEC-AUTH-001.3, AC-SPEC-AUTH-001.4 | BL-02 | T-001, T-002, T-003, T-023 | blocked | OQ-005, OQ-006 |
| T-005 | Предлагать после регистрации заполнить ФИО и дату рождения с возможностью пропустить, показывать профиль и подтверждать добавленный телефон или изменённый контакт | implementation | SPEC-PROF-001 | AC-SPEC-PROF-001.1, AC-SPEC-PROF-001.2 | BL-02 | T-001, T-002, T-003, T-004, T-023 | blocked | OQ-005, OQ-006 |
| T-006 | Показывать материалы мероприятий из CMS и доступную ссылку на внешнюю форму | implementation | SPEC-EVT-001 | AC-SPEC-EVT-001.1, AC-SPEC-EVT-001.2 | BL-03 | T-004, T-005, T-023 | blocked | OQ-007 |
| T-007 | Получать подтверждённые сведения о записи во внешней форме и связывать их с профилем при надёжной идентификации | implementation | SPEC-EVT-002 | AC-SPEC-EVT-002.1, AC-SPEC-EVT-002.2 | BL-03 | T-004, T-005, T-006, T-023 | blocked | OQ-007 |
| T-008 | Отражать отмену записи после подтверждения из внешней формы | implementation | SPEC-EVT-003 | AC-SPEC-EVT-003.1, AC-SPEC-EVT-003.2 | BL-03 | T-004, T-005, T-007, T-023 | blocked | OQ-007 |
| T-009 | Показывать связанную историю активности со сведениями о записи, отмене, завершении и посещении | implementation | SPEC-EVT-004 | AC-SPEC-EVT-004.1, AC-SPEC-EVT-004.2 | BL-03 | T-004, T-005, T-007, T-023 | blocked | OQ-007 |
| T-010 | Искать профили по разрешённым критериям | implementation | SPEC-STAFF-001 | AC-SPEC-STAFF-001.1, AC-SPEC-STAFF-001.2 | BL-04 | T-004, T-005, T-006, T-007, T-008, T-009, T-023 | blocked | OQ-005, OQ-011 |
| T-011 | Показывать разрешённые данные карточки и связанную активность сотруднику | implementation | SPEC-STAFF-002 | AC-SPEC-STAFF-002.1, AC-SPEC-STAFF-002.2 | BL-04 | T-004, T-005, T-006, T-007, T-008, T-009, T-010, T-023 | blocked | OQ-011, OQ-012 |
| T-012 | Сохранять заметки с автором и цветовые пометки и показывать их всем сотрудникам с доступом к профилю | implementation | SPEC-STAFF-003 | AC-SPEC-STAFF-003.1, AC-SPEC-STAFF-003.2 | BL-04 | T-004, T-005, T-006, T-007, T-008, T-009, T-011, T-023 | blocked | OQ-011 |
| T-013 | Разрешить менеджеру отмечать посещение для отдельных прошедших мероприятий | implementation | SPEC-STAFF-004 | AC-SPEC-STAFF-004.1, AC-SPEC-STAFF-004.2 | BL-04 | T-004, T-005, T-006, T-007, T-008, T-009, T-011, T-023 | blocked | OQ-007, OQ-008, OQ-011 |
| T-014 | Подключить сервис чата по API и дать пользователю индивидуальный канал поддержки, в котором могут отвечать несколько сотрудников; уведомлять об ответе по согласованному каналу | implementation | SPEC-CHAT-001 | AC-SPEC-CHAT-001.1, AC-SPEC-CHAT-001.2 | BL-05 | T-004, T-005, T-023 | blocked | OQ-009 |
| T-015 | Передавать разрешённые данные и события в CRM по триггеру или расписанию с пакетной отправкой и дедупликацией | implementation | SPEC-CRM-001 | AC-SPEC-CRM-001.1, AC-SPEC-CRM-001.2, AC-SPEC-CRM-001.3 | BL-06 | T-004, T-005, T-006, T-007, T-008, T-009, T-010, T-011, T-012, T-013, T-023 | blocked | OQ-006, OQ-008 |
| T-016 | Показывать результат передачи и обеспечивать контролируемый повтор по назначенному праву | implementation | SPEC-CRM-002 | AC-SPEC-CRM-002.1, AC-SPEC-CRM-002.2 | BL-06 | T-004, T-005, T-006, T-007, T-008, T-009, T-010, T-011, T-012, T-013, T-015, T-023 | blocked | OQ-006, OQ-008 |
| T-017 | Периодически читать разрешённые сведения о поступлении и автоматически создавать однозначную связку | implementation | SPEC-ADM-001 | AC-SPEC-ADM-001.1, AC-SPEC-ADM-001.2 | BL-07 | T-004, T-005, T-010, T-011, T-012, T-013, T-023 | blocked | Готовность этапа 2; OQ-012, OQ-013 |
| T-018 | Дать уполномоченному менеджеру подтвердить или исправить связку по ID записи с историей действий | implementation | SPEC-ADM-002 | AC-SPEC-ADM-002.1, AC-SPEC-ADM-002.2 | BL-07 | T-004, T-005, T-010, T-011, T-012, T-013, T-017, T-023 | blocked | Готовность этапа 2; OQ-012, OQ-013 |
| T-019 | Показывать факт подачи, программу и статус отдельно по каждой связанной записи | implementation | SPEC-ADM-003 | AC-SPEC-ADM-003.1, AC-SPEC-ADM-003.2, AC-SPEC-ADM-003.3 | BL-07 | T-004, T-005, T-010, T-011, T-012, T-013, T-017, T-023 | blocked | Готовность этапа 2; OQ-002, OQ-012 |
| T-020 | Дать пользователю возможность записаться на творческий конкурс в кабинете | implementation | SPEC-ADM-004 | AC-SPEC-ADM-004.1, AC-SPEC-ADM-004.2 | BL-08 | T-004, T-005, T-010, T-011, T-012, T-013, T-017, T-018, T-019, T-023 | blocked | Готовность этапа 2; OQ-002, OQ-006 |
| T-021 | Дать уполномоченному сотруднику сформировать файл с данными записей на конкурс для ручного переноса | implementation | SPEC-ADM-005 | AC-SPEC-ADM-005.1, AC-SPEC-ADM-005.2 | BL-08 | T-004, T-005, T-010, T-011, T-012, T-013, T-017, T-018, T-019, T-020, T-023 | blocked | Готовность этапа 2; OQ-002, OQ-006 |
| T-022 | Предоставить будущему мобильному клиенту API авторизации, разрешённых данных кабинета, чата и уведомлений, включая push | implementation | SPEC-API-001 | AC-SPEC-API-001.1, AC-SPEC-API-001.2, AC-SPEC-API-001.3 | BL-09 | T-004, T-005, T-006, T-007, T-008, T-009, T-014, T-023 | blocked | Будущий мобильный этап; OQ-005, OQ-009 |
| T-024 | Проверить пиковую нагрузку | test | SPEC-OPS-001 | AC-SPEC-OPS-001.1, AC-SPEC-OPS-001.2 | M4 | T-023, T-001, T-002, T-003, T-004, T-005, T-006, T-007, T-008, T-009, T-010, T-011, T-012, T-013, T-014, T-015, T-016, T-017, T-018, T-019, T-020, T-021 | blocked | OQ-014 |
| T-025 | Применить базовые права к профилю, контактам и согласию | security | SPEC-AUTH-005 | AC-SPEC-AUTH-005.1, AC-SPEC-AUTH-005.2, AC-SPEC-AUTH-005.3, AC-SPEC-AUTH-005.4 | BL-01 | — | ready | — |
