import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">

          <div>
            <h1 className="text-2xl font-bold text-orange-500">
              🔨 Martillos & Clavos
            </h1>
          </div>

          <div className="flex gap-6">
            <Link to="/" className="hover:text-orange-500">
              Inicio
            </Link>

            <Link to="/about" className="hover:text-orange-500">
              Acerca de
            </Link>

            <Link to="/mission" className="hover:text-orange-500">
              Misión
            </Link>

            <Link to="/vision" className="hover:text-orange-500">
              Visión
            </Link>

            <Link to="/contact" className="hover:text-orange-500">
              Contacto
            </Link>

            <Link
              to="/login"
              className="bg-orange-500 px-4 py-2 rounded-lg hover:bg-orange-600"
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