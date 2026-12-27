<div align="center">

# 🛠️ DukaanKonnect AI Insights

**A customer chat assistant and an AI insights dashboard for home services**

![React](https://img.shields.io/badge/React-Vite-61DAFB?logo=react&logoColor=black)
![Node](https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![Gemini](https://img.shields.io/badge/Google-Gemini_API-4285F4?logo=google&logoColor=white)

[Features](#-features) • [How it works](#-how-it-works) • [Setup](#-setup) • [API](#-api-reference) • [Roadmap](#-limitations-and-roadmap)

</div>

---

## ✨ Features

- 💬 **Customer chat assistant** that collects the problem, area and preferred time
- 🧠 **One-click AI analysis**: summary, intent, sentiment, urgency and next action
- 📊 **Dashboard** showing total, analysed and high-urgency conversations
- 🔐 **Admin login screen** using JWT
- 🔁 **Model fallback** when a Gemini model is busy or times out
- 🚦 **Rate limiting** on the login and chat endpoints

## 🔄 How it works

```mermaid
flowchart LR
    C[Customer] -->|message| R[React app]
    A[Admin] -->|login and review| R
    R -->|REST| E[Express API]
    E -->|store| M[(MongoDB)]
    E -->|reply and analysis| G[Gemini API]
```

## 🚀 Setup

**Prerequisites:** Node.js 20.11 or later, MongoDB (local or Atlas) and a [Gemini API key](https://aistudio.google.com/apikey).

```bash
git clone https://github.com/viveks-002/dukaan-konnect-ai-insights.git
cd dukaan-konnect-ai-insights
```

<details>
<summary><b>1. Backend</b></summary>

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/dukaankonnect
GEMINI_API_KEY=your_key
GEMINI_MODEL=gemini-3.8-flash
ADMIN_PASSWORD=choose_a_strong_password
JWT_SECRET=a_long_random_string
```

```bash
npm run dev
```

</details>

<details>
<summary><b>2. Frontend (second terminal)</b></summary>

```bash
cd frontend
npm install
npm run dev
```

| Page | URL |
|---|---|
| Customer chat | http://localhost:5173/chat |
| Admin dashboard | http://localhost:5173 |

</details>

## 📡 API reference

<details>
<summary><b>View endpoints</b></summary>

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/login` | Get an admin token |
| POST | `/api/chat` | Send a customer message |
| GET, POST | `/api/conversations` | List or create conversations |
| GET, DELETE | `/api/conversations/:id` | View or delete a conversation |
| GET | `/api/analysis` | List all analyses |
| GET, POST | `/api/analysis/:conversationId` | View or generate an analysis |
| GET | `/api/health` | Health check |

</details>

<details>
<summary><b>Sample chat request</b></summary>

```json
{
  "customerName": "Rahul",
  "service": "Electrician",
  "message": "My fan is sparking. Can someone come today?"
}
```

</details>

## 📁 Project structure

```
backend/    config, models, controllers, routes, services, middleware
frontend/   components, pages, services
```

## ⚠️ Limitations and roadmap

This is a learning project. **Do not use it with real customer data yet.**

- [ ] Enforce admin authentication on the conversation and analysis APIs (the login currently guards only the UI)
- [ ] Tie each chat to a signed session token
- [ ] Add service-wise demand and sentiment charts
- [ ] Add automated tests

## 👤 Author

**Vivek Kumar Singh**: [GitHub](https://github.com/viveks-002) • [LinkedIn](https://linkedin.com/in/viveksingh002)
