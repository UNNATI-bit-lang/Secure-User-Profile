from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from routes import router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Secure User Profile System")

# ✅ CORS CONFIG (ADD THIS)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ INCLUDE ROUTES AFTER CORS
app.include_router(router)
