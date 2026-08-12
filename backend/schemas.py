from datetime import datetime
from typing import List

from pydantic import BaseModel, EmailStr


class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    username: str
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str


class ProductCreate(BaseModel):
    nombre: str
    descripcion: str
    marca: str
    cantidad: int
    precio: float


class ProductRead(BaseModel):
    id: int
    nombre: str
    descripcion: str
    marca: str
    cantidad: int
    precio: float

    class Config:
        from_attributes = True


class CartItemCreate(BaseModel):
    product_id: int
    amount: int


class ProductSchema(BaseModel):
    id: int
    nombre: str
    marca: str
    precio: float

    class Config:
        from_attributes = True


class CartItemResponse(BaseModel):
    id: int
    cart_id: int
    amount: int
    product: ProductSchema

    class Config:
        from_attributes = True


class DetalleOrdenBase(BaseModel):
    product_id: int
    amount: int


class OrdenResponse(BaseModel):
    id: int
    user_id: int
    total: float
    status: str
    created_at: datetime
    details: List[DetalleOrdenBase]

    class Config:
        from_attributes = True
