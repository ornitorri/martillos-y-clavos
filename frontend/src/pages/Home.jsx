import Navbar from "../components/Navbar";

function Home() {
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

          <button className="bg-orange-500 px-8 py-4 rounded-lg text-lg hover:bg-orange-600 transition">
            Ver Catálogo
          </button>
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