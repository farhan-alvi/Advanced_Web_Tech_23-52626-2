# ProductHub – Product Inventory Management Dashboard

A modern and responsive product inventory management dashboard built with **Next.js 16, React 19, TypeScript, Tailwind CSS, and Axios**, integrated with a NestJS REST API.

ProductHub provides an intuitive interface for managing products, monitoring stock levels, updating product information, and exploring different rendering strategies supported by Next.js.

---

## Project Overview

**ProductHub** is a full-stack product inventory management application developed as part of the Advanced Programming in Web Technologies lab task.

The application communicates with a NestJS backend through RESTful APIs using Axios. It supports complete product management operations, including creating, viewing, updating, activating, deactivating, and deleting products.

The project also demonstrates three important Next.js rendering approaches:

- Client-Side Rendering (CSR)
- Server-Side Rendering (SSR)
- Static Site Generation (SSG) with caching and revalidation

The dashboard features a clean user interface, responsive layouts, reusable components, and light and dark themes.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework and application routing |
| React 19 | User interface development |
| TypeScript | Static typing and maintainable code |
| Tailwind CSS 4 | Responsive styling and UI design |
| Axios | HTTP requests and backend communication |
| NestJS | Backend REST API |
| TypeORM | Backend database management |
| PostgreSQL | Relational database |
| ESLint | Code quality and linting |
| Git & GitHub | Version control and source code management |

---

## Key Features

### 1. Dashboard

- Professional dashboard interface.
- Product statistics and inventory overview.
- Dynamic product information retrieved from the backend.
- Responsive layout for different screen sizes.

### 2. Product Management

Complete CRUD functionality:

- **Create:** Add new products using a reusable product form.
- **Read:** View all products and individual product details.
- **Update:** Edit existing product information.
- **Delete:** Remove products from the inventory.

### 3. Product Search and Filtering

- Search products by keyword.
- Filter products by category.
- View product information dynamically from the backend.

### 4. Inventory Management

- Update product prices and stock quantities.
- Activate or deactivate products.
- Identify low-stock products.
- Display active and inactive product statuses.

### 5. User Interface

- Responsive navigation bar.
- Reusable UI components.
- Consistent button styles and status indicators.
- Form validation and error messages.
- Loading indicators and skeleton states.
- Light and dark theme support.
- Persistent theme preference using localStorage.

### 6. Additional Pages

- About page with student information.
- Help page.
- Dynamic product details pages.
- Custom not-found page.
- Rendering demonstration pages.

---

## Rendering Methods

This project demonstrates three rendering approaches using the Next.js App Router.

### 1. Client-Side Rendering (CSR)

**Route:** `/rendering/csr`

- Implemented using a Client Component.
- Retrieves product data from the backend using Axios.
- Uses React `useEffect` and `useState`.
- Displays loading, error, and empty states.
- Updates the interface after the browser receives the API response.

### 2. Server-Side Rendering (SSR)

**Route:** `/rendering/ssr`

- Implemented using an asynchronous Server Component.
- Retrieves product information using Axios on the server.
- Uses Next.js `connection()` to perform request-time rendering.
- Displays server-rendered product information.
- Handles API errors gracefully.

### 3. Static Site Generation (SSG)

**Route:** `/rendering/ssg`

- Implemented using a cached server-rendered component.
- Uses the Next.js `"use cache"` directive.
- Uses `cacheLife()` to configure cache duration and revalidation.
- Configured with a 60-second revalidation interval.

These pages demonstrate the differences between browser-side data fetching, request-time server rendering, and cached server rendering.

---

## Application Routes

| Route | Description |
|---|---|
| `/` | Main dashboard |
| `/about` | About page |
| `/help` | Help page |
| `/products` | Product listing |
| `/products/[id]` | Individual product details |
| `/products/new` | Add a new product |
| `/products/[id]/edit` | Edit an existing product |
| `/rendering` | Rendering methods overview |
| `/rendering/csr` | Client-Side Rendering |
| `/rendering/ssr` | Server-Side Rendering |
| `/rendering/ssg` | Static Site Generation |

---

## Backend API Integration

The frontend communicates with a NestJS backend through Axios.

The backend provides RESTful endpoints for product management.

### API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/products` | Retrieve all products |
| GET | `/products/search?keyword=` | Search products |
| GET | `/products/category/:cat` | Filter products by category |
| GET | `/products/:id` | Retrieve a product by ID |
| POST | `/products` | Create a new product |
| PUT | `/products/:id` | Update product information |
| PATCH | `/products/:id` | Update product price and stock |
| PATCH | `/products/:id/toggle` | Toggle product active status |
| DELETE | `/products/:id` | Delete a product |

All frontend API requests are handled using Axios with asynchronous operations and error handling.

---

## Author

**Sk. Farhan Alvi**

- **Student ID:** 23-52626-2
- **Department:** Computer Science and Engineering (CSE)
- **University:** American International University-Bangladesh (AIUB)

**Course:** Advanced Programming in Web Technologies

**Project:** ProductHub – Product Inventory Management Dashboard

















This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
