import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { endPoints } from "../services/api";
import Swal from "sweetalert2";

export default function RegisterPage() {
  const navigate = useNavigate();

  // Estados para el formulario
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  // 🔘 Estado para el rol (por defecto Atleta)
  const [rolSeleccionado, setRolSeleccionado] = useState("ATLETA");

  const handleSubmit = (e) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    Swal.fire({
      icon: "error",
      title: "Las contraseñas no coinciden",
      text: "Por favor, verifica que ambas contraseñas sean iguales.",
      confirmButtonColor: "#a855f7",
    });
    return;
  }

  // Enviamos tanto correo como email para prevenir fallos de mapeo
  const nuevoUsuario = {
    nombre,
    correo: correo,
    email: correo, 
    password,
    rol: rolSeleccionado,
  };

  fetch(endPoints.users, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(nuevoUsuario),
  })
    .then(async (response) => {
      if (response.ok) {
        Swal.fire({
          icon: "success",
          title: "¡Registro exitoso!",
          text: "Tu cuenta ha sido creada. Ya puedes iniciar sesión.",
          confirmButtonColor: "#a855f7",
        }).then(() => {
          navigate("/login");
        });
      } else {
        // Esto nos dirá en consola si es un error 400, 404, 500, etc.
        const errorText = await response.text();
        console.error(`Error del servidor (${response.status}):`, errorText);
        throw new Error("Respuesta incorrecta del servidor");
      }
    })
    .catch((error) => {
      console.error("Error completo en la petición:", error);
      Swal.fire({
        icon: "error",
        title: "Error de registro",
        text: "No se pudo conectar con el servidor o los datos son inválidos.",
        confirmButtonColor: "#a855f7",
      });
    });
};

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0b0c10] text-gray-200 font-sans px-4 py-8">
      
      {/* ENCABEZADO */}
      <div className="text-center mb-8">
        <div className="bg-[#7c3aed] w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg shadow-[#7c3aed]/30">
          <span className="text-2xl text-amber-400 font-bold">⚡</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-white mb-1">
          Fit<span className="text-[#a855f7]">OS</span>
        </h1>
        <p className="text-gray-500 font-mono text-sm tracking-wide">
          Crea tu cuenta premium
        </p>
      </div>

      {/* CONTENEDOR */}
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
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono tracking-widest text-gray-400 uppercase mb-1.5">
              Nombre Completo
            </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Tu nombre"
              className="w-full bg-[#101115] border border-gray-800 rounded-xl px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed] transition-all font-mono"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-mono tracking-widest text-gray-400 uppercase mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="tu@email.com"
              className="w-full bg-[#101115] border border-gray-800 rounded-xl px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed] transition-all font-mono"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-mono tracking-widest text-gray-400 uppercase mb-1.5">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#101115] border border-gray-800 rounded-xl px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed] transition-all font-mono tracking-widest"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-mono tracking-widest text-gray-400 uppercase mb-1.5">
              Confirmar Contraseña
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#101115] border border-gray-800 rounded-xl px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed] transition-all font-mono tracking-widest"
              required
            />
          </div>

          <div className="pt-4 text-center">
            <button
              type="submit"
              className="text-white hover:text-[#a855f7] font-mono font-bold text-lg transition-colors flex items-center justify-center gap-2 mx-auto focus:outline-none group"
            >
              Registrarse <span className="transform group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </form>

        {/* ENLACE DE LOGIN */}
        <div className="text-center mt-6">
          <Link to="/login" className="text-[#a855f7] hover:underline font-mono text-sm">
            ¿Ya tienes cuenta? Iniciar sesión
          </Link>
        </div>

      </div>
    </div>
  );
}