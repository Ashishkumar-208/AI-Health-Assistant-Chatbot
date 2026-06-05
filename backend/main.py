from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database.db import init_db
from routes.auth import router as auth_router
from routes.chat import router as chat_router
from routes.appointments import router as appointments_router
from routes.profile import router as profile_router
from routes.doctors import router as doctors_router
from routes.hospitals import router as hospitals_router
import uvicorn

app = FastAPI(
    title="AI Health Chatbot API",
    description="An AI-powered healthcare assistant platform",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize database tables on startup
@app.on_event("startup")
def startup():
    init_db()
    from seed_data import seed
    seed()
    print("✅ AI Health Chatbot API started")
    print("✅ SQLite database initialized")

app.include_router(auth_router)
app.include_router(chat_router)
app.include_router(appointments_router)
app.include_router(profile_router)
app.include_router(doctors_router)
app.include_router(hospitals_router)


@app.get("/")
async def root():
    return {"message": "AI Health Chatbot API", "version": "1.0.0", "status": "running"}


@app.get("/health")
async def health():
    return {"status": "healthy"}


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
