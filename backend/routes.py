import traceback

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

try:
    from .auth import create_access_token, hash_password, verify_password
    from .database import get_db
    from .models import Product, User
    from .schemas import ProductCreate, ProductRead, Token, UserCreate, UserLogin
except ImportError:
    from auth import create_access_token, hash_password, verify_password
    from database import get_db
    from models import Product, User
    from schemas import ProductCreate, ProductRead, Token, UserCreate, UserLogin

router = APIRouter()


@router.get("/health")
def health():
    return {"status": "ok"}


@router.post("/register")
def register(user: UserCreate, db: Session = Depends(get_db)):
    try:
        existing = db.query(User).filter(User.username == user.username).first()

        if existing:
            raise HTTPException(status_code=400, detail="El usuario ya existe")

        new_user = User(
            username=user.username,
            email=user.email,
            password=hash_password(user.password),
        )

        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        return {"mensaje": "Usuario registrado correctamente"}

    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e)) from e


@router.post("/login", response_model=Token)
def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = (
        db.query(User)
        .filter((User.username == user.username) | (User.email == user.username))
        .first()
    )

    if not db_user or not verify_password(user.password, db_user.password):
        raise HTTPException(status_code=401, detail="Credenciales inválidas")

    token = create_access_token({"sub": db_user.username})
    return {"access_token": token, "token_type": "bearer"}


@router.get("/products", response_model=list[ProductRead])
def list_products(db: Session = Depends(get_db)):
    return db.query(Product).order_by(Product.id.desc()).all()


@router.post("/products", response_model=ProductRead)
def create_product(product: ProductCreate, db: Session = Depends(get_db)):
    db_product = Product(
        nombre=product.nombre,
        descripcion=product.descripcion,
        marca=product.marca,
        cantidad=product.cantidad,
        precio=product.precio,
    )

    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product


@router.delete("/products/{product_id}")
def delete_product(product_id: int, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Producto no encontrado")

    db.delete(product)
    db.commit()
    return {"mensaje": "Producto eliminado correctamente"}