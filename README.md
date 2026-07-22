# Portfolio — Dravya Shah

Front-End & Shopify Developer Portfolio built with **React 19**, **Vite 8**, and **Three.js**.

## 🚀 Deploy to Vercel (One Click)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Dravyashah05/portfolio)

The project includes a `vercel.json` configuration for seamless SPA routing and caching.

## 🛠️ Local Development

```bash
npm install
npm run dev        # Start dev server (http://localhost:5173)
npm run build      # Production build → dist/
npm run preview    # Preview production build locally
npm run lint       # Run ESLint
```

## 📦 Tech Stack

- **React 19** — UI library
- **Vite 8** — Build tool & dev server
- **Three.js** — 3D developer workspace scene
- **CSS Custom Properties** — Theming & responsive design

## 📁 Project Structure

```
portfolio/
├── public/          # Static assets
├── src/
│   ├── assets/      # Images, icons
│   ├── components/  # React components (CSS per component)
│   ├── hooks/       # Custom React hooks
│   ├── App.jsx      # Root component
│   ├── App.css      # Global layout styles
│   ├── index.css    # CSS variables & base reset
│   └── main.jsx     # Entry point
├── index.html       # HTML shell
├── vercel.json      # Vercel deployment config
├── vite.config.js   # Vite configuration
└── package.json
```

## 🌐 Deployment

The project is configured for **Vercel** with:

- **`vercel.json`** — SPA rewrites, framework detection, asset caching
- **Automatic HTTPS** via Vercel
- **Instant rollbacks** through Vercel Git integration

To deploy manually:

```bash
npm run build
npx vercel --prod
```

Or connect your GitHub repository to [vercel.com](https://vercel.com) for automatic deployments.
"# dravyashah" 
