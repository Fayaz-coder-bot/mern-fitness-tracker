# 🚀 Deployment Guide

Deploy your MERN app for free using **MongoDB Atlas**, **Render** (Backend), and **Vercel** (Frontend).

## 1. Database (MongoDB Atlas)
1. Sign up at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Create a free M0 Cluster.
3. Add a database user (username + password).
4. Whitelist IP Address: `0.0.0.0/0` (Allow from anywhere).
5. Get connection string: `mongodb+srv://<user>:<pass>@cluster0.../fitness_tracker`.

## 2. Backend (Render)
1. Push code to GitHub.
2. Sign up at [render.com](https://render.com) → New Web Service.
3. Connect repo, set **Root Directory** to `backend`.
4. Build Command: `npm install` | Start Command: `node server.js`.
5. Add Environment Variables:
   - `PORT=5000`
   - `MONGO_URI=...` (from Atlas)
   - `JWT_SECRET=...` (generate a strong one)
   - `CLIENT_URL=https://your-frontend.vercel.app`
   - `NODE_ENV=production`
6. Deploy and get API URL (e.g., `https://api.onrender.com`).

## 3. Frontend (Vercel)
1. Sign up at [vercel.com](https://vercel.com) → Add New Project.
2. Connect repo, set **Root Directory** to `frontend`.
3. Framework Preset: Vite.
4. Environment Variable:
   - `VITE_API_URL=https://api.onrender.com/api`
5. Deploy.

## 🔧 Post-Deployment Checklist
- [ ] Backend health check works (`/api/health`).
- [ ] Frontend can log in.
- [ ] CORS is configured (Backend `CLIENT_URL` matches Frontend URL).