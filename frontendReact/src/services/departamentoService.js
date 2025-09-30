import { apiService, handleApiResponse, handleApiError } from '../api/api.js';

/**
 * Servicio para gestión de departamentos
 */
export const departamentoService = {
  /**
   * Obtener todos los departamentos con paginación
   * @param {Object} params - Parámetros de paginación y filtros
   * @returns {Promise} Respuesta de la API
   */
  async getAll(params = {}) {
    try {
      const response = await apiService.paginate('/departamentos', params);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener un departamento por ID
   * @param {Number} id - ID del departamento
   * @returns {Promise} Respuesta de la API
   */
  async getById(id) {
    try {
      const response = await apiService.get(`/departamentos/${id}`);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Crear un nuevo departamento
   * @param {Object} departamentoData - Datos del departamento
   * @returns {Promise} Respuesta de la API
   */
  async create(departamentoData) {
    try {
      const response = await apiService.post('/departamentos', departamentoData);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Actualizar un departamento
   * @param {Number} id - ID del departamento
   * @param {Object} departamentoData - Datos actualizados del departamento
   * @returns {Promise} Respuesta de la API
   */
  async update(id, departamentoData) {
    try {
      const response = await apiService.put(`/departamentos/${id}`, departamentoData);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Eliminar un departamento
   * @param {Number} id - ID del departamento
   * @returns {Promise} Respuesta de la API
   */
  async delete(id) {
    try {
      const response = await apiService.delete(`/departamentos/${id}`);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Buscar departamentos
   * @param {String} searchTerm - Término de búsqueda
   * @param {Object} params - Parámetros adicionales
   * @returns {Promise} Respuesta de la API
   */
  async search(searchTerm, params = {}) {
    try {
      const response = await apiService.search('/departamentos', searchTerm, params);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener departamentos por edificio
   * @param {Number} edificioId - ID del edificio
   * @param {Object} params - Parámetros adicionales
   * @returns {Promise} Respuesta de la API
   */
  async getByEdificio(edificioId, params = {}) {
    try {
      const response = await apiService.get(`/departamentos/edificio/${edificioId}`, { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener departamentos por piso
   * @param {Number} edificioId - ID del edificio
   * @param {Number} piso - Número de piso
   * @param {Object} params - Parámetros adicionales
   * @returns {Promise} Respuesta de la API
   */
  async getByPiso(edificioId, piso, params = {}) {
    try {
      const response = await apiService.get(`/departamentos/edificio/${edificioId}/piso/${piso}`, { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener departamentos disponibles
   * @param {Object} params - Parámetros de filtro
   * @returns {Promise} Respuesta de la API
   */
  async getDisponibles(params = {}) {
    try {
      const response = await apiService.get('/departamentos/disponibles', { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener departamentos ocupados
   * @param {Object} params - Parámetros de filtro
   * @returns {Promise} Respuesta de la API
   */
  async getOcupados(params = {}) {
    try {
      const response = await apiService.get('/departamentos/ocupados', { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener residentes de un departamento
   * @param {Number} id - ID del departamento
   * @returns {Promise} Respuesta de la API
   */
  async getResidentes(id) {
    try {
      const response = await apiService.get(`/departamentos/${id}/residentes`);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Asignar residente a departamento
   * @param {Number} departamentoId - ID del departamento
   * @param {Object} residenteData - Datos del residente
   * @returns {Promise} Respuesta de la API
   */
  async asignarResidente(departamentoId, residenteData) {
    try {
      const response = await apiService.post(`/departamentos/${departamentoId}/residentes`, residenteData);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Remover residente de departamento
   * @param {Number} departamentoId - ID del departamento
   * @param {Number} residenteId - ID del residente
   * @returns {Promise} Respuesta de la API
   */
  async removerResidente(departamentoId, residenteId) {
    try {
      const response = await apiService.delete(`/departamentos/${departamentoId}/residentes/${residenteId}`);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener servicios de un departamento
   * @param {Number} id - ID del departamento
   * @returns {Promise} Respuesta de la API
   */
  async getServicios(id) {
    try {
      const response = await apiService.get(`/departamentos/${id}/servicios`);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener consumos de un departamento
   * @param {Number} id - ID del departamento
   * @param {Object} params - Parámetros de filtro
   * @returns {Promise} Respuesta de la API
   */
  async getConsumos(id, params = {}) {
    try {
      const response = await apiService.get(`/departamentos/${id}/consumos`, { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener pagos de un departamento
   * @param {Number} id - ID del departamento
   * @param {Object} params - Parámetros de filtro
   * @returns {Promise} Respuesta de la API
   */
  async getPagos(id, params = {}) {
    try {
      const response = await apiService.get(`/departamentos/${id}/pagos`, { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener facturas de un departamento
   * @param {Number} id - ID del departamento
   * @param {Object} params - Parámetros de filtro
   * @returns {Promise} Respuesta de la API
   */
  async getFacturas(id, params = {}) {
    try {
      const response = await apiService.get(`/departamentos/${id}/facturas`, { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Cambiar estado de un departamento
   * @param {Number} id - ID del departamento
   * @param {String} estado - Nuevo estado (disponible, ocupado, mantenimiento, etc.)
   * @returns {Promise} Respuesta de la API
   */
  async cambiarEstado(id, estado) {
    try {
      const response = await apiService.patch(`/departamentos/${id}/estado`, { estado });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener estadísticas de departamentos
   * @param {Object} params - Parámetros de filtro
   * @returns {Promise} Respuesta de la API
   */
  async getEstadisticas(params = {}) {
    try {
      const response = await apiService.get('/departamentos/estadisticas', { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener resumen financiero de un departamento
   * @param {Number} id - ID del departamento
   * @param {Object} params - Parámetros de período
   * @returns {Promise} Respuesta de la API
   */
  async getResumenFinanciero(id, params = {}) {
    try {
      const response = await apiService.get(`/departamentos/${id}/resumen-financiero`, { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Generar reporte de departamentos
   * @param {Object} params - Parámetros del reporte
   * @returns {Promise} Respuesta de la API
   */
  async generarReporte(params = {}) {
    try {
      const response = await apiService.get('/departamentos/reporte', { 
        params,
        responseType: 'blob' // Para archivos
      });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  }
};

export default departamentoService;