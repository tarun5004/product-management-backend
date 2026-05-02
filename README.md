# Product Management Backend

Simple Express and MongoDB backend for product CRUD APIs.

## Folder Structure

```text
server.js
src/
  app.js
  config/
    db.js
  controllers/
    product.controller.js
  models/
    product.model.js
  routes/
    product.routes.js
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example` and add your MongoDB connection string:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

3. Start server:

```bash
npm run dev
```

## APIs

- `GET /`
- `POST /product/create`
- `GET /product/all`
- `GET /product/single/:id`
- `PUT /product/update/:id`
- `DELETE /product/delete/:id`
