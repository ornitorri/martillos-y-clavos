import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About";
import Cart from "./pages/Cart";

import Dashboard from "./pages/admin/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/about" element={<About />} />
        <Route path="/catalogo" element={<Home />} />
        <Route path="/cart" element={<Cart />} />

        <Route path="/admin" element={<Dashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;