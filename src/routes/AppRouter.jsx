import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import { DashboardPage } from "../pages/DashboardPage";
import { EstadisticasPage } from "../pages/EstadisticasPage";
import AnalyticsPage from "../pages/AnalyticsPage";

// Componentes de Administración
import AdminPage from "../pages/AdminPage"; 
import UsuarioA from "../components/admin/UsuarioA";
import ComerciosA from "../components/admin/ComerciosA";
import CategoriasA from "../components/admin/CategoriasA";
import MetodosA from "../components/admin/MetodosA";
import PagosA from "../components/admin/PagosA";

const router = createBrowserRouter([
  { path: "/", element: <HomePage /> },
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  { path: "/dashboard", element: <DashboardPage /> },
  { path: "/estadisticas", element: <EstadisticasPage /> },
  { path: "/analytics", element: <AnalyticsPage /> },
  
  // 🛠️ RUTAS ADMINISTRATIVAS ANIDADAS
  {
    path: "/admin",
    element: <AdminPage />, // Este actúa como el Layout base de administración
    children: [
      { index: true, element: <UsuarioA /> }, // Carga por defecto en /admin (puedes cambiarlo)
      { path: "usuarios", element: <UsuarioA /> }, // Se convierte en /admin/usuarios
      { path: "comercios", element: <ComerciosA /> }, // Se convierte en /admin/comercios
      { path: "categorias", element: <CategoriasA /> },
      { path: "metodos-pago", element: <MetodosA /> },
      { path: "pagos", element: <PagosA /> }
    ]
  }
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
