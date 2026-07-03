import { useState } from "react";
import { useCarritoContext } from "../context/CartContext.tsx";
import type { Product } from "../data/products.ts";

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCarritoContext();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const formatPrice = (precio: number) =>
    new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(precio);

  return (
    <div className="card h-100 shadow-sm">
      <img
        src={product.img}
        className="card-img-top p-3"
        alt={product.nombre}
        loading="lazy"
        style={{ objectFit: "contain", height: "220px", background: "#f8f9fa" }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.nombre}</h5>
        <h6 className="card-subtitle mb-2 text-muted">{product.marca}</h6>
        <p className="card-text fs-5 fw-bold mb-1">{formatPrice(product.precio)}</p>
        <p className={`card-text mb-3 ${product.stock <= 2 ? "text-danger" : "text-success"}`}>
          {product.stock <= 2 ? `⚠ Solo ${product.stock} en stock` : `✓ Stock: ${product.stock}`}
        </p>

        <div className="mt-auto">
          <div className="input-group mb-2">
            <span className="input-group-text">Cant.</span>
            <input
              type="number"
              className="form-control"
              min={1}
              max={product.stock}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Math.min(Number(e.target.value), product.stock)))}
            />
          </div>
          <button
            className={`btn w-100 ${added ? "btn-success" : "btn-primary"}`}
            onClick={handleAdd}
            disabled={product.stock === 0}
          >
            {added ? "✓ Agregado" : product.stock === 0 ? "Sin stock" : "Agregar al carrito"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
