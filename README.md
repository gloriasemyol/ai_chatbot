# 🤖 ai_chatbot

A full-stack AI chatbot with real-time chat, chat history, personalization and an admin dashboard.

🔗 **Live demo:** ai-chatbot-mu-seven-27.vercel.app
🖥️ **API:** https://ai-chatbot-lkqe.onrender.com

## ✨ Features
- JWT authentication (sign up / log in)
- Real-time chat with Socket.io
- AI replies via an OpenAI-compatible API (Groq / OpenAI)
- Chat history saved in MongoDB
- Chat categories: casual, professional, creative
- Personalization: chatbot name, dark/light theme, 👍👎 ratings
- Admin dashboard with usage analytics
- Rate limiting, input validation, Helmet security, response caching

## 🛠️ Tech Stack
React (Vite) · Tailwind CSS · Node.js · Express · MongoDB (Mongoose) · Socket.io · JWT

## 🚀 Run Locally
```bash
git clone https://github.com/gloriasemyol/ai_chatbot.git
cd ai_chatbot

# backend
cd server
npm install
# create server/.env (see below)
npm run dev

# frontend (new terminal)
cd client
npm install
npm run dev
```

## 🔐 Environment Variables (`server/.env`)
```
PORT=5000
MONGO_URI=your_mongodb_atlas_string
JWT_SECRET=your_secret
CLIENT_URL=http://localhost:5173
AI_API_URL=https://api.groq.com/openai/v1/chat/completions
AI_API_KEY=your_ai_key
AI_MODEL=llama-3.3-70b-versatile
```

## 📡 API
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Sign up |
| POST | /api/auth/login | Log in |
| GET | /api/auth/me | Current user |
| POST | /api/chat | Send a message (REST) |
| GET | /api/conversations | List chats |
| GET | /api/conversations/:id | Open a chat |
| DELETE | /api/conversations/:id | Delete a chat |
| PUT | /api/user/preferences | Update name/theme |
| PATCH | /api/user/messages/:id/rate | Rate a reply |
| GET | /api/admin/stats | Admin analytics |

Socket event: `chat:send` → `chat:reply` / `chat:error`

## 🔮 Future Plans
- Streaming replies (word by word)
- Multilingual support
- Voice input/output
- Google Calendar integration
- Custom AI tuning for specialized use cases
