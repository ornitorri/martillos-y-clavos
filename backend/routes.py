import traceback

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, joinedload

from auth import create_access_token, hash_password, verify_password
from database import get_db
from models import Cart, CartItem, DetalleOrden, Order, Product, User
from schemas import (
    CartItemCreate,
    CartItemResponse,
    ProductCreate,
    ProductRead,
    Token,
    UserCreate,
    UserLogin,
)

router = APIRouter()

USER_ID_SIMULADO = 1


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


@router.put("/products/{product_id}", response_model=ProductRead)
def update_product(product_id: int, product: ProductCreate, db: Session = Depends(get_db)):
    db_product = db.query(Product).filter(Product.id == product_id).first()
    if not db_product:
        raise HTTPException(status_code=404, detail="Producto no encontrado")

    db_product.nombre = product.nombre
    db_product.descripcion = product.descripcion
    db_product.marca = product.marca
    db_product.cantidad = product.cantidad
    db_product.precio = product.precio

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


@router.get("/cart", response_model=list[CartItemResponse])
def get_cart(db: Session = Depends(get_db)):
    cart = (
        db.query(Cart)
        .filter(Cart.user_id == USER_ID_SIMULADO)
        .options(joinedload(Cart.items).joinedload(CartItem.product))
        .first()
    )
    if not cart:
        return []
    return cart.items


@router.post("/cart", response_model=CartItemResponse)
def add_to_cart(item: CartItemCreate, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == item.product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Producto no encontrado")

    cart = db.query(Cart).filter(Cart.user_id == USER_ID_SIMULADO).first()
    if not cart:
        cart = Cart(user_id=USER_ID_SIMULADO)
        db.add(cart)
        db.commit()
        db.refresh(cart)

    cart_item = (
        db.query(CartItem)
        .filter(CartItem.cart_id == cart.id, CartItem.product_id == item.product_id)
        .first()
    )

    if cart_item:
        cart_item.amount += item.amount
    else:
        cart_item = CartItem(
            cart_id=cart.id,
            product_id=item.product_id,
            amount=item.amount,
        )
        db.add(cart_item)

    db.commit()
    db.refresh(cart_item)
    return cart_item


@router.put("/cart/{product_id}", response_model=CartItemResponse)
def update_cart_item(product_id: int, item: CartItemCreate, db: Session = Depends(get_db)):
    cart = db.query(Cart).filter(Cart.user_id == USER_ID_SIMULADO).first()
    if not cart:
        raise HTTPException(status_code=404, detail="Carrito no encontrado")

    cart_item = (
        db.query(CartItem)
        .filter(CartItem.cart_id == cart.id, CartItem.product_id == product_id)
        .first()
    )
    if not cart_item:
        raise HTTPException(status_code=404, detail="Item de carrito no encontrado")

    cart_item.amount = item.amount
    db.commit()
    db.refresh(cart_item)
    return cart_item


@router.delete("/cart/{product_id}")
def delete_cart_item(product_id: int, db: Session = Depends(get_db)):
    cart = db.query(Cart).filter(Cart.user_id == USER_ID_SIMULADO).first()
    if not cart:
        raise HTTPException(status_code=404, detail="Carrito no encontrado")

    deleted = (
        db.query(CartItem)
        .filter(CartItem.cart_id == cart.id, CartItem.product_id == product_id)
        .delete()
    )
    db.commit()
    if not deleted:
        raise HTTPException(status_code=404, detail="Item de carrito no encontrado")
    return {"success": True}


@router.post("/orders")
def create_order(db: Session = Depends(get_db)):
    cart = (
        db.query(Cart)
        .filter(Cart.user_id == USER_ID_SIMULADO)
        .options(joinedload(Cart.items).joinedload(CartItem.product))
        .first()
    )
    if not cart or not cart.items:
        raise HTTPException(status_code=400, detail="El carrito está vacío o no existe")

    total = 0.0
    new_order = Order(user_id=USER_ID_SIMULADO, total=0.0)
    db.add(new_order)
    db.commit()
    db.refresh(new_order)

    for item in cart.items:
        if not item.product:
            raise HTTPException(status_code=404, detail=f"Producto con ID {item.product_id} no encontrado")
        subtotal = float(item.product.precio) * item.amount
        total += subtotal
        detalle = DetalleOrden(
            order_id=new_order.id,
            product_id=item.product_id,
            amount=item.amount,
            unit_price=float(item.product.precio),
        )
        db.add(detalle)
        db.delete(item)

    new_order.total = total
    db.commit()
    db.refresh(new_order)

    return {"order_id": new_order.id, "total": total}
