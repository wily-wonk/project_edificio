import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaFolder, FaDownload, FaHistory, FaSignInAlt, FaEdit, FaGavel, FaShieldAlt, FaFileAlt, FaUser, FaEye } from 'react-icons/fa';

export function Auditoria() {
  const [bitacora, setBitacora] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setBitacora([
      {
        id: 1,
        descripcion: 'Inicio de sesión en el sistema',
        accion: 'LOGIN',
        usuario: 'Carlos López',
        fecha: '2025-09-10 08:30:15',
        ip: '192.168.1.105',
        modulo: 'Autenticación'
      },
      {
        id: 2,
        descripcion: 'Modificación de datos de residente',
        accion: 'UPDATE',
        usuario: 'Admin',
        fecha: '2025-09-10 09:15:42',
        ip: '192.168.1.100',
        modulo: 'Residentes'
      },
      {
        id: 3,
        descripcion: 'Exportación de reporte financiero',
        accion: 'EXPORT',
        usuario: 'María González',
        fecha: '2025-09-10 10:22:30',
        ip: '192.168.1.108',
        modulo: 'Finanzas'
      }
    ]);
    setLoading(false);
  }, []);

  const getActionColor = (accion) => {
    switch (accion) {
      case 'LOGIN': return '#3498db';
      case 'UPDATE': return '#f39c12';
      case 'DELETE': return '#e74c3c';
      case 'CREATE': return '#27ae60';
      case 'EXPORT': return '#9b59b6';
      default: return '#95a5a6';
    }
  };

  return (
    <Container>
      <Header>
        <Title>
          <FaFolder style={{ marginRight: '10px' }} />
          Auditoría y Cumplimiento
        </Title>
        <ExportButton>
          <FaDownload style={{ marginRight: '5px' }} />
          Exportar Reporte
        </ExportButton>
      </Header>

      <StatsGrid>
        <StatCard>
          <FaHistory style={{ fontSize: '3rem', marginRight: '15px' }} />
          <div>
            <h4>Acciones Registradas</h4>
            <h2 style={{ color: '#1cb0f6' }}>{bitacora.length}</h2>
          </div>
        </StatCard>
        
        <StatCard>
          <FaSignInAlt style={{ fontSize: '3rem', marginRight: '15px' }} />
          <div>
            <h4>Inicios de Sesión (Hoy)</h4>
            <h2 style={{ color: '#1cb0f6' }}>{bitacora.filter(b => b.accion === 'LOGIN').length}</h2>
          </div>
        </StatCard>
        
        <StatCard>
          <FaEdit style={{ fontSize: '3rem', marginRight: '15px' }} />
          <div>
            <h4>Modificaciones</h4>
            <h2 style={{ color: '#1cb0f6' }}>{bitacora.filter(b => b.accion === 'UPDATE').length}</h2>
          </div>
        </StatCard>
      </StatsGrid>

      <ContentContainer>
        <SectionHeader>
          <h3>Bitácora de Acciones Críticas</h3>
          <p>Registro completo de actividades del sistema para cumplimiento legal</p>
        </SectionHeader>
        
        {loading ? (
          <LoadingContainer>
            <FaHistory style={{ fontSize: '2rem' }} />
            <p>Cargando registros de auditoría...</p>
          </LoadingContainer>
        ) : (
          <AuditoriaTable>
            <thead>
              <tr>
                <th>Fecha y Hora</th>
                <th>Usuario</th>
                <th>Acción</th>
                <th>Descripción</th>
                <th>Módulo</th>
                <th>IP</th>
                <th>Detalles</th>
              </tr>
            </thead>
            <tbody>
              {bitacora.map((registro) => (
                <tr key={registro.id}>
                  <td>{registro.fecha}</td>
                  <td>
                    <UserInfo>
                      <FaUser style={{ marginRight: '8px' }} />
                      {registro.usuario}
                    </UserInfo>
                  </td>
                  <td>
                    <ActionBadge $color={getActionColor(registro.accion)}>
                      {registro.accion}
                    </ActionBadge>
                  </td>
                  <td>{registro.descripcion}</td>
                  <td>
                    <ModuleBadge>
                      {registro.modulo}
                    </ModuleBadge>
                  </td>
                  <td>{registro.ip}</td>
                  <td>
                    <ActionButton>
                      <FaEye />
                    </ActionButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </AuditoriaTable>
        )}
      </ContentContainer>

      <ComplianceSection>
        <SectionHeader>
          <h3>Cumplimiento Legal y Reportes</h3>
          <p>Herramientas para generar reportes de cumplimiento normativo</p>
        </SectionHeader>
        
        <ComplianceGrid>
          <ComplianceCard>
            <ComplianceIcon>
              <FaGavel />
            </ComplianceIcon>
            <ComplianceInfo>
              <h4>Reporte Legal</h4>
              <p>Cumplimiento de normativas de protección de datos</p>
              <ComplianceStatus $status="compliant">Cumpliendo</ComplianceStatus>
            </ComplianceInfo>
          </ComplianceCard>
          
          <ComplianceCard>
            <ComplianceIcon>
              <FaShieldAlt />
            </ComplianceIcon>
            <ComplianceInfo>
              <h4>Seguridad de Datos</h4>
              <p>Auditoría de acceso y manipulación de información</p>
              <ComplianceStatus $status="compliant">Cumpliendo</ComplianceStatus>
            </ComplianceInfo>
          </ComplianceCard>
          
          <ComplianceCard>
            <ComplianceIcon>
              <FaFileAlt />
            </ComplianceIcon>
            <ComplianceInfo>
              <h4>Reportes Periódicos</h4>
              <p>Generación automática de reportes mensuales</p>
              <ComplianceStatus $status="pending">Pendiente</ComplianceStatus>
            </ComplianceInfo>
          </ComplianceCard>
        </ComplianceGrid>
      </ComplianceSection>
    </Container>
  );
}

// Styled Components
const Container = styled.div`
  padding: 20px;
  background: ${({ theme }) => theme.body};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 2px solid ${({ theme }) => theme.color2};
`;

const Title = styled.h1`
  display: flex;
  align-items: center;
  color: ${({ theme }) => theme.color1};
  margin: 0;
`;

const ExportButton = styled.button`
  display: flex;
  align-items: center;
  padding: 12px 20px;
  background: ${({ theme }) => theme.color1};
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`;

const StatCard = styled.div`
  display: flex;
  align-items: center;
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const ContentContainer = styled.div`
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
  overflow-x: auto;
`;

const SectionHeader = styled.div`
  margin-bottom: 20px;
  
  h3 {
    margin: 0 0 5px 0;
    color: ${({ theme }) => theme.colortitlecard};
  }
  
  p {
    margin: 0;
    color: ${({ theme }) => theme.colorSubtitle};
    font-size: ${({ theme }) => theme.fontsm};
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200px;
  color: ${({ theme }) => theme.colorSubtitle};
`;

const AuditoriaTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 800px;
  
  th, td {
    padding: 12px;
    text-align: left;
    border-bottom: 1px solid ${({ theme }) => theme.color2};
  }
  
  th {
    background: ${({ theme }) => theme.bg2};
    color: ${({ theme }) => theme.colortitlecard};
    font-weight: 600;
    position: sticky;
    top: 0;
  }
  
  tbody tr:hover {
    background: ${({ theme }) => theme.bg6};
  }
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  color: ${({ theme }) => theme.text};
`;

const ActionBadge = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  color: white;
  background: ${({ $color }) => $color};
`;

const ModuleBadge = styled.span`
  padding: 4px 12px;
  border-radius: 15px;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  background: ${({ theme }) => theme.bg6};
  color: ${({ theme }) => theme.color1};
`;

const ActionButton = styled.button`
  padding: 8px;
  border: none;
  border-radius: 6px;
  background: ${({ theme }) => theme.color1};
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
  }

  svg {
    font-size: 14px;
  }
`;

const ComplianceSection = styled.div`
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const ComplianceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
`;

const ComplianceCard = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.color2};
  border-radius: 10px;
  padding: 20px;
  gap: 15px;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }
`;

const ComplianceIcon = styled.div`
  color: ${({ theme }) => theme.color1};
  
  svg {
    font-size: 3rem;
  }
`;

const ComplianceInfo = styled.div`
  flex: 1;
  
  h4 {
    margin: 0 0 8px 0;
    color: ${({ theme }) => theme.colortitlecard};
  }
  
  p {
    margin: 0 0 10px 0;
    color: ${({ theme }) => theme.colorSubtitle};
    font-size: ${({ theme }) => theme.fontsm};
  }
`;

const ComplianceStatus = styled.span`
  padding: 4px 12px;
  border-radius: 15px;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  color: white;
  background: ${({ $status }) => $status === 'compliant' ? '#27ae60' : '#f39c12'};
`;