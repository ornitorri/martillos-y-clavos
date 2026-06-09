import { Link } from "react-router-dom";

function Navbar() {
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

            <Link to="/" className="hover:text-orange-500 transition">
              Inicio
            </Link>

            <Link to="/about" className="hover:text-orange-500 transition">
              Acerca de
            </Link>

            <Link to="/mission" className="hover:text-orange-500 transition">
              Misión
            </Link>

            <Link to="/vision" className="hover:text-orange-500 transition">
              Visión
            </Link>

            <Link to="/contact" className="hover:text-orange-500 transition">
              Contacto
            </Link>

            <Link
              to="/admin"
              className="border border-orange-500 text-orange-500 px-4 py-2 rounded-lg hover:bg-orange-500 hover:text-white transition"
            >
              Administrador
            </Link>

            <Link
              to="/login"
              className="bg-orange-500 px-4 py-2 rounded-lg hover:bg-orange-600 transition"
            >
              Ingresar
            </Link>

          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;