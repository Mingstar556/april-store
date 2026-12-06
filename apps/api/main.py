import json
import os
import uuid
from contextlib import asynccontextmanager
from typing import List, Optional

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import (
    Column,
    DateTime,
    ForeignKey,
    Integer,
    String,
    Text,
    create_engine,
    func,
    text,
)
from sqlalchemy.orm import Session, declarative_base, relationship, sessionmaker

from seed_data import INITIAL_PRODUCTS

load_dotenv()

DEFAULT_MYSQL_URL = "mysql+pymysql://april_user:april_password@127.0.0.1:3306/april_store"
SQLITE_FALLBACK_URL = "sqlite:///./april_fallback.db"


def build_engine():
    configured_url = os.getenv("DATABASE_URL", DEFAULT_MYSQL_URL)
    if configured_url.startswith("mysql"):
        try:
            eng = create_engine(configured_url, pool_pre_ping=True, connect_args={"connect_timeout": 2})
            with eng.connect() as conn:
                conn.execute(text("SELECT 1"))
            return eng, "mysql"
        except Exception:
            # shortcut: falls back to local SQLite when MySQL is not running; set DATABASE_URL in production
            pass
    eng = create_engine(SQLITE_FALLBACK_URL, connect_args={"check_same_thread": False})
    return eng, "sqlite-fallback"


engine, DB_BACKEND = build_engine()
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    slug = Column(String(120), unique=True, nullable=False, index=True)
    name = Column(String(180), nullable=False)
    category = Column(String(40), nullable=False, index=True)
    subtitle = Column(String(255), nullable=False)
    price_cents = Column(Integer, nullable=False)
    fabric = Column(String(180), nullable=False)
    fit = Column(String(120), nullable=False)
    description = Column(Text, nullable=False)
    editorial_note = Column(Text, nullable=False)
    sizes_json = Column(Text, nullable=False)
    model_variant = Column(String(60), nullable=True)
    featured = Column(Integer, default=0, nullable=False)
    stock = Column(Integer, default=10, nullable=False)


class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    order_number = Column(String(32), unique=True, nullable=False, index=True)
    customer_name = Column(String(160), nullable=False)
    customer_email = Column(String(180), nullable=False)
    shipping_address = Column(String(255), nullable=False)
    city = Column(String(120), nullable=False)
    country = Column(String(120), nullable=False)
    total_cents = Column(Integer, nullable=False)
    status = Column(String(40), default="confirmed", nullable=False)
    created_at = Column(DateTime, server_default=func.now())

    items = relationship("OrderItem", back_populates="order", cascade="all, delete-orphan")


class OrderItem(Base):
    __tablename__ = "order_items"

    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(Integer, ForeignKey("orders.id", ondelete="CASCADE"), nullable=False)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    product_name = Column(String(180), nullable=False)
    size = Column(String(32), nullable=False)
    quantity = Column(Integer, nullable=False)
    unit_price_cents = Column(Integer, nullable=False)

    order = relationship("Order", back_populates="items")


class OrderItemIn(BaseModel):
    product_slug: str
    size: str = Field(..., min_length=1, max_length=32)
    quantity: int = Field(..., ge=1, le=20)


class OrderCreateIn(BaseModel):
    customer_name: str = Field(..., min_length=2, max_length=160)
    customer_email: EmailStr
    shipping_address: str = Field(..., min_length=5, max_length=255)
    city: str = Field(..., min_length=2, max_length=120)
    country: str = Field(..., min_length=2, max_length=120)
    items: List[OrderItemIn] = Field(..., min_length=1)


def serialize_product(p: Product) -> dict:
    return {
        "id": p.id,
        "slug": p.slug,
        "name": p.name,
        "category": p.category,
        "subtitle": p.subtitle,
        "price_cents": p.price_cents,
        "fabric": p.fabric,
        "fit": p.fit,
        "description": p.description,
        "editorial_note": p.editorial_note,
        "sizes": json.loads(p.sizes_json),
        "model_variant": p.model_variant,
        "featured": bool(p.featured),
        "stock": p.stock,
    }


def seed_database():
    db = SessionLocal()
    try:
        if db.query(Product).count() == 0:
            for item in INITIAL_PRODUCTS:
                db.add(Product(**item))
            db.commit()
    finally:
        db.close()


@asynccontextmanager
async def lifespan(_app: FastAPI):
    Base.metadata.create_all(bind=engine)
    seed_database()
    yield


app = FastAPI(title="April Menswear API", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/api/health")
def health():
    return {"status": "ok", "brand": "April", "database": DB_BACKEND}


@app.get("/api/products")
def list_products(
    category: Optional[str] = Query(default=None),
    featured: Optional[bool] = Query(default=None),
    db: Session = Depends(get_db),
):
    query = db.query(Product)
    if category and category != "all":
        query = query.filter(Product.category == category)
    if featured is not None:
        query = query.filter(Product.featured == (1 if featured else 0))
    products = query.order_by(Product.id.asc()).all()
    return {"products": [serialize_product(p) for p in products]}


@app.get("/api/products/{slug}")
def get_product(slug: str, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.slug == slug).first()
    if not product:
        raise HTTPException(status_code=404, detail="Garment not found")
    return {"product": serialize_product(product)}


@app.post("/api/orders", status_code=201)
def create_order(payload: OrderCreateIn, db: Session = Depends(get_db)):
    total_cents = 0
    order_items = []

    for line in payload.items:
        product = db.query(Product).filter(Product.slug == line.product_slug).first()
        if not product:
            raise HTTPException(status_code=404, detail=f"Product '{line.product_slug}' not found")
        allowed_sizes = json.loads(product.sizes_json)
        if line.size not in allowed_sizes:
            raise HTTPException(status_code=400, detail=f"Invalid size '{line.size}' for {product.name}")

        total_cents += product.price_cents * line.quantity
        order_items.append(
            OrderItem(
                product_id=product.id,
                product_name=product.name,
                size=line.size,
                quantity=line.quantity,
                unit_price_cents=product.price_cents,
            )
        )

    order_number = f"APR-{uuid.uuid4().hex[:8].upper()}"
    order = Order(
        order_number=order_number,
        customer_name=payload.customer_name.strip(),
        customer_email=payload.customer_email,
        shipping_address=payload.shipping_address.strip(),
        city=payload.city.strip(),
        country=payload.country.strip(),
        total_cents=total_cents,
        status="confirmed",
        items=order_items,
    )
    db.add(order)
    db.commit()
    db.refresh(order)

    return {
        "order": {
            "order_number": order.order_number,
            "status": order.status,
            "total_cents": order.total_cents,
            "customer_name": order.customer_name,
            "items_count": sum(i.quantity for i in order.items),
        }
    }
