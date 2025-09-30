import { FaDownload, FaPrint, FaEdit, FaTrash, FaPaperPlane } from 'react-icons/fa';
import {
  FinancialSection, SectionHeader, SectionActions,
  AccountStatementsGrid, AccountCard, AccountHeader, AccountDetails, AccountRow, AccountActions,
  ActionButton
} from '../../../components/ui/FinanzasUI.js';

export default function EstadosCuentaTab({ 
  estados = [], 
  searchTerm = '',
  onGenerarMasivo, 
  onDescargarPDF, 
  onEnviar, 
  onEdit, 
  onDelete, 
  getId,
  residenteById = {},
  residenteByDept = {}
}) {
  // Helper to get resident name
  const getResidenteNombre = (estado) => {
    // 1) If estado has residente with persona directly
    if (estado.residente && estado.residente.persona) {
      const nombres = estado.residente.persona.nombres || '';
      const apellidos = estado.residente.persona.apellidos || '';
      const fullName = [nombres, apellidos].filter(Boolean).join(' ').trim();
      if (fullName) return fullName;
    }

    // 2) If estado has residente_id and we can look it up
    const rid = estado.id_residente ?? estado.residente?.id_residente ?? estado.residente?.id;
    if (rid && residenteById[rid]) {
      return residenteById[rid];
    }

    // 3) If estado has departamento with residente
    if (estado.departamento && estado.departamento.residente && estado.departamento.residente.persona) {
      const nombres = estado.departamento.residente.persona.nombres || '';
      const apellidos = estado.departamento.residente.persona.apellidos || '';
      const fullName = [nombres, apellidos].filter(Boolean).join(' ').trim();
      if (fullName) return fullName;
    }

    // 4) Use lookup by id_departamento
    const depId = estado.id_departamento ?? estado.departamento?.id_departamento ?? estado.departamento?.id;
    if (depId && residenteByDept[depId]) {
      return residenteByDept[depId];
    }

    // 5) If backend already sends a name directly
    if (estado.residente_nombre) return estado.residente_nombre;
    if (estado.nombre_residente) return estado.nombre_residente;

    // 6) If "residente" is string
    if (typeof estado.residente === 'string' && estado.residente.trim()) {
      return estado.residente;
    }

    // 7) If "residente" is object with nombres/apellidos
    const r = estado.residente;
    if (r && typeof r === 'object') {
      const n1 = [r.nombres, r.apellidos].filter(Boolean).join(' ').trim();
      if (n1) return n1;

      if (r.persona && typeof r.persona === 'object') {
        const n2 = [r.persona.nombres, r.persona.apellidos].filter(Boolean).join(' ').trim();
        if (n2) return n2;
      }
    }

    // 8) Sometimes comes within departamento -> departamento.residente.persona
    const d = estado.departamento;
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

  // Helper to get department string
  const getDeptoStr = (estado) => {
    if (estado.departamento && typeof estado.departamento === 'object') {
      const piso = estado.departamento.nro_piso || '';
      const depa = estado.departamento.nro_depa || '';
      if (piso || depa) return `${piso}-${depa}`;
    }
    return estado.departamento || 'N/A';
  };

  // Filter estados based on search term
  const filteredEstados = (estados || []).filter((estado) => {
    const q = (searchTerm || '').trim().toLowerCase();
    
    if (!q) return true;
    
    const residenteNombre = getResidenteNombre(estado).toLowerCase();
    const deptoStr = getDeptoStr(estado).toLowerCase();
    
    return (
      residenteNombre.includes(q) ||
      deptoStr.includes(q) ||
      (estado.periodo && estado.periodo.toLowerCase().includes(q))
    );
  });

  // Handle print functionality
  const handlePrint = (id) => {
    // In a real application, this would open a print dialog for the specific account statement
    window.print();
  };

  return (
    <FinancialSection>
      <SectionHeader>
        <div>
          <h3>Estados de Cuenta Digitales</h3>
          <p>Generación automática de estados de cuenta personalizados</p>
        </div>
        <SectionActions>
          <ActionButton onClick={() => onGenerarMasivo && onGenerarMasivo('2025-09')}>Generar Masivo</ActionButton>
        </SectionActions>
      </SectionHeader>

      <AccountStatementsGrid>
        {filteredEstados.length ? filteredEstados.map((e, i) => (
          <AccountCard key={getId(e) ?? i}>
            <AccountHeader>
              <h4>{getResidenteNombre(e)}</h4>
              <span>Depto. {getDeptoStr(e)}</span>
            </AccountHeader>
            <AccountDetails>
              <AccountRow><span>Saldo Anterior:</span><span>S/. {Number(e.saldo_anterior ?? 0).toFixed(2)}</span></AccountRow>
              <AccountRow><span>Cargos del Mes:</span><span style={{ color:'#e74c3c' }}>S/. {Number(e.cargos_mes ?? 0).toFixed(2)}</span></AccountRow>
              <AccountRow><span>Pagos Realizados:</span><span style={{ color:'#27ae60' }}>S/. {Number(e.pagos_mes ?? 0).toFixed(2)}</span></AccountRow>
              <AccountRow style={{ borderTop:'1px solid #ddd', paddingTop:10, fontWeight:'bold' }}>
                <span>Saldo Actual:</span><span style={{ color: (Number(e.saldo_actual ?? 0) > 0 ? '#e74c3c' : '#27ae60') }}>S/. {Number(e.saldo_actual ?? 0).toFixed(2)}</span>
              </AccountRow>
              {e.periodo && (
                <AccountRow><span>Periodo:</span><span>{e.periodo}</span></AccountRow>
              )}
              {e.fecha_generacion && (
                <AccountRow><span>Fecha Generación:</span><span>{new Date(e.fecha_generacion).toLocaleDateString()}</span></AccountRow>
              )}
            </AccountDetails>
            <AccountActions>
              <ActionButton onClick={() => onDescargarPDF && onDescargarPDF(getId(e))}><FaDownload /> PDF</ActionButton>
              <ActionButton onClick={() => handlePrint && handlePrint(getId(e))}><FaPrint /> Imprimir</ActionButton>
              <ActionButton onClick={() => onEnviar && onEnviar(getId(e))}><FaPaperPlane /> Enviar</ActionButton>
              <ActionButton onClick={() => onEdit && onEdit(e)}><FaEdit /> Editar</ActionButton>
              <ActionButton onClick={() => onDelete && onDelete(getId(e))}><FaTrash /> Eliminar</ActionButton>
            </AccountActions>
          </AccountCard>
        )) : (
          <div style={{ textAlign:'center', padding:40, color:'#666' }}>
            {searchTerm ? 'No se encontraron estados de cuenta que coincidan con la búsqueda' : 'No hay estados de cuenta disponibles'}
          </div>
        )}
      </AccountStatementsGrid>
    </FinancialSection>
  );
}