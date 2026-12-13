# MediApp – Mobile App (React Native / Expo)

![MediApp](docs/mediapp-banner.png)

**MediApp – A Smart Medical Store App.** A cross-platform mobile app for a medical store: customers browse and search medicines, add them to a cart, order online (Easypaisa or Cash on Delivery), track orders and payments, chat with the pharmacy and set medicine reminders.

> Part of the MediApp project: **mobile app (this repo)** · [backend + admin panel](https://github.com/Aqeel201/MediApp_Store_Management) · [landing website](https://github.com/Aqeel201/mediapp-website)

## Features

- Onboarding, sign up / login (JWT), OTP and password reset screens, optional biometric login
- Home with banners, medicine search and quick categories
- Medicine catalogue with categories, favourites, stock status and detail pages
- Cart → checkout → confirmation flow with delivery address and location
- Payments by **Easypaisa** (customer submits the transaction ID, the store verifies it) or **Cash on Delivery**
- Order history and payment transaction history with status
- Real-time chat with the pharmacy (text, images, documents, voice) via Socket.IO
- Medicine reminders saved to the user's account
- Smart medicine interaction checker *(in development)*
- Extra sections: herbal, homeopathy, health devices, dental care, skin care, medical kits, COVID-19 help, a medicine match game
- Profile and personal data, feedback & ratings, FAQ / help, privacy policy, dark mode

## Screenshots

| Login | Home | Categories | Medicines |
|---|---|---|---|
| ![Login](docs/screenshots/01-login.png) | ![Home](docs/screenshots/02-home.png) | ![Categories](docs/screenshots/03-home-categories.png) | ![Medicines](docs/screenshots/05-medicines.png) |
| **Medicine details** | **Cart** | **Checkout** | **Order history** |
| ![Details](docs/screenshots/06-medicine-detail.png) | ![Cart](docs/screenshots/07-cart.png) | ![Checkout](docs/screenshots/08-checkout.png) | ![Orders](docs/screenshots/09-order-history.png) |
| **Chat** | **Transactions** | **Profile** | **Settings** |
| ![Chat](docs/screenshots/11-chat.png) | ![Transactions](docs/screenshots/10-transactions.png) | ![Profile](docs/screenshots/14-profile.png) | ![Settings](docs/screenshots/15-settings.png) |

More: [features menu](docs/screenshots/04-home-features.png) · [medicine reminder](docs/screenshots/12-medicine-reminder.png) · [interaction checker](docs/screenshots/13-smart-interaction.png)

*Screenshots were taken from the Expo web build with demo data from a local backend (fictional users, sample medicines).*

## Tech stack

- **React Native 0.81 + Expo SDK 54**
- React Navigation (stack), Context API (auth, cart, theme)
- Axios, Socket.IO client, AsyncStorage
- Expo modules: notifications, location, image/document picker, audio, local authentication, linear gradient
- Backend: [MediApp_Store_Management](https://github.com/Aqeel201/MediApp_Store_Management) (Node.js, Express, MongoDB)

## Getting started

Requirements: Node.js 18+, the Expo Go app or an Android emulator / device, and a running [MediApp backend](https://github.com/Aqeel201/MediApp_Store_Management).

```bash
git clone https://github.com/Aqeel201/MediApp-Frontend-.git
cd MediApp-Frontend-
npm install
npx expo start          # press "a" for Android, or scan the QR code
```

Android build: `npx expo run:android` (local) or EAS Build with the profiles in `eas.json`.

The app targets Android and iOS. Maps, notifications, biometrics and other native features are mobile-only, so a web build is not supported out of the box.

### Backend URL

API base URLs are currently written directly in the screen files (for example `Screen/MedicinesScreen.js`, `Screen/LoginScreen.js`, `Screen/CartContext.js`). To use your own backend, replace those URLs with your server address (for local testing: `http://<your-computer-ip>:2000`). No API keys or secrets are needed in the app.

## Project structure

```
App.js            # navigation + providers
Screen/           # all screens and contexts (Auth, Cart, Theme)
Component/        # shared styles / responsive helpers
assets/           # images, fonts, animations
services/         # API helper
```

## Author

**Aqeel Ahmed** – [github.com/Aqeel201](https://github.com/Aqeel201)
