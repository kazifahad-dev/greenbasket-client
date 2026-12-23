# 🛒 GreenBasket — Smart Grocery Marketplace & Delivery System

GreenBasket is a multi-vendor online grocery marketplace. Local grocery stores sell fresh products on one platform, customers browse, order and pay online or by cash on delivery, and an admin oversees the whole system. A built-in AI assistant (Google Gemini) helps customers decide what to buy based on the real product catalogue.

## 🔗 Links

| | |
|---|---|
| **Live website** | https://greenbasket-client-eight.vercel.app |
| **Client repository** | https://github.com/kazifahad-dev/greenbasket-client |
| **Server repository** | https://github.com/kazifahad-dev/greenbasket-server |
| **Live API** | https://greenbasket-server-delta.vercel.app/api/health |

## 🎯 Purpose

Small grocery shops rarely have their own online store, and customers have no single place to compare fresh produce, dairy, bakery and more from nearby shops. GreenBasket solves this by giving every shop its own store dashboard, giving customers one shopping experience with cart, secure payment and order tracking, and giving the admin full visibility over users, stores and transactions.

## 🔑 Test credentials

| Role | Email | Password |
|---|---|---|
| Admin | kazifahad.net@gmail.com | Admin123 |
| Store Manager | greenbasket@manager.com | Test123 |
| Customer | Register a new account, or use CUSTOMER_EMAIL / CUSTOMER_PASSWORD | |

SSLCommerz is in **sandbox** mode. Test card: `4111 1111 1111 1111`, expiry `12/26`, CVV `111`, OTP `111111`.

## 👥 User roles

| Role | Capabilities |
|---|---|
| **Customer** (Normal User) | Browse and filter products, add to cart, checkout with COD or SSLCommerz, view and cancel own orders, dashboard overview, edit profile |
| **Store Manager** | Create and edit own store, add / edit / delete own products, manage incoming orders and update status, sales overview with charts |
| **Admin** | Platform overview with charts, manage categories, activate / deactivate store managers, view all transactions, edit profile |

> The Admin role cannot be chosen at registration. Registration only offers **Normal User** and **Store Manager**. The admin account is created by promoting a registered user in the database.

## ✨ Features

### Authentication and security
- Email and password registration with name, email, photo URL, password and role selection
- Password rules: at least 6 characters, one uppercase and one lowercase letter
- Google login on both Login and Register pages
- Session handled by Better Auth with secure cookies; reloading a private route keeps the user logged in
- Role-based route protection on the client and role-based authorization on every API endpoint
- Deactivated store managers are blocked from logging in

### Shop
- Search by product name
- Filter by category, minimum and maximum price, in-stock only and special offers
- Sort by newest, price low to high and price high to low
- Server-side pagination
- Product cards with discount badge, old price and stock status
- Product details page with quantity selector and add to cart

### Cart and checkout
- Cart stored in the browser, with a live item count in the navbar
- Quantity change and remove, with stock limits respected
- Checkout with name, mobile number (Bangladeshi format validated) and delivery address
- Orders are **split per store**; a delivery charge of ৳60 applies to each store order
- Prices are always recalculated on the server from the database, never trusted from the browser

### Payments
- **SSLCommerz** (sandbox) with dedicated success, fail and cancel flows and server-side validation of every payment
- **Cash on Delivery**
- Paid orders cannot be cancelled; unpaid online orders cannot be processed until paid

### Order management
Order status flow: `Pending → Confirmed → Processing → Ready for Delivery → Out for Delivery → Delivered`, or `Cancelled`.
Customers can cancel unpaid orders before they go out for delivery; stock is returned automatically on cancellation.

### Dashboards (charts powered by MongoDB aggregation)
- **Customer:** order counts by status, recent orders, total spent
- **Store Manager:** total, available, low-stock and out-of-stock products, orders by status, monthly sales, total sales
- **Admin:** customers, managers, stores, products, orders, completed and pending orders, total sales, orders-by-status and monthly-sales charts

### AI grocery assistant (Gemini)
A floating chat assistant for logged-in users. It suggests products, budget baskets and recipe ideas using only products that actually exist and are in stock, and shows them as clickable cards. It handles loading, busy-service and error states.

### UI / UX
- Fully responsive layout for mobile, tablet and desktop
- Framer Motion (Motion) animations: hero slider, scroll reveal, hover effects, chat window
- Skeleton loaders, loading spinner and empty states
- Custom 404 page and global error page
- Toast notifications for every action

## 🗺️ Pages

| Route | Access | Description |
|---|---|---|
| `/` | Public | Home with hero slider, featured products, special offers, categories, how it works |
| `/shop` | Public | Product listing with search, filters, sort, pagination |
| `/shop/[id]` | Public | Product details |
| `/login`, `/register` | Public | Authentication |
| `/dashboard` | Logged in | Redirects to the dashboard of the user's role |
| `/dashboard/customer/*` | Customer | Overview, cart, checkout, orders, profile |
| `/dashboard/manager/*` | Manager | Overview, my store, add product, manage orders, profile |
| `/dashboard/admin/*` | Admin | Overview, managers, categories, transactions, profile |
| `/payment/[status]` | Logged in | Payment success, fail, cancel and COD result pages |

## 🧰 Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Better Auth, Motion (Framer Motion), Recharts, MongoDB (via the server), Vercel.

## 📦 npm packages

| Package | Purpose |
|---|---|
| `next`, `react`, `react-dom` | Framework and UI library |
| `better-auth` | Authentication client (sessions, Google login) |
| `motion` | Framer Motion animations |
| `recharts` | Dashboard charts |
| `react-hot-toast` | Toast notifications |
| `tailwindcss`, `@tailwindcss/turbopack` | Styling |
| `typescript`, `@types/*` | Type safety |
| `eslint`, `eslint-config-next` | Linting |

## 🏗️ How the client talks to the server

`next.config.ts` rewrites every `/api/*` request to the server (`API_URL`). The browser therefore only ever talks to one origin, which keeps cookies working in production and lets payment gateway callbacks (`/api/payments/success`, `/fail`, `/cancel`) reach the server.

## ⚙️ Environment variables

Create a `.env.local` file in the project root:

```
API_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_KEY=your_imgbb_api_key
```

| Variable | Description |
|---|---|
| `API_URL` | Base URL of the GreenBasket server (no trailing slash) |
| `NEXT_PUBLIC_IMGBB_KEY` | imgbb API key used for product, store and category image uploads |

No secret is committed to the repository.

## 🚀 Run locally

```bash
git clone https://github.com/kazifahad-dev/greenbasket-client.git
cd greenbasket-client
npm install
npm run dev
```

Open http://localhost:3000. The server must also be running (see the server README).

Production build:

```bash
npm run build
npm start
```

## ☁️ Deployment

Deployed on Vercel. Set `API_URL` and `NEXT_PUBLIC_IMGBB_KEY` in the project's environment variables, then deploy.

## 🧩 Challenges implemented

- **Role-based authorization** on client routes and every protected API endpoint
- **Advanced search and filtering** with server-side pagination
- **MongoDB aggregation** powering all three dashboards
- **Secure payment flow** with server-side validation and amount verification
- **AI chatbot** grounded in real catalogue data