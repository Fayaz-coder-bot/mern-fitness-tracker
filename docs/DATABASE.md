
### 📁 File 3/18 — `docs/DATABASE.md`

```markdown
# 🗄️ Database Schema

MongoDB database: `fitness_tracker`

---

## 👤 users

```js
{
  _id: ObjectId,
  name: String (required, trim, max 100),
  email: String (required, unique, lowercase, trim),
  password: String (required, min 6, bcrypt hashed, select: false),
  profilePic: String (default ""),
  settings: {
    units: "metric" | "imperial"  // default metric
    theme: "light" | "dark"       // default light
    notifications: Boolean         // default true
  },
  consent: Boolean (default false),
  createdAt: Date,
  updatedAt: Date
}