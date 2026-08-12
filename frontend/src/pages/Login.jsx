import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const respuesta = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
        }),
      });

      const data = await respuesta.json();

      if (!respuesta.ok) {
        alert(data.detail || "Credenciales inválidas");
        return;
      }

      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("user_name", formData.username);

      if (formData.username === "admin" || formData.username === "admin@test.com") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error(error);
      alert("No se pudo conectar con el servidor");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        backgroundColor: "#f4f4f4",
      }}
    >
      <div
        style={{
          flex: 1,
          background:
            "linear-gradient(135deg, #111827, #374151)",
          color: "white",
          padding: "60px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <h1
          style={{
            fontSize: "50px",
            marginBottom: "20px",
            color: "#F97316",
          }}
        >
          MARTILLOS & CLAVOS
        </h1>

        <h2>Materiales para Construcción</h2>

        <p style={{ marginTop: "20px", maxWidth: "500px" }}>
          Encuentra herramientas, cemento,
          acero, pinturas y todo lo necesario
          para construir tus proyectos.
        </p>
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "400px",
            background: "white",
            padding: "40px",
            borderRadius: "15px",
            boxShadow: "0 10px 30px rgba(0,0,0,.15)",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              marginBottom: "25px",
            }}
          >
            Iniciar Sesión
          </h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="username"
              placeholder="Usuario o correo"
              value={formData.username}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "15px",
              }}
            />

            <input
              type="password"
              name="password"
              placeholder="Contraseña"
              value={formData.password}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "15px",
              }}
            />

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "12px",
                background: "#F97316",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              Ingresar
            </button>
          </form>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px" }}>
            <button
              type="button"
              onClick={() => navigate("/", { replace: true })}
              style={{
                padding: "12px 20px",
                background: "#e5e7eb",
                color: "#111827",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Volver
            </button>

            <Link
              to="/register"
              style={{
                color: "#F97316",
                fontWeight: "bold",
                textDecoration: "none",
              }}
            >
              Regístrate
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;