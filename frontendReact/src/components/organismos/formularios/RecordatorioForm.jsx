import { useState, useEffect } from 'react';
import { FormSection, FormRow, FormLabel, FormInput, FormSelect, FormTextArea, FormButton, FormActions, SubmitButton, CancelButton } from '../../ui/FormUI.jsx';
import { apiService } from '../../../api/api.js';

export default function RecordatorioForm({ initialData, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    titulo: '',
    mensaje: '',
    fecha_envio: '',
    id_residente: '',
    id_empleado: '',
    canal: 'email',
    // Add other fields as needed
  });
  
  const [residentes, setResidentes] = useState([]);
  const [empleados, setEmpleados] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load residentes and empleados for dropdowns
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Load residentes
        const residentesRes = await apiService.get('/residentes');
        setResidentes(residentesRes.data?.data || residentesRes.data || []);
        
        // Load empleados
        const empleadosRes = await apiService.get('/empleados');
        setEmpleados(empleadosRes.data?.data || empleadosRes.data || []);
        
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  // Populate form with initial data if editing
  useEffect(() => {
    if (initialData) {
      setFormData({
        titulo: initialData.titulo || initialData.concepto || '',
        mensaje: initialData.mensaje || '',
        fecha_envio: initialData.fecha_envio || initialData.fecha_envio || '',
        id_residente: initialData.id_residente || '',
        id_empleado: initialData.id_empleado || '',
        canal: initialData.canal || 'email',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <FormSection>
        <FormRow>
          <FormLabel htmlFor="titulo">Título *</FormLabel>
          <FormInput
            id="titulo"
            name="titulo"
            value={formData.titulo}
            onChange={handleChange}
            required
            placeholder="Título del recordatorio"
          />
        </FormRow>

        <FormRow>
          <FormLabel htmlFor="mensaje">Mensaje *</FormLabel>
          <FormTextArea
            id="mensaje"
            name="mensaje"
            value={formData.mensaje}
            onChange={handleChange}
            required
            placeholder="Contenido del recordatorio"
          />
        </FormRow>

        <FormRow>
          <FormLabel htmlFor="id_residente">Residente *</FormLabel>
          <FormSelect
            id="id_residente"
            name="id_residente"
            value={formData.id_residente}
            onChange={handleChange}
            required
            disabled={loading}
          >
            <option value="">Seleccione un residente</option>
            {residentes.map(residente => (
              <option key={residente.id_residente} value={residente.id_residente}>
                {residente.persona ? `${residente.persona.nombres} ${residente.persona.apellidos}` : `Residente ${residente.id_residente}`}
              </option>
            ))}
          </FormSelect>
        </FormRow>

        <FormRow>
          <FormLabel htmlFor="id_empleado">Empleado (Opcional)</FormLabel>
          <FormSelect
            id="id_empleado"
            name="id_empleado"
            value={formData.id_empleado}
            onChange={handleChange}
            disabled={loading}
          >
            <option value="">Seleccione un empleado</option>
            {empleados.map(empleado => (
              <option key={empleado.id_empleado} value={empleado.id_empleado}>
                {empleado.persona ? `${empleado.persona.nombres} ${empleado.persona.apellidos}` : `Empleado ${empleado.id_empleado}`}
              </option>
            ))}
          </FormSelect>
        </FormRow>

        <FormRow>
          <FormLabel htmlFor="fecha_envio">Fecha de Envío *</FormLabel>
          <FormInput
            type="date"
            id="fecha_envio"
            name="fecha_envio"
            value={formData.fecha_envio}
            onChange={handleChange}
            required
          />
        </FormRow>

        <FormRow>
          <FormLabel htmlFor="canal">Canal de Envío *</FormLabel>
          <FormSelect
            id="canal"
            name="canal"
            value={formData.canal}
            onChange={handleChange}
            required
          >
            <option value="email">Email</option>
            <option value="sms">SMS</option>
            <option value="whatsapp">WhatsApp</option>
          </FormSelect>
        </FormRow>
      </FormSection>

      <FormActions>
        <CancelButton onClick={onCancel} />
        <SubmitButton disabled={loading}>
          {initialData ? 'Actualizar Recordatorio' : 'Crear Recordatorio'}
        </SubmitButton>
      </FormActions>
    </form>
  );
}