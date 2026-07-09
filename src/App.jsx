import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import HomePage from './pages/HomePage';
import { DashboardPage } from './pages/DashboardPage';
import { EstadisticasPage } from './pages/EstadisticasPage';
import EvaluacionStepper from "./components/Evaluacion/EvaluacionStepper";

function App() {
  // Simulamos un token para que el Navbar nos deje ver las páginas por ahora.
  // Si manejas login real, esto leerá tu estado o localStorage.
  if (!localStorage.getItem("token")) {
    localStorage.setItem("token", "token_temporal_teo_fit");
  }

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100 bg-light">
        {/* Componentes Globales de la Interfaz */}
        <Navbar />
        <Header />

        {/* Contenedor Principal Dinámico */}
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/estadisticas" element={<EstadisticasPage />} />
           {/* 👇 AQUÍ AGREGAMOS TU NUEVA RUTA PARA LA EVALUACIÓN */}
            <Route path="/" element={<EvaluacionStepper />} />

           {/* Si alguien escribe cualquier otra ruta, lo mandamos al home */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;