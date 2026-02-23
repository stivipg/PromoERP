from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .db.database import engine, Base, SessionLocal
from .db import models
from .api.endpoints import router as api_router
from .api.auth import router as auth_router
from .core.security import get_password_hash

# Kreiraj tabele u bazi ako ne postoje (samo za MVP umjesto Alembic-a)
Base.metadata.create_all(bind=engine)

# Seedovanje startnog admina
def create_initial_admin():
    db = SessionLocal()
    try:
        user = db.query(models.User).filter(models.User.email == "admin@printshop.local").first()
        if not user:
            admin_user = models.User(
                email="admin@printshop.local",
                role=models.UserRole.ADMIN,
                hashed_password=get_password_hash("admin123"),
                is_active=True
            )
            db.add(admin_user)
            db.commit()
        else:
            # U slucaju da postoji stari testni korisnik sa losom lozinkom "hashed", azuriramo ga
            if not user.hashed_password.startswith("$2b$"):
                 user.hashed_password = get_password_hash("admin123")
                 db.commit()
    finally:
        db.close()

create_initial_admin()

app = FastAPI(title="PrintShop ERP API", version="1.0.0")

# CORS podešavanja za React Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # U produkciji samo konkretan domen
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router, prefix="/api")
app.include_router(api_router, prefix="/api")

@app.get("/")
def read_root():
    return {"message": "Welcome to PrintShop ERP API"}
