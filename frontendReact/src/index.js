// React Application Entry Point
export { default } from './App.jsx';

// Export system components for external use
export { usePagos } from './hooks/usePagos.js';
export { useReservas } from './hooks/useReservas.js';
export { useApi } from './hooks/useApi.js';
export { usePermissions } from './hooks/usePermissions.js';
export { ProtectedRoute, PublicRoute, AdminRoute, EmpleadoRoute, ResidenteRoute } from './hooks/ProtectedRoute.jsx';
export { AuthProvider, useAuthContext } from './context/AuthContext.jsx';
export { AppProvider, useAppContext } from './context/AppContext.jsx';
export { 
  authService,
  pagoService,
  reservaService,
  departamentoService,
  residenteService,
  areaComunService,
  servicioService
} from './services/index.js';
export { apiService, tokenUtils } from './api/api.js';
export { LoadingSpinner } from './components/ui/LoadingSpinner.jsx';
export { Toast, ToastContainer } from './components/ui/Toast.jsx';
export { default as ErrorBoundary, useErrorHandler } from './components/ErrorBoundary.jsx';