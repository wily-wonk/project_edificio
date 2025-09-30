// src/pages/finanzas/Finanzas.jsx
import { useEffect, useState } from 'react';
import {
  FaDollarSign, FaPlus, FaSpinner, FaFileInvoice,
  FaCalculator, FaBell, FaFileAlt, FaUserTie, FaSearch
} from 'react-icons/fa';

import { useFinanzas } from '../../hooks/useFinanzas.js';
import { useAppContext } from '../../context/AppContext.jsx';

// API para lookups
import { apiService } from '../../api/api.js';

// UI & componentes
import Modal from '../../components/moleculas/Modal.jsx';
import PagoForm from '../../components/organismos/formularios/PagoForm.jsx';
import FacturaForm from '../../components/organismos/formularios/FacturaForm.jsx';
import NominaForm from '../../components/organismos/formularios/NominaForm.jsx';
import RecordatorioForm from '../../components/organismos/formularios/RecordatorioForm.jsx';
import EstadoCuentaForm from '../../components/organismos/formularios/EstadoCuentaForm.jsx';
import ReporteForm from '../../components/organismos/formularios/ReporteForm.jsx';
import {
  Container, Header, Title, NewButton, TabsContainer, Tab, ContentContainer,
  LoadingContainer, FinancialControls, SearchContainer, SearchInput,
  FiltersContainer, FilterSelect, DateFilter
} from '../../components/ui/FinanzasUI.js';

// Tabs
import PagosTab from './tabs/PagosTab.jsx';
import FacturasTab from './tabs/FacturasTab.jsx';
import NominaTab from './tabs/NominaTab.jsx';
import RecordatoriosTab from './tabs/RecordatoriosTab.jsx';
import EstadosCuentaTab from './tabs/EstadosCuentaTab.jsx';
import ReportesTab from './tabs/ReportesTab.jsx';

export default function Finanzas() {
  const {
    data, loading, activeTab, setActiveTab,
    fetchFinancialData, createPago, updatePago, deletePago, marcarPagoPagado,
    generarFacturasAutomaticas, descargarFacturaPDF,
    procesarPagoNomina, enviarRecordatoriosAutomaticos, enviarRecordatorio,
    generarEstadosCuentaMasivos, descargarEstadoCuentaPDF, enviarEstadoCuenta,
    exportarReporteExcel, createFactura, deleteFactura,
    createNomina, updateNomina, deleteNomina, generarBoleta,
    createRecordatorio, updateRecordatorio, deleteRecordatorio,
    // Add these new functions for Estados de Cuenta
    createEstadoCuenta, updateEstadoCuenta, deleteEstadoCuenta,
    // Add functions for Reportes
    generarReporte
  } = useFinanzas();

  const { showToast } = useAppContext();

  // ====== UI local ======
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [modalType, setModalType] = useState(''); // 'pago', 'factura', 'nomina', 'recordatorio', 'estadoCuenta', 'reporte'

  // Filtros/búsqueda
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('todos');
  const [dateRange, setDateRange] = useState({ inicio: '', fin: '' });

  // ====== Helpers ID ======
  const getPagoId = (p) => p?.id_pago ?? p?.id ?? p?.idPago ?? p?.ID;
  const getFacturaId = (f) => f?.id_factura ?? f?.id ?? f?.idFactura ?? f?.ID;
  const getNominaId = (n) => n?.id_nomina ?? n?.id ?? n?.idNomina ?? n?.ID;
  const getRecordatorioId = (r) => r?.id_notificacion ?? r?.id ?? r?.idNotificacion ?? r?.ID;
  const getEstadoCuentaId = (e) => e?.id_estado ?? e?.id ?? e?.idEstado ?? e?.ID;
  const getReporteId = (r) => r?.id_reporte ?? r?.id ?? r?.idReporte ?? r?.ID;

  // ====== LOOKUPS: Residentes (cargado una sola vez) ======
  const [residentLookups, setResidentLookups] = useState({ byResId: {}, byDept: {} });

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        // Ajusta params según tu backend si es necesario
        const res = await apiService.get('/residentes', {
          params: {
            include: 'persona,departamento', // si tu API no usa include, elimínalo
            actuales: 1,                     // trae al residente vigente/encargado
            per_page: 1000
          }
        });

        // Normalizamos respuesta (Resource, array plano, etc.)
        const root = res.data?.data ?? res.data ?? [];
        const rows = Array.isArray(root?.data) ? root.data : root;

        const byResId = {};
        const byDept  = {};

        (rows || []).forEach((r) => {
          const resId = r.id_residente ?? r.id;
          const depId = r.id_departamento ?? r.departamento_id ?? r.departamento?.id_departamento;

          // Extraer nombres y apellidos de la persona
          const nombres = r.persona?.nombres ?? r.nombres ?? r.persona?.name ?? '';
          const apellidos = r.persona?.apellidos ?? r.apellidos ?? r.persona?.lastname ?? '';
          const fullName = [nombres, apellidos].filter(Boolean).join(' ').trim();

          if (resId && fullName) byResId[resId] = fullName;

          // Preferir residentes encargados
          const prefer = r.es_encargado === true || r.es_encargado === 1;
          if (depId && fullName && (!(depId in byDept) || prefer)) {
            byDept[depId] = fullName;
          }
        });

        // Debug: Log the lookup data
        // console.log('Resident lookup data:', { byResId, byDept });

        if (mounted) setResidentLookups({ byResId, byDept });
      } catch (e) {
        console.error('Lookup de residentes falló:', e);
      }
    })();

    return () => { mounted = false; };
  }, []);

  // ====== Búsqueda server-side con debounce (solo para pagos) ======
  useEffect(() => {
    if (activeTab !== 'pagos' && activeTab !== 'facturas' && activeTab !== 'nomina' && activeTab !== 'recordatorios' && activeTab !== 'estadosCuenta' && activeTab !== 'reportes') return;
    const t = setTimeout(() => {
      fetchFinancialData(activeTab, {
        q: searchTerm || undefined,
        estado: filterStatus !== 'todos' ? filterStatus : undefined,
        desde: dateRange.inicio || undefined,
        hasta: dateRange.fin || undefined
      });
    }, 350);
    return () => clearTimeout(t);
  }, [searchTerm, filterStatus, dateRange.inicio, dateRange.fin, activeTab, fetchFinancialData]);

  // ====== Tabs (CTA principal por tab) ======  
  const tabs = [
    { id: 'pagos', label: 'Gestión de Pagos', icon: FaDollarSign, cta: () => openCreatePago() },
    { id: 'facturas', label: 'Facturación Automática', icon: FaFileInvoice, cta: () => openCreateFactura() },
    { id: 'nomina', label: 'Nómina Empleados', icon: FaUserTie, cta: () => openCreateNomina() },
    { id: 'recordatorios', label: 'Recordatorios', icon: FaBell, cta: () => openCreateRecordatorio() },
    { id: 'estadosCuenta', label: 'Estados de Cuenta', icon: FaFileAlt, cta: () => openCreateEstadoCuenta() },
    { id: 'reportes', label: 'Reportes Financieros', icon: FaCalculator, cta: () => openCreateReporte() },
  ];

  function openCreatePago() { 
    setModalType('pago');
    setEditingItem(null); 
    setShowModal(true); 
  }
  
  function openEditPago(pago) { 
    setModalType('pago');
    setEditingItem(pago); 
    setShowModal(true); 
  }
  
  function openCreateFactura() { 
    setModalType('factura');
    setEditingItem(null); 
    setShowModal(true); 
  }
  
  function openEditFactura(factura) { 
    setModalType('factura');
    setEditingItem(factura); 
    setShowModal(true); 
  }
  
  function openCreateNomina() { 
    setModalType('nomina');
    setEditingItem(null); 
    setShowModal(true); 
  }
  
  function openEditNomina(nomina) { 
    setModalType('nomina');
    setEditingItem(nomina); 
    setShowModal(true); 
  }
  
  function openCreateRecordatorio() { 
    setModalType('recordatorio');
    setEditingItem(null); 
    setShowModal(true); 
  }
  
  function openEditRecordatorio(recordatorio) { 
    setModalType('recordatorio');
    setEditingItem(recordatorio); 
    setShowModal(true); 
  }

  // Add these new functions for Estados de Cuenta
  function openCreateEstadoCuenta() { 
    setModalType('estadoCuenta');
    setEditingItem(null); 
    setShowModal(true); 
  }

  function openEditEstadoCuenta(estado) { 
    setModalType('estadoCuenta');
    setEditingItem(estado); 
    setShowModal(true); 
  }

  // Add these new functions for Reportes
  function openCreateReporte() { 
    setModalType('reporte');
    setEditingItem(null); 
    setShowModal(true); 
  }

  function openEditReporte(reporte) { 
    setModalType('reporte');
    setEditingItem(reporte); 
    setShowModal(true); 
  }

  function openVerDetalleReporte(reporte) {
    // In a real application, this would open a detailed view of the report
    alert(`Mostrando detalles del reporte: ${reporte.nombre || 'Reporte'}`);
  }

  const sendPaymentReminder = async (pago) => {
    await enviarRecordatoriosAutomaticos({ pago_id: getPagoId(pago) });
    showToast('success', 'Recordatorio enviado');
  };

  const handleImprimirFactura = (id) => {
    // Implement print functionality
    console.log('Imprimir factura:', id);
    window.print();
  };

  const handleGenerarFactura = async (payload) => {
    await generarFacturasAutomaticas(payload);
    showToast('success', 'Factura generada exitosamente');
  };

  const handleGenerarReporte = async (payload) => {
    await generarReporte(payload);
    showToast('success', 'Reporte generado exitosamente');
  };

  return (
    <Container>
      <Header>
        <Title><FaDollarSign style={{ marginRight: 10 }} />Gestión Financiera</Title>
        <NewButton onClick={() => tabs.find(t => t.id === activeTab)?.cta()}>
          <FaPlus style={{ marginRight: 6 }} />
          {activeTab === 'pagos' && 'Registrar Pago'}
          {activeTab === 'facturas' && 'Generar Factura'}
          {activeTab === 'nomina' && 'Registrar Nómina'}
          {activeTab === 'recordatorios' && 'Nuevo Recordatorio'}
          {activeTab === 'estadosCuenta' && 'Generar Estado'}
          {activeTab === 'reportes' && 'Generar Reporte'}
        </NewButton>
      </Header>

      <TabsContainer>
        {tabs.map(t => {
          const Icon = t.icon;
          return (
            <Tab key={t.id} $isActive={activeTab === t.id} onClick={() => setActiveTab(t.id)}>
              <Icon style={{ marginRight: 8 }} /> {t.label}
            </Tab>
          );
        })}
      </TabsContainer>

      {/* Filtros (principalmente para pagos) */}
      <div>
        <FinancialControls>
          <SearchContainer>
            <FaSearch />
            <SearchInput
              placeholder="Buscar registros financieros..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchContainer>

          <FiltersContainer>
            <FilterSelect value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="todos">Todos los estados</option>
              <option value="pendiente">Pendientes</option>
              <option value="pagado">Pagados</option>
              <option value="vencido">Vencidos</option>
              <option value="emitida">Emitidas</option>
            </FilterSelect>
            <DateFilter>
              <input
                type="date"
                value={dateRange.inicio}
                onChange={(e) => setDateRange(s => ({ ...s, inicio: e.target.value }))}
              />
              <input
                type="date"
                value={dateRange.fin}
                onChange={(e) => setDateRange(s => ({ ...s, fin: e.target.value }))}
              />
            </DateFilter>
          </FiltersContainer>
        </FinancialControls>
      </div>

      <ContentContainer>
        {loading ? (
          <LoadingContainer>
            <FaSpinner style={{ fontSize: '3rem' }} />
            <p>Cargando datos financieros...</p>
          </LoadingContainer>
        ) : (
          <>
            {activeTab === 'pagos' && (
              <PagosTab
                pagos={data.pagos}
                searchTerm={searchTerm}
                filterStatus={filterStatus}
                onNew={openCreatePago}
                onEdit={openEditPago}
                onDelete={(id) => deletePago(id)}
                onNotificar={sendPaymentReminder}
                onPagar={(id, metodo) => marcarPagoPagado(id, metodo)}
                getPagoId={getPagoId}
                // ⬇️ Lookups para resolver el nombre real del residente
                residenteById={residentLookups.byResId}
                residenteByDept={residentLookups.byDept}
              />
            )}

            {activeTab === 'facturas' && (
              <FacturasTab
                facturas={data.facturas}
                searchTerm={searchTerm}
                onNew={openCreateFactura}
                onEdit={openEditFactura}
                onDelete={(id) => deleteFactura(id)}
                onDescargarPDF={(id) => descargarFacturaPDF(id)}
                onImprimir={handleImprimirFactura}
                onGenerarFactura={handleGenerarFactura}
                getFacturaId={getFacturaId}
              />
            )}

            {activeTab === 'nomina' && (
              <NominaTab
                nomina={data.nomina}
                searchTerm={searchTerm}
                onNew={openCreateNomina}
                onProcesar={procesarPagoNomina}
                onEdit={openEditNomina}
                onDelete={(id) => deleteNomina(id)}
                onGenerarBoleta={generarBoleta}
                getNominaId={getNominaId}
              />
            )}

            {activeTab === 'recordatorios' && (
              <RecordatoriosTab
                recordatorios={data.recordatorios}
                searchTerm={searchTerm}
                onNew={openCreateRecordatorio}
                onEnviarMasivo={() => enviarRecordatoriosAutomaticos({})}
                onReenviar={(r) => enviarRecordatorio(getRecordatorioId(r), r.canal || 'email')}
                onEdit={openEditRecordatorio}
                onDelete={(id) => deleteRecordatorio(id)}
              />
            )}

            {activeTab === 'estadosCuenta' && (
              <EstadosCuentaTab
                estados={data.estadosCuenta}
                searchTerm={searchTerm}
                onGenerarMasivo={generarEstadosCuentaMasivos}
                onDescargarPDF={(id) => descargarEstadoCuentaPDF(id)}
                onEnviar={(id) => enviarEstadoCuenta(id)}
                onEdit={openEditEstadoCuenta}
                onDelete={(id) => deleteEstadoCuenta(id)}
                getId={getEstadoCuentaId}
                residenteById={residentLookups.byResId}
                residenteByDept={residentLookups.byDept}
              />
            )}

            {activeTab === 'reportes' && (
              <ReportesTab
                reportes={data.reportes}
                searchTerm={searchTerm}
                onNuevo={openCreateReporte}
                onGenerarReporte={handleGenerarReporte}
                onExportar={exportarReporteExcel}
                onVerDetalle={openVerDetalleReporte}
                onEdit={openEditReporte}
                onDelete={(id) => console.log('delete reporte', id)}
              />
            )}
          </>
        )}
      </ContentContainer>

      {/* ====== Modal de Pagos ====== */}
      {showModal && activeTab === 'pagos' && modalType === 'pago' && (
        <Modal
          title={editingItem ? 'Editar Pago' : 'Registrar Pago'}
          onClose={() => setShowModal(false)}
          width={720}
        >
          <PagoForm
            initialData={editingItem}
            onCancel={() => setShowModal(false)}
            onSubmit={async (payload) => {
              if (editingItem) {
                await updatePago(getPagoId(editingItem), payload);
                showToast('success', 'Pago actualizado exitosamente');
              } else {
                await createPago(payload);
                showToast('success', 'Pago registrado exitosamente');
              }
              setShowModal(false);
              await fetchFinancialData('pagos');
            }}
          />
        </Modal>
      )}

      {/* ====== Modal de Facturas ====== */}
      {showModal && activeTab === 'facturas' && modalType === 'factura' && (
        <Modal
          title={editingItem ? 'Editar Factura' : 'Generar Factura'}
          onClose={() => setShowModal(false)}
          width={720}
        >
          <FacturaForm
            initialData={editingItem}
            onCancel={() => setShowModal(false)}
            onSubmit={async (payload) => {
              if (editingItem) {
                // Update factura functionality would go here
                console.log('Editar factura', payload);
                showToast('success', 'Factura actualizada exitosamente');
              } else {
                await createFactura(payload);
                showToast('success', 'Factura generada exitosamente');
              }
              setShowModal(false);
              await fetchFinancialData('facturas');
            }}
          />
        </Modal>
      )}

      {/* ====== Modal de Nómina ====== */}
      {showModal && activeTab === 'nomina' && modalType === 'nomina' && (
        <Modal
          title={editingItem ? 'Editar Nómina' : 'Registrar Nómina'}
          onClose={() => setShowModal(false)}
          width={720}
        >
          <NominaForm
            initialData={editingItem}
            onCancel={() => setShowModal(false)}
            onSubmit={async (payload) => {
              if (editingItem) {
                await updateNomina(getNominaId(editingItem), payload);
                showToast('success', 'Nómina actualizada exitosamente');
              } else {
                await createNomina(payload);
                showToast('success', 'Nómina registrada exitosamente');
              }
              setShowModal(false);
              await fetchFinancialData('nomina');
            }}
          />
        </Modal>
      )}

      {/* ====== Modal de Recordatorios ====== */}
      {showModal && activeTab === 'recordatorios' && modalType === 'recordatorio' && (
        <Modal
          title={editingItem ? 'Editar Recordatorio' : 'Nuevo Recordatorio'}
          onClose={() => setShowModal(false)}
          width={720}
        >
          <RecordatorioForm
            initialData={editingItem}
            onCancel={() => setShowModal(false)}
            onSubmit={async (payload) => {
              if (editingItem) {
                await updateRecordatorio(getRecordatorioId(editingItem), payload);
                showToast('success', 'Recordatorio actualizado exitosamente');
              } else {
                await createRecordatorio(payload);
                showToast('success', 'Recordatorio creado exitosamente');
              }
              setShowModal(false);
              await fetchFinancialData('recordatorios');
            }}
          />
        </Modal>
      )}

      {/* ====== Modal de Estados de Cuenta ====== */}
      {showModal && activeTab === 'estadosCuenta' && modalType === 'estadoCuenta' && (
        <Modal
          title={editingItem ? 'Editar Estado de Cuenta' : 'Generar Estado de Cuenta'}
          onClose={() => setShowModal(false)}
          width={720}
        >
          <EstadoCuentaForm
            initialData={editingItem}
            onCancel={() => setShowModal(false)}
            onSubmit={async (payload) => {
              if (editingItem) {
                const result = await updateEstadoCuenta(getEstadoCuentaId(editingItem), payload);
                if (result.success) {
                  showToast('success', 'Estado de cuenta actualizado exitosamente');
                } else {
                  showToast('error', result.message);
                }
              } else {
                const result = await createEstadoCuenta(payload);
                if (result.success) {
                  showToast('success', 'Estado de cuenta generado exitosamente');
                } else {
                  showToast('error', result.message);
                }
              }
              setShowModal(false);
              await fetchFinancialData('estadosCuenta');
            }}
          />
        </Modal>
      )}

      {/* ====== Modal de Reportes ====== */}
      {showModal && activeTab === 'reportes' && modalType === 'reporte' && (
        <Modal
          title={editingItem ? 'Editar Reporte' : 'Generar Reporte'}
          onClose={() => setShowModal(false)}
          width={720}
        >
          <ReporteForm
            initialData={editingItem}
            onCancel={() => setShowModal(false)}
            onSubmit={async (payload) => {
              await handleGenerarReporte(payload);
              setShowModal(false);
              await fetchFinancialData('reportes');
            }}
          />
        </Modal>
      )}

    </Container>
  );
}