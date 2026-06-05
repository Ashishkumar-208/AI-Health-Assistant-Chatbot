# 🏥 AI Health Chatbot

> An AI-powered healthcare assistant platform that helps users interact with an intelligent health chatbot, manage appointments, maintain conversation history, and access healthcare assistance through a modern web interface.

![AI Health Chatbot](https://img.shields.io/badge/Version-1.0.0-purple?style=for-the-badge)
![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-green?style=for-the-badge&logo=fastapi)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![Gemini](https://img.shields.io/badge/Gemini-1.5_Flash-orange?style=for-the-badge&logo=google)
![SQLite](https://img.shields.io/badge/SQLite-3-lightblue?style=for-the-badge&logo=sqlite)

---

## ✨ Features

- 🤖 **AI Health Chat** — Powered by Google Gemini 1.5 Flash
- 📅 **Appointment Management** — Book, view, reschedule and cancel appointments
- 💬 **Chat History** — All conversations saved and organized
- 👤 **Profile Management** — Update personal information and password
- 🔒 **Secure Authentication** — JWT-based auth with bcrypt password hashing
- 📱 **Responsive UI** — Works on desktop, tablet, and mobile

---

## 🛠 Tech Stack

| Layer    | Technology                                  |
|----------|---------------------------------------------|
| Frontend | React 19, React Router, Axios, Vite         |
| Backend  | FastAPI, SQLAlchemy, SQLite, Uvicorn        |
| AI       | Google Gemini 1.5 Flash API                 |
| Auth     | JWT (python-jose), bcrypt (passlib)         |
| Database | SQLite (via SQLAlchemy ORM)                 |

---

## 📁 Project Structure

```
ai-health-assistant/
├── backend/
│   ├── database/
│   │   ├── db.py          # SQLAlchemy engine & session
│   │   ├── models.py      # ORM models (User, Chat, Message, Appointment)
│   │   └── schemas.py     # Pydantic schemas
│   ├── routes/
│   │   ├── auth.py        # Signup, Login, Me
│   │   ├── chat.py        # Chat CRUD + Gemini integration
│   │   ├── appointments.py
│   │   └── profile.py
│   ├── services/
│   │   ├── auth_service.py   # JWT + password hashing
│   │   └── gemini_service.py # Google Gemini API wrapper
│   ├── config.py
│   ├── main.py
│   └── requirements.txt
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Landing.jsx       # Public landing page
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── Dashboard.jsx     # Main app shell
    │   │   ├── AIChat.jsx        # ChatGPT-like chat UI
    │   │   ├── Appointments.jsx  # Book & manage appointments
    │   │   └── Profile.jsx       # User profile & password
    │   ├── services/
    │   │   └── api.js            # Axios API layer
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    └── package.json
```

---

## 🚀 Setup & Run

### Prerequisites
- Python 3.10+
- Node.js 18+
- Google Gemini API Key → [Get it here](https://aistudio.google.com/app/apikey)

---

### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY and a SECRET_KEY

# Run the server
uvicorn main:app --reload --port 8000
```

API will be running at: `http://localhost:8000`  
Interactive docs at: `http://localhost:8000/docs`

---

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

App will be running at: `http://localhost:5173`

---

## ⚙️ Environment Variables

Create `backend/.env`:

```env
GEMINI_API_KEY=your_gemini_api_key_here
SECRET_KEY=your-super-secret-jwt-key
DATABASE_URL=sqlite:///./database.db
ACCESS_TOKEN_EXPIRE_MINUTES=2880
```

---

## 🗄️ Database Schema

```sql
users        (id, name, email, password, phone, created_at)
chats        (id, user_id, title, created_at, updated_at)
messages     (id, chat_id, role, content, timestamp)
appointments (id, user_id, doctor_name, specialization, appointment_date,
              appointment_time, reason, status, created_at)
```

---

## 📌 API Endpoints

| Method | Endpoint                         | Description               |
|--------|----------------------------------|---------------------------|
| POST   | `/api/auth/signup`               | Register new user         |
| POST   | `/api/auth/login`                | Login                     |
| GET    | `/api/auth/me`                   | Current user info         |
| GET    | `/api/chats`                     | List all chats            |
| POST   | `/api/chats`                     | Create new chat           |
| POST   | `/api/chats/{id}/messages`       | Send message to Gemini    |
| DELETE | `/api/chats/{id}`                | Delete chat               |
| GET    | `/api/appointments`              | List user appointments    |
| POST   | `/api/appointments`              | Book appointment          |
| PUT    | `/api/appointments/{id}`         | Update appointment        |
| DELETE | `/api/appointments/{id}`         | Cancel appointment        |
| GET    | `/api/profile`                   | Get profile               |
| PUT    | `/api/profile`                   | Update profile            |
| PUT    | `/api/profile/password`          | Change password           |

---

## 👨‍💻 Developer

Built as a **college major project** demonstrating:
- Full-stack development with FastAPI + React
- AI integration with Google Gemini
- JWT authentication & secure password storage
- RESTful API design
- SQLite with SQLAlchemy ORM
- Modern responsive UI design

---

## 📝 License

This project is for educational purposes.
