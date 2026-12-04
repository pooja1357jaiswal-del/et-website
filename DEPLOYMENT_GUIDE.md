# CircuitWave Website — GitHub & Vercel Deployment Guide

This guide covers deploying the CircuitWave React + Vite + TypeScript website (`C:\xampp\htdocs\ET Website`) to **Vercel** via **GitHub**.

---

## 1. Project Build Configuration

- **Framework Preset:** `Vite`
- **Root Directory:** `./` (the repository root containing `package.json`, `vite.config.ts`, `vercel.json`, and `src/`)
- **Install Command:** `npm install`
- **Build Command:** `npm run build` (runs `tsc --noEmit && vite build`)
- **Output Directory:** `dist`
- **Node.js Version:** `20.x` (recommended on Vercel)

---

## 2. SPA Routing Configuration (`vercel.json`)

Direct URL access and browser page refreshes on React Router routes (such as `/services`, `/services/ai-automation`, `/services/delhi/digital-marketing`, `/case-studies`, `/blog/website-cost-india-2026`, `/contact`, `/terms`, `/privacy`) are handled by [vercel.json](./vercel.json):

- Static assets (`/assets/*`, `/brand/*`, `/favicon.svg`, `/robots.txt`, `/sitemap.xml`) are served directly.
- All other paths rewrite cleanly to `/index.html` so React Router renders the matching route or the `NotFound` view.

---

## 3. Environment Variables & Secrets

- The current static frontend requires **no environment variables** and contains **no backend API keys or secrets**.
- `.gitignore` excludes `.env`, `.env.local`, and `.env.*.local` so private credentials are never committed.
- If you add public client configuration later, only use `VITE_`-prefixed keys and add them in **Vercel Project Settings -> Environment Variables** (never commit secrets to Git).

---

## 4. Pre-Deployment Verification (Local)

Run these commands in `C:\xampp\htdocs\ET Website` before pushing:

```powershell
npm run lint
npm run build
npm run preview
```

Confirm:
1. `npm run lint` (`tsc --noEmit`) exits with `0` errors.
2. `npm run build` outputs `dist/index.html`, `dist/robots.txt`, `dist/sitemap.xml`, `dist/favicon.svg`, `dist/brand/circuitwave-logo.svg`, and `dist/assets/*`.
3. Refreshing inner routes in `npm run preview` works cleanly.

---

## 5. Push to GitHub

If this folder is not yet initialized as a Git repository:

```powershell
git init
git add .
git status
```

Verify in `git status` that `node_modules/`, `dist/`, and any `.env` files are **not** listed, then commit and push:

```powershell
git commit -m "Prepare CircuitWave website for Vercel deployment"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

---

## 6. Deploy on Vercel

1. Sign in to [vercel.com](https://vercel.com/) and click **Add New... -> Project**.
2. Import your GitHub repository.
3. Verify the build settings:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Leave **Environment Variables** empty (unless you added custom `VITE_*` variables).
5. Click **Deploy**.

---

## 7. Post-Deployment Checklist

Once Vercel finishes building your preview/production URL:

1. **Direct Route & Refresh Check:** Open `/`, `/services`, `/services/ai-automation`, `/services/delhi/digital-marketing`, `/case-studies`, `/about`, `/team`, `/blog`, `/blog/website-cost-india-2026`, `/contact`, `/terms`, `/privacy`, and `/products/techflow-whatsapp-bulk-sender`, and refresh (`F5`) on each.
2. **Static Crawl Files:** Verify `/robots.txt` and `/sitemap.xml` load with HTTP `200`.
3. **Media & Console Check:** Open DevTools Console and Network tab to verify `circuitwave.in` images/video and Trustpilot logo load cleanly.
4. **Custom Domain (Optional):** In **Vercel Project Settings -> Domains**, add `circuitwave.in` and `www.circuitwave.in` and update DNS records as instructed by Vercel (SSL provisions automatically).
