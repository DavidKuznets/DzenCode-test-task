# Inventory — тестовое задание

Одностраничное приложение для учёта приходов и продуктов. Интерфейс выполнен по предоставленным макетам: список приходов, раскрываемая карточка с продуктами, модальное подтверждение удаления и страница всех продуктов с фильтром по типу.

## Возможности

- React 19 + TypeScript, компонентная архитектура и Redux Toolkit для состояния заказов;
- React Router: маршруты `/orders` и `/products`, с анимацией перехода;
- Socket.IO: счётчик активных браузерных сессий в верхней панели;
- REST API на Express и Axios-клиент;
- создание продукта с валидацией обязательных полей, удаление прихода с подтверждением;
- адаптивная БЭМ-вёрстка, Bootstrap, Docker и SQL-схема для MySQL Workbench.

## Быстрый старт

Требования: Node.js 22+ и npm.

```bash
cd frontend
npm ci
cd ../backend
npm ci
```

В двух терминалах запустите API и клиент:

```bash
cd backend
npm run dev
```

```bash
cd frontend
npm run dev
```

Откройте `http://localhost:5173`. API доступен на `http://localhost:4000`.

## Проверка

```bash
cd frontend
npm run lint
npm run build
```

## Docker

```bash
cd frontend
docker compose up --build
```

После сборки приложение доступно на `http://localhost:8080`, API — на порту `4000`.

## Структура

- `frontend/` — React-клиент;
- `backend/` — Express + Socket.IO API;
- `frontend/db/init.sql` — SQL-схема, совместимая с MySQL Workbench.
