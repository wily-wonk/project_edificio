import axios from 'axios';

// Configuración base de la API - usa variables de entorno o valor por defecto
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

// Crear instancia de Axios con configuración base
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000, // 15 segundos de timeout
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
});

// Variable para almacenar el token de refresh
let isRefreshing = false;
let failedQueue = [];

// Función para procesar la cola de peticiones fallidas
const processQueue = (error, token = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });
  
  failedQueue = [];
};

// Interceptor para agregar el token de autenticación a las requests
api.interceptors.request.use(
  (config) => {
    // Obtener el token del localStorage
    const token = localStorage.getItem('auth_token');
    
    // Si existe el token, agregarlo a los headers
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log de la petición en desarrollo
    if (import.meta.env.VITE_DEV_MODE === 'true') {
      console.log(`🚀 ${config.method?.toUpperCase()} ${config.url}`, config.data || config.params);
    }
    
    return config;
  },
  (error) => {
    console.error('Error en request interceptor:', error);
    return Promise.reject(error);
  }
);

// Interceptor para manejar respuestas y errores
api.interceptors.response.use(
  (response) => {
    // Log de la respuesta en desarrollo
    if (import.meta.env.VITE_DEV_MODE === 'true') {
      console.log(`✅ ${response.config.method?.toUpperCase()} ${response.config.url}`, response.data);
    }
    
    // Si la respuesta es exitosa, simplemente retornarla
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    
    // Log del error en desarrollo
    if (import.meta.env.VITE_DEV_MODE === 'true') {
      console.error(`❌ ${originalRequest?.method?.toUpperCase()} ${originalRequest?.url}`, error.response?.data || error.message);
    }
    
    // Manejar errores específicos
    if (error.response) {
      const { status, data } = error.response;
      
      switch (status) {
        case 401:
          // No autorizado - token inválido o expirado
          if (!originalRequest._retry) {
            if (isRefreshing) {
              // Si ya se está refrescando el token, agregar a la cola
              return new Promise((resolve, reject) => {
                failedQueue.push({ resolve, reject });
              }).then((token) => {
                originalRequest.headers.Authorization = `Bearer ${token}`;
                return api(originalRequest);
              }).catch((err) => {
                return Promise.reject(err);
              });
            }
            
            originalRequest._retry = true;
            isRefreshing = true;
            
            // Intentar refrescar el token
            const refreshToken = localStorage.getItem('refresh_token');
            
            if (refreshToken) {
              try {
                const response = await axios.post(`${API_BASE_URL}/refresh`, {
                  refresh_token: refreshToken
                });
                
                const { access_token } = response.data;
                localStorage.setItem('auth_token', access_token);
                
                // Procesar la cola de peticiones fallidas
                processQueue(null, access_token);
                
                // Reintentar la petición original
                originalRequest.headers.Authorization = `Bearer ${access_token}`;
                return api(originalRequest);
              } catch (refreshError) {
                // El refresh también falló, cerrar sesión
                processQueue(refreshError, null);
                localStorage.removeItem('auth_token');
                localStorage.removeItem('refresh_token');
                localStorage.removeItem('user_data');
                
                // Redirigir al login solo si no estamos ya en login
                if (!window.location.pathname.includes('/login')) {
                  window.location.href = '/login';
                }
                return Promise.reject(refreshError);
              } finally {
                isRefreshing = false;
              }
            } else {
              // No hay refresh token, cerrar sesión
              localStorage.removeItem('auth_token');
              localStorage.removeItem('refresh_token');
              localStorage.removeItem('user_data');
              
              if (!window.location.pathname.includes('/login')) {
                window.location.href = '/login';
              }
            }
          }
          break;
          
        case 403:
          // Prohibido - no tiene permisos
          console.error('Acceso prohibido - No tienes permisos para esta acción');
          // Aquí podrías mostrar un toast o notificación
          break;
          
        case 404:
          // Recurso no encontrado
          console.error('Recurso no encontrado');
          break;
          
        case 422:
          // Errores de validación
          console.error('Errores de validación:', data.errors || data.message);
          break;
          
        case 429:
          // Demasiadas peticiones
          console.error('Demasiadas peticiones - Intenta de nuevo más tarde');
          break;
          
        case 500:
          // Error interno del servidor
          console.error('Error interno del servidor');
          break;
          
        case 503:
          // Servicio no disponible
          console.error('Servicio temporalmente no disponible');
          break;
          
        default:
          console.error(`Error del servidor (${status}):`, data?.message || 'Error desconocido');
      }
    } else if (error.request) {
      // La request fue hecha pero no se recibió respuesta
      console.error('Error de conexión: No se recibió respuesta del servidor');
    } else {
      // Error al configurar la request
      console.error('Error de configuración:', error.message);
    }
    
    return Promise.reject(error);
  }
);

// Funciones helper para métodos HTTP
export const apiService = {
  // GET request
  get: (url, config = {}) => api.get(url, config),
  
  // POST request
  post: (url, data, config = {}) => api.post(url, data, config),
  
  // PUT request
  put: (url, data, config = {}) => api.put(url, data, config),
  
  // PATCH request
  patch: (url, data, config = {}) => api.patch(url, data, config),
  
  // DELETE request
  delete: (url, config = {}) => api.delete(url, config),
  
  // Upload file
  upload: (url, formData, config = {}) => {
    const uploadConfig = {
      ...config,
      headers: {
        ...config.headers,
        'Content-Type': 'multipart/form-data',
      }
    };
    return api.post(url, formData, uploadConfig);
  },
  
  // Pagination helper
  paginate: (url, params = {}) => {
    const paginationParams = {
      page: 1,
      per_page: 15,
      ...params
    };
    return api.get(url, { params: paginationParams });
  },
  
  // Search helper
  search: (url, searchTerm, params = {}) => {
    const searchParams = {
      search: searchTerm,
      ...params
    };
    return api.get(url, { params: searchParams });
  },
};

// Exportar la instancia de axios para uso directo si es necesario
export default api;

// Funciones utilitarias para manejo de tokens
export const tokenUtils = {
  setToken: (token) => {
    localStorage.setItem('auth_token', token);
  },
  
  getToken: () => {
    return localStorage.getItem('auth_token');
  },
  
  removeToken: () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_data');
  },
  
  setRefreshToken: (refreshToken) => {
    localStorage.setItem('refresh_token', refreshToken);
  },
  
  getRefreshToken: () => {
    return localStorage.getItem('refresh_token');
  },
  
  setUserData: (userData) => {
    localStorage.setItem('user_data', JSON.stringify(userData));
  },
  
  getUserData: () => {
    const userData = localStorage.getItem('user_data');
    return userData ? JSON.parse(userData) : null;
  },
};

// Helper para crear URLs con parámetros
export const createUrl = (baseUrl, params = {}) => {
  const url = new URL(baseUrl, API_BASE_URL);
  Object.keys(params).forEach(key => {
    if (params[key] !== null && params[key] !== undefined) {
      url.searchParams.append(key, params[key]);
    }
  });
  return url.toString();
};

// Helper para manejar respuestas de la API
export const handleApiResponse = (response) => {
  if (response.data) {
    return {
      success: true,
      data: response.data.data || response.data,
      message: response.data.message || 'Operación exitosa',
      meta: response.data.meta || null,
    };
  }
  
  return {
    success: true,
    data: response,
    message: 'Operación exitosa',
    meta: null,
  };
};

// Helper para manejar errores de la API
export const handleApiError = (error) => {
  if (error.response) {
    const { status, data } = error.response;
    
    return {
      success: false,
      error: true,
      status,
      message: data?.message || data?.error || 'Error en el servidor',
      errors: data?.errors || null,
      data: null,
    };
  }
  
  if (error.request) {
    return {
      success: false,
      error: true,
      status: 0,
      message: 'Error de conexión - Verifica tu conexión a internet',
      errors: null,
      data: null,
    };
  }
  
  return {
    success: false,
    error: true,
    status: 0,
    message: error.message || 'Error desconocido',
    errors: null,
    data: null,
  };
};