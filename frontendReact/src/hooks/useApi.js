import { useState, useCallback } from 'react';
import { handleApiResponse, handleApiError } from '../api/api.js';

/**
 * Custom hook genérico para hacer llamadas a la API
 * @returns {Object} Estado y funciones para API calls
 */
export const useApi = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  /**
   * Ejecutar una llamada a la API
   * @param {Function} apiCall - Función que hace la llamada a la API
   * @param {Object} options - Opciones adicionales
   * @returns {Promise} Resultado de la llamada
   */
  const execute = useCallback(async (apiCall, options = {}) => {
    const { 
      onSuccess, 
      onError, 
      showLoading = true, 
      saveData = true,
      clearError = true 
    } = options;

    try {
      if (showLoading) {
        setIsLoading(true);
      }
      
      if (clearError) {
        setError(null);
      }

      let result;
      
      if (typeof apiCall === 'function') {
        const response = await apiCall();
        result = handleApiResponse(response);
      } else {
        // Si ya es un resultado procesado
        result = apiCall;
      }

      if (result.success) {
        if (saveData) {
          setData(result.data);
        }
        
        if (onSuccess) {
          onSuccess(result);
        }
        
        return result;
      } else {
        const errorResult = handleApiError(result);
        setError(errorResult.message);
        
        if (onError) {
          onError(errorResult);
        }
        
        return errorResult;
      }
    } catch (error) {
      const errorResult = handleApiError(error);
      setError(errorResult.message);
      
      if (onError) {
        onError(errorResult);
      }
      
      return errorResult;
    } finally {
      if (showLoading) {
        setIsLoading(false);
      }
    }
  }, []);

  /**
   * Ejecutar múltiples llamadas a la API en paralelo
   * @param {Array} apiCalls - Array de funciones que hacen llamadas a la API
   * @param {Object} options - Opciones adicionales
   * @returns {Promise} Array de resultados
   */
  const executeMultiple = useCallback(async (apiCalls, options = {}) => {
    const { 
      onSuccess, 
      onError, 
      showLoading = true, 
      saveData = false,
      clearError = true 
    } = options;

    try {
      if (showLoading) {
        setIsLoading(true);
      }
      
      if (clearError) {
        setError(null);
      }

      const promises = apiCalls.map(async (apiCall) => {
        try {
          const response = await apiCall();
          return handleApiResponse(response);
        } catch (error) {
          return handleApiError(error);
        }
      });

      const results = await Promise.all(promises);
      
      // Verificar si hay errores
      const hasErrors = results.some(result => !result.success);
      
      if (!hasErrors) {
        if (saveData) {
          setData(results.map(result => result.data));
        }
        
        if (onSuccess) {
          onSuccess(results);
        }
        
        return { success: true, data: results };
      } else {
        const errors = results.filter(result => !result.success);
        const errorMessage = errors.map(error => error.message).join(', ');
        setError(errorMessage);
        
        if (onError) {
          onError(errors);
        }
        
        return { success: false, errors, data: results };
      }
    } catch (error) {
      const errorResult = handleApiError(error);
      setError(errorResult.message);
      
      if (onError) {
        onError(errorResult);
      }
      
      return errorResult;
    } finally {
      if (showLoading) {
        setIsLoading(false);
      }
    }
  }, []);

  /**
   * Ejecutar llamadas a la API con reintentos
   * @param {Function} apiCall - Función que hace la llamada a la API
   * @param {Object} options - Opciones de reintento
   * @returns {Promise} Resultado de la llamada
   */
  const executeWithRetry = useCallback(async (apiCall, options = {}) => {
    const { 
      maxRetries = 3, 
      retryDelay = 1000, 
      onRetry,
      ...executeOptions 
    } = options;

    let lastError;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const result = await execute(apiCall, {
          ...executeOptions,
          showLoading: attempt === 1, // Solo mostrar loading en el primer intento
          clearError: attempt === 1
        });

        if (result.success) {
          return result;
        }

        lastError = result;

        // Si no es el último intento, esperar antes de reintentar
        if (attempt < maxRetries) {
          if (onRetry) {
            onRetry(attempt, maxRetries, result);
          }
          
          await new Promise(resolve => setTimeout(resolve, retryDelay * attempt));
        }
      } catch (error) {
        lastError = handleApiError(error);
        
        if (attempt < maxRetries) {
          if (onRetry) {
            onRetry(attempt, maxRetries, lastError);
          }
          
          await new Promise(resolve => setTimeout(resolve, retryDelay * attempt));
        }
      }
    }

    return lastError;
  }, [execute]);

  /**
   * Limpiar el estado
   */
  const reset = useCallback(() => {
    setIsLoading(false);
    setError(null);
    setData(null);
  }, []);

  /**
   * Limpiar solo el error
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  /**
   * Limpiar solo los datos
   */
  const clearData = useCallback(() => {
    setData(null);
  }, []);

  return {
    // Estado
    isLoading,
    error,
    data,
    
    // Funciones principales
    execute,
    executeMultiple,
    executeWithRetry,
    
    // Funciones de utilidad
    reset,
    clearError,
    clearData,
  };
};

export default useApi;