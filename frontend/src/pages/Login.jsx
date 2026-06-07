import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [formData, setFormData] = useState({
    correo: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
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

          <input
            type="email"
            name="correo"
            placeholder="Correo"
            value={formData.correo}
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

          <p
            style={{
              textAlign: "center",
              marginTop: "20px",
            }}
          >
            ¿No tienes cuenta?

            <Link to="/register">
              {" "}Regístrate
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;