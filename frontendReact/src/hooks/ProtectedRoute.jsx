import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthContext } from '../context/AuthContext.jsx';
import { useAppContext } from '../context/AppContext.jsx';

/**
 * Componente para proteger rutas que requieren autenticación
 * @param {Object} props - Props del componente
 * @returns {JSX.Element} Componente de ruta protegida
 */
export const ProtectedRoute = ({ 
  children, 
  redirectTo = '/login', 
  requireAuth = true,
  requiredRoles = [],
  requiredPermissions = [],
  fallback = null 
}) => {
  const { isAuthenticated, isLoading, user, hasAnyRole, hasAnyPermission } = useAuthContext();
  const { setPageTitle } = useAppContext();
  const location = useLocation();

  // Mostrar loading mientras se verifica la autenticación
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Verificando autenticación...</span>
      </div>
    );
  }

  // Si requiere autenticación y no está autenticado
  if (requireAuth && !isAuthenticated) {
    // Special handling for root path
    if (location.pathname === '/') {
      return <Navigate to="/login" replace />;
    }
    return <Navigate 
      to={redirectTo} 
      state={{ from: location }} 
      replace 
    />;
  }

  // Si está autenticado pero no requiere autenticación (ej: página de login)
  if (!requireAuth && isAuthenticated) {
    return <Navigate 
      to="/dashboard" 
      replace 
    />;
  }

  // Verificar roles requeridos
  if (requiredRoles.length > 0 && !hasAnyRole(requiredRoles)) {
    return fallback || (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Acceso Denegado</h2>
          <p className="text-gray-600">No tienes permisos para acceder a esta página.</p>
          <button 
            onClick={() => window.history.back()}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Regresar
          </button>
        </div>
      </div>
    );
  }

  // Verificar permisos requeridos
  if (requiredPermissions.length > 0 && !hasAnyPermission(requiredPermissions)) {
    return fallback || (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Permisos Insuficientes</h2>
          <p className="text-gray-600">No tienes los permisos necesarios para acceder a esta funcionalidad.</p>
          <button 
            onClick={() => window.history.back()}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Regresar
          </button>
        </div>
      </div>
    );
  }

  return children ? children : <Outlet />;
};

/**
 * Componente para rutas que solo deben ser accesibles sin autenticación
 * @param {Object} props - Props del componente
 * @returns {JSX.Element} Componente de ruta pública
 */
export const PublicRoute = ({ children, redirectTo = '/dashboard' }) => {
  return (
    <ProtectedRoute 
      requireAuth={false} 
      redirectTo={redirectTo}
    >
      {children}
    </ProtectedRoute>
  );
};

/**
 * Componente para rutas de administración
 * @param {Object} props - Props del componente
 * @returns {JSX.Element} Componente de ruta administrativa
 */
export const AdminRoute = ({ children, fallback }) => {
  return (
    <ProtectedRoute 
      requiredRoles={['admin', 'administrador', 'super_admin']}
      fallback={fallback}
    >
      {children}
    </ProtectedRoute>
  );
};

/**
 * Componente para rutas de empleados
 * @param {Object} props - Props del componente
 * @returns {JSX.Element} Componente de ruta de empleados
 */
export const EmpleadoRoute = ({ children, fallback }) => {
  return (
    <ProtectedRoute 
      requiredRoles={['empleado', 'admin', 'administrador', 'super_admin']}
      fallback={fallback}
    >
      {children}
    </ProtectedRoute>
  );
};

/**
 * Componente para rutas de residentes
 * @param {Object} props - Props del componente
 * @returns {JSX.Element} Componente de ruta de residentes
 */
export const ResidenteRoute = ({ children, fallback }) => {
  return (
    <ProtectedRoute 
      requiredRoles={['residente', 'empleado', 'admin', 'administrador', 'super_admin']}
      fallback={fallback}
    >
      {children}
    </ProtectedRoute>
  );
};

export default ProtectedRoute;