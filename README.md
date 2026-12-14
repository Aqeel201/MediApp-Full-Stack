# MediApp – Full Stack Online Medical Store

![MediApp](docs/mediapp-banner.png)

**MediApp – A Smart Medical Store App.** A complete online pharmacy system built as a final-year Computer Science project (University of Baltistan, Skardu) by **Aqeel Ahmed** and **Johar Ali**. Customers order medicines from an Android app, the pharmacy manages stock, orders, payments and sales from a web admin panel, and a landing website introduces the app and offers the APK download.

| | Link |
|---|---|
| 🌐 **Website** | https://mediapp-website.vercel.app |
| 🛠️ **Live demo admin panel** | https://mediapp-demo-admin.vercel.app/login.html (demo data only – credentials on request) |
| 📱 **Android APK (v1.0.1)** | [Download MediApp-v1.0.1.apk](https://github.com/Aqeel201/MediApp-Full-Stack/releases/download/v1.0.1/MediApp-v1.0.1.apk) · [latest release](https://github.com/Aqeel201/MediApp-Full-Stack/releases/latest) · Android 7.0+, 32-bit and 64-bit ARM phones |
| 🎬 **Demo videos** | [Release v1.0.0 assets](https://github.com/Aqeel201/MediApp-Full-Stack/releases/tag/v1.0.0) · [videos folder](docs/videos) |

## What's inside

```
MediApp-Full-Stack/
├── backend-admin/   Node.js + Express + MongoDB REST API, Socket.IO chat, EJS web admin panel
├── mobile-app/      React Native (Expo SDK 54) customer app for Android
├── website/         React + Vite landing website
└── docs/            screenshots, banner, demo videos
```

## Features

**Mobile app (customers)**
- Sign up / login (JWT), OTP and password reset, optional biometric login
- Medicine catalogue with categories, search, favourites, stock status and detail pages
- Cart → checkout with delivery address and location
- Payments by **Easypaisa** (transaction ID verified by the store) or **Cash on Delivery**
- Order history and payment history with live status
- Real-time chat with the pharmacy (text, images, documents, voice)
- Medicine reminders, feedback & ratings, herbal / homeopathy / medical-kit sections, dark mode

**Admin panel (pharmacy)**
- Dashboard with sales, orders, stock and user statistics
- Medicines and categories: add, edit, delete, images, dosage and stock
- Expiry and low-stock alerts
- Online orders: accept / reject, payment status, status history
- In-person (POS) sales with printable receipts, purchase history
- Easypaisa transaction verification, users, customer chat, feedback, settings

**Website**
- Landing page with features, how it works, app screens, FAQ and direct APK download

## Screenshots

**Mobile app**

| Home | Medicines | Cart | Checkout |
|---|---|---|---|
| ![Home](docs/screenshots/mobile-app/02-home.png) | ![Medicines](docs/screenshots/mobile-app/05-medicines.png) | ![Cart](docs/screenshots/mobile-app/07-cart.png) | ![Checkout](docs/screenshots/mobile-app/08-checkout.png) |
| **Medicine details** | **Order history** | **Chat** | **Reminders** |
| ![Details](docs/screenshots/mobile-app/06-medicine-detail.png) | ![Orders](docs/screenshots/mobile-app/09-order-history.png) | ![Chat](docs/screenshots/mobile-app/11-chat.png) | ![Reminders](docs/screenshots/mobile-app/12-medicine-reminder.png) |

**Admin panel**

| Dashboard | Medicines |
|---|---|
| ![Dashboard](docs/screenshots/admin-dashboard/02-dashboard.png) | ![Medicines](docs/screenshots/admin-dashboard/03-medicines.png) |
| **Orders** | **In-person sales** |
| ![Orders](docs/screenshots/admin-dashboard/06-orders.png) | ![POS](docs/screenshots/admin-dashboard/05-inperson-sales.png) |
| **Medicine alerts** | **Transactions** |
| ![Alerts](docs/screenshots/admin-dashboard/07-medicine-alerts.png) | ![Transactions](docs/screenshots/admin-dashboard/09-transactions.png) |

**Website**

![Website](docs/screenshots/website/01-hero.png)

*Screenshots use demo data (fictional customers, sample medicines).*

## Tech stack

| Part | Stack |
|---|---|
| Backend + admin | Node.js, Express, MongoDB (Mongoose), JWT, bcrypt, Socket.IO, Multer, EJS, PDFKit, Helmet |
| Mobile app | React Native 0.81, Expo SDK 54, React Navigation, Axios, Socket.IO client, AsyncStorage, Expo notifications / location / local-auth |
| Website | React, Vite, lucide-react |
| Hosting | Vercel (website, demo admin + API), MongoDB Atlas |

## Run it locally

Requirements: Node.js 18+ (22 recommended), MongoDB (local or Atlas), Android device / emulator or Expo Go.

### 1. Backend + admin panel

```bash
cd backend-admin
cp .env.example .env        # set MONGODB_URI, SECRET_KEY, ADMIN_EMAIL, ADMIN_PASSWORD
npm install
npm run seed:demo           # optional: fills the database with demo data
npm start                   # http://localhost:2000  → admin login at /login.html
```

Set `SEED_DEMO=true` to auto-fill an **empty** database with demo data on start. The admin account is created from `ADMIN_EMAIL` / `ADMIN_PASSWORD` the first time the server starts.

Deploying to Vercel: `backend-admin/vercel.json` is included; add the same environment variables in the Vercel project. (On Vercel, Socket.IO live chat and file uploads are limited because functions are serverless.)

### 2. Mobile app

```bash
cd mobile-app
npm install
npx expo start              # press "a" for Android or scan the QR code with Expo Go
```

The API base URLs are set in the screen files (search for `vercel.app`); point them to your own backend if you run one.
Release APK: `./scripts/build-apk.sh` (runs `expo prebuild` + `gradlew assembleRelease`, output in `mobile-app/dist/`). Builds armeabi-v7a + arm64-v8a. Release signing reads `MEDIAPP_STORE_FILE`, `MEDIAPP_STORE_PASSWORD`, `MEDIAPP_KEY_ALIAS`, `MEDIAPP_KEY_PASSWORD` from `~/.gradle/gradle.properties` (keystore kept outside the repo); without them the APK is debug-signed.

**Installing the APK:** allow *Install unknown apps* for your browser/file manager, and if Play Protect warns, choose *More details → Install anyway*. If an older MediApp build is already on the phone (signed with a different key), uninstall it first.

### 3. Website

```bash
cd website
npm install
npm run dev                 # http://localhost:5173
npm run build               # static build in dist/
```

## Demo videos

Short screen recordings of the website and the mobile app, plus a combined walkthrough, are in [`docs/videos`](docs/videos) and attached to the [v1.0.0 release](https://github.com/Aqeel201/MediApp-Full-Stack/releases/tag/v1.0.0).

## Older repositories

This repository combines and replaces the earlier separate repos (kept for history):
[MediApp_Store_Management](https://github.com/Aqeel201/MediApp_Store_Management) (backend + admin) ·
[MediApp_MedicalStore_Managment](https://github.com/Aqeel201/MediApp_MedicalStore_Managment) (older backend) ·
[MediApp-Frontend-](https://github.com/Aqeel201/MediApp-Frontend-) (mobile app) ·
[mediapp-website](https://github.com/Aqeel201/mediapp-website) (website).

## Authors

- **Aqeel Ahmed** – [GitHub @Aqeel201](https://github.com/Aqeel201) · [LinkedIn](https://www.linkedin.com/in/aqee) · [Portfolio](https://aqeel-ahmed-dev.vercel.app)
- **Johar Ali**

Final Year Project, BS Computer Science, University of Baltistan Skardu.
