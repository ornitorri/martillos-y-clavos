from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

print("1 - Importando database")

try:
    from .database import Base, engine
    from .routes import router
except ImportError:
    from database import Base, engine
    from routes import router

print("2 - Importando routes")

print("3 - Creando tablas")

Base.metadata.create_all(bind=engine)

print("4 - Creando app")

app = FastAPI(title="Martillos y Clavos API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

print("5 - Incluyendo rutas")

app.include_router(router)

print("6 - Listo")