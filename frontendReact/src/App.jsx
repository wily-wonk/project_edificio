import styled, { ThemeProvider } from "styled-components";
import { GlobalStyles } from "./styles/GlobalStyles";
import { MyRoutes } from "./routers/routes";
import { Sidebar } from "./components/organismos/sidebar/Sidebar";
import { Device } from "./styles/breakpoints";
import { useThemeStore } from "./store/ThemeStore";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

// Importar nuestros nuevos contextos
import { AuthProvider } from "./context/AuthContext.jsx";
import { AppProvider, useAppContext } from "./context/AppContext.jsx";
import { ProtectedRoute } from "./hooks/ProtectedRoute.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { ToastContainer } from "./components/ui/Toast.jsx";

// Componente de layout principal
const AppLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { themeStyle } = useThemeStore();
  const { pathname } = useLocation();
  const { showToast, setPageTitle, toast } = useAppContext();

  // Clear any existing auth tokens on app start to ensure clean state
  useEffect(() => {
    // Only clear tokens if we're on the login page or root path
    if (window.location.pathname === '/' || window.location.pathname === '/login') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('user_data');
    }
  }, []);

  // Configurar el estado del sidebar basado en el tamaño de pantalla
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };

    // Configurar listener para cambios de tamaño
    window.addEventListener('resize', handleResize);
    handleResize(); // Ejecutar una vez al inicio

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Actualizar título de página basado en la ruta
  useEffect(() => {
    const routeTitles = {
      '/': 'Inicio',
      '/dashboard': 'Dashboard',
      '/pagos': 'Gestión de Pagos',
      '/reservas': 'Reservas de Áreas Comunes',
      '/departamentos': 'Gestión de Departamentos',
      '/residentes': 'Gestión de Residentes',
      '/empleados': 'Gestión de Empleados',
      '/reportes': 'Reportes y Estadísticas',
      '/configuracion': 'Configuración del Sistema',
      '/perfil': 'Mi Perfil',
      '/notificaciones': 'Notificaciones',
      '/auditoria': 'Auditoría del Sistema',
      '/servicios': 'Gestión de Servicios',
      '/consumos': 'Control de Consumos',
      '/seguridad': 'Seguridad del Edificio',
      '/finanzas': 'Gestión Financiera'
    };

    const title = routeTitles[pathname] || 'SisEdificioControl';
    setPageTitle(title);
  }, [pathname, setPageTitle]);

  // Rutas que no requieren layout (como login)
  const publicRoutes = ['/', '/login', '/register', '/forgot-password', '/reset-password', '/2fa'];
  const isPublicRoute = publicRoutes.includes(pathname);

  if (isPublicRoute) {
    return (
      <ThemeProvider theme={themeStyle}>
        <GlobalStyles />
        <MyRoutes />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={themeStyle}>
      <GlobalStyles />
      <Container className={sidebarOpen ? "active" : ""}>
        <section className="contentSidebar">
          <Sidebar 
            state={sidebarOpen} 
            setState={() => setSidebarOpen(!sidebarOpen)} 
          />
        </section>

        <section className="contentHeader">
          {/* Header component can be added here */}
          <HeaderPlaceholder>
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="menu-toggle"
            >
              ☰
            </button>
            <h1>SisEdificioControl</h1>
          </HeaderPlaceholder>
        </section>

        <section className="contentRoutes">
          <MyRoutes />
        </section>
      </Container>
      
      {/* Toast notifications */}
      {toast && (
        <ToastContainer 
          toasts={[toast]} 
          onRemove={() => {/* Handle toast removal */}} 
        />
      )}
    </ThemeProvider>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AuthProvider>
          <AppLayout />
        </AuthProvider>
      </AppProvider>
    </ErrorBoundary>
  );
}

const Container = styled.main`
  display: grid;
  grid-template-columns: 1fr;
  grid-template-rows: auto 1fr;
  min-height: 100vh;
  transition: 0.3s ease-in-out;
  color: ${({ theme }) => theme.text};
  
  .contentSidebar {
    display: none;
  }
  
  .contentHeader {
    grid-column: 1;
    grid-row: 1;
    z-index: 10;
  }
  
  .contentRoutes {
    grid-column: 1;
    grid-row: 2;
    width: 100%;
    overflow-y: auto;
    padding: 1rem;
  }

  @media ${Device.tablet} {
    grid-template-columns: 88px 1fr;
    
    &.active {
      grid-template-columns: 260px 1fr;
    }
    
    .contentSidebar {
      display: initial;
      grid-row: 1 / -1;
    }
    
    .contentHeader {
      grid-column: 2;
      display: none; /* Hide header on desktop as sidebar has menu */
    }
    
    .contentRoutes {
      grid-column: 2;
      grid-row: 1;
      padding: 2rem;
    }
  }
`;

const HeaderPlaceholder = styled.header`
  display: flex;
  align-items: center;
  padding: 1rem;
  background: ${({ theme }) => theme.bg};
  border-bottom: 1px solid ${({ theme }) => theme.border || '#e0e0e0'};
  
  .menu-toggle {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    margin-right: 1rem;
    color: ${({ theme }) => theme.text};
  }
  
  h1 {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 600;
  }
  
  @media ${Device.tablet} {
    display: none;
  }
`;

export default App;