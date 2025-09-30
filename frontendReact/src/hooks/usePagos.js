import { useState, useEffect, useCallback } from 'react';
import { pagoService } from '../services/pagoService.js';

/**
 * Custom hook para manejo de pagos
 * @returns {Object} Estado y funciones de pagos
 */
export const usePagos = () => {
  const [pagos, setPagos] = useState([]);
  const [currentPago, setCurrentPago] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    current_page: 1,
    per_page: 15,
    total: 0,
    last_page: 1
  });

  /**
   * Obtener todos los pagos
   * @param {Object} params - Parámetros de filtro y paginación
   */
  const fetchPagos = useCallback(async (params = {}) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await pagoService.getAll(params);

      if (result.success) {
        setPagos(result.data.data || result.data);
        if (result.meta) {
          setPagination(result.meta);
        }
      } else {
        setError(result.message || 'Error al cargar pagos');
      }
    } catch (error) {
      setError('Error de conexión. No se pudieron cargar los pagos.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Obtener un pago por ID
   * @param {Number} id - ID del pago
   */
  const fetchPagoById = useCallback(async (id) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await pagoService.getById(id);

      if (result.success) {
        setCurrentPago(result.data);
        return { success: true, data: result.data };
      } else {
        setError(result.message || 'Error al cargar el pago');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error de conexión. No se pudo cargar el pago.';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Crear un nuevo pago
   * @param {Object} pagoData - Datos del pago
   */
  const createPago = useCallback(async (pagoData) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await pagoService.create(pagoData);

      if (result.success) {
        // Agregar el nuevo pago a la lista
        setPagos(prevPagos => [result.data, ...prevPagos]);
        return { success: true, data: result.data };
      } else {
        setError(result.message || 'Error al crear el pago');
        return { success: false, message: result.message, errors: result.errors };
      }
    } catch (error) {
      const errorMessage = 'Error de conexión. No se pudo crear el pago.';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Actualizar un pago
   * @param {Number} id - ID del pago
   * @param {Object} pagoData - Datos actualizados
   */
  const updatePago = useCallback(async (id, pagoData) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await pagoService.update(id, pagoData);

      if (result.success) {
        // Actualizar el pago en la lista
        setPagos(prevPagos => 
          prevPagos.map(pago => 
            pago.id === id ? { ...pago, ...result.data } : pago
          )
        );
        
        // Actualizar el pago actual si coincide
        if (currentPago && currentPago.id === id) {
          setCurrentPago({ ...currentPago, ...result.data });
        }
        
        return { success: true, data: result.data };
      } else {
        setError(result.message || 'Error al actualizar el pago');
        return { success: false, message: result.message, errors: result.errors };
      }
    } catch (error) {
      const errorMessage = 'Error de conexión. No se pudo actualizar el pago.';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, [currentPago]);

  /**
   * Eliminar un pago
   * @param {Number} id - ID del pago
   */
  const deletePago = useCallback(async (id) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await pagoService.delete(id);

      if (result.success) {
        // Remover el pago de la lista
        setPagos(prevPagos => prevPagos.filter(pago => pago.id !== id));
        
        // Limpiar el pago actual si es el que se eliminó
        if (currentPago && currentPago.id === id) {
          setCurrentPago(null);
        }
        
        return { success: true };
      } else {
        setError(result.message || 'Error al eliminar el pago');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error de conexión. No se pudo eliminar el pago.';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, [currentPago]);

  /**
   * Buscar pagos
   * @param {String} searchTerm - Término de búsqueda
   * @param {Object} params - Parámetros adicionales
   */
  const searchPagos = useCallback(async (searchTerm, params = {}) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await pagoService.search(searchTerm, params);

      if (result.success) {
        setPagos(result.data.data || result.data);
        if (result.meta) {
          setPagination(result.meta);
        }
      } else {
        setError(result.message || 'Error al buscar pagos');
      }
    } catch (error) {
      setError('Error de conexión. No se pudo realizar la búsqueda.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Marcar pago como pagado
   * @param {Number} id - ID del pago
   * @param {Object} datosPago - Datos del pago realizado
   */
  const marcarComoPagado = useCallback(async (id, datosPago = {}) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await pagoService.marcarComoPagado(id, datosPago);

      if (result.success) {
        // Actualizar el estado del pago en la lista
        setPagos(prevPagos => 
          prevPagos.map(pago => 
            pago.id === id ? { ...pago, ...result.data } : pago
          )
        );
        
        return { success: true, data: result.data };
      } else {
        setError(result.message || 'Error al marcar el pago como pagado');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error de conexión. No se pudo procesar el pago.';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Obtener pagos pendientes
   * @param {Object} params - Parámetros de filtro
   */
  const fetchPagosPendientes = useCallback(async (params = {}) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await pagoService.getPendientes(params);

      if (result.success) {
        return { success: true, data: result.data };
      } else {
        setError(result.message || 'Error al cargar pagos pendientes');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error de conexión. No se pudieron cargar los pagos pendientes.';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Obtener estadísticas de pagos
   * @param {Object} params - Parámetros de filtro
   */
  const fetchEstadisticas = useCallback(async (params = {}) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await pagoService.getEstadisticas(params);

      if (result.success) {
        return { success: true, data: result.data };
      } else {
        setError(result.message || 'Error al cargar estadísticas');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error de conexión. No se pudieron cargar las estadísticas.';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Limpiar errores
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  /**
   * Limpiar pago actual
   */
  const clearCurrentPago = useCallback(() => {
    setCurrentPago(null);
  }, []);

  // Cargar pagos iniciales
  useEffect(() => {
    fetchPagos();
  }, []);

  return {
    // Estado
    pagos,
    currentPago,
    isLoading,
    error,
    pagination,
    
    // Funciones
    fetchPagos,
    fetchPagoById,
    createPago,
    updatePago,
    deletePago,
    searchPagos,
    marcarComoPagado,
    fetchPagosPendientes,
    fetchEstadisticas,
    clearError,
    clearCurrentPago,
  };
};

export default usePagos;