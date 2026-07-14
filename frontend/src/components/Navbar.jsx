import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem("access_token") && localStorage.getItem("user_name") === "admin";

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user_name");
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">

          <div>
            <h1 className="text-2xl font-bold text-orange-500">
              🔨 Martillos & Clavos
            </h1>
          </div>

          <div className="flex items-center gap-6">



            <Link to="/" className="hover:text-orange-500 transition">Inicio</Link>
            <Link
            to="/about"
            className="hover:text-orange-500 transition"
            >
            Acerca de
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