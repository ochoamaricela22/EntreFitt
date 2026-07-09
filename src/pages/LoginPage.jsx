import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { endPoints } from "../services/api";
import { saveUser } from "../helpers/local-storage";
import Swal from "sweetalert2";

export default function LoginPage() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  
  // 🔘 Estado para controlar el Tab activo ("ATLETA" o "ENTRENADOR")
  const [rolSeleccionado, setRolSeleccionado] = useState("ATLETA");

  function getUser() {
    fetch(endPoints.users)
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Error cargando usuarios:", err));
  }

  useEffect(() => {
    getUser();
  }, []);

  // Busca que coincida Correo, Contraseña Y el Rol del botón seleccionado
  function findUser() {
    return users.find(
      (u) => 
        (u.correo === correo || u.email === correo) && 
        u.password === password &&
        u.rol?.toUpperCase() === rolSeleccionado
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    try {
      let userLogin = findUser();

      if (userLogin) {
        saveUser(userLogin);

        Swal.fire({
          icon: "success",
          title: "¡Bienvenido!",
          text: `Sesión iniciada correctamente como ${rolSeleccionado.toLowerCase()}.`,
          confirmButtonColor: "#a855f7",
        }).then(() => {
          // Redirección si es ADMIN global o según su rol de ingreso
          if (userLogin.rol?.toUpperCase() === "ADMIN") {
            navigate("/admin", { replace: true });
          } else {
            navigate("/dashboard", { replace: true });
          }
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Credenciales incorrectas",
          text: `El correo, contraseña o el rol de ${rolSeleccionado.toLowerCase()} no coinciden.`,
          confirmButtonColor: "#a855f7",
        });
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Ocurrió un problema al procesar el inicio de sesión.",
        confirmButtonColor: "#a855f7",
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0b0c10] text-gray-200 font-sans px-4">
      
      {/* LOGO & ENCABEZADO (image_b3399d.png) */}
      <div className="text-center mb-8">
        <div className="bg-[#7c3aed] w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg shadow-[#7c3aed]/30">
          {/* Icono de rayo */}
          <span className="text-2xl text-amber-400 font-bold">⚡</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-white mb-1">
          Fit<span className="text-[#a855f7]">OS</span>
        </h1>
        <p className="text-gray-500 font-mono text-sm tracking-wide">
          Plataforma premium de entrenamiento
        </p>
      </div>

      {/* CONTENEDOR PRINCIPAL */}
      <div className="bg-[#16171d] border border-gray-800/60 p-8 rounded-2xl w-full max-w-md shadow-2xl">
        
        {/* TABS DE SELECCIÓN DE ROL */}
        <div className="grid grid-cols-2 gap-1 bg-[#101115] p-1.5 rounded-xl mb-6 border border-gray-800/40">
          <button
            type="button"
            onClick={() => setRolSeleccionado("ATLETA")}
            className={`py-2 px-4 rounded-lg font-mono text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
              rolSeleccionado === "ATLETA"
                ? "bg-[#7c3aed] text-white shadow"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            🏃 Atleta
          </button>
          <button
            type="button"
            onClick={() => setRolSeleccionado("ENTRENADOR")}
            className={`py-2 px-4 rounded-lg font-mono text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
              rolSeleccionado === "ENTRENADOR"
                ? "bg-[#7c3aed] text-white shadow"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            👨‍🏫 Entrenador
          </button>
        </div>

        {/* FORMULARIO */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-mono tracking-widest text-gray-400 uppercase mb-2">
              Email
            </label>
            <input
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="tu@email.com"
              className="w-full bg-[#101115] border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed] transition-all font-mono"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-mono tracking-widest text-gray-400 uppercase mb-2">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#101115] border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed] transition-all font-mono tracking-widest"
              required
            />
          </div>

          <div className="pt-2 text-center">
            <button
              type="submit"
              className="text-white hover:text-[#a855f7] font-mono font-bold text-lg transition-colors flex items-center justify-center gap-2 mx-auto focus:outline-none group"
            >
              Iniciar sesión <span className="transform group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </form>

        {/* ENLACE DE REGISTRO */}
        <div className="text-center mt-6">
          <Link to="/register" className="text-[#a855f7] hover:underline font-mono text-sm">
            ¿Sin cuenta? Registrarse
          </Link>
        </div>

        {/* DIVISOR (image_b339c3.png) */}
        <div className="border-t border-gray-800/80 my-6"></div>

        {/* BOTONES SOCIALES (image_b339c3.png) */}
        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center justify-center gap-2 bg-[#1b1c23] border border-gray-800 hover:bg-[#22242d] text-sm text-gray-300 py-2.5 px-4 rounded-xl font-mono transition-colors">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span> Google
          </button>
          <button className="flex items-center justify-center gap-2 bg-[#1b1c23] border border-gray-800 hover:bg-[#22242d] text-sm text-gray-300 py-2.5 px-4 rounded-xl font-mono transition-colors">
            <span className="w-2 h-2 rounded-full bg-gray-400"></span> Apple
          </button>
        </div>

      </div>

      {/* PIE DE PÁGINA */}
      <p className="text-xs font-mono text-gray-600 mt-6 tracking-wide">
        14 días gratis · Sin tarjeta de crédito
      </p>
    </div>
  );
}