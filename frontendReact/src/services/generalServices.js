import { apiService, handleApiResponse, handleApiError } from '../api/api.js';

/**
 * Servicio para gestión de residentes
 */
const residenteService = {
  /**
   * Obtener todos los residentes con paginación
   * @param {Object} params - Parámetros de paginación y filtros
   * @returns {Promise} Respuesta de la API
   */
  async getAll(params = {}) {
    try {
      const response = await apiService.paginate('/residentes', params);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener un residente por ID
   * @param {Number} id - ID del residente
   * @returns {Promise} Respuesta de la API
   */
  async getById(id) {
    try {
      const response = await apiService.get(`/residentes/${id}`);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Crear un nuevo residente
   * @param {Object} residenteData - Datos del residente
   * @returns {Promise} Respuesta de la API
   */
  async create(residenteData) {
    try {
      const response = await apiService.post('/residentes', residenteData);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Actualizar un residente
   * @param {Number} id - ID del residente
   * @param {Object} residenteData - Datos actualizados del residente
   * @returns {Promise} Respuesta de la API
   */
  async update(id, residenteData) {
    try {
      const response = await apiService.put(`/residentes/${id}`, residenteData);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Eliminar un residente
   * @param {Number} id - ID del residente
   * @returns {Promise} Respuesta de la API
   */
  async delete(id) {
    try {
      const response = await apiService.delete(`/residentes/${id}`);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Buscar residentes
   * @param {String} searchTerm - Término de búsqueda
   * @param {Object} params - Parámetros adicionales
   * @returns {Promise} Respuesta de la API
   */
  async search(searchTerm, params = {}) {
    try {
      const response = await apiService.search('/residentes', searchTerm, params);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener residentes por departamento
   * @param {Number} departamentoId - ID del departamento
   * @param {Object} params - Parámetros adicionales
   * @returns {Promise} Respuesta de la API
   */
  async getByDepartamento(departamentoId, params = {}) {
    try {
      const response = await apiService.get(`/residentes/departamento/${departamentoId}`, { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener reservas de un residente
   * @param {Number} id - ID del residente
   * @param {Object} params - Parámetros de filtro
   * @returns {Promise} Respuesta de la API
   */
  async getReservas(id, params = {}) {
    try {
      const response = await apiService.get(`/residentes/${id}/reservas`, { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener pagos de un residente
   * @param {Number} id - ID del residente
   * @param {Object} params - Parámetros de filtro
   * @returns {Promise} Respuesta de la API
   */
  async getPagos(id, params = {}) {
    try {
      const response = await apiService.get(`/residentes/${id}/pagos`, { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener solicitudes de un residente
   * @param {Number} id - ID del residente
   * @param {Object} params - Parámetros de filtro
   * @returns {Promise} Respuesta de la API
   */
  async getSolicitudes(id, params = {}) {
    try {
      const response = await apiService.get(`/residentes/${id}/solicitudes`, { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  }
};

/**
 * Servicio para gestión de áreas comunes
 */
const areaComunService = {
  /**
   * Obtener todas las áreas comunes
   * @param {Object} params - Parámetros de filtro
   * @returns {Promise} Respuesta de la API
   */
  async getAll(params = {}) {
    try {
      const response = await apiService.get('/areas_comunes', { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener un área común por ID
   * @param {Number} id - ID del área común
   * @returns {Promise} Respuesta de la API
   */
  async getById(id) {
    try {
      const response = await apiService.get(`/areas_comunes/${id}`);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Crear una nueva área común
   * @param {Object} areaData - Datos del área común
   * @returns {Promise} Respuesta de la API
   */
  async create(areaData) {
    try {
      const response = await apiService.post('/areas_comunes', areaData);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Actualizar un área común
   * @param {Number} id - ID del área común
   * @param {Object} areaData - Datos actualizados del área común
   * @returns {Promise} Respuesta de la API
   */
  async update(id, areaData) {
    try {
      const response = await apiService.put(`/areas_comunes/${id}`, areaData);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Eliminar un área común
   * @param {Number} id - ID del área común
   * @returns {Promise} Respuesta de la API
   */
  async delete(id) {
    try {
      const response = await apiService.delete(`/areas_comunes/${id}`);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener reservas de un área común
   * @param {Number} id - ID del área común
   * @param {Object} params - Parámetros de filtro
   * @returns {Promise} Respuesta de la API
   */
  async getReservas(id, params = {}) {
    try {
      const response = await apiService.get(`/areas_comunes/${id}/reservas`, { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  }
};

/**
 * Servicio para gestión de servicios
 */
const servicioService = {
  /**
   * Obtener todos los servicios
   * @param {Object} params - Parámetros de filtro
   * @returns {Promise} Respuesta de la API
   */
  async getAll(params = {}) {
    try {
      const response = await apiService.get('/servicios', { params });
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Obtener un servicio por ID
   * @param {Number} id - ID del servicio
   * @returns {Promise} Respuesta de la API
   */
  async getById(id) {
    try {
      const response = await apiService.get(`/servicios/${id}`);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Crear un nuevo servicio
   * @param {Object} servicioData - Datos del servicio
   * @returns {Promise} Respuesta de la API
   */
  async create(servicioData) {
    try {
      const response = await apiService.post('/servicios', servicioData);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Actualizar un servicio
   * @param {Number} id - ID del servicio
   * @param {Object} servicioData - Datos actualizados del servicio
   * @returns {Promise} Respuesta de la API
   */
  async update(id, servicioData) {
    try {
      const response = await apiService.put(`/servicios/${id}`, servicioData);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Eliminar un servicio
   * @param {Number} id - ID del servicio
   * @returns {Promise} Respuesta de la API
   */
  async delete(id) {
    try {
      const response = await apiService.delete(`/servicios/${id}`);
      return handleApiResponse(response);
    } catch (error) {
      return handleApiError(error);
    }
  }
};

export { residenteService, areaComunService, servicioService };