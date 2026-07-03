import { useCarritoContext } from "../context/CartContext.tsx";

const Cart = ({ onContinueShopping }: { onContinueShopping: () => void }) => {
  const { carrito, removeItem, emptyCart, getItemQuantity, getTotalPrice } = useCarritoContext();

  const formatPrice = (precio: number) =>
    new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(precio);

  if (carrito.length === 0) {
    return (
      <div className="text-center py-5">
        <p className="display-1 mb-3" role="img" aria-label="carrito vacío">🛒</p>
        <h3 className="mb-3">Tu carrito está vacío</h3>
        <button className="btn btn-primary btn-lg" onClick={onContinueShopping}>
          Ir a comprar
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">
          Carrito <span className="badge bg-primary">{getItemQuantity()}</span>
        </h2>
        <button className="btn btn-outline-danger" onClick={emptyCart}>
          Vaciar carrito
        </button>
      </div>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">Producto</th>
              <th scope="col">Cantidad</th>
              <th scope="col">Subtotal</th>
              <th scope="col"></th>
            </tr>
          </thead>
          <tbody>
            {carrito.map((item) => (
              <tr key={item.id}>
                <td style={{ width: "80px" }}>
                  <img
                    src={item.img}
                    alt={item.nombre}
                    className="img-fluid rounded"
                    style={{ maxHeight: "70px" }}
                  />
                </td>
                <td>{item.nombre}</td>
                <td>x{item.quantity}</td>
                <td>{formatPrice(item.precio * item.quantity)}</td>
                <td className="text-end">
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => removeItem(item.id)}
                    aria-label="Eliminar"
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card mt-4">
        <div className="card-body d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
          <div>
            <span className="fs-5">Total: </span>
            <span className="fs-3 fw-bold">{formatPrice(getTotalPrice())}</span>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-secondary" onClick={onContinueShopping}>
              Seguir comprando
            </button>
            <button className="btn btn-success">Finalizar compra</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
