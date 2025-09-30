import { Routes, Route } from "react-router-dom";
import { Home } from "../pages/Home";
import { Login } from "../pages/Login";
import { TwoFactorAuth } from "../pages/TwoFactorAuth";
import { ForgotPassword } from "../pages/ForgotPassword";
import { ResetPassword } from "../pages/ResetPassword";
import { Dashboard } from "../pages/Dashboard";
import Finanzas from "../pages/finanzas/Finanzas";
import { Residentes } from "../pages/Residentes";
import { Reservas } from "../pages/Reservas";
import { Seguridad } from "../pages/Seguridad";
import { Consumos } from "../pages/Consumos";
import { Empleados } from "../pages/Empleados";
import { Notificaciones } from "../pages/Notificaciones";
import { Auditoria } from "../pages/Auditoria";
import { Configuracion } from "../pages/Configuracion";
import { ProtectedRoute } from "../hooks/ProtectedRoute";

export function MyRoutes() {
   return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/2fa" element={<TwoFactorAuth />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      
      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/finanzas" element={<Finanzas />} />
        <Route path="/residentes" element={<Residentes />} />
        <Route path="/reservas" element={<Reservas />} />
        <Route path="/seguridad" element={<Seguridad />} />
        <Route path="/consumos" element={<Consumos />} />
        <Route path="/empleados" element={<Empleados />} />
        <Route path="/notificaciones" element={<Notificaciones />} />
        <Route path="/auditoria" element={<Auditoria />} />
        <Route path="/configuracion" element={<Configuracion />} />
        <Route path="/home" element={<Home />} />
      </Route>
      
      {/* Redirect root path to login - this will be handled by ProtectedRoute */}
      <Route path="/" element={<ProtectedRoute redirectTo="/login" />} />
    </Routes>
  );
}