import { apiService, handleApiResponse, handleApiError } from '../api/api.js';

/**
 * Servicio para gestión de reservas de áreas comunes
 */
export const reservaService = {
  /**
   * Obtener todas las reservas con paginación
   * @param {Object} params - Parámetros de paginación y filtros
   * @returns {Promise} Respuesta de la API
   */
  async getAll(params = {}) {
    try {
      const response = await apiService.paginate('/reserva_areas', params);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener una reserva por ID
   * @param {Number} id - ID de la reserva
   * @returns {Promise} Respuesta de la API
   */
  async getById(id) {
    try {
      const response = await apiService.get(`/reserva_areas/${id}`);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Crear una nueva reserva
   * @param {Object} reservaData - Datos de la reserva
   * @returns {Promise} Respuesta de la API
   */
  async create(reservaData) {
    try {
      const response = await apiService.post('/reserva_areas', reservaData);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Actualizar una reserva
   * @param {Number} id - ID de la reserva
   * @param {Object} reservaData - Datos actualizados de la reserva
   * @returns {Promise} Respuesta de la API
   */
  async update(id, reservaData) {
    try {
      const response = await apiService.put(`/reserva_areas/${id}`, reservaData);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Eliminar una reserva
   * @param {Number} id - ID de la reserva
   * @returns {Promise} Respuesta de la API
   */
  async delete(id) {
    try {
      const response = await apiService.delete(`/reserva_areas/${id}`);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Buscar reservas
   * @param {String} searchTerm - Término de búsqueda
   * @param {Object} params - Parámetros adicionales
   * @returns {Promise} Respuesta de la API
   */
  async search(searchTerm, params = {}) {
    try {
      const response = await apiService.search('/reserva_areas', searchTerm, params);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener reservas por área común
   * @param {Number} areaComunId - ID del área común
   * @param {Object} params - Parámetros adicionales
   * @returns {Promise} Respuesta de la API
   */
  async getByAreaComun(areaComunId, params = {}) {
    try {
      const response = await apiService.get(`/reserva_areas/area/${areaComunId}`, { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener reservas por residente
   * @param {Number} residenteId - ID del residente
   * @param {Object} params - Parámetros adicionales
   * @returns {Promise} Respuesta de la API
   */
  async getByResidente(residenteId, params = {}) {
    try {
      const response = await apiService.get(`/reserva_areas/residente/${residenteId}`, { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener reservas por fecha
   * @param {String} fecha - Fecha en formato YYYY-MM-DD
   * @param {Object} params - Parámetros adicionales
   * @returns {Promise} Respuesta de la API
   */
  async getByFecha(fecha, params = {}) {
    try {
      const response = await apiService.get(`/reserva_areas/fecha/${fecha}`, { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener reservas por rango de fechas
   * @param {String} fechaInicio - Fecha de inicio (YYYY-MM-DD)
   * @param {String} fechaFin - Fecha de fin (YYYY-MM-DD)
   * @param {Object} params - Parámetros adicionales
   * @returns {Promise} Respuesta de la API
   */
  async getByRangoFechas(fechaInicio, fechaFin, params = {}) {
    try {
      const queryParams = {
        fecha_inicio: fechaInicio,
        fecha_fin: fechaFin,
        ...params
      };
      const response = await apiService.get('/reserva_areas/rango-fechas', { params: queryParams });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Verificar disponibilidad de área común
   * @param {Number} areaComunId - ID del área común
   * @param {String} fechaInicio - Fecha y hora de inicio
   * @param {String} fechaFin - Fecha y hora de fin
   * @returns {Promise} Respuesta de la API
   */
  async verificarDisponibilidad(areaComunId, fechaInicio, fechaFin) {
    try {
      const params = {
        area_comun_id: areaComunId,
        fecha_inicio: fechaInicio,
        fecha_fin: fechaFin
      };
      const response = await apiService.get('/reserva_areas/verificar-disponibilidad', { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener calendario de reservas
   * @param {Number} areaComunId - ID del área común (opcional)
   * @param {String} mes - Mes en formato YYYY-MM (opcional)
   * @returns {Promise} Respuesta de la API
   */
  async getCalendario(areaComunId = null, mes = null) {
    try {
      const params = {};
      if (areaComunId) params.area_comun_id = areaComunId;
      if (mes) params.mes = mes;
      
      const response = await apiService.get('/reserva_areas/calendario', { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Confirmar una reserva
   * @param {Number} id - ID de la reserva
   * @returns {Promise} Respuesta de la API
   */
  async confirmar(id) {
    try {
      const response = await apiService.patch(`/reserva_areas/${id}/confirmar`);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Cancelar una reserva
   * @param {Number} id - ID de la reserva
   * @param {String} motivo - Motivo de la cancelación
   * @returns {Promise} Respuesta de la API
   */
  async cancelar(id, motivo = '') {
    try {
      const response = await apiService.patch(`/reserva_areas/${id}/cancelar`, { motivo });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Marcar reserva como completada
   * @param {Number} id - ID de la reserva
   * @returns {Promise} Respuesta de la API
   */
  async completar(id) {
    try {
      const response = await apiService.patch(`/reserva_areas/${id}/completar`);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener reservas pendientes
   * @param {Object} params - Parámetros de filtro
   * @returns {Promise} Respuesta de la API
   */
  async getPendientes(params = {}) {
    try {
      const response = await apiService.get('/reserva_areas/pendientes', { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener reservas activas
   * @param {Object} params - Parámetros de filtro
   * @returns {Promise} Respuesta de la API
   */
  async getActivas(params = {}) {
    try {
      const response = await apiService.get('/reserva_areas/activas', { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener estadísticas de reservas
   * @param {Object} params - Parámetros de filtro
   * @returns {Promise} Respuesta de la API
   */
  async getEstadisticas(params = {}) {
    try {
      const response = await apiService.get('/reserva_areas/estadisticas', { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Generar reporte de reservas
   * @param {Object} params - Parámetros del reporte
   * @returns {Promise} Respuesta de la API
   */
  async generarReporte(params = {}) {
    try {
      const response = await apiService.get('/reserva_areas/reporte', { 
        params,
        responseType: 'blob' // Para archivos
      });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  }
};

export default reservaService;