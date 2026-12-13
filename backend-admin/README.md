# MediApp – Store Management (Backend API + Admin Panel)

![MediApp](docs/mediapp-banner.png)

**MediApp – A Smart Medical Store App.** This repository is the server side of MediApp: a Node.js / Express API used by the [MediApp mobile app](https://github.com/Aqeel201/MediApp-Frontend-) and a web **admin panel** (EJS + AdminLTE) that the pharmacy uses to manage medicines, stock, orders, payments, in-person sales and customer chat.

> Part of the MediApp project: [mobile app](https://github.com/Aqeel201/MediApp-Frontend-) · **backend + admin panel (this repo)** · [landing website](https://github.com/Aqeel201/mediapp-website)

## Features

**Admin panel**
- Insights dashboard: total medicines, users, alerts and sales, with sales/profit and purchase-history charts (daily / weekly / monthly / yearly)
- Medicine management: categories, add / edit / delete medicines with images, type (tablet, capsule, syrup), dosage, price, stock and expiry date
- Medicine alerts for **low stock** and **near-expiry** medicines (thresholds set in Settings)
- Online order management: accept or reject orders, filter by status, payment method (Easypaisa or Cash on Delivery)
- Easypaisa transaction review (accept / reject customer payments)
- In-person sales (point of sale) with sales history, plus combined purchase history
- User management (list users, change password, remove users)
- Live chat with customers (text, image, document and voice messages) over Socket.IO
- Customer feedback & ratings view
- Store settings (currency, thresholds, notifications) and a JSON data backup

**REST API for the mobile app**
- Sign up / login with JWT, profile update with profile picture
- Medicines and categories, favourites (likes), cart and orders
- Payment transactions, medicine reminders, feedback, chat history
- Basic medicine-interaction check (sample rules, not a clinical database)

## Screenshots

| Dashboard | Medicines |
|---|---|
| ![Dashboard](docs/screenshots/02-dashboard.png) | ![Medicines](docs/screenshots/03-medicines.png) |
| **Orders** | **Medicine alerts** |
| ![Orders](docs/screenshots/06-orders.png) | ![Alerts](docs/screenshots/07-medicine-alerts.png) |
| **In-person sales** | **Chat with customers** |
| ![In-person sales](docs/screenshots/05-inperson-sales.png) | ![Chat](docs/screenshots/11-chat.png) |
| **Purchase history** | **Transactions** |
| ![Purchase history](docs/screenshots/08-purchase-history.png) | ![Transactions](docs/screenshots/09-transactions.png) |
| **Add medicine / categories** | **Login** |
| ![Add medicine](docs/screenshots/04-add-medicine.png) | ![Login](docs/screenshots/01-login.png) |

More: [feedback](docs/screenshots/12-feedback.png) · [settings](docs/screenshots/13-settings.png)

*Screenshots use demo data (fictional customers and sample medicines) on a local database.*

## Tech stack

- **Node.js + Express** REST API
- **MongoDB + Mongoose**
- **EJS** views with **AdminLTE / Bootstrap**, Chart.js
- **Socket.IO** for real-time chat
- **JWT** auth, **bcryptjs** password hashing, **Multer** file uploads

## Getting started

Requirements: Node.js 18+ and a MongoDB database (local MongoDB or MongoDB Atlas).

```bash
git clone https://github.com/Aqeel201/MediApp_Store_Management.git
cd MediApp_Store_Management
npm install
cp .env.example .env   # then fill in your values
npm start          # node server.js
```

- Server runs on **http://localhost:2000**
- Admin login page: **http://localhost:2000/login.html**
- On first start the server creates the admin account from `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `.env`.

### Configuration

Configuration names used by the project (never commit real values):

| Name | Purpose |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `SECRET_KEY` | JWT signing secret |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Admin account created on first start |
| `PORT` | HTTP port (default 2000) |

> Configuration lives in environment variables: copy `.env.example` to `.env` and set `MONGODB_URI`, `SECRET_KEY` and `ADMIN_PASSWORD` (the admin account is created on first start). `.env`, uploads, logs and backups are ignored by Git.

## Project structure

```
server.js              # Express app, Mongoose models, API + admin routes, Socket.IO chat
frontend/views/        # EJS admin panel pages
public/                # login page, CSS, logo, uploaded images
```

## Related repositories

- Mobile app (React Native / Expo): https://github.com/Aqeel201/MediApp-Frontend-
- Landing website (React + Vite): https://github.com/Aqeel201/mediapp-website
- `MediApp_MedicalStore_Managment` is an older copy of this repository.

## Author

**Aqeel Ahmed** – [github.com/Aqeel201](https://github.com/Aqeel201)
