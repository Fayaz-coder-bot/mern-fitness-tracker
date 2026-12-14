# 👨‍💻 Developer Guide

## 🏗️ Architecture
- **Backend:** Node/Express REST API (CommonJS). Controllers → Models → MongoDB.
- **Frontend:** React SPA (ESM, Vite). Context API for state, Axios for API.

## 📝 Conventions
- **Backend:** `camelCase` for files/functions, `UPPER_SNAKE` for constants. Try/catch wrapped in `asyncHandler`.
- **Frontend:** `PascalCase` for components, `camelCase` for utils/hooks.

## 🧩 Adding a New Feature
1. **Model:** Create `src/models/Feature.js`.
2. **Validator:** Zod schema in `src/validators/feature.validator.js`.
3. **Controller:** `src/controllers/feature.controller.js` using `asyncHandler`.
4. **Routes:** `src/routes/feature.routes.js` (protect + validate).
5. **Wire:** Add to `src/routes/index.js`.
6. **Frontend API:** Create `src/api/feature.api.js`.
7. **Frontend UI:** Add Page/Component in `src/pages` / `src/components`.

## 🎨 Frontend Patterns
- Use `Input`, `Select`, `Button` from `components/common`.
- Use `react-hook-form` for forms.
- Use `toast` for success/error messages.
- Use Recharts inside `ResponsiveContainer` for charts.

## 🔒 Security Checklist
- Always use `protect` middleware.
- Always filter by `user: req.user._id`.
- Validate all inputs with Zod.
- Never return passwords (`select: false`).