import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const cargarCarrito = async () => {
      try {
        const respuesta = await fetch(`${API_URL}/cart`);
        const data = await respuesta.json();
        if (respuesta.ok) {
          setCartItems(data);
        }
      } catch (error) {
        console.error(error);
      }
    };

    cargarCarrito();
  }, []);

  const updateCartItems = (items) => {
    setCartItems(items);
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const removeItem = async (product_id) => {
    try {
      const respuesta = await fetch(`${API_URL}/cart/${product_id}`, {
        method: "DELETE",
      });
      if (!respuesta.ok) {
        throw new Error("No se pudo eliminar el item del carrito");
      }
      const updated = cartItems.filter((item) => item.product.id !== product_id);
      updateCartItems(updated);
    } catch (error) {
      console.error(error);
      alert("No se pudo eliminar el producto del carrito.");
    }
  };

  const changeQuantity = async (product_id, value) => {
    const item = cartItems.find((item) => item.product.id === product_id);
    if (!item) return;

    const newAmount = Math.max(1, item.amount + value);

    try {
      const respuesta = await fetch(`${API_URL}/cart/${product_id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ product_id, amount: newAmount }),
      });
      if (!respuesta.ok) {
        throw new Error("No se pudo actualizar la cantidad del carrito");
      }
      const updatedItem = await respuesta.json();
      const updated = cartItems.map((current) =>
        current.product.id === product_id ? updatedItem : current
      );
      updateCartItems(updated);
    } catch (error) {
      console.error(error);
      alert("No se pudo actualizar la cantidad.");
    }
  };

  const confirmPurchase = async () => {
    try {
      const respuesta = await fetch(`${API_URL}/orders`, {
        method: "POST",
      });
      if (!respuesta.ok) {
        const errorData = await respuesta.json();
        throw new Error(errorData.detail || "No se pudo confirmar la compra");
      }
      const data = await respuesta.json();
      setCartItems([]);
      window.dispatchEvent(new Event("cartUpdated"));
      alert(`Compra realizada. Orden #${data.order_id} total $${data.total}`);
    } catch (error) {
      console.error(error);
      alert("No se pudo confirmar la compra.");
    }
  };

  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.product.precio) * Number(item.amount || 1),
    0
  );

  return (
    <>
      <Navbar />

      <section className="bg-gray-100 min-h-screen py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between mb-10">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Carrito de Compras</h1>
              <p className="text-gray-600 mt-2">
                Revisa tus productos seleccionados y ajusta cantidades antes de comprar.
              </p>
            </div>
            <Link
              to="/catalogo"
              className="inline-block bg-orange-500 text-white px-5 py-3 rounded-lg hover:bg-orange-600 transition"
            >
              Volver al catálogo
            </Link>
          </div>

          {cartItems.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-10 text-center">
              <h2 className="text-2xl font-bold text-gray-800">Tu carrito está vacío</h2>
              <p className="text-gray-600 mt-3">Agrega productos desde el catálogo para comenzar.</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Producto</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precio</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cantidad</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subtotal</th>
                      <th className="px-6 py-3" />
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {cartItems.map((item) => (
                      <tr key={item.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{item.product.nombre}</div>
                          <div className="text-sm text-gray-500">Marca: {item.product.marca || "N/A"}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          $ {Number(item.product.precio).toLocaleString("es-CO", { minimumFractionDigits: 2 })}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => changeQuantity(item.product.id, -1)}
                              className="px-3 py-1 bg-gray-200 rounded-full"
                            >
                              -
                            </button>
                            <span className="text-sm text-gray-900">{item.amount || 1}</span>
                            <button
                              onClick={() => changeQuantity(item.product.id, 1)}
                              className="px-3 py-1 bg-gray-200 rounded-full"
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                          $ {Number(item.product.precio * (item.amount || 1)).toLocaleString("es-CO", { minimumFractionDigits: 2 })}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Total</h2>
                  <p className="text-gray-600 mt-1">$ {total.toLocaleString("es-CO", { minimumFractionDigits: 2 })}</p>
                </div>
                <button
                  type="button"
                  onClick={confirmPurchase}
                  className="w-full md:w-auto bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition"
                >
                  Confirmar compra
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Cart;
