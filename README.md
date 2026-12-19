# ProductWiki

A product encyclopedia: browsable cards, in-depth product pages, and an admin panel with full CRUD. Data lives in MongoDB.

## Run it

1. Install Node.js 18+ and MongoDB (local) or create a free MongoDB Atlas cluster.
2. In this folder:
   ```bash
   npm install
   cp .env.example .env      # then edit ADMIN_PASSWORD, TOKEN_SECRET, MONGODB_URI
   npm run seed              # optional: adds 4 sample products
   npm start
   ```
3. Open http://localhost:3000 (site) and http://localhost:3000/admin.html (admin).

## Structure

- `server.js` – Express API + static hosting, admin login
- `models/Product.js` – MongoDB schema (auto-generates URL slugs)
- `seed.js` – sample data
- `public/index.html` – catalogue with search and category filter
- `public/product.html` – detail page (contents, features, specs, pros/cons, gallery, "See also")
- `public/admin.html` – sign in, add, edit, delete

## API

| Method | Route | Auth |
|---|---|---|
| GET | `/api/products?search=&category=` | public |
| GET | `/api/products/:slugOrId` | public |
| GET | `/api/categories` | public |
| POST | `/api/products` | admin |
| PUT | `/api/products/:id` | admin |
| DELETE | `/api/products/:id` | admin |
| POST | `/api/admin/login` | – |
