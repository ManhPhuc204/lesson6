# LAB5 - Supplier & Product CRUD (Node.js + Express + MongoDB + Mongoose)

## Setup

1. Copy `.env.example` to `.env` and set `MONGO_URI`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the app:
   ```bash
   npm run dev
   # or
   npm start
   ```
4. Open http://localhost:3000

## Features

- Supplier: name, address, phone (CRUD)
- Product: name, address, phone, supplierId (CRUD)
- MVC structure with EJS views.

## Notes

- Use method-override for PUT/DELETE from forms.
- If you want JSON API endpoints or seed script, ask me to add them.
