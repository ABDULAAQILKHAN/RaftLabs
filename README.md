# 🍔 Food Delivery App — RaftLabs Assignment

A full-stack food delivery application built as part of the **RaftLabs** assignment. Users can browse a menu, add items to their cart, place orders with delivery details, and track order status in real-time.

## 🌐 Live Demo

| | URL |
|---|---|
| **Frontend** | [https://raft-labs-rho.vercel.app](https://raft-labs-rho.vercel.app/) |
| **Backend** | [https://raftlabs-1yma.onrender.com](https://raftlabs-1yma.onrender.com/) |
| **API Docs (Swagger)** | [https://raftlabs-1yma.onrender.com/api](https://raftlabs-1yma.onrender.com/api) |

> **Note:** The backend is deployed on Render's free tier, which puts the service to sleep after inactivity. A **cron job** has been configured on [cron-job.org](https://cron-job.org) to periodically ping the backend and prevent it from sleeping.

---

## ✨ Features

### Menu Display
- Browse a list of food items (pizzas, burgers, etc.)
- Each item displays its **name**, **description**, **price**, and **image**
- Responsive grid layout with smooth hover animations

### Order Placement
- Add items to cart from the menu
- Adjust **quantity** of each item (increment / decrement)
- Slide-out **cart sidebar** for quick review
- **Checkout page** with delivery details form (name, address, phone number)
- Client-side validation before order submission

### Order Status Tracking
- After placing an order, users are redirected to a **live status page**
- Visual progress tracker showing: **Order Received** → **Preparing** → **Out for Delivery**
- **Real-time polling** every 5 seconds for status updates
- Status transitions are **simulated on the backend** (30s → Preparing, 60s → Out for Delivery)

---

## 🛠 Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| [Next.js](https://nextjs.org/) (App Router) | React framework with SSR/SSG |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [Redux Toolkit](https://redux-toolkit.js.org/) | Global state management (cart) |
| [RTK Query](https://redux-toolkit.js.org/rtk-query/overview) | API data fetching & caching |
| [Jest](https://jestjs.io/) + [React Testing Library](https://testing-library.com/) | Unit & component tests |

### Backend
| Technology | Purpose |
|---|---|
| [NestJS](https://nestjs.com/) | Node.js framework with modular architecture |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Prisma ORM](https://www.prisma.io/) | Database access & migrations |
| [PostgreSQL](https://www.postgresql.org/) | Relational database |
| [Swagger / OpenAPI](https://swagger.io/) | Interactive API documentation |
| [class-validator](https://github.com/typestack/class-validator) | DTO validation |
| [Jest](https://jestjs.io/) + [Supertest](https://github.com/visionmedia/supertest) | Unit & integration tests |

### Deployment
| Service | Platform |
|---|---|
| Frontend | [Vercel](https://vercel.com/) |
| Backend | [Render](https://render.com/) |
| Database | PostgreSQL (hosted) |
| Keep-alive | [cron-job.org](https://cron-job.org) |

---

## 🗄 Database Design

The database uses **PostgreSQL** with **Prisma ORM**. The schema consists of three models connected through relational foreign keys:

```mermaid
erDiagram
    MenuItem {
        Int id PK
        String name
        String description
        Float price
        String imageUrl
    }

    Order {
        Int id PK
        String customerName
        String customerAddress
        String customerPhone
        OrderStatus status
        DateTime createdAt
    }

    OrderItem {
        Int id PK
        Int orderId FK
        Int menuItemId FK
        Int quantity
        Float price
    }

    MenuItem ||--o{ OrderItem : "has many"
    Order ||--o{ OrderItem : "has many"
```

### Prisma Schema

```prisma
enum OrderStatus {
  ORDER_RECEIVED
  PREPARING
  OUT_FOR_DELIVERY
}

model MenuItem {
  id          Int         @id @default(autoincrement())
  name        String
  description String
  price       Float
  imageUrl    String
  orderItems  OrderItem[]
}

model Order {
  id              Int         @id @default(autoincrement())
  customerName    String
  customerAddress String
  customerPhone   String
  status          OrderStatus @default(ORDER_RECEIVED)
  createdAt       DateTime    @default(now())
  orderItems      OrderItem[]
}

model OrderItem {
  id         Int      @id @default(autoincrement())
  orderId    Int
  menuItemId Int
  quantity   Int
  price      Float
  order      Order    @relation(fields: [orderId], references: [id])
  menuItem   MenuItem @relation(fields: [menuItemId], references: [id])
}
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/menu` | Retrieve all menu items |
| `POST` | `/orders` | Create a new order |
| `GET` | `/orders/:id` | Get order by ID (with status) |

Full interactive API documentation is available at the [Swagger UI](https://raftlabs-1yma.onrender.com/api).

---

## 🧪 Testing

### Backend Tests (4 suites, 17 tests)

```bash
cd backend
npm test
```

| Test File | Coverage |
|---|---|
| `menu.controller.spec.ts` | Menu retrieval, empty results, property validation |
| `orders.controller.spec.ts` | Order creation, DTO passthrough, find by ID |
| `orders.service.spec.ts` | CRUD operations, missing menu item validation (`NotFoundException`), simulated status updates (30s → PREPARING, 60s → OUT_FOR_DELIVERY) |

### Frontend Tests (3 suites, 32 tests)

```bash
cd frontend
npm test
```

| Test File | Coverage |
|---|---|
| `cartSlice.test.ts` | `addToCart`, `removeFromCart`, `updateQuantity`, `clearCart`, selectors (`selectCartTotal`, `selectCartCount`) |
| `MenuCard.test.tsx` | Renders name, description, price, image; dispatches `addToCart`; button state toggle |
| `CartSidebar.test.tsx` | Empty state, item display, quantity controls (+/−), remove item, checkout link, close button |

**Total: 7 suites, 49 tests**

---

## 🚀 Getting Started (Local Development)

### Prerequisites
- Node.js ≥ 18
- PostgreSQL database

### Backend

```bash
cd backend
npm install
```

Create a `.env` file:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/fooddelivery"
```

Run migrations and seed:
```bash
npx prisma migrate dev
npx prisma db seed
```

Start the server:
```bash
npm run start:dev
```

The backend runs on `http://localhost:3000` with Swagger at `http://localhost:3000/api`.

### Frontend

```bash
cd frontend
npm install
```

Create a `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Start the dev server:
```bash
npm run dev
```

The frontend runs on `http://localhost:3001`.

---

## 📁 Project Structure

```
RaftLabs/
├── backend/
│   ├── prisma/              # Schema & migrations
│   ├── src/
│   │   ├── menu/            # Menu module (controller, service)
│   │   ├── orders/          # Orders module (controller, service, DTOs)
│   │   ├── prisma/          # Prisma module (global DB service)
│   │   └── main.ts          # App bootstrap (CORS, Swagger, validation)
│   └── test/                # E2E test config
│
├── frontend/
│   ├── src/
│   │   ├── app/             # Next.js pages (menu, checkout, order/[id])
│   │   ├── components/      # UI components (MenuCard, CartSidebar, Navbar)
│   │   └── store/           # Redux store (cartSlice, apiSlice)
│   └── jest.config.ts       # Jest configuration
│
└── README.md
```

---

## 👨‍💻 Author

**Aaqil Khan** — Built as part of the RaftLabs assignment.
