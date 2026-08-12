import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

function Home() {
  const [productos, setProductos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const respuesta = await fetch(`${API_URL}/products`);
        const data = await respuesta.json();
        if (respuesta.ok) {
          setProductos(data);
        }
      } catch (error) {
        console.error(error);
      }
    };

    cargarProductos();
  }, []);

  const filteredProductos = productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const agregarAlCarrito = async (producto) => {
    try {
      const respuesta = await fetch(`${API_URL}/cart`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ product_id: producto.id, amount: 1 }),
      });

      if (!respuesta.ok) {
        const errorData = await respuesta.json();
        throw new Error(errorData.detail || "Error al agregar al carrito");
      }

      window.dispatchEvent(new Event("cartUpdated"));
      alert(`${producto.nombre} agregado al carrito`);
    } catch (error) {
      console.error(error);
      alert("No se pudo agregar el producto al carrito.");
    }
  };

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="bg-gray-800 text-white min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-10">
          <h1 className="text-6xl font-bold mb-6">
            Todo para tu proyecto de construcción
          </h1>

          <p className="text-xl text-gray-300 mb-8">
            Herramientas, materiales, pinturas,
            acero, cemento y mucho más.
          </p>

          <Link
            to="/catalogo"
            className="inline-block bg-orange-500 px-8 py-4 rounded-lg text-lg hover:bg-orange-600 transition"
          >
            Ver Catálogo
          </Link>
        </div>
      </section>

      {/* CATÁLOGO */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Productos Disponibles
          </h2>

          <div className="mb-8 flex justify-center">
            <input
              type="search"
              value={searchTerm}
              onChange={handleSearch}
              placeholder="Buscar producto por nombre"
              className="w-full max-w-xl border border-gray-300 rounded-full px-5 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {filteredProductos.length === 0 ? (
              <p className="col-span-full text-center text-gray-600">
                No hay productos disponibles que coincidan con la búsqueda.
              </p>
            ) : (
              filteredProductos.map((producto) => (
                <div key={producto.id} className="bg-gray-100 p-8 rounded-xl shadow hover:shadow-xl transition">
                  <h3 className="text-2xl font-bold mb-3 text-gray-800">{producto.nombre}</h3>
                  <p className="text-gray-600 mb-3">{producto.descripcion}</p>
                  <p className="text-sm text-gray-500">Marca: {producto.marca}</p>
                  <p className="text-sm text-gray-500">Stock: {producto.cantidad}</p>
                  <p className="text-xl font-bold text-orange-500 mt-4">$ {Number(producto.precio).toLocaleString("es-CO")}</p>
                  <button
                    onClick={() => agregarAlCarrito(producto)}
                    className="mt-6 w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition"
                  >
                    Agregar al carrito
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Nuestras Categorías
          </h2>

          <div className="grid md:grid-cols-4 gap-8">

            <div className="bg-gray-100 p-8 rounded-xl shadow hover:shadow-xl transition">
              <h3 className="text-2xl mb-3">🔨 Herramientas</h3>
              <p>
                Martillos, taladros, llaves y equipos profesionales.
              </p>
            </div>

            <div className="bg-gray-100 p-8 rounded-xl shadow hover:shadow-xl transition">
              <h3 className="text-2xl mb-3">🧱 Materiales</h3>
              <p>
                Cemento, arena, ladrillos y agregados.
              </p>
            </div>

            <div className="bg-gray-100 p-8 rounded-xl shadow hover:shadow-xl transition">
              <h3 className="text-2xl mb-3">🎨 Pinturas</h3>
              <p>
                Pinturas para interiores y exteriores.
              </p>
            </div>

            <div className="bg-gray-100 p-8 rounded-xl shadow hover:shadow-xl transition">
              <h3 className="text-2xl mb-3">⚡ Eléctricos</h3>
              <p>
                Cables, enchufes, iluminación y accesorios eléctricos.
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Home;