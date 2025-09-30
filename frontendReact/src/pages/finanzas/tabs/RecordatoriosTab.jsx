import { FaPlus, FaBell, FaDownload, FaEdit, FaTrash } from 'react-icons/fa';
import {
  FinancialSection, SectionHeader, SectionActions, FinancialTable,
  StatusBadge, ReminderType, ChannelBadge, OverdueTag, ActionButton
} from '../../../components/ui/FinanzasUI.js';

export default function RecordatoriosTab({ 
  recordatorios = [], 
  searchTerm,
  onNew, 
  onEnviarMasivo, 
  onReenviar, 
  onEdit, 
  onDelete 
}) {
  const text = (v) => (v === null || v === undefined ? '' : String(v));

  const rows = (recordatorios || []).filter((recordatorio) => {
    const q = (searchTerm || '').trim().toLowerCase();
    
    const matchesSearch =
      !q ||
      [text(recordatorio.residente).toLowerCase(), text(recordatorio.concepto).toLowerCase()].some((s) =>
        s.includes(q)
      );

    return matchesSearch;
  });

  return (
    <FinancialSection>
      <SectionHeader>
        <div>
          <h3>Recordatorios de Pagos Inteligentes</h3>
          <p>Sistema automatizado de recordatorios por múltiples canales</p>
        </div>
        <SectionActions>
          <ActionButton onClick={onNew}><FaPlus /> Nuevo Recordatorio</ActionButton>
          <ActionButton onClick={onEnviarMasivo}><FaBell /> Enviar Masivo</ActionButton>
        </SectionActions>
      </SectionHeader>

      <FinancialTable>
        <thead>
          <tr>
            <th>Tipo</th><th>Residente</th><th>Concepto</th><th>Monto</th><th>Días</th><th>Canal</th><th>Estado</th><th>Fecha Envío</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {rows.length ? rows.map((r, i) => (
            <tr key={r.id_notificacion || r.id || i}>
              <td><ReminderType $type={r.tipo || 'recordatorio'}>{r.tipo === 'pago_vencido' ? '⚠️ Vencido' : '🔔 Próximo'}</ReminderType></td>
              <td>{r.residente || 'Residente'}</td>
              <td>{r.concepto || 'Concepto'}</td>
              <td>S/. {Number(r.monto ?? 0).toFixed(2)}</td>
              <td>{(r.dias_vencido || r.dias_restantes) ? <OverdueTag>{r.dias_vencido || r.dias_restantes} días</OverdueTag> : '-'}</td>
              <td><ChannelBadge $channel={r.canal || 'email'}>{r.canal || 'Email'}</ChannelBadge></td>
              <td><StatusBadge $status={r.estado || 'pendiente'}>{r.estado || 'Pendiente'}</StatusBadge></td>
              <td>{r.fecha_envio || 'N/A'}</td>
              <td>
                <ActionButton onClick={() => onReenviar(r)}><FaDownload style={{ transform:'rotate(315deg)' }} /> Reenviar</ActionButton>
                <ActionButton onClick={() => onEdit(r)}><FaEdit /></ActionButton>
                <ActionButton onClick={() => onDelete(r.id_notificacion || r.id)}><FaTrash /></ActionButton>
              </td>
            </tr>
          )) : (
            <tr><td colSpan="9" style={{ textAlign:'center', padding:20 }}>No hay recordatorios disponibles</td></tr>
          )}
        </tbody>
      </FinancialTable>
    </FinancialSection>
  );
}