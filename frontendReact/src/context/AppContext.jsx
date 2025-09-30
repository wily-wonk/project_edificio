import { createContext, useContext, useReducer, useCallback, useEffect } from 'react';

// Crear el contexto de la aplicación
const AppContext = createContext(null);

// Reducer para manejar el estado global de la aplicación
const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      };
    
    case 'SET_GLOBAL_ERROR':
      return {
        ...state,
        globalError: action.payload
      };
    
    case 'CLEAR_GLOBAL_ERROR':
      return {
        ...state,
        globalError: null
      };
    
    case 'SET_THEME':
      return {
        ...state,
        theme: action.payload
      };
    
    case 'SET_SIDEBAR_OPEN':
      return {
        ...state,
        sidebarOpen: action.payload
      };
    
    case 'TOGGLE_SIDEBAR':
      return {
        ...state,
        sidebarOpen: !state.sidebarOpen
      };
    
    case 'SET_NOTIFICATIONS':
      return {
        ...state,
        notifications: action.payload
      };
    
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [...state.notifications, action.payload]
      };
    
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(notif => notif.id !== action.payload)
      };
    
    case 'CLEAR_NOTIFICATIONS':
      return {
        ...state,
        notifications: []
      };
    
    case 'SET_TOAST':
      return {
        ...state,
        toast: action.payload
      };
    
    case 'CLEAR_TOAST':
      return {
        ...state,
        toast: null
      };
    
    case 'SET_BREADCRUMBS':
      return {
        ...state,
        breadcrumbs: action.payload
      };
    
    case 'SET_PAGE_TITLE':
      return {
        ...state,
        pageTitle: action.payload
      };
    
    case 'SET_MODAL_DATA':
      return {
        ...state,
        modalData: action.payload
      };
    
    case 'CLEAR_MODAL_DATA':
      return {
        ...state,
        modalData: null
      };
    
    case 'SET_CACHE_DATA':
      return {
        ...state,
        cacheData: {
          ...state.cacheData,
          [action.key]: action.payload
        }
      };
    
    case 'CLEAR_CACHE_DATA':
      return {
        ...state,
        cacheData: action.key ? {
          ...state.cacheData,
          [action.key]: undefined
        } : {}
      };
    
    default:
      return state;
  }
};

// Estado inicial
const initialState = {
  isLoading: false,
  globalError: null,
  theme: localStorage.getItem('theme') || 'light',
  sidebarOpen: window.innerWidth > 768, // Responsive por defecto
  notifications: [],
  toast: null,
  breadcrumbs: [],
  pageTitle: 'SisEdificioControl',
  modalData: null,
  cacheData: {}
};

/**
 * Provider del contexto de la aplicación
 * @param {Object} props - Props del componente
 * @returns {JSX.Element} Componente provider
 */
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Funciones para manejo de loading
  const setLoading = useCallback((isLoading) => {
    dispatch({ type: 'SET_LOADING', payload: isLoading });
  }, []);

  // Funciones para manejo de errores globales
  const setGlobalError = useCallback((error) => {
    dispatch({ type: 'SET_GLOBAL_ERROR', payload: error });
  }, []);

  const clearGlobalError = useCallback(() => {
    dispatch({ type: 'CLEAR_GLOBAL_ERROR' });
  }, []);

  // Funciones para manejo de tema
  const setTheme = useCallback((theme) => {
    localStorage.setItem('theme', theme);
    dispatch({ type: 'SET_THEME', payload: theme });
  }, []);

  const toggleTheme = useCallback(() => {
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  }, [state.theme, setTheme]);

  // Funciones para manejo de sidebar
  const setSidebarOpen = useCallback((isOpen) => {
    dispatch({ type: 'SET_SIDEBAR_OPEN', payload: isOpen });
  }, []);

  const toggleSidebar = useCallback(() => {
    dispatch({ type: 'TOGGLE_SIDEBAR' });
  }, []);

  // Funciones para manejo de notificaciones
  const setNotifications = useCallback((notifications) => {
    dispatch({ type: 'SET_NOTIFICATIONS', payload: notifications });
  }, []);

  const addNotification = useCallback((notification) => {
    const notificationWithId = {
      id: Date.now() + Math.random(),
      timestamp: new Date(),
      ...notification
    };
    dispatch({ type: 'ADD_NOTIFICATION', payload: notificationWithId });
    return notificationWithId.id;
  }, []);

  const removeNotification = useCallback((notificationId) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: notificationId });
  }, []);

  const clearNotifications = useCallback(() => {
    dispatch({ type: 'CLEAR_NOTIFICATIONS' });
  }, []);

  // Funciones para manejo de toast messages
  const showToast = useCallback((message, type = 'info', duration = 3000) => {
    const toast = {
      id: Date.now() + Math.random(),
      message,
      type, // 'success', 'error', 'warning', 'info'
      duration
    };
    
    dispatch({ type: 'SET_TOAST', payload: toast });
    
    // Auto-remove toast después del duration
    if (duration > 0) {
      setTimeout(() => {
        dispatch({ type: 'CLEAR_TOAST' });
      }, duration);
    }
    
    return toast.id;
  }, []);

  const hideToast = useCallback(() => {
    dispatch({ type: 'CLEAR_TOAST' });
  }, []);

  // Funciones para breadcrumbs
  const setBreadcrumbs = useCallback((breadcrumbs) => {
    dispatch({ type: 'SET_BREADCRUMBS', payload: breadcrumbs });
  }, []);

  const addBreadcrumb = useCallback((breadcrumb) => {
    dispatch({ 
      type: 'SET_BREADCRUMBS', 
      payload: [...state.breadcrumbs, breadcrumb] 
    });
  }, [state.breadcrumbs]);

  // Funciones para título de página
  const setPageTitle = useCallback((title) => {
    dispatch({ type: 'SET_PAGE_TITLE', payload: title });
    document.title = `${title} - SisEdificioControl`;
  }, []);

  // Funciones para manejo de modales
  const setModalData = useCallback((data) => {
    dispatch({ type: 'SET_MODAL_DATA', payload: data });
  }, []);

  const clearModalData = useCallback(() => {
    dispatch({ type: 'CLEAR_MODAL_DATA' });
  }, []);

  // Funciones para cache de datos
  const setCacheData = useCallback((key, data) => {
    dispatch({ type: 'SET_CACHE_DATA', key, payload: data });
  }, []);

  const getCacheData = useCallback((key) => {
    return state.cacheData[key];
  }, [state.cacheData]);

  const clearCacheData = useCallback((key = null) => {
    dispatch({ type: 'CLEAR_CACHE_DATA', key });
  }, []);

  // Funciones de utilidad
  const formatCurrency = useCallback((amount) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(amount);
  }, []);

  const formatDate = useCallback((date, options = {}) => {
    const defaultOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };
    
    return new Intl.DateTimeFormat('es-CO', {
      ...defaultOptions,
      ...options
    }).format(new Date(date));
  }, []);

  const formatDateTime = useCallback((date) => {
    return new Intl.DateTimeFormat('es-CO', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date));
  }, []);

  // Valor del contexto
  const contextValue = {
    // Estado
    isLoading: state.isLoading,
    globalError: state.globalError,
    theme: state.theme,
    sidebarOpen: state.sidebarOpen,
    notifications: state.notifications,
    toast: state.toast,
    breadcrumbs: state.breadcrumbs,
    pageTitle: state.pageTitle,
    modalData: state.modalData,
    
    // Funciones de loading
    setLoading,
    
    // Funciones de error
    setGlobalError,
    clearGlobalError,
    
    // Funciones de tema
    setTheme,
    toggleTheme,
    
    // Funciones de sidebar
    setSidebarOpen,
    toggleSidebar,
    
    // Funciones de notificaciones
    setNotifications,
    addNotification,
    removeNotification,
    clearNotifications,
    
    // Funciones de toast
    showToast,
    hideToast,
    
    // Funciones de breadcrumbs
    setBreadcrumbs,
    addBreadcrumb,
    
    // Funciones de título
    setPageTitle,
    
    // Funciones de modal
    setModalData,
    clearModalData,
    
    // Funciones de cache
    setCacheData,
    getCacheData,
    clearCacheData,
    
    // Funciones de utilidad
    formatCurrency,
    formatDate,
    formatDateTime,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

/**
 * Hook para usar el contexto de la aplicación
 * @returns {Object} Contexto de la aplicación
 */
export const useAppContext = () => {
  const context = useContext(AppContext);
  
  if (!context) {
    throw new Error('useAppContext debe ser usado dentro de un AppProvider');
  }
  
  return context;
};

export default AppContext;