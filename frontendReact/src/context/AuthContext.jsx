import { createContext, useContext, useEffect, useReducer, useCallback } from 'react';
import { authService } from '../services/authService.js';
import { useNavigate } from 'react-router-dom';

// Crear el contexto de autenticación
const AuthContext = createContext(null);

// Reducer para manejar el estado de autenticación
const authReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      };
    
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: !!action.payload,
        isLoading: false,
        error: null
      };
    
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false
      };
    
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      };
    
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null
      };
    
    case 'UPDATE_USER':
      return {
        ...state,
        user: {
          ...state.user,
          ...action.payload
        }
      };
    
    default:
      return state;
  }
};

// Estado inicial
const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: true, // Start as true to show loading state initially
  error: null
};

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);
  const navigate = useNavigate();

  // Initialize auth state
  useEffect(() => {
    const initializeAuth = async () => {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      try {
        // Check if user is authenticated
        if (authService.isAuthenticated()) {
          const user = authService.getCurrentUser();
          if (user) {
            dispatch({ type: 'SET_USER', payload: user });
          } else {
            dispatch({ type: 'LOGOUT' });
          }
        } else {
          dispatch({ type: 'LOGOUT' });
        }
      } catch (error) {
        console.error('Error al inicializar autenticación:', error);
        dispatch({ type: 'SET_ERROR', payload: 'Error al inicializar la sesión' });
        dispatch({ type: 'LOGOUT' });
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    initializeAuth();
  }, []);

  // Funciones del contexto
  const login = useCallback(async (credentials) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'CLEAR_ERROR' });
    
    try {
      const result = await authService.login(credentials);
      
      if (result.success) {
        // Check if 2FA is required
        if (result.data.requires_2fa) {
          // Store 2FA data in localStorage
          localStorage.setItem('two_factor_data', JSON.stringify({
            user_id: result.data.user_id,
            email: result.data.email
          }));
          
          // Redirect to 2FA page
          navigate('/2fa');
          return { success: true, requires_2fa: true };
        } else {
          // Normal login
          dispatch({ type: 'SET_USER', payload: result.data.user });
          return { success: true, data: result.data };
        }
      } else {
        dispatch({ type: 'SET_ERROR', payload: result.message });
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error de conexión';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, message: errorMessage };
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [navigate]);

  const register = useCallback(async (userData) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'CLEAR_ERROR' });
    
    try {
      const result = await authService.register(userData);
      
      if (!result.success) {
        dispatch({ type: 'SET_ERROR', payload: result.message });
      }
      
      return result;
    } catch (error) {
      const errorMessage = 'Error de conexión';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, message: errorMessage };
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const logout = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      await authService.logout();
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    } finally {
      dispatch({ type: 'LOGOUT' });
    }
  }, []);

  const updateProfile = useCallback(async (profileData) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'CLEAR_ERROR' });
    
    try {
      const result = await authService.updateProfile(profileData);
      
      if (result.success) {
        dispatch({ type: 'UPDATE_USER', payload: result.data });
        return { success: true, data: result.data };
      } else {
        dispatch({ type: 'SET_ERROR', payload: result.message });
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al actualizar perfil';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, message: errorMessage };
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const changePassword = useCallback(async (passwordData) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'CLEAR_ERROR' });
    
    try {
      const result = await authService.changePassword(passwordData);
      
      if (!result.success) {
        dispatch({ type: 'SET_ERROR', payload: result.message });
      }
      
      return result;
    } catch (error) {
      const errorMessage = 'Error al cambiar contraseña';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, message: errorMessage };
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
  }, []);

  // Funciones de utilidad
  const hasRole = useCallback((role) => {
    return authService.hasRole(role);
  }, []);

  const hasAnyRole = useCallback((roles) => {
    return authService.hasAnyRole(roles);
  }, []);

  const hasPermission = useCallback((permission) => {
    if (!state.user || !state.user.permissions) {
      return false;
    }
    return state.user.permissions.includes(permission);
  }, [state.user]);

  const hasAnyPermission = useCallback((permissions) => {
    if (!state.user || !state.user.permissions) {
      return false;
    }
    return permissions.some(permission => state.user.permissions.includes(permission));
  }, [state.user]);

  // Valor del contexto
  const contextValue = {
    // Estado
    user: state.user,
    isAuthenticated: state.isAuthenticated,
    isLoading: state.isLoading,
    error: state.error,
    
    // Funciones de autenticación
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    clearError,
    
    // Funciones de utilidad
    hasRole,
    hasAnyRole,
    hasPermission,
    hasAnyPermission,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook personalizado para usar el contexto de autenticación
export const useAuthContext = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  
  return context;
};

export default AuthContext;