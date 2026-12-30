# Orvexa Technologies – Future Skills Education Programme

An interactive educational platform showcasing the **Orvexa Technologies – Future Skills Education Programme** for **Classes 7, 8, and 9** (6 months / 24 weeks, 72 training hours per batch, 30% theory / 70% practical, English & Telugu support) with **13 live browser-based project demonstrations**.

---

## 1. Project Architecture (`frontend/` & `backend/`)

```text
orvexa/
├── frontend/                     # React + TypeScript + Vite + Tailwind CSS application
│   ├── public/pyodideWorker.js   # Isolated Web Worker for genuine Python execution
│   ├── src/
│   │   ├── components/           # Navbar, Footer, Layout, PageHeader, SimulationBanner
│   │   ├── context/              # AppContext (EN/TE language, Light/Dark theme, demo progress)
│   │   ├── data/                 # Exact 24-week syllabus, 13 project metadata, EN/TE translations
│   │   ├── demos/                # Class 7, Class 8, and Class 9 live interactive projects
│   │   ├── pages/                # All website pages + Presentation Mode
│   │   ├── services/             # localStorage persistence helper
│   │   └── test/                 # Vitest test suite
│   ├── package.json
│   └── vite.config.ts
├── backend/                      # Node.js API scaffold for future backend integration
│   ├── src/server.mjs
│   ├── .env.example
│   ├── package.json
│   └── README.md
└── package.json                  # Root convenience scripts
```

---

## 2. Installation & Local Development

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Or from the root folder:

```bash
npm run dev
npm run lint
npm test
npm run build
npm run preview
```

### Backend (Optional Scaffold)

```bash
cd backend
npm run dev
```

---

## 3. Ubuntu + Nginx Production Deployment

1. Build the frontend production bundle:
   ```bash
   cd frontend
   npm run build
   ```
2. Copy `frontend/dist/` to your Ubuntu server (e.g. `/var/www/orvexa/dist`).
3. Configure Nginx with SPA route fallback:
   ```nginx
   server {
       listen 80;
       server_name your-domain.example;

       root /var/www/orvexa/dist;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```
4. Reload Nginx: `sudo nginx -t && sudo systemctl reload nginx`.
