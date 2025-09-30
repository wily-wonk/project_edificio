import { FaCalculator, FaDownload, FaEye, FaEdit, FaTrash, FaFilePdf } from 'react-icons/fa';
import {
  FinancialSection, SectionHeader, SectionActions,
  ReportsGrid, ReportCard, ReportHeader, ReportMetrics, MetricRow, ReportActions, ActionButton
} from '../../../components/ui/FinanzasUI.js';

export default function ReportesTab({ 
  reportes = [], 
  searchTerm = '',
  onNuevo, 
  onExportar, 
  onEdit, 
  onDelete,
  onGenerarReporte,
  onVerDetalle
}) {
  // Filter reportes based on search term
  const filteredReportes = (reportes || []).filter((reporte) => {
    const q = (searchTerm || '').trim().toLowerCase();
    
    if (!q) return true;
    
    const nombre = (reporte.nombre || '').toLowerCase();
    const tipo = (reporte.tipo || '').toLowerCase();
    const periodo = (reporte.periodo || '').toLowerCase();
    
    return (
      nombre.includes(q) ||
      tipo.includes(q) ||
      periodo.includes(q)
    );
  });

  // Handle PDF export
  const handleExportPDF = (reporte) => {
    // In a real application, this would generate and download a PDF
    console.log('Exporting to PDF:', reporte);
    // For now, we'll just show an alert
    alert(`Exportando reporte "${reporte.nombre}" a PDF`);
  };

  // Handle Excel export
  const handleExportExcel = (reporte) => {
    if (onExportar) {
      onExportar(reporte.tipo || 'ingresos', reporte.periodo || '2025-09');
    }
  };

  return (
    <FinancialSection>
      <SectionHeader>
        <div>
          <h3>Reportes Financieros Personalizables</h3>
          <p>Generación de reportes automáticos con métricas clave</p>
        </div>
        <SectionActions>
          <ActionButton onClick={onNuevo}><FaCalculator /> Nuevo Reporte</ActionButton>
        </SectionActions>
      </SectionHeader>

      <ReportsGrid>
        {filteredReportes.length ? filteredReportes.map((r, i) => (
          <ReportCard key={r.id_reporte || r.id || i}>
            <ReportHeader>
              <FaCalculator />
              <div>
                <h4>{r.nombre || 'Reporte'}</h4>
                <span>Período: {r.periodo || 'N/A'}</span>
              </div>
            </ReportHeader>
            <ReportMetrics>
              <MetricRow><span>Total Facturado:</span><span style={{ color:'#3498db' }}>S/. {Number(r.total_facturado ?? 0).toFixed(2)}</span></MetricRow>
              <MetricRow><span>Total Cobrado:</span><span style={{ color:'#27ae60' }}>S/. {Number(r.total_cobrado ?? 0).toFixed(2)}</span></MetricRow>
              <MetricRow><span>Pendiente de Cobro:</span><span style={{ color:'#e74c3c' }}>S/. {Number(r.pendiente_cobro ?? 0).toFixed(2)}</span></MetricRow>
              <MetricRow style={{ borderTop:'1px solid #ddd', paddingTop:10, fontWeight:'bold' }}>
                <span>Efectividad de Cobro:</span>
                <span style={{ color:'#8e44ad' }}>
                  {(((r.total_cobrado ?? 0) / Math.max(r.total_facturado ?? 1, 1)) * 100).toFixed(1)}%
                </span>
              </MetricRow>
            </ReportMetrics>
            <ReportActions>
              <ActionButton onClick={() => handleExportPDF(r)}><FaFilePdf /> PDF</ActionButton>
              <ActionButton onClick={() => handleExportExcel(r)}><FaDownload /> Excel</ActionButton>
              <ActionButton onClick={() => onVerDetalle && onVerDetalle(r)}><FaEye /> Ver Detalle</ActionButton>
              <ActionButton onClick={() => onEdit(r)}><FaEdit /> Editar</ActionButton>
              <ActionButton onClick={() => onDelete(r.id)}><FaTrash /> Eliminar</ActionButton>
            </ReportActions>
          </ReportCard>
        )) : (
          <div style={{ textAlign:'center', padding:40, color:'#666' }}>
            {searchTerm ? 'No se encontraron reportes que coincidan con la búsqueda' : 'No hay reportes disponibles'}
          </div>
        )}
      </ReportsGrid>
    </FinancialSection>
  );
}