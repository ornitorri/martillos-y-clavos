import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

function Dashboard() {
  const [producto, setProducto] = useState({
    nombre: "",
    descripcion: "",
    cantidad: "",
    marca: "",
    precio: "",
  });

  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(false);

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

  useEffect(() => {
    cargarProductos();
  }, []);

  const handleChange = (e) => {
    setProducto({
      ...producto,
      [e.target.name]: e.target.value,
    });
  };

  const guardarProducto = async (e) => {
    e.preventDefault();

    if (
      !producto.nombre ||
      !producto.descripcion ||
      !producto.cantidad ||
      !producto.marca ||
      !producto.precio
    ) {
      alert("Complete todos los campos");
      return;
    }

    setLoading(true);

    try {
      const respuesta = await fetch(`${API_URL}/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...producto,
          cantidad: Number(producto.cantidad),
          precio: Number(producto.precio),
        }),
      });

      const data = await respuesta.json();

      if (!respuesta.ok) {
        alert(data.detail || "No se pudo guardar el producto");
        return;
      }

      setProductos((prev) => [data, ...prev]);
      setProducto({
        nombre: "",
        descripcion: "",
        cantidad: "",
        marca: "",
        precio: "",
      });
      alert("Producto agregado correctamente");
    } catch (error) {
      console.error(error);
      alert("No se pudo conectar con el servidor");
    } finally {
      setLoading(false);
    }
  };

  const eliminarProducto = async (id) => {
    const confirmado = window.confirm("¿De verdad quieres eliminar este producto?");
    if (!confirmado) return;

    try {
      const respuesta = await fetch(`${API_URL}/products/${id}`, {
        method: "DELETE",
      });

      if (!respuesta.ok) {
        const data = await respuesta.json();
        alert(data.detail || "No se pudo eliminar el producto");
        return;
      }

      setProductos((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error(error);
      alert("No se pudo eliminar el producto");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}

      <aside className="w-72 bg-gray-900 text-white p-8">

        <h1 className="text-3xl font-bold text-orange-500 mb-10">
          🔨 Martillos & Clavos
        </h1>

        <nav className="space-y-5">

          <Link to="/admin" className="block hover:text-orange-500">
            📊 Panel Principal
          </Link>

          <button
            onClick={() => {
              localStorage.removeItem("access_token");
              localStorage.removeItem("user_name");
              window.location.href = "/login";
            }}
            className="block text-left hover:text-orange-500"
          >
            🚪 Salir
          </button>

        </nav>

      </aside>

      {/* Contenido */}

      <main className="flex-1 p-10">

        <h2 className="text-5xl font-bold text-gray-800 mb-8">
          Panel Administrador
        </h2>

        {/* Tarjetas */}

        <div className="grid md:grid-cols-3 gap-8 mb-10">

          <div className="bg-white rounded-xl shadow-lg p-8">

            <h3 className="text-xl font-bold">
              Productos
            </h3>

            <p className="text-5xl mt-5 text-orange-500">
              {productos.length}
            </p>

          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">

            <h3 className="text-xl font-bold">
              Marcas
            </h3>

            <p className="text-5xl mt-5 text-orange-500">
              --
            </p>

          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">

            <h3 className="text-xl font-bold">
              Inventario
            </h3>

            <p className="text-5xl mt-5 text-orange-500">
              {productos.length}
            </p>

          </div>

        </div>

        {/* Formulario */}

        <div className="bg-white rounded-xl shadow-lg p-8 mb-10">

          <h3 className="text-3xl font-bold mb-8 text-orange-500">
            Agregar Producto
          </h3>

          <form
            onSubmit={guardarProducto}
            className="space-y-5"
          >

            <input
              type="text"
              name="nombre"
              placeholder="Nombre del producto"
              value={producto.nombre}
              onChange={handleChange}
              className="w-full border p-4 rounded-lg"
            />

            <textarea
              name="descripcion"
              placeholder="Descripción del producto"
              value={producto.descripcion}
              onChange={handleChange}
              className="w-full border p-4 rounded-lg"
            />

            <div className="grid md:grid-cols-2 gap-5">

              <input
                type="number"
                name="cantidad"
                placeholder="Cantidad disponible"
                value={producto.cantidad}
                onChange={handleChange}
                className="border p-4 rounded-lg"
              />

              <input
                type="text"
                name="marca"
                placeholder="Marca"
                value={producto.marca}
                onChange={handleChange}
                className="border p-4 rounded-lg"
              />

            </div>

            <input
              type="number"
              step="0.01"
              name="precio"
              placeholder="Precio (Ej: 150000.00)"
              value={producto.precio}
              onChange={handleChange}
              className="w-full border p-4 rounded-lg"
            />

            <button
              disabled={loading}
              className="bg-orange-500 text-white px-8 py-4 rounded-lg hover:bg-orange-600 transition disabled:opacity-60"
            >
              {loading ? "Guardando..." : "Guardar Producto"}
            </button>

          </form>

        </div>

        {/* Tabla */}

        <div className="bg-white rounded-xl shadow-lg p-8">

          <h3 className="text-3xl font-bold mb-8 text-gray-800">
            Productos Registrados
          </h3>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b">

                  <th className="text-left p-3">Nombre</th>

                  <th className="text-left p-3">Marca</th>

                  <th className="text-left p-3">Cantidad</th>

                  <th className="text-left p-3">Precio</th>

                  <th className="text-center p-3">Acciones</th>

                </tr>

              </thead>

              <tbody>

                {productos.map((item, index) => (

                  <tr
                    key={index}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="p-3">{item.nombre}</td>

                    <td className="p-3">{item.marca}</td>

                    <td className="p-3">{item.cantidad}</td>

                    <td className="p-3">
                      $
                      {Number(item.precio).toLocaleString("es-CO", {
                        minimumFractionDigits: 2,
                      })}
                    </td>

                    <td className="text-center">

                      <button
                        onClick={() => eliminarProducto(item.id)}
                        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                      >
                        Eliminar
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;