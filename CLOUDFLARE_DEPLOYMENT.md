# Cloudflare Deployment Guide

## 1. Frontend (Cloudflare Pages)

Project path:
- `Frontend/online-shopping`

Cloudflare Pages settings:
- Framework preset: `Create React App`
- Build command: `npm run build`
- Build output directory: `build`
- Root directory: `Frontend/online-shopping`

Environment variables (Pages -> Settings -> Environment variables):
- `REACT_APP_API_BASE_URL=https://your-backend-domain.com`

Important:
- SPA routing fallback is configured in `public/_redirects`.
- The frontend now rewrites any hardcoded `http://localhost:8080` calls at runtime to `REACT_APP_API_BASE_URL`.

## 2. Backend (host separately)

Cloudflare Pages cannot host Spring Boot directly. Deploy backend to a Java host (Render, Railway, Fly.io, Azure, etc.), then use that URL as `REACT_APP_API_BASE_URL`.

## 3. CORS for deployed frontend

Backend controllers are currently configured with:
- `@CrossOrigin(originPatterns = "*")`

This allows the Cloudflare Pages frontend to call your backend from production domains.

## 4. Local development

Frontend:
- `cd Frontend/online-shopping`
- `npm install`
- `npm run dev`

Backend:
- Run Spring Boot server on `http://localhost:8080`

## 5. Optional CLI deployment

If you prefer CLI deployment with Wrangler:

```bash
npm i -D wrangler
npx wrangler pages deploy build --project-name <your-pages-project-name>
```
