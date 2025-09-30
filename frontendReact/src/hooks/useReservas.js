import { useState, useEffect, useCallback } from 'react';
import { reservaService } from '../services/reservaService.js';

/**
 * Custom hook para manejo de reservas
 * @returns {Object} Estado y funciones de reservas
 */
export const useReservas = () => {
  const [reservas, setReservas] = useState([]);
  const [currentReserva, setCurrentReserva] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    current_page: 1,
    per_page: 15,
    total: 0,
    last_page: 1
  });

  /**
   * Obtener todas las reservas
   * @param {Object} params - Parámetros de filtro y paginación
   */
  const fetchReservas = useCallback(async (params = {}) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await reservaService.getAll(params);

      if (result.success) {
        setReservas(result.data.data || result.data);
        if (result.meta) {
          setPagination(result.meta);
        }
      } else {
        setError(result.message || 'Error al cargar reservas');
      }
    } catch (error) {
      setError('Error de conexión. No se pudieron cargar las reservas.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Obtener una reserva por ID
   * @param {Number} id - ID de la reserva
   */
  const fetchReservaById = useCallback(async (id) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await reservaService.getById(id);

      if (result.success) {
        setCurrentReserva(result.data);
        return { success: true, data: result.data };
      } else {
        setError(result.message || 'Error al cargar la reserva');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error de conexión. No se pudo cargar la reserva.';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Crear una nueva reserva
   * @param {Object} reservaData - Datos de la reserva
   */
  const createReserva = useCallback(async (reservaData) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await reservaService.create(reservaData);

      if (result.success) {
        // Agregar la nueva reserva a la lista
        setReservas(prevReservas => [result.data, ...prevReservas]);
        return { success: true, data: result.data };
      } else {
        setError(result.message || 'Error al crear la reserva');
        return { success: false, message: result.message, errors: result.errors };
      }
    } catch (error) {
      const errorMessage = 'Error de conexión. No se pudo crear la reserva.';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Actualizar una reserva
   * @param {Number} id - ID de la reserva
   * @param {Object} reservaData - Datos actualizados
   */
  const updateReserva = useCallback(async (id, reservaData) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await reservaService.update(id, reservaData);

      if (result.success) {
        // Actualizar la reserva en la lista
        setReservas(prevReservas => 
          prevReservas.map(reserva => 
            reserva.id === id ? { ...reserva, ...result.data } : reserva
          )
        );
        
        // Actualizar la reserva actual si coincide
        if (currentReserva && currentReserva.id === id) {
          setCurrentReserva({ ...currentReserva, ...result.data });
        }
        
        return { success: true, data: result.data };
      } else {
        setError(result.message || 'Error al actualizar la reserva');
        return { success: false, message: result.message, errors: result.errors };
      }
    } catch (error) {
      const errorMessage = 'Error de conexión. No se pudo actualizar la reserva.';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, [currentReserva]);

  /**
   * Eliminar una reserva
   * @param {Number} id - ID de la reserva
   */
  const deleteReserva = useCallback(async (id) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await reservaService.delete(id);

      if (result.success) {
        // Remover la reserva de la lista
        setReservas(prevReservas => prevReservas.filter(reserva => reserva.id !== id));
        
        // Limpiar la reserva actual si es la que se eliminó
        if (currentReserva && currentReserva.id === id) {
          setCurrentReserva(null);
        }
        
        return { success: true };
      } else {
        setError(result.message || 'Error al eliminar la reserva');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error de conexión. No se pudo eliminar la reserva.';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, [currentReserva]);

  /**
   * Verificar disponibilidad de área común
   * @param {Number} areaComunId - ID del área común
   * @param {String} fechaInicio - Fecha y hora de inicio
   * @param {String} fechaFin - Fecha y hora de fin
   */
  const verificarDisponibilidad = useCallback(async (areaComunId, fechaInicio, fechaFin) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await reservaService.verificarDisponibilidad(areaComunId, fechaInicio, fechaFin);

      if (result.success) {
        return { success: true, data: result.data };
      } else {
        setError(result.message || 'Error al verificar disponibilidad');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error de conexión. No se pudo verificar la disponibilidad.';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Obtener calendario de reservas
   * @param {Number} areaComunId - ID del área común (opcional)
   * @param {String} mes - Mes en formato YYYY-MM (opcional)
   */
  const fetchCalendario = useCallback(async (areaComunId = null, mes = null) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await reservaService.getCalendario(areaComunId, mes);

      if (result.success) {
        return { success: true, data: result.data };
      } else {
        setError(result.message || 'Error al cargar calendario');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error de conexión. No se pudo cargar el calendario.';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Confirmar una reserva
   * @param {Number} id - ID de la reserva
   */
  const confirmarReserva = useCallback(async (id) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await reservaService.confirmar(id);

      if (result.success) {
        // Actualizar el estado de la reserva en la lista
        setReservas(prevReservas => 
          prevReservas.map(reserva => 
            reserva.id === id ? { ...reserva, estado: 'confirmada', ...result.data } : reserva
          )
        );
        
        return { success: true, data: result.data };
      } else {
        setError(result.message || 'Error al confirmar la reserva');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error de conexión. No se pudo confirmar la reserva.';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Cancelar una reserva
   * @param {Number} id - ID de la reserva
   * @param {String} motivo - Motivo de la cancelación
   */
  const cancelarReserva = useCallback(async (id, motivo = '') => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await reservaService.cancelar(id, motivo);

      if (result.success) {
        // Actualizar el estado de la reserva en la lista
        setReservas(prevReservas => 
          prevReservas.map(reserva => 
            reserva.id === id ? { ...reserva, estado: 'cancelada', ...result.data } : reserva
          )
        );
        
        return { success: true, data: result.data };
      } else {
        setError(result.message || 'Error al cancelar la reserva');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error de conexión. No se pudo cancelar la reserva.';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Buscar reservas
   * @param {String} searchTerm - Término de búsqueda
   * @param {Object} params - Parámetros adicionales
   */
  const searchReservas = useCallback(async (searchTerm, params = {}) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await reservaService.search(searchTerm, params);

      if (result.success) {
        setReservas(result.data.data || result.data);
        if (result.meta) {
          setPagination(result.meta);
        }
      } else {
        setError(result.message || 'Error al buscar reservas');
      }
    } catch (error) {
      setError('Error de conexión. No se pudo realizar la búsqueda.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Obtener estadísticas de reservas
   * @param {Object} params - Parámetros de filtro
   */
  const fetchEstadisticas = useCallback(async (params = {}) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await reservaService.getEstadisticas(params);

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
   * Limpiar reserva actual
   */
  const clearCurrentReserva = useCallback(() => {
    setCurrentReserva(null);
  }, []);

  // Cargar reservas iniciales
  useEffect(() => {
    fetchReservas();
  }, []);

  return {
    // Estado
    reservas,
    currentReserva,
    isLoading,
    error,
    pagination,
    
    // Funciones
    fetchReservas,
    fetchReservaById,
    createReserva,
    updateReserva,
    deleteReserva,
    verificarDisponibilidad,
    fetchCalendario,
    confirmarReserva,
    cancelarReserva,
    searchReservas,
    fetchEstadisticas,
    clearError,
    clearCurrentReserva,
  };
};

export default useReservas;