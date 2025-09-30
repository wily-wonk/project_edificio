import { FaPlus, FaCalculator, FaMoneyBillWave, FaReceipt, FaEdit, FaTrash } from 'react-icons/fa';
import {
  FinancialSection, SectionHeader, SectionActions, FinancialTable,
  StatusBadge, ActionButton, PaymentMethod
} from '../../../components/ui/FinanzasUI.js';

export default function NominaTab({ 
  nomina = [], 
  searchTerm,
  onNew, 
  onProcesar, 
  onEdit, 
  onDelete, 
  getNominaId,
  onGenerarBoleta
}) {
  const text = (v) => (v === null || v === undefined ? '' : String(v));

  const rows = (nomina || []).filter((nominaItem) => {
    const q = (searchTerm || '').trim().toLowerCase();
    
    const matchesSearch =
      !q ||
      [text(nominaItem.empleado_nombre).toLowerCase(), text(nominaItem.cargo).toLowerCase()].some((s) =>
        s.includes(q)
      );

    return matchesSearch;
  });

  return (
    <FinancialSection>
      <SectionHeader>
        <div>
          <h3>Registro de Nómina Automatizada</h3>
          <p>Gestión de sueldos y pagos al personal operativo</p>
        </div>
        <SectionActions>
          <ActionButton onClick={onNew}><FaPlus /> Registrar Nómina</ActionButton>
          <ActionButton onClick={() => console.log('reporte')}><FaCalculator /> Generar Reporte</ActionButton>
        </SectionActions>
      </SectionHeader>

      <FinancialTable>
        <thead>
          <tr>
            <th>Empleado</th><th>Cargo</th><th>Sueldo Base</th><th>Bonificaciones</th><th>Descuentos</th><th>Total Neto</th><th>Estado</th><th>Método Pago</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {rows.length ? rows.map((e, i) => (
            <tr key={getNominaId(e) ?? i}>
              <td><strong>{e.empleado_nombre || e.empleado || 'Empleado'}</strong></td>
              <td>{e.cargo || 'Cargo'}</td>
              <td>S/. {Number(e.sueldo_base ?? 0).toFixed(2)}</td>
              <td style={{ color:'#27ae60' }}>+S/. {Number(e.bonificaciones ?? 0).toFixed(2)}</td>
              <td style={{ color:'#e74c3c' }}>-S/. {Number(e.descuentos ?? 0).toFixed(2)}</td>
              <td><strong>S/. {Number(e.total_neto ?? 0).toFixed(2)}</strong></td>
              <td><StatusBadge $status={e.estado || 'pendiente'}>{e.estado || 'Pendiente'}</StatusBadge></td>
              <td><PaymentMethod><FaMoneyBillWave /> {e.metodo_pago || 'Método'}</PaymentMethod></td>
              <td>
                <ActionButton onClick={() => onEdit(e)}><FaEdit /></ActionButton>
                <ActionButton onClick={() => onProcesar(getNominaId(e), e.metodo_pago || 'Transferencia')}><FaMoneyBillWave /> Pagar</ActionButton>
                <ActionButton onClick={() => onGenerarBoleta(getNominaId(e))}><FaReceipt /> Boleta</ActionButton>
                <ActionButton onClick={() => onDelete(getNominaId(e))}><FaTrash /></ActionButton>
              </td>
            </tr>
          )) : (
            <tr><td colSpan="9" style={{ textAlign:'center', padding:20 }}>No hay datos de nómina disponibles</td></tr>
          )}
        </tbody>
      </FinancialTable>
    </FinancialSection>
  );
}