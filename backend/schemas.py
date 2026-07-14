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
