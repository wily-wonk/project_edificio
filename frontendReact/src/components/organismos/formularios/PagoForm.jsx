// src/components/organismos/formularios/PagoForm.jsx
import { useEffect, useState } from 'react';
import { apiService } from '../../../api/api.js';
import {
  FormGrid, FormRow, Label, Input, Select, ErrorText,
  FormFooter, BtnPrimary, BtnSecondary
} from '../../ui/FinanzasUI.js';

export default function PagoForm({ initialData = null, onSubmit, onCancel }) {
  // Combos
  const [departamentos, setDepartamentos] = useState([]);
  const [servicios, setServicios] = useState([]);
  const [loadingCombos, setLoadingCombos] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setLoadingCombos(true);
        const [depsRes, servRes] = await Promise.all([
          apiService.get('/departamentos'),
          apiService.get('/servicios'),
        ]);
        setDepartamentos(depsRes.data?.data || depsRes.data || []);
        setServicios(servRes.data?.data || servRes.data || []);
      } finally { setLoadingCombos(false); }
    };
    load();
  }, []);

  const [values, setValues] = useState(() => ({
    concepto: initialData?.concepto ?? '',
    costo_total: toMoney(initialData?.costo_total ?? initialData?.monto ?? ''),
    id_departamento: initialData?.id_departamento ?? initialData?.departamento?.id_departamento ?? '',
    id_servicio: initialData?.id_servicio ?? '',
    fecha_vencimiento: toDate(initialData?.fecha_vencimiento),
    metodo_pago: initialData?.metodo_pago ?? '',
  }));
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(s => ({ ...s, [name]: name === 'costo_total' ? value.replace(',', '.') : value }));
  };

  const validate = () => {
    const e = {};
    if (!values.concepto?.trim()) e.concepto = 'Requerido';
    if (values.costo_total === '' || isNaN(parseFloat(values.costo_total))) e.costo_total = 'Monto inválido';
    if (!values.id_departamento) e.id_departamento = 'Selecciona un departamento';
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    const payload = {
      concepto: values.concepto.trim(),
      costo_total: parseFloat(values.costo_total),
      id_departamento: parseInt(values.id_departamento),
      id_servicio: values.id_servicio ? parseInt(values.id_servicio) : null,
      fecha_vencimiento: values.fecha_vencimiento || null,
      ...(values.metodo_pago ? { metodo_pago: values.metodo_pago } : {}),
    };
    onSubmit?.(payload);
  };

  return (
    <form onSubmit={submit}>
      <FormGrid>
        <FormRow $span={2}>
          <Label>Concepto *</Label>
          <Input name="concepto" value={values.concepto} onChange={handleChange} placeholder="Ej: Alícuota, Agua, Mantenimiento..." />
          {errors.concepto && <ErrorText>{errors.concepto}</ErrorText>}
        </FormRow>

        <FormRow>
          <Label>Monto (S/.) *</Label>
          <Input name="costo_total" type="number" step="0.01" min="0" value={values.costo_total} onChange={handleChange} placeholder="0.00" />
          {errors.costo_total && <ErrorText>{errors.costo_total}</ErrorText>}
        </FormRow>

        <FormRow>
          <Label>Departamento *</Label>
          <Select name="id_departamento" value={String(values.id_departamento ?? '')} onChange={handleChange} disabled={loadingCombos}>
            <option value="">{loadingCombos ? 'Cargando…' : 'Selecciona un departamento…'}</option>
            {departamentos.map(d => (
              <option key={d.id_departamento ?? d.id} value={String(d.id_departamento ?? d.id)}>
                {labelDepto(d)}
              </option>
            ))}
          </Select>
          {errors.id_departamento && <ErrorText>{errors.id_departamento}</ErrorText>}
        </FormRow>

        <FormRow>
          <Label>Servicio (opcional)</Label>
          <Select name="id_servicio" value={String(values.id_servicio ?? '')} onChange={handleChange} disabled={loadingCombos}>
            <option value="">{loadingCombos ? 'Cargando…' : 'Selecciona un servicio…'}</option>
            {servicios.map(s => (
              <option key={s.id_servicio ?? s.id} value={String(s.id_servicio ?? s.id)}>
                {s.nombre ?? 'Servicio'}
              </option>
            ))}
          </Select>
        </FormRow>

        <FormRow>
          <Label>Fecha de vencimiento</Label>
          <Input type="date" name="fecha_vencimiento" value={values.fecha_vencimiento} onChange={handleChange} />
        </FormRow>

        <FormRow>
          <Label>Método de pago</Label>
          <Select name="metodo_pago" value={values.metodo_pago} onChange={handleChange}>
            <option value="">(sin definir)</option>
            <option value="Transferencia">Transferencia</option>
            <option value="Efectivo">Efectivo</option>
            <option value="Tarjeta">Tarjeta</option>
            <option value="Yape/Plin">Yape/Plin</option>
          </Select>
        </FormRow>
      </FormGrid>

      <FormFooter>
        <BtnSecondary type="button" onClick={onCancel}>Cancelar</BtnSecondary>
        <BtnPrimary type="submit">{initialData ? 'Guardar Cambios' : 'Registrar Pago'}</BtnPrimary>
      </FormFooter>
    </form>
  );
}

/* helpers locales */
const toMoney = (v) => (v === null || v === undefined || v === '' ? '' : String(v));
const toDate = (v) => (v ? String(v).slice(0, 10) : '');
const labelDepto = (d) => {
  const piso = d.nro_piso ?? '';
  const depa = d.nro_depa ?? '';
  const id = d.id_departamento ?? d.id;
  return `Piso ${piso} • Depto ${depa} (#${id})`;
};
