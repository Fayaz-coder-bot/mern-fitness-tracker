# 🏋️ MERN Fitness Tracker

A comprehensive full-stack fitness tracking application built with the MERN stack. Track your workouts, nutrition, body measurements, and visualize your progress with beautiful charts.

> **Aptech eProject — MERN Stack Submission**

---

## ✨ Features

### Core
- 🔐 JWT-based authentication (register, login, secure sessions)
- 🏋️ **Workout tracking** — routines with exercises, sets, reps, weights, tags, categories
- 🥗 **Nutrition tracking** — meals with auto-calculated calories + macros
- 📊 **Progress tracking** — weight, measurements, performance metrics
- 📈 **Analytics** — 7+ Recharts visualizations
- 🔔 **Notifications** — in-app bell with unread count
- 🔍 **Global search** — workouts, nutrition, progress
- 📤 **Export** — CSV (3 types) + full PDF report
- 🌙 **Dark mode** — full dark/light theme
- 📱 **Fully responsive** — mobile → tablet → desktop

### Non-functional
- 🔒 Security: bcrypt, helmet, CORS whitelist, rate limiting, Zod validation
- ⚡ Performance: MongoDB compound indexes, pagination everywhere
- 🧪 Testing: 36 automated tests (26 backend + 10 frontend)
- ♿ Accessibility: WCAG basics, keyboard nav, ARIA labels

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Backend** | Node.js 18+, Express 4, MongoDB (Mongoose), JWT, bcryptjs, Zod, Helmet, CORS, express-rate-limit, Multer, json2csv, pdfkit |
| **Frontend** | React 18, Vite, React Router v6, Axios, Tailwind CSS 3.4, Recharts, React Hook Form, React Toastify, Context API |
| **Testing** | Jest + Supertest (backend), Vitest + RTL (frontend) |

---

## 📋 Prerequisites

- **Node.js** 18+ ([download](https://nodejs.org))
- **MongoDB** local (v6+) OR [MongoDB Atlas](https://www.mongodb.com/atlas) URI
- **npm** 9+
- Modern browser (Chrome, Firefox, Safari, Edge)

---

## 🚀 Quick Start

### 1. Clone / Extract Project

```bash
cd mern-fitness-tracker