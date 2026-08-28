# Inventory: Orders & Products

SPA на React 19 + TypeScript, Redux Toolkit, React Router, Bootstrap, Axios-compatible REST API и Socket.IO. Реализованы страницы приходов и продуктов, фильтрация по типу, раскрытие прихода, удаление с подтверждением, живые дата/время и счётчик активных вкладок.

## Запуск локально

```bash
npm install
npm run dev
```

Для API в отдельном терминале:

```bash
cd ../backend
npm install
npm start
```

Frontend: `http://localhost:5173`. API и Socket.IO: `http://localhost:4000`.

## Docker

Из каталога `frontend` выполнить `docker compose up --build`. Приложение будет доступно на `http://localhost:8080`, API на `http://localhost:4000`.

## Проверка

```bash
npm run lint
npm run build
```

SQL-схема для MySQL Workbench находится в `db/init.sql`.
