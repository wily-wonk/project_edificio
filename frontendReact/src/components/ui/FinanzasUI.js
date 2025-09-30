// src/components/ui/FinanzasUI.js
import styled from 'styled-components';

/* ===== Layout / Contenedores ===== */
export const Container = styled.div`
  padding: 20px;
  background: ${({ theme }) => theme.body};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
`;
export const Header = styled.div`
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 30px; padding-bottom: 20px;
  border-bottom: 2px solid ${({ theme }) => theme.color2};
`;
export const Title = styled.h1`
  display: flex; align-items: center; margin: 0;
  font-size: ${({ theme }) => theme.fontxl}; color: ${({ theme }) => theme.color1};
`;
export const NewButton = styled.button`
  display: flex; align-items: center; padding: 12px 20px;
  background: ${({ theme }) => theme.color1}; color: #fff;
  border: none; border-radius: 8px; font-weight: 600; cursor: pointer;
  transition: .2s ease;
  &:hover { background: ${({ theme }) => theme.primary}; transform: translateY(-2px); }
`;

export const TabsContainer = styled.div`
  display: flex; gap: 5px; margin-bottom: 30px;
  background: ${({ theme }) => theme.bgcards}; border-radius: 10px; padding: 5px;
`;
export const Tab = styled.button`
  display: flex; align-items: center; justify-content: center; flex: 1;
  padding: 12px 20px; border: 0; border-radius: 8px; font-weight: 600; cursor: pointer;
  color: ${({ $isActive, theme }) => ($isActive ? '#fff' : theme.text)};
  background: ${({ $isActive, theme }) => ($isActive ? theme.color1 : 'transparent')};
  transition: .2s;
  &:hover { background: ${({ $isActive, theme }) => ($isActive ? theme.color1 : theme.bg6)}; }
`;

export const ContentContainer = styled.div`
  background: ${({ theme }) => theme.bgcards}; border-radius: 15px;
  padding: 25px; box-shadow: 0 4px 15px rgba(0,0,0,.1); margin-bottom: 30px;
`;
export const LoadingContainer = styled.div`
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  height: 300px; color: ${({ theme }) => theme.colorSubtitle};
  p { margin: 15px 0 0; font-size: ${({ theme }) => theme.fontlg}; }
`;
export const FinancialSection = styled.div` width: 100%; `;
export const SectionHeader = styled.div`
  display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px;
  > div h3{ margin:0 0 5px; color: ${({ theme }) => theme.colortitlecard}; font-size: ${({ theme }) => theme.fontlg}; }
  > div p{ margin:0; color: ${({ theme }) => theme.colorSubtitle}; font-size: ${({ theme }) => theme.fontsm}; }
`;
export const SectionActions = styled.div` display: flex; gap: 10px; `;

/* ===== Filtros ===== */
export const FinancialControls = styled.div`
  display: flex; justify-content: space-between; align-items: center; gap: 20px;
  margin-bottom: 20px; background: ${({ theme }) => theme.bgcards};
  padding: 20px; border-radius: 10px;
  @media (max-width: 768px){ flex-direction: column; align-items: stretch; }
`;
export const SearchContainer = styled.div`
  display: flex; align-items: center; background: ${({ theme }) => theme.bg2};
  border-radius: 8px; padding: 10px 15px; flex: 1; max-width: 400px;
  svg{ color: ${({ theme }) => theme.colorSubtitle}; margin-right: 10px; }
`;
export const SearchInput = styled.input`
  border: none; background: transparent; outline: none; flex: 1;
  color: ${({ theme }) => theme.text}; font-size: ${({ theme }) => theme.fontmd};
  &::placeholder { color: ${({ theme }) => theme.colorSubtitle}; }
`;
export const FiltersContainer = styled.div` display: flex; gap: 15px; align-items: center; `;
export const FilterSelect = styled.select`
  padding: 10px 15px; border: 1px solid ${({ theme }) => theme.color2};
  border-radius: 6px; background: ${({ theme }) => theme.bg2};
  color: ${({ theme }) => theme.text}; font-size: ${({ theme }) => theme.fontmd};
  &:focus { outline: none; border-color: ${({ theme }) => theme.color1}; }
`;
export const DateFilter = styled.div`
  display: flex; gap: 10px;
  input[type="date"]{
    padding: 10px; border: 1px solid ${({ theme }) => theme.color2};
    border-radius: 6px; background: ${({ theme }) => theme.bg2};
    color: ${({ theme }) => theme.text}; font-size: ${({ theme }) => theme.fontmd};
    &:focus{ outline: none; border-color: ${({ theme }) => theme.color1}; }
  }
`;

/* ===== Tablas y chips ===== */
export const FinancialTable = styled.table`
  width: 100%; border-collapse: collapse;
  th,td{ padding:12px; text-align:left; border-bottom:1px solid ${({ theme }) => theme.color2}; }
  th{ background: ${({ theme }) => theme.bg2}; color: ${({ theme }) => theme.colortitlecard}; font-weight:600; position: sticky; top: 0; }
  tbody tr:hover{ background: ${({ theme }) => theme.bg6}; }
`;
export const StatusBadge = styled.span`
  padding: 4px 12px; border-radius: 20px; font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600; color: #fff; text-transform: uppercase;
  background: ${({ $status }) => {
    switch ($status) {
      case 'pagado': case 'emitida': case 'enviado': return '#27ae60';
      case 'pendiente': case 'programado': return '#f39c12';
      case 'vencido': case 'cancelada': return '#e74c3c';
      case 'generado': return '#3498db';
      default: return '#95a5a6';
    }
  }};
`;
export const MoneyAmount = styled.div` display: flex; flex-direction: column; align-items: flex-start; `;
export const OverdueTag = styled.span`
  background:#e74c3c; color:#fff; font-size:10px; padding:2px 6px; border-radius:10px; margin-top:2px;
`;
export const PaymentMethod = styled.div`
  display:flex; align-items:center; gap:5px; padding:4px 8px;
  background: ${({ theme }) => theme.bg6}; border-radius: 15px; font-size: ${({ theme }) => theme.fontxs};
  color: ${({ theme }) => theme.color1};
  svg{ font-size:12px; }
`;
export const ConceptsList = styled.div` display:flex; flex-wrap:wrap; gap:4px; `;
export const ConceptTag = styled.span`
  background: ${({ theme }) => theme.bg6}; color: ${({ theme }) => theme.text};
  padding:2px 8px; border-radius:12px; font-size:10px; border:1px solid ${({ theme }) => theme.color2};
`;
export const ReminderType = styled.div`
  display:flex; align-items:center; gap:5px; font-size:${({ theme }) => theme.fontsm};
  color:${({ $type }) => ($type === 'pago_vencido' ? '#e74c3c' : '#f39c12')}; font-weight:600;
`;
export const ChannelBadge = styled.div`
  display:flex; align-items:center; gap:5px; padding:4px 8px; border-radius:15px; color:#fff; font-size:${({ theme }) => theme.fontxs};
  background: ${({ $channel, theme }) => ($channel === 'email' ? '#3498db' : $channel === 'whatsapp' ? '#25d366' : $channel === 'sms' ? '#9b59b6' : theme.bg6)};
  text-transform: capitalize;
`;

/* ===== Cards (Estados / Reportes) ===== */
export const AccountStatementsGrid = styled.div`
  display:grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap:20px;
`;
export const AccountCard = styled.div`
  border:1px solid ${({ theme }) => theme.color2}; border-radius:12px; padding:20px; background:${({ theme }) => theme.bg2};
  transition:.2s; &:hover{ box-shadow:0 6px 20px rgba(0,0,0,.1); transform:translateY(-3px); }
`;
export const AccountHeader = styled.div`
  border-bottom:1px solid ${({ theme }) => theme.color2}; padding-bottom:15px; margin-bottom:15px;
  h4{ margin:0 0 5px; color:${({ theme }) => theme.colortitlecard}; font-size:${({ theme }) => theme.fontlg}; }
  span{ color:${({ theme }) => theme.colorSubtitle}; font-size:${({ theme }) => theme.fontsm}; }
`;
export const AccountDetails = styled.div` display:flex; flex-direction:column; gap:10px; margin-bottom:20px; `;
export const AccountRow = styled.div`
  display:flex; justify-content:space-between; align-items:center; padding:5px 0;
  span:first-child{ color:${({ theme }) => theme.colorSubtitle}; }
  span:last-child{ font-weight:600; color:${({ theme }) => theme.text}; }
`;
export const AccountActions = styled.div` display:flex; gap:10px; `;

export const ReportsGrid = styled.div`
  display:grid; grid-template-columns: repeat(auto-fill, minmax(400px, 1fr)); gap:20px;
`;
export const ReportCard = styled.div`
  border:1px solid ${({ theme }) => theme.color2}; border-radius:12px; padding:20px; background:${({ theme }) => theme.bg2};
  transition:.2s; &:hover{ box-shadow:0 6px 20px rgba(0,0,0,.1); transform:translateY(-3px); }
`;
export const ReportHeader = styled.div`
  display:flex; align-items:center; gap:15px; border-bottom:1px solid ${({ theme }) => theme.color2};
  padding-bottom:15px; margin-bottom:15px;
  svg{ font-size:2rem; color:${({ theme }) => theme.color1}; }
  h4{ margin:0 0 5px; color:${({ theme }) => theme.colortitlecard}; font-size:${({ theme }) => theme.fontlg}; }
  span{ color:${({ theme }) => theme.colorSubtitle}; font-size:${({ theme }) => theme.fontsm}; }
`;
export const ReportMetrics = styled.div` display:flex; flex-direction:column; gap:12px; margin-bottom:20px; `;
export const MetricRow = styled.div`
  display:flex; justify-content:space-between; align-items:center; padding:8px 0;
  span:first-child{ color:${({ theme }) => theme.colorSubtitle}; font-size:${({ theme }) => theme.fontmd}; }
  span:last-child{ font-weight:600; font-size:${({ theme }) => theme.fontlg}; }
`;
export const ReportActions = styled.div` display:flex; gap:10px; `;

export const ActionButton = styled.button`
  display:flex; align-items:center; gap:5px; padding:8px 12px; margin:0 2px; border:0; border-radius:6px;
  cursor:pointer; background:${({ theme }) => theme.color1}; color:#fff; font-size:${({ theme }) => theme.fontxs}; font-weight:600;
  transition:.2s; &:hover{ transform: translateY(-2px); box-shadow:0 4px 8px rgba(0,0,0,.2); } svg{ font-size:14px; }
`;

/* ===== Primitivas de Formulario (reusadas en PagoForm) ===== */
export const FormGrid = styled.div`
  display:grid; grid-template-columns: 1fr 1fr; gap:14px 16px;
  @media (max-width:640px){ grid-template-columns:1fr; }
`;
export const FormRow = styled.div` grid-column: ${({ $span }) => ($span ? `span ${$span}` : 'auto')}; display:flex; flex-direction:column; `;
export const Label = styled.label` font-weight:700; margin-bottom:6px; font-size:13px; `;
export const Input = styled.input`
  width:100%; padding:11px 12px; border-radius:10px; border:1px solid #e3e7ee; background:#fbfcfe; outline:0; font-size:14px;
  transition:border .2s, box-shadow .2s; &:focus{ border-color:#2c7be5; box-shadow:0 0 0 3px rgba(44,123,229,.12); }
  &::placeholder{ color:#9aa6b2; }
`;
export const Select = styled.select`${Input}`;
export const ErrorText = styled.small` color:#e74c3c; margin-top:4px; font-weight:600; `;
export const FormFooter = styled.div` display:flex; justify-content:flex-end; gap:10px; margin-top:18px; `;
export const BtnPrimary = styled.button`
  border:0; cursor:pointer; padding:10px 16px; border-radius:10px; background:#2c7be5; color:#fff; font-weight:800; letter-spacing:.2px;
  &:hover{ transform: translateY(-1px); box-shadow: 0 6px 16px rgba(44,123,229,.25); }
`;
export const BtnSecondary = styled.button`
  border:1px solid #d7dde6; cursor:pointer; padding:10px 16px; border-radius:10px; background:#fff; color:#2c3e50; font-weight:700;
  &:hover{ background:#f7f9fb; }
`;
