# MediApp – Landing Website

![MediApp](docs/mediapp-banner.png)

The landing page for **MediApp – A Smart Medical Store App**. It introduces the mobile app and the admin panel, shows real app screens and demo videos, answers common questions and links to the Android APK download.

> Part of the MediApp project: [mobile app](https://github.com/Aqeel201/MediApp-Frontend-) · [backend + admin panel](https://github.com/Aqeel201/MediApp_Store_Management) · **landing website (this repo)**

## Sections

- **Hero** with app overview and call-to-action
- **Features** of the customer app and the pharmacy admin panel
- **How it works** – from browsing medicines to delivery
- **Screens** gallery with app and admin screenshots, plus demo videos
- **FAQ**
- **Download** – Android APK from the GitHub release

## Screenshots

| Hero | Features |
|---|---|
| ![Hero](docs/screenshots/01-hero.png) | ![Features](docs/screenshots/02-features.png) |
| **How it works** | **Screens** |
| ![How it works](docs/screenshots/03-how-it-works.png) | ![Screens](docs/screenshots/04-screens.png) |
| **FAQ** | **Download** |
| ![FAQ](docs/screenshots/05-faq.png) | ![Download](docs/screenshots/06-download.png) |

Mobile view: [docs/screenshots/mobile-hero.png](docs/screenshots/mobile-hero.png)

## Tech stack

- **React** + **Vite**
- **lucide-react** icons
- Plain CSS (`src/styles.css`), responsive layout

## Getting started

Requirements: Node.js 18+.

```bash
git clone https://github.com/Aqeel201/mediapp-website.git
cd mediapp-website
npm install
npm run dev        # development server (http://localhost:5173)
npm run build      # production build in dist/
npm run preview    # preview the production build
```

No environment variables are needed. The APK and demo videos are linked from the repository's GitHub release (`v1.0.0`).

## Project structure

```
index.html
src/
  App.jsx          # page sections and content
  styles.css
  assets/          # logo, hero image, app & admin screenshots
```

## Author

**Aqeel Ahmed** – [github.com/Aqeel201](https://github.com/Aqeel201)
