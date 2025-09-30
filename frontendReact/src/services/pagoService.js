import { apiService, handleApiResponse, handleApiError } from '../api/api.js';

/**
 * Servicio para gestión de pagos
 */
export const pagoService = {
  /**
   * Obtener todos los pagos con paginación
   * @param {Object} params - Parámetros de paginación y filtros
   * @returns {Promise} Respuesta de la API
   */
  async getAll(params = {}) {
    try {
      const response = await apiService.paginate('/pagos', params);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener un pago por ID
   * @param {Number} id - ID del pago
   * @returns {Promise} Respuesta de la API
   */
  async getById(id) {
    try {
      const response = await apiService.get(`/pagos/${id}`);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Crear un nuevo pago
   * @param {Object} pagoData - Datos del pago
   * @returns {Promise} Respuesta de la API
   */
  async create(pagoData) {
    try {
      const response = await apiService.post('/pagos', pagoData);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Actualizar un pago
   * @param {Number} id - ID del pago
   * @param {Object} pagoData - Datos actualizados del pago
   * @returns {Promise} Respuesta de la API
   */
  async update(id, pagoData) {
    try {
      const response = await apiService.put(`/pagos/${id}`, pagoData);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Eliminar un pago
   * @param {Number} id - ID del pago
   * @returns {Promise} Respuesta de la API
   */
  async delete(id) {
    try {
      const response = await apiService.delete(`/pagos/${id}`);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Buscar pagos
   * @param {String} searchTerm - Término de búsqueda
   * @param {Object} params - Parámetros adicionales
   * @returns {Promise} Respuesta de la API
   */
  async search(searchTerm, params = {}) {
    try {
      const response = await apiService.search('/pagos', searchTerm, params);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener pagos por departamento
   * @param {Number} departamentoId - ID del departamento
   * @param {Object} params - Parámetros adicionales
   * @returns {Promise} Respuesta de la API
   */
  async getByDepartamento(departamentoId, params = {}) {
    try {
      const response = await apiService.get(`/pagos/departamento/${departamentoId}`, { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener pagos por servicio
   * @param {Number} servicioId - ID del servicio
   * @param {Object} params - Parámetros adicionales
   * @returns {Promise} Respuesta de la API
   */
  async getByServicio(servicioId, params = {}) {
    try {
      const response = await apiService.get(`/pagos/servicio/${servicioId}`, { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener pagos por período
   * @param {String} fechaInicio - Fecha de inicio (YYYY-MM-DD)
   * @param {String} fechaFin - Fecha de fin (YYYY-MM-DD)
   * @param {Object} params - Parámetros adicionales
   * @returns {Promise} Respuesta de la API
   */
  async getByPeriodo(fechaInicio, fechaFin, params = {}) {
    try {
      const queryParams = {
        fecha_inicio: fechaInicio,
        fecha_fin: fechaFin,
        ...params
      };
      const response = await apiService.get('/pagos/periodo', { params: queryParams });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener estadísticas de pagos
   * @param {Object} params - Parámetros de filtro
   * @returns {Promise} Respuesta de la API
   */
  async getEstadisticas(params = {}) {
    try {
      const response = await apiService.get('/pagos/estadisticas', { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Generar reporte de pagos
   * @param {Object} params - Parámetros del reporte
   * @returns {Promise} Respuesta de la API
   */
  async generarReporte(params = {}) {
    try {
      const response = await apiService.get('/pagos/reporte', { 
        params,
        responseType: 'blob' // Para archivos
      });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Marcar pago como pagado
   * @param {Number} id - ID del pago
   * @param {Object} datosPago - Datos del pago realizado
   * @returns {Promise} Respuesta de la API
   */
  async marcarComoPagado(id, datosPago = {}) {
    try {
      const response = await apiService.patch(`/pagos/${id}/pagar`, datosPago);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Anular un pago
   * @param {Number} id - ID del pago
   * @param {String} motivo - Motivo de la anulación
   * @returns {Promise} Respuesta de la API
   */
  async anular(id, motivo = '') {
    try {
      const response = await apiService.patch(`/pagos/${id}/anular`, { motivo });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener pagos pendientes
   * @param {Object} params - Parámetros de filtro
   * @returns {Promise} Respuesta de la API
   */
  async getPendientes(params = {}) {
    try {
      const response = await apiService.get('/pagos/pendientes', { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener pagos vencidos
   * @param {Object} params - Parámetros de filtro
   * @returns {Promise} Respuesta de la API
   */
  async getVencidos(params = {}) {
    try {
      const response = await apiService.get('/pagos/vencidos', { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  }
};

export default pagoService;