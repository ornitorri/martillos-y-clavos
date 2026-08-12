import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

function Navbar() {
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);
  const isAdmin = localStorage.getItem("access_token") && localStorage.getItem("user_name") === "admin";

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user_name");
    navigate("/login", { replace: true });
  };

  useEffect(() => {
    const getCartCount = async () => {
      try {
        const response = await fetch(`${API_URL}/cart`);
        if (!response.ok) {
          throw new Error("No se pudo obtener el carrito");
        }

        const cart = await response.json();
        const total = cart.reduce((sum, item) => sum + (item.amount || 0), 0);
        setCartCount(total);
      } catch (error) {
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");
        const total = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
        setCartCount(total);
      }
    };

    getCartCount();

    const updateCartCount = () => {
      getCartCount();
    };

    window.addEventListener("cartUpdated", updateCartCount);
    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  return (
    <nav className="bg-gray-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">

          <div>
            <h1 className="text-2xl font-bold text-orange-500">
              🔨 Martillos & Clavos
            </h1>
          </div>

          <div className="flex items-center gap-8">
            <Link to="/" className="hover:text-orange-500 transition">
              Inicio
            </Link>
            <Link to="/about" className="hover:text-orange-500 transition">
              Acerca de
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/cart"
              className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-lg hover:bg-gray-700 transition"
            >
              <span>🛒</span>
              <span>Carrito</span>
              {cartCount > 0 && (
                <span className="text-sm bg-orange-500 text-white rounded-full px-2">
                  {cartCount}
                </span>
              )}
            </Link>

            {!isAdmin && (
              <Link
                to="/login"
                className="bg-orange-500 px-4 py-2 rounded-lg hover:bg-orange-600 transition"
              >
                Ingresar
              </Link>
            )}

            {isAdmin && (
              <button
                onClick={handleLogout}
                className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Cerrar sesión
              </button>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;