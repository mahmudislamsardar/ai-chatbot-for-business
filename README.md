# Apex AI — Business Chatbot

A professional AI-powered chatbot web application built for business clients. Features a clean, executive-grade UI with a React frontend and Node.js/Express backend powered by Claude (Anthropic).

![Tech Stack](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react) ![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat&logo=node.js) ![AI](https://img.shields.io/badge/AI-Claude%20Sonnet-8B5CF6?style=flat)

---

## Features

- 💬 Real-time AI chat powered by Claude Sonnet
- 🏢 Business-tuned system prompt (strategy, operations, communications)
- ⚡ Quick action suggestions in the sidebar
- 🔒 Rate limiting, CORS protection, and Helmet security headers
- 📱 Fully responsive — works on desktop and mobile
- 🧠 Per-session conversation memory (last 20 messages)
- ✨ Typing indicator and smooth animations

---

## Project Structure

```
ai-business-chatbot/
├── client/               # React frontend
│   ├── public/
│   └── src/
│       ├── components/   # UI components
│       ├── hooks/        # useChat custom hook
│       ├── utils/        # Formatting helpers
│       ├── App.js
│       └── index.js
├── server/               # Express backend
│   └── src/
│       └── index.js      # API routes + Anthropic integration
├── package.json          # Root scripts
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com/)

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/ai-business-chatbot.git
cd ai-business-chatbot
```

### 2. Install dependencies

```bash
npm run install:all
```

### 3. Configure environment variables

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:
```
ANTHROPIC_API_KEY=your_anthropic_api_key_here
PORT=5000
CLIENT_URL=http://localhost:3000
```

### 4. Run in development

```bash
# From the root directory
npm run dev
```

This starts both the React dev server (port 3000) and Express server (port 5000).

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/session` | Create a new chat session |
| POST | `/api/chat` | Send a message and get AI response |
| DELETE | `/api/session/:id` | Clear session history |
| GET | `/api/health` | Health check |

---

## Deployment

### Frontend (Vercel / Netlify)
```bash
cd client && npm run build
# Deploy the build/ folder
```

### Backend (Railway / Render / Heroku)
Set environment variables and deploy the `server/` folder.

> For production, update `CLIENT_URL` in the server's `.env` to your frontend domain.

---

## Customization

- **System prompt** — Edit `SYSTEM_PROMPT` in `server/src/index.js` to tailor the AI's personality
- **Quick actions** — Edit the `SUGGESTIONS` array in `client/src/components/Sidebar.jsx`
- **Branding** — Update colors in `client/src/index.css` CSS variables

---

## License

MIT
