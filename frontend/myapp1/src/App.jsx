// =========================
// FILE: src/App.jsx
// =========================

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";

import Create from "./components/Create";
import Edit from "./components/Edit";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Register Page */}
        <Route path="/" element={<Register />} />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Home Page */}
        <Route path="/home" element={<Home />} />

        {/* Create */}
        <Route path="/create" element={<Create />} />

        {/* Edit */}
        <Route path="/edit/:id" element={<Edit />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;