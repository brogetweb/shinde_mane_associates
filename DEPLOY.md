# Deploy Guide

Backend Railway par chalega. Teen frontends Vercel par alag-alag projects honge.

## Apps

| App | Folder | Host |
| --- | --- | --- |
| Backend API | `backend` | Railway |
| Public website | `frontend/public-web` | Vercel |
| Website admin dashboard | `frontend/web-dashboard` | Vercel |
| Legal dashboard | `frontend/legal-dashboard` | Vercel |

Pehle backend deploy karo, uske baad teeno frontends. Frontends ko Railway API URL chahiye.

---

## 1. Backend on Railway

1. Code GitHub par push karo. `.env` files commit mat karna.
2. [Railway](https://railway.app) par naya project banao aur GitHub repo connect karo.
3. Service settings:
   - **Root Directory:** `/backend`
   - Railway `Dockerfile` detect karega. Agar Dockerfile use na ho, yeh commands set karo:
     - Build: `npm ci && npm run build`
     - Start: `npm run start:prod`
     - Healthcheck path: `/api/health`
   - Best setting: Root Directory `/backend`
   - Agar Root Directory `/` reh jaye, repo root ka `Dockerfile` backend build karega.
4. Variables tab mein yeh values daalo. Local `backend/.env` se copy kar sakte ho, lekin production secrets strong rakho.

```
NODE_ENV=production
MONGODB_URI=...
JWT_SECRET=long-random-secret
JWT_EXPIRES_IN=1d
ADMIN_NAME=...
ADMIN_EMAIL=...
ADMIN_PASSWORD=...
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
FRONTEND_URL=https://YOUR-PUBLIC-SITE.vercel.app
ADMIN_WEB_URL=https://YOUR-WEB-DASHBOARD.vercel.app
LEGAL_DASHBOARD_URL=https://YOUR-LEGAL-DASHBOARD.vercel.app
ALLOW_VERCEL_PREVIEWS=true
```

`PORT` Railway khud set karta hai.

5. MongoDB Atlas → Network Access mein `0.0.0.0/0` allow karo, warna Railway connect nahi hoga.
6. Deploy ke baad yeh URL check karo:
   - `https://YOUR-BACKEND.up.railway.app/api/health`
   - `https://YOUR-BACKEND.up.railway.app/api/docs`

Images aur case documents Cloudinary par save hote hain, isliye Railway restart ke baad files gayab nahi hongi.

Jab teeno Vercel URLs mil jayein, Railway variables `FRONTEND_URL`, `ADMIN_WEB_URL`, aur `LEGAL_DASHBOARD_URL` update karke backend restart karo.

---

## 2. Frontends on Vercel

Har app ke liye alag Vercel project banao. Teeno ka framework Vite hai.

Har project mein:

- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variable:** `VITE_API_URL=https://YOUR-BACKEND.up.railway.app/api`

`VITE_API_URL` ke end mein `/api` zaroor rakho.

### Project A — Public website

- Root Directory: `frontend/public-web`

### Project B — Website admin dashboard

- Root Directory: `frontend/web-dashboard`

### Project C — Legal dashboard

- Root Directory: `frontend/legal-dashboard`

Har project deploy hone ke baad uska Vercel URL Railway CORS variables mein daalo.

---

## 3. After deploy checklist

- Public site Railway API se content load kare
- Website dashboard login ho
- Legal dashboard login ho
- Image upload Cloudinary URL return kare
- Browser refresh par `/about`, `/login`, `/documents` jaise routes 404 na dein

Agar browser console mein CORS error aaye, Railway origins bilkul Vercel URLs jaise hone chahiye, trailing slash ke baghair.
