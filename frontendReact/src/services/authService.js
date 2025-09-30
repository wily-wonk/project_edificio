import { apiService, handleApiResponse, handleApiError, tokenUtils } from '../api/api.js';

/**
 * Servicio de autenticación para manejo de login, registro y gestión de tokens
 */
export const authService = {
  /**
   * Iniciar sesión
   * @param {Object} credentials - Email, password y role
   * @returns {Promise} Respuesta de la API
   */
  async login(credentials) {
    try {
      const response = await apiService.post('/login', credentials);
      const result = handleApiResponse(response);
      
      if (result.success && result.data.access_token) {
        // Guardar tokens y datos del usuario
        tokenUtils.setToken(result.data.access_token);
        
        if (result.data.refresh_token) {
          tokenUtils.setRefreshToken(result.data.refresh_token);
        }
        
        if (result.data.user) {
          tokenUtils.setUserData(result.data.user);
        }
      }
      
      return result;
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Registrar nuevo usuario
   * @param {Object} userData - Datos del usuario
   * @returns {Promise} Respuesta de la API
   */
  async register(userData) {
    try {
      const response = await apiService.post('/register', userData);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Cerrar sesión
   * @returns {Promise} Respuesta de la API
   */
  async logout() {
    try {
      const response = await apiService.post('/logout');
      tokenUtils.removeToken();
      return handleApiResponse(response);
    } catch (error) {
      // Incluso si falla la petición, limpiamos los tokens localmente
      tokenUtils.removeToken();
      return handleApiError(error);
    }
  },

  /**
   * Refrescar token de acceso
   * @returns {Promise} Respuesta de la API
   */
  async refreshToken() {
    try {
      const refreshToken = tokenUtils.getRefreshToken();
      
      if (!refreshToken) {
        throw new Error('No hay refresh token disponible');
      }

      const response = await apiService.post('/refresh', {
        refresh_token: refreshToken
      });
      
      const result = handleApiResponse(response);
      
      if (result.success && result.data.access_token) {
        tokenUtils.setToken(result.data.access_token);
        
        if (result.data.refresh_token) {
          tokenUtils.setRefreshToken(result.data.refresh_token);
        }
      }
      
      return result;
    } catch (error) {
      tokenUtils.removeToken();
      return handleApiError(error);
    }
  },

  /**
   * Obtener perfil del usuario autenticado
   * @returns {Promise} Respuesta de la API
   */
  async getProfile() {
    try {
      const response = await apiService.get('/me');
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Actualizar perfil del usuario
   * @param {Object} profileData - Datos del perfil a actualizar
   * @returns {Promise} Respuesta de la API
   */
  async updateProfile(profileData) {
    try {
      const response = await apiService.put('/profile', profileData);
      const result = handleApiResponse(response);
      
      if (result.success && result.data) {
        tokenUtils.setUserData(result.data);
      }
      
      return result;
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Cambiar contraseña
   * @param {Object} passwordData - Contraseña actual y nueva
   * @returns {Promise} Respuesta de la API
   */
  async changePassword(passwordData) {
    try {
      const response = await apiService.post('/change-password', passwordData);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Solicitar recuperación de contraseña
   * @param {String} email - Email para recuperación
   * @returns {Promise} Respuesta de la API
   */
  async forgotPassword(email) {
    try {
      const response = await apiService.post('/forgot-password', { email });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Restablecer contraseña
   * @param {Object} resetData - Token y nueva contraseña
   * @returns {Promise} Respuesta de la API
   */
  async resetPassword(resetData) {
    try {
      const response = await apiService.post('/reset-password', resetData);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Verificar si el usuario está autenticado
   * @returns {Boolean} Estado de autenticación
   */
  isAuthenticated() {
    const token = tokenUtils.getToken();
    const userData = tokenUtils.getUserData();
    
    return !!(token && userData);
  },

  /**
   * Obtener datos del usuario actual
   * @returns {Object|null} Datos del usuario
   */
  getCurrentUser() {
    return tokenUtils.getUserData();
  },

  /**
   * Verificar si el usuario tiene un rol específico
   * @param {String} role - Rol a verificar
   * @returns {Boolean} Si tiene el rol
   */
  hasRole(role) {
    const userData = tokenUtils.getUserData();
    
    if (!userData || !userData.role) {
      return false;
    }
    
    return userData.role === role;
  },

  /**
   * Verificar si el usuario tiene alguno de los roles especificados
   * @param {Array} roles - Array de roles a verificar
   * @returns {Boolean} Si tiene alguno de los roles
   */
  hasAnyRole(roles) {
    const userData = tokenUtils.getUserData();
    
    if (!userData || !userData.role) {
      return false;
    }
    
    return roles.includes(userData.role);
  },

  /**
   * Verificar si el usuario tiene todos los roles especificados
   * @param {Array} roles - Array de roles a verificar
   * @returns {Boolean} Si tiene todos los roles
   */
  hasAllRoles(roles) {
    const userData = tokenUtils.getUserData();
    
    if (!userData || !userData.role) {
      return false;
    }
    
    return roles.every(role => userData.role === role);
  }
};

export default authService;