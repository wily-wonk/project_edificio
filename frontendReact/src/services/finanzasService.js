// src/services/finanzasService.js
import { apiService, handleApiResponse, handleApiError } from '../api/api.js';

/**
 * Service unificado para el módulo Finanzas
 * Mapea 1:1 tus rutas de backend (routes/api.php)
 */
export const finanzasService = {
  /* ============ LISTADOS POR PESTAÑA ============ */
  async getPagos(params = {}) {
    try {
      const res = await apiService.get('/pagos', { params });
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async getFacturas(params = {}) {
    try {
      const res = await apiService.get('/facturas', { params });
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  // Fixed the endpoint from /test-nomina to /nominas
  async getNominas(params = {}) {
    try {
      const res = await apiService.get('/nominas', { params });
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async getRecordatorios(params = {}) {
    try {
      const res = await apiService.get('/notificaciones', { params });
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  // Add this missing method for getting account statements
  async getEstadosCuenta(params = {}) {
    try {
      const res = await apiService.get('/estados-cuenta', { params });
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async getReportesFinancieros(params = {}) {
    try {
      const res = await apiService.get('/reportes/financieros', { params });
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  /* ============ PAGOS (CRUD + ACCIONES) ============ */
  async createPago(data) {
    try {
      const res = await apiService.post('/pagos', data);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async updatePago(id, data) {
    try {
      const res = await apiService.put(`/pagos/${id}`, data);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async deletePago(id) {
    try {
      const res = await apiService.delete(`/pagos/${id}`);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  // PATCH /pagos/{id}/pagar
  async marcarPagoPagado(id, metodo_pago = 'Transferencia', comprobante = null) {
    try {
      const payload = { metodo_pago, comprobante };
      const res = await apiService.patch(`/pagos/${id}/pagar`, payload);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  /* ============ FACTURAS ============ */
  async createFactura(data) {
    try {
      const res = await apiService.post('/facturas', data);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async updateFactura(id, data) {
    try {
      const res = await apiService.put(`/facturas/${id}`, data);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async deleteFactura(id) {
    try {
      const res = await apiService.delete(`/facturas/${id}`);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  // POST /facturas/generar-automaticas
  async generarFacturasAutomaticas(payload = {}) {
    try {
      const res = await apiService.post('/facturas/generar-automaticas', payload);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async descargarFacturaPDF(id) {
    try {
      const res = await apiService.get(`/facturas/${id}/pdf`, { responseType: 'blob' });
      return handleApiResponse(res); // data = Blob
    } catch (err) { return handleApiError(err); }
  },

  /* ============ NÓMINA ============ */
  async createNomina(data) {
    try {
      const res = await apiService.post('/nominas', data);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async updateNomina(id, data) {
    try {
      const res = await apiService.put(`/nominas/${id}`, data);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async deleteNomina(id) {
    try {
      const res = await apiService.delete(`/nominas/${id}`);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async procesarPagoNomina(id, metodo_pago = 'Transferencia') {
    try {
      const res = await apiService.patch(`/nominas/${id}/procesar-pago`, { metodo_pago });
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async generarBoleta(id) {
    try {
      const res = await apiService.get(`/nominas/${id}/boleta`, { responseType: 'blob' });
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  /* ============ RECORDATORIOS ============ */
  // Envío masivo
  async enviarRecordatoriosAutomaticos(payload = {}) {
    try {
      const res = await apiService.post('/notificaciones/recordatorios-automaticos', payload);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  // Envío puntual
  async enviarRecordatorio(id, canal = 'email') {
    try {
      const res = await apiService.post(`/notificaciones/${id}/enviar`, { canal });
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async createRecordatorio(data) {
    try {
      const res = await apiService.post('/notificaciones', data);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async updateRecordatorio(id, data) {
    try {
      const res = await apiService.put(`/notificaciones/${id}`, data);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async deleteRecordatorio(id) {
    try {
      const res = await apiService.delete(`/notificaciones/${id}`);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  /* ============ ESTADOS DE CUENTA ============ */
  async generarEstadosCuentaMasivos(periodo) {
    try {
      const res = await apiService.post('/estados-cuenta/generar-masivos', { periodo });
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async descargarEstadoCuentaPDF(id) {
    try {
      const res = await apiService.get(`/estados-cuenta/${id}/pdf`, { responseType: 'blob' });
      return handleApiResponse(res); // data = Blob
    } catch (err) { return handleApiError(err); }
  },

  // Add this missing method for sending account statements
  async enviarEstadoCuenta(id) {
    try {
      const res = await apiService.post(`/estados-cuenta/${id}/enviar`);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  // Add these new methods for creating and updating account statements
  async createEstadoCuenta(data) {
    try {
      const res = await apiService.post('/estados-cuenta', data);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async updateEstadoCuenta(id, data) {
    try {
      const res = await apiService.put(`/estados-cuenta/${id}`, data);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async deleteEstadoCuenta(id) {
    try {
      const res = await apiService.delete(`/estados-cuenta/${id}`);
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  /* ============ REPORTES ============ */
  async generarReporteIngresos(periodo) {
    try {
      const res = await apiService.post('/reportes/ingresos', { periodo });
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async generarReporteCartera(periodo) {
    try {
      const res = await apiService.post('/reportes/cartera', { periodo });
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async generarReporteMorosidad() {
    try {
      const res = await apiService.post('/reportes/morosidad');
      return handleApiResponse(res);
    } catch (err) { return handleApiError(err); }
  },

  async exportarReporteExcel(tipo, periodo) {
    try {
      const res = await apiService.get(`/reportes/${tipo}/excel`, {
        params: { periodo },
        responseType: 'blob'
      });
      return handleApiResponse(res); // data = Blob (xlsx)
    } catch (err) { return handleApiError(err); }
  }
};

export default finanzasService;