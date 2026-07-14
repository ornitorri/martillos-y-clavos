import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

function Home() {
  const [productos, setProductos] = useState([]);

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

          <div className="grid md:grid-cols-3 gap-8">
            {productos.length === 0 ? (
              <p className="col-span-full text-center text-gray-600">
                No hay productos disponibles por el momento.
              </p>
            ) : (
              productos.map((producto) => (
                <div key={producto.id} className="bg-gray-100 p-8 rounded-xl shadow hover:shadow-xl transition">
                  <h3 className="text-2xl font-bold mb-3 text-gray-800">{producto.nombre}</h3>
                  <p className="text-gray-600 mb-3">{producto.descripcion}</p>
                  <p className="text-sm text-gray-500">Marca: {producto.marca}</p>
                  <p className="text-sm text-gray-500">Stock: {producto.cantidad}</p>
                  <p className="text-xl font-bold text-orange-500 mt-4">$ {Number(producto.precio).toLocaleString("es-CO")}</p>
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