import { useState, useEffect, useCallback } from 'react';
import { finanzasService } from '../services/finanzasService.js';
import { useAppContext } from '../context/AppContext.jsx';

/**
 * Hook personalizado para gestión financiera completa
 */
export const useFinanzas = () => {
  const [data, setData] = useState({
    pagos: [],
    facturas: [],
    nomina: [], // Changed from nominas to nomina to match frontend expectation
    recordatorios: [],
    estadosCuenta: [],
    reportes: []
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('pagos');
  const [pagination, setPagination] = useState({
    current_page: 1,
    per_page: 15,
    total: 0,
    last_page: 1
  });
  
  const { showToast } = useAppContext();

  // ================== FUNCIONES GENERALES ==================
  
  /**
   * Obtener datos financieros según el tab activo
   */
  const fetchFinancialData = useCallback(async (tab = activeTab, params = {}) => {
    try {
      setLoading(true);
      setError(null);
      
      let result;
      
      switch (tab) {
        case 'pagos':
          result = await finanzasService.getPagos(params);
          break;
        case 'facturas':
          result = await finanzasService.getFacturas(params);
          break;
        case 'nomina':
          result = await finanzasService.getNominas(params);
          break;
        case 'recordatorios':
          result = await finanzasService.getRecordatorios(params);
          break;
        case 'estadosCuenta':
          result = await finanzasService.getEstadosCuenta(params);
          break;
        case 'reportes':
          result = await finanzasService.getReportesFinancieros(params);
          break;
        default:
          result = await finanzasService.getPagos(params);
      }

      if (result.success) {
        setData(prevData => ({
          ...prevData,
          [tab]: result.data.data || result.data
        }));
        
        if (result.meta) {
          setPagination(result.meta);
        }
      } else {
        setError(result.message);
        showToast(result.message, 'error');
      }
    } catch (error) {
      const errorMessage = 'Error al cargar datos financieros';
      setError(errorMessage);
      showToast(errorMessage, 'error');
    } finally {
      setLoading(false);
    }
  }, [activeTab, showToast]);

  // ================== GESTIÓN DE PAGOS ==================
  
  /**
   * Crear nuevo pago
   */
  const createPago = useCallback(async (pagoData) => {
    try {
      setLoading(true);
      const result = await finanzasService.createPago(pagoData);
      
      if (result.success) {
        showToast('Pago registrado exitosamente', 'success');
        await fetchFinancialData('pagos');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message, errors: result.errors };
      }
    } catch (error) {
      const errorMessage = 'Error al crear el pago';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  /**
   * Actualizar pago
   */
  const updatePago = useCallback(async (id, pagoData) => {
    try {
      setLoading(true);
      const result = await finanzasService.updatePago(id, pagoData);
      
      if (result.success) {
        showToast('Pago actualizado exitosamente', 'success');
        await fetchFinancialData('pagos');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al actualizar el pago';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  /**
   * Eliminar pago
   */
  const deletePago = useCallback(async (id) => {
    try {
      setLoading(true);
      const result = await finanzasService.deletePago(id);
      
      if (result.success) {
        showToast('Pago eliminado exitosamente', 'success');
        await fetchFinancialData('pagos');
        return { success: true };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al eliminar el pago';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  /**
   * Marcar pago como pagado
   */
  const marcarPagoPagado = useCallback(async (id, metodo_pago, comprobante = null) => {
    try {
      setLoading(true);
      const result = await finanzasService.marcarPagoPagado(id, metodo_pago, comprobante);
      
      if (result.success) {
        showToast('Pago procesado exitosamente', 'success');
        await fetchFinancialData('pagos');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al procesar el pago';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  // ================== FACTURACIÓN ==================
  
  /**
   * Crear factura
   */
  const createFactura = useCallback(async (facturaData) => {
    try {
      setLoading(true);
      const result = await finanzasService.createFactura(facturaData);
      
      if (result.success) {
        showToast('Factura generada exitosamente', 'success');
        await fetchFinancialData('facturas');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al generar la factura';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  /**
   * Actualizar factura
   */
  const updateFactura = useCallback(async (id, facturaData) => {
    try {
      setLoading(true);
      const result = await finanzasService.updateFactura(id, facturaData);
      
      if (result.success) {
        showToast('Factura actualizada exitosamente', 'success');
        await fetchFinancialData('facturas');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al actualizar la factura';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  /**
   * Eliminar factura
   */
  const deleteFactura = useCallback(async (id) => {
    try {
      setLoading(true);
      const result = await finanzasService.deleteFactura(id);
      
      if (result.success) {
        showToast('Factura eliminada exitosamente', 'success');
        await fetchFinancialData('facturas');
        return { success: true };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al eliminar la factura';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  /**
   * Generar facturas automáticas
   */
  const generarFacturasAutomaticas = useCallback(async (params) => {
    try {
      setLoading(true);
      const result = await finanzasService.generarFacturasAutomaticas(params);
      
      if (result.success) {
        showToast('Facturas generadas automáticamente', 'success');
        await fetchFinancialData('facturas');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al generar facturas automáticas';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  /**
   * Descargar factura PDF
   */
  const descargarFacturaPDF = useCallback(async (id) => {
    try {
      setLoading(true);
      const result = await finanzasService.descargarFacturaPDF(id);
      
      if (result.success) {
        // Create a blob URL and trigger download
        const url = window.URL.createObjectURL(new Blob([result.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `factura-${id}.pdf`);
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
        
        showToast('Factura PDF descargada exitosamente', 'success');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al descargar la factura PDF';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  // ================== NÓMINA ==================
  
  /**
   * Crear nómina
   */
  const createNomina = useCallback(async (nominaData) => {
    try {
      setLoading(true);
      const result = await finanzasService.createNomina(nominaData);
      
      if (result.success) {
        showToast('Nómina registrada exitosamente', 'success');
        await fetchFinancialData('nomina');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al registrar la nómina';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  /**
   * Actualizar nómina
   */
  const updateNomina = useCallback(async (id, nominaData) => {
    try {
      setLoading(true);
      const result = await finanzasService.updateNomina(id, nominaData);
      
      if (result.success) {
        showToast('Nómina actualizada exitosamente', 'success');
        await fetchFinancialData('nomina');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al actualizar la nómina';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  /**
   * Eliminar nómina
   */
  const deleteNomina = useCallback(async (id) => {
    try {
      setLoading(true);
      const result = await finanzasService.deleteNomina(id);
      
      if (result.success) {
        showToast('Nómina eliminada exitosamente', 'success');
        await fetchFinancialData('nomina');
        return { success: true };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al eliminar la nómina';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  /**
   * Procesar pago de nómina
   */
  const procesarPagoNomina = useCallback(async (id, metodo_pago) => {
    try {
      setLoading(true);
      const result = await finanzasService.procesarPagoNomina(id, metodo_pago);
      
      if (result.success) {
        showToast('Pago de nómina procesado exitosamente', 'success');
        await fetchFinancialData('nomina');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al procesar el pago de nómina';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  /**
   * Generar boleta de pago
   */
  const generarBoleta = useCallback(async (id) => {
    try {
      setLoading(true);
      const result = await finanzasService.generarBoleta(id);
      
      if (result.success) {
        // Create a blob URL and trigger download
        const url = window.URL.createObjectURL(new Blob([result.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `boleta-nomina-${id}.pdf`);
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
        
        showToast('Boleta de nómina descargada exitosamente', 'success');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al generar la boleta de nómina';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  // ================== RECORDATORIOS ==================
  
  /**
   * Enviar recordatorios automáticos
   */
  const enviarRecordatoriosAutomaticos = useCallback(async (params = {}) => {
    try {
      setLoading(true);
      const result = await finanzasService.enviarRecordatoriosAutomaticos(params);
      
      if (result.success) {
        showToast('Recordatorios enviados exitosamente', 'success');
        await fetchFinancialData('recordatorios');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al enviar recordatorios';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  /**
   * Enviar recordatorio específico
   */
  const enviarRecordatorio = useCallback(async (id, canal = 'email') => {
    try {
      setLoading(true);
      const result = await finanzasService.enviarRecordatorio(id, canal);
      
      if (result.success) {
        showToast('Recordatorio enviado exitosamente', 'success');
        await fetchFinancialData('recordatorios');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al enviar el recordatorio';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  // ================== ESTADOS DE CUENTA ==================
  
  /**
   * Generar estados de cuenta masivos
   */
  const generarEstadosCuentaMasivos = useCallback(async (periodo) => {
    try {
      setLoading(true);
      const result = await finanzasService.generarEstadosCuentaMasivos(periodo);
      
      if (result.success) {
        showToast(`Estados de cuenta generados para ${periodo}`, 'success');
        await fetchFinancialData('estadosCuenta');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al generar estados de cuenta';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  /**
   * Descargar estado de cuenta PDF
   */
  const descargarEstadoCuentaPDF = useCallback(async (id) => {
    try {
      setLoading(true);
      const result = await finanzasService.descargarEstadoCuentaPDF(id);
      
      if (result.success) {
        // Create a blob URL and trigger download
        const url = window.URL.createObjectURL(new Blob([result.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `estado-cuenta-${id}.pdf`);
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
        
        showToast('Estado de cuenta PDF descargado exitosamente', 'success');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al descargar el estado de cuenta PDF';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  /**
   * Enviar estado de cuenta
   */
  const enviarEstadoCuenta = useCallback(async (id) => {
    try {
      setLoading(true);
      const result = await finanzasService.enviarEstadoCuenta(id);
      
      if (result.success) {
        showToast('Estado de cuenta enviado exitosamente', 'success');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al enviar el estado de cuenta';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  // Add these new functions for creating and updating account statements
  /**
   * Crear estado de cuenta
   */
  const createEstadoCuenta = useCallback(async (estadoData) => {
    try {
      setLoading(true);
      const result = await finanzasService.createEstadoCuenta(estadoData);
      
      if (result.success) {
        showToast('Estado de cuenta generado exitosamente', 'success');
        await fetchFinancialData('estadosCuenta');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al generar el estado de cuenta';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  /**
   * Actualizar estado de cuenta
   */
  const updateEstadoCuenta = useCallback(async (id, estadoData) => {
    try {
      setLoading(true);
      const result = await finanzasService.updateEstadoCuenta(id, estadoData);
      
      if (result.success) {
        showToast('Estado de cuenta actualizado exitosamente', 'success');
        await fetchFinancialData('estadosCuenta');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al actualizar el estado de cuenta';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  /**
   * Eliminar estado de cuenta
   */
  const deleteEstadoCuenta = useCallback(async (id) => {
    try {
      setLoading(true);
      const result = await finanzasService.deleteEstadoCuenta(id);
      
      if (result.success) {
        showToast('Estado de cuenta eliminado exitosamente', 'success');
        await fetchFinancialData('estadosCuenta');
        return { success: true };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al eliminar el estado de cuenta';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  // ================== REPORTES ==================
  
  /**
   * Generar reporte financiero
   */
  const generarReporte = useCallback(async (params) => {
    try {
      setLoading(true);
      const { tipo, periodo } = params;
      let result;
      
      switch (tipo) {
        case 'ingresos':
          result = await finanzasService.generarReporteIngresos(periodo);
          break;
        case 'cartera':
          result = await finanzasService.generarReporteCartera(periodo);
          break;
        case 'morosidad':
          result = await finanzasService.generarReporteMorosidad();
          break;
        default:
          result = await finanzasService.generarReporteIngresos(periodo);
      }
      
      if (result.success) {
        showToast(`Reporte de ${tipo} generado exitosamente`, 'success');
        await fetchFinancialData('reportes');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al generar el reporte';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchFinancialData, showToast]);

  /**
   * Exportar reporte a Excel
   */
  const exportarReporteExcel = useCallback(async (tipo, periodo) => {
    try {
      setLoading(true);
      const result = await finanzasService.exportarReporteExcel(tipo, periodo);
      
      if (result.success) {
        // Create a blob URL and trigger download
        const url = window.URL.createObjectURL(new Blob([result.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `reporte-${tipo}-${periodo}.xlsx`);
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
        
        showToast('Reporte Excel descargado exitosamente', 'success');
        return { success: true, data: result.data };
      } else {
        showToast(result.message, 'error');
        return { success: false, message: result.message };
      }
    } catch (error) {
      const errorMessage = 'Error al exportar el reporte a Excel';
      showToast(errorMessage, 'error');
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  // ================== EFECTOS ==================
  
  /**
   * Cargar datos al cambiar tab
   */
  useEffect(() => {
    fetchFinancialData(activeTab);
  }, [activeTab, fetchFinancialData]);

  /**
   * Limpiar errores
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    // Estado
    data,
    loading,
    error,
    activeTab,
    pagination,
    
    // Setters
    setActiveTab,
    
    // Funciones generales
    fetchFinancialData,
    clearError,
    
    // Pagos
    createPago,
    updatePago,
    deletePago,
    marcarPagoPagado,
    
    // Facturación
    createFactura,
    updateFactura,
    deleteFactura,
    generarFacturasAutomaticas,
    descargarFacturaPDF,
    
    // Nómina
    createNomina,
    updateNomina,
    deleteNomina,
    procesarPagoNomina,
    generarBoleta,
    
    // Recordatorios
    enviarRecordatoriosAutomaticos,
    enviarRecordatorio,
    
    // Estados de cuenta
    generarEstadosCuentaMasivos,
    descargarEstadoCuentaPDF,
    enviarEstadoCuenta,
    createEstadoCuenta,
    updateEstadoCuenta,
    deleteEstadoCuenta,
    
    // Reportes
    generarReporte,
    exportarReporteExcel,
  };
};

export default useFinanzas;