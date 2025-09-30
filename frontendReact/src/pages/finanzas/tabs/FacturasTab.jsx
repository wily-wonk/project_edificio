import { FaPlus, FaFileInvoice, FaDownload, FaPrint, FaEdit, FaTrash } from 'react-icons/fa';
import {
  FinancialSection, SectionHeader, SectionActions, FinancialTable,
  StatusBadge, ConceptsList, ConceptTag, ActionButton
} from '../../../components/ui/FinanzasUI.js';

export default function FacturasTab({ 
  facturas = [], 
  searchTerm,
  onNew, 
  onEdit, 
  onDelete, 
  onDescargarPDF, 
  getFacturaId,
  onGenerarFactura,
  onImprimir
}) {
  const text = (v) => (v === null || v === undefined ? '' : String(v));

  const rows = (facturas || []).filter((factura) => {
    const q = (searchTerm || '').trim().toLowerCase();
    
    const matchesSearch =
      !q ||
      [text(factura.residente).toLowerCase(), text(factura.numero).toLowerCase()].some((s) =>
        s.includes(q)
      );

    return matchesSearch;
  });

  return (
    <FinancialSection>
      <SectionHeader>
        <div>
          <h3>Facturación Automática</h3>
          <p>Generación automática de facturas y estados de cuenta</p>
        </div>
        <SectionActions>
          <ActionButton onClick={onNew}><FaPlus /> Generar Factura</ActionButton>
          <ActionButton onClick={() => console.log('masivo')}><FaFileInvoice /> Generar Masivo</ActionButton>
        </SectionActions>
      </SectionHeader>

      <FinancialTable>
        <thead>
          <tr>
            <th>Número</th><th>Residente</th><th>Conceptos</th><th>Subtotal</th><th>IGV</th><th>Total</th><th>Estado</th><th>Fecha Emisión</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {rows.length ? rows.map((f, i) => (
            <tr key={getFacturaId(f) ?? i}>
              <td><strong>{f.numero || getFacturaId(f) || 'N/A'}</strong></td>
              <td>{f.residente || 'Residente'}</td>
              <td>
                <ConceptsList>
                  {(f.conceptos || []).map((c, j) => (
                    <ConceptTag key={j}>{typeof c === 'object' ? (c.nombre || c.descripcion || 'Concepto') : (c || 'Concepto')}</ConceptTag>
                  ))}
                </ConceptsList>
              </td>
              <td>S/. {Number(f.subtotal ?? f.monto_total ?? 0).toFixed(2)}</td>
              <td>S/. {Number(f.igv ?? 0).toFixed(2)}</td>
              <td><strong>S/. {Number(f.total ?? f.monto_total ?? 0).toFixed(2)}</strong></td>
              <td><StatusBadge $status={f.estado || 'pendiente'}>{f.estado || 'Pendiente'}</StatusBadge></td>
              <td>{f.fecha_emision || 'N/A'}</td>
              <td>
                <ActionButton onClick={() => onDescargarPDF(getFacturaId(f))}><FaDownload /> PDF</ActionButton>
                <ActionButton onClick={() => onImprimir(getFacturaId(f))}><FaPrint /> Imprimir</ActionButton>
                <ActionButton onClick={() => onEdit(f)}><FaEdit /></ActionButton>
                <ActionButton onClick={() => onDelete(getFacturaId(f))}><FaTrash /></ActionButton>
              </td>
            </tr>
          )) : (
            <tr><td colSpan="9" style={{ textAlign:'center', padding:20 }}>No hay facturas disponibles</td></tr>
          )}
        </tbody>
      </FinancialTable>
    </FinancialSection>
  );
}