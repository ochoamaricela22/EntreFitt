import React from "react";
import { Outlet, Link } from "react-router-dom";

export default function AdminPage() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Barra lateral de navegación que se mantiene fija */}
      <aside style={{ width: "250px", background: "#f0f2f5", padding: "20px" }}>
        <h2>Panel Admin</h2>
        <nav style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Link to="/admin/usuarios">Usuarios</Link>
          <Link to="/admin/comercios">Comercios</Link>
          <Link to="/admin/categorias">Categorías</Link>
          <Link to="/admin/metodos-pago">Métodos de Pago</Link>
          <Link to="/admin/pagos">Pagos</Link>
        </nav>
      </aside>

      {/* Espacio principal donde se inyectará cada sub-ruta dinámicamente */}
      <main style={{ flex: 1, padding: "20px" }}>
        <Outlet /> 
      </main>
    </div>
  );
}
