import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About";
import Mission from "./pages/Mission";
import Vision from "./pages/Vision";
import Contact from "./pages/Contact";

import Dashboard from "./pages/admin/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/about" element={<About />} />

        <Route path="/mission" element={<Mission />} />

        <Route path="/vision" element={<Vision />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/admin" element={<Dashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;