// src/pages/finanzas/tabs/PagosTab.jsx
import {
  FaPlus, FaFileInvoice, FaCreditCard, FaEdit, FaBell, FaCheckCircle, FaTrash
} from 'react-icons/fa';
import {
  FinancialSection, SectionHeader, SectionActions, FinancialTable,
  StatusBadge, MoneyAmount, OverdueTag, PaymentMethod, ActionButton
} from '../../../components/ui/FinanzasUI.js';

export default function PagosTab({
  pagos = [],
  searchTerm,
  filterStatus,
  onNew,
  onEdit,
  onDelete,
  onNotificar,
  onPagar,
  getPagoId,
  // ⬇️ Mapas recibidos desde el padre
  residenteById = {},
  residenteByDept = {}
}) {
  const text = (v) => (v === null || v === undefined ? '' : String(v));

  const getDeptoId = (pago) =>
    pago.id_departamento ??
    pago.departamento?.id_departamento ??
    pago.departamento?.id ??
    null;

  const getDeptoStr = (pago) => {
    if (pago.departamento && typeof pago.departamento === 'object') {
      const piso = text(pago.departamento.nro_piso);
      const depa = text(pago.departamento.nro_depa);
      if (piso || depa) return `${piso}-${depa}`;
    }
    return text(pago.departamento || pago.id_departamento);
  };

  // 👉 Resuelve el nombre del residente
  const getResidenteNombre = (pago) => {
    // Debug: Log the pago object to see its structure
    // console.log('Pago object:', pago);
    // console.log('residenteById lookup:', residenteById);
    // console.log('residenteByDept lookup:', residenteByDept);

    // 1) Si el pago tiene un residente con persona directamente
    if (pago.residente && pago.residente.persona) {
      const nombres = pago.residente.persona.nombres || '';
      const apellidos = pago.residente.persona.apellidos || '';
      const fullName = [nombres, apellidos].filter(Boolean).join(' ').trim();
      if (fullName) return fullName;
    }

    // 2) Si el pago tiene un residente_id y podemos buscar en el lookup
    const rid = pago.id_residente ?? pago.residente?.id_residente ?? pago.residente?.id;
    if (rid && residenteById[rid]) {
      // console.log(`Found resident name by ID ${rid}:`, residenteById[rid]);
      return residenteById[rid];
    }

    // 3) Si el pago tiene un departamento con residente
    if (pago.departamento && pago.departamento.residente && pago.departamento.residente.persona) {
      const nombres = pago.departamento.residente.persona.nombres || '';
      const apellidos = pago.departamento.residente.persona.apellidos || '';
      const fullName = [nombres, apellidos].filter(Boolean).join(' ').trim();
      if (fullName) return fullName;
    }

    // 4) Usar lookup por id_departamento
    const depId = getDeptoId(pago);
    if (depId && residenteByDept[depId]) {
      // console.log(`Found resident name by Dept ID ${depId}:`, residenteByDept[depId]);
      return residenteByDept[depId];
    }

    // 5) Si el backend ya manda un nombre directo
    if (pago.residente_nombre) return pago.residente_nombre;
    if (pago.nombre_residente) return pago.nombre_residente;

    // 6) Si "residente" es string
    if (typeof pago.residente === 'string' && pago.residente.trim()) {
      return pago.residente;
    }

    // 7) Si "residente" es objeto con nombres/apellidos
    const r = pago.residente;
    if (r && typeof r === 'object') {
      const n1 = [r.nombres, r.apellidos].filter(Boolean).join(' ').trim();
      if (n1) return n1;

      if (r.persona && typeof r.persona === 'object') {
        const n2 = [r.persona.nombres, r.persona.apellidos].filter(Boolean).join(' ').trim();
        if (n2) return n2;
      }
    }

    // 8) A veces viene dentro del departamento -> departamento.residente.persona
    const d = pago.departamento;
    if (d && d.residente) {
      const rp = d.residente.persona;
      const n3 = rp ? [rp.nombres, rp.apellidos].filter(Boolean).join(' ').trim() : '';
      if (n3) return n3;
      const n4 = [d.residente.nombres, d.residente.apellidos].filter(Boolean).join(' ').trim();
      if (n4) return n4;
    }

    // 9) Fallback with more descriptive text
    if (rid) {
      return `Residente ID: ${rid}`;
    }
    
    // Final fallback
    return 'Residente desconocido';
  };

  const rows = (pagos || []).filter((pago) => {
    const q = (searchTerm || '').trim().toLowerCase();

    const deptoStr = getDeptoStr(pago);
    const residenteNombre = getResidenteNombre(pago).toLowerCase();

    const matchesSearch =
      !q ||
      [residenteNombre, text(pago.concepto).toLowerCase(), deptoStr.toLowerCase()].some((s) =>
        s.includes(q)
      );

    const matchesStatus =
      filterStatus === 'todos' || (pago.estado && pago.estado === filterStatus);

    return matchesSearch && matchesStatus;
  });

  return (
    <FinancialSection>
      <SectionHeader>
        <div>
          <h3>Gestión de Pagos Automatizada</h3>
          <p>Control de pagos con recordatorios automáticos y múltiples métodos</p>
        </div>
        <SectionActions>
          <ActionButton onClick={onNew}>
            <FaPlus /> Registrar Pago
          </ActionButton>
          <ActionButton onClick={() => console.log('← acción masiva de facturas')}>
            <FaFileInvoice /> Generar Facturas
          </ActionButton>
        </SectionActions>
      </SectionHeader>

      <FinancialTable>
        <thead>
          <tr>
            <th>Departamento</th>
            <th>Residente</th>
            <th>Concepto</th>
            <th>Monto</th>
            <th>Vencimiento</th>
            <th>Estado</th>
            <th>Método Pago</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows.map((pago, i) => (
              <tr key={getPagoId(pago) ?? i}>
                <td>
                  Depto. {getDeptoStr(pago) || 'N/A'}
                </td>
                <td>{getResidenteNombre(pago)}</td>
                <td>{pago.concepto || 'Concepto'}</td>
                <td>
                  <MoneyAmount>
                    S/. {Number(pago.monto ?? pago.costo_total ?? 0).toFixed(2)}
                    {(pago.dias_vencido || 0) > 0 && (
                      <OverdueTag>{pago.dias_vencido} días vencido</OverdueTag>
                    )}
                  </MoneyAmount>
                </td>
                <td>{pago.fecha_vencimiento || pago.periodo_fin || 'N/A'}</td>
                <td>
                  <StatusBadge $status={pago.estado || 'pendiente'}>
                    {pago.estado || 'Pendiente'}
                  </StatusBadge>
                </td>
                <td>
                  {pago.metodo_pago || pago.metodo ? (
                    <PaymentMethod>
                      <FaCreditCard />
                      {pago.metodo_pago || pago.metodo}
                    </PaymentMethod>
                  ) : (
                    'N/A'
                  )}
                </td>
                <td>
                  <ActionButton onClick={() => onEdit(pago)}>
                    <FaEdit />
                  </ActionButton>
                  <ActionButton onClick={() => onNotificar(pago)}>
                    <FaBell /> Notificar
                  </ActionButton>
                  <ActionButton
                    onClick={() =>
                      onPagar(getPagoId(pago), pago.metodo_pago || 'Transferencia')
                    }
                  >
                    <FaCheckCircle /> Pagar
                  </ActionButton>
                  <ActionButton onClick={() => onDelete(getPagoId(pago))}>
                    <FaTrash />
                  </ActionButton>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" style={{ textAlign: 'center', padding: 20 }}>
                No hay datos de pagos disponibles
              </td>
            </tr>
          )}
        </tbody>
      </FinancialTable>
    </FinancialSection>
  );
}