import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaCog, FaUsers, FaBuilding, FaPlug, FaArrowUp, FaUserPlus, FaEdit, FaLock, FaUser, FaWifi, FaVideo, FaCreditCard } from 'react-icons/fa';

export function Configuracion() {
  const [activeTab, setActiveTab] = useState('usuarios');
  const [usuarios, setUsuarios] = useState([]);
  const [configuraciones, setConfiguraciones] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data
    setUsuarios([
      {
        id: 1,
        nombres: 'Admin',
        apellidos: 'Sistema',
        correo: 'admin@edificio.com',
        rol: 'Administrador',
        estado: 'activo',
        ultimo_acceso: '2025-09-10 08:30'
      },
      {
        id: 2,
        nombres: 'Carlos',
        apellidos: 'López',
        correo: 'carlos@edificio.com',
        rol: 'Residente',
        estado: 'activo',
        ultimo_acceso: '2025-09-10 07:45'
      }
    ]);
    
    setConfiguraciones({
      edificio: {
        nombre: 'Torre Azul',
        direccion: 'Av. Principal 123',
        pisos: 15,
        departamentos: 60,
        areas_comunes: 8
      },
      integraciones: {
        sensores_iot: true,
        camaras_seguridad: true,
        metodos_pago: false,
        notificaciones_sms: false
      },
      escalabilidad: {
        max_pisos: 20,
        max_departamentos: 100,
        max_usuarios: 500
      }
    });
    
    setLoading(false);
  }, []);

  const tabs = [
    { id: 'usuarios', label: 'Usuarios', icon: FaUsers },
    { id: 'edificio', label: 'Edificio', icon: FaBuilding },
    { id: 'integraciones', label: 'Integraciones', icon: FaPlug },
    { id: 'escalabilidad', label: 'Escalabilidad', icon: FaArrowUp }
  ];

  return (
    <Container>
      <Header>
        <Title>
          <FaCog style={{ marginRight: '10px' }} />
          Configuración del Sistema
        </Title>
      </Header>

      <TabsContainer>
        {tabs.map((tab) => (
          <Tab
            key={tab.id}
            $isActive={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
          >
            <tab.icon style={{ marginRight: '8px' }} />
            {tab.label}
          </Tab>
        ))}
      </TabsContainer>

      <ContentContainer>
        {loading ? (
          <LoadingContainer>
            <FaCog style={{ fontSize: '3rem' }} />
            <p>Cargando configuraciones...</p>
          </LoadingContainer>
        ) : (
          <>
            {activeTab === 'usuarios' && (
              <UsersSection>
                <SectionHeader>
                  <h3>Gestión de Usuarios y Roles</h3>
                  <p>Control de acceso y permisos del sistema</p>
                  <NewButton>
                    <FaUserPlus style={{ marginRight: '5px' }} />
                    Nuevo Usuario
                  </NewButton>
                </SectionHeader>
                
                <UsersTable>
                  <thead>
                    <tr>
                      <th>Usuario</th>
                      <th>Correo</th>
                      <th>Rol</th>
                      <th>Estado</th>
                      <th>Último Acceso</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usuarios.map((usuario) => (
                      <tr key={usuario.id}>
                        <td>
                          <UserInfo>
                            <UserAvatar>
                              <FaUser />
                            </UserAvatar>
                            <div>
                              <strong>{usuario.nombres} {usuario.apellidos}</strong>
                            </div>
                          </UserInfo>
                        </td>
                        <td>{usuario.correo}</td>
                        <td>
                          <RoleBadge $role={usuario.rol}>
                            {usuario.rol}
                          </RoleBadge>
                        </td>
                        <td>
                          <StatusBadge $status={usuario.estado}>
                            {usuario.estado}
                          </StatusBadge>
                        </td>
                        <td>{usuario.ultimo_acceso}</td>
                        <td>
                          <ActionButton>
                            <FaEdit />
                          </ActionButton>
                          <ActionButton>
                            <FaLock />
                          </ActionButton>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </UsersTable>
              </UsersSection>
            )}

            {activeTab === 'edificio' && (
              <BuildingSection>
                <SectionHeader>
                  <h3>Configuración del Edificio</h3>
                  <p>Información básica y estructura del edificio</p>
                </SectionHeader>
                
                <ConfigGrid>
                  <ConfigCard>
                    <ConfigIcon>
                      <FaBuilding />
                    </ConfigIcon>
                    <ConfigInfo>
                      <h4>Información General</h4>
                      <ConfigItem>
                        <span>Nombre:</span>
                        <strong>{configuraciones.edificio?.nombre}</strong>
                      </ConfigItem>
                      <ConfigItem>
                        <span>Dirección:</span>
                        <strong>{configuraciones.edificio?.direccion}</strong>
                      </ConfigItem>
                    </ConfigInfo>
                  </ConfigCard>
                  
                  <ConfigCard>
                    <ConfigIcon>
                      <FaBuilding />
                    </ConfigIcon>
                    <ConfigInfo>
                      <h4>Estructura</h4>
                      <ConfigItem>
                        <span>Pisos:</span>
                        <strong>{configuraciones.edificio?.pisos}</strong>
                      </ConfigItem>
                      <ConfigItem>
                        <span>Departamentos:</span>
                        <strong>{configuraciones.edificio?.departamentos}</strong>
                      </ConfigItem>
                      <ConfigItem>
                        <span>Áreas Comunes:</span>
                        <strong>{configuraciones.edificio?.areas_comunes}</strong>
                      </ConfigItem>
                    </ConfigInfo>
                  </ConfigCard>
                </ConfigGrid>
              </BuildingSection>
            )}

            {activeTab === 'integraciones' && (
              <IntegrationsSection>
                <SectionHeader>
                  <h3>Integraciones y Conectividad</h3>
                  <p>Configuración de sensores, cámaras y métodos de pago</p>
                </SectionHeader>
                
                <IntegrationsList>
                  <IntegrationItem>
                    <IntegrationIcon $enabled={configuraciones.integraciones?.sensores_iot}>
                      <FaWifi />
                    </IntegrationIcon>
                    <IntegrationInfo>
                      <h4>Sensores IoT</h4>
                      <p>Monitoreo de movimiento, humo y temperatura</p>
                    </IntegrationInfo>
                    <ToggleSwitch $enabled={configuraciones.integraciones?.sensores_iot}>
                      {configuraciones.integraciones?.sensores_iot ? 'Activo' : 'Inactivo'}
                    </ToggleSwitch>
                  </IntegrationItem>
                  
                  <IntegrationItem>
                    <IntegrationIcon $enabled={configuraciones.integraciones?.camaras_seguridad}>
                      <FaVideo />
                    </IntegrationIcon>
                    <IntegrationInfo>
                      <h4>Cámaras de Seguridad</h4>
                      <p>Sistema de videovigilancia en tiempo real</p>
                    </IntegrationInfo>
                    <ToggleSwitch $enabled={configuraciones.integraciones?.camaras_seguridad}>
                      {configuraciones.integraciones?.camaras_seguridad ? 'Activo' : 'Inactivo'}
                    </ToggleSwitch>
                  </IntegrationItem>
                  
                  <IntegrationItem>
                    <IntegrationIcon $enabled={configuraciones.integraciones?.metodos_pago}>
                      <FaCreditCard />
                    </IntegrationIcon>
                    <IntegrationInfo>
                      <h4>Métodos de Pago</h4>
                      <p>Integración con pasarelas de pago digitales</p>
                    </IntegrationInfo>
                    <ToggleSwitch $enabled={configuraciones.integraciones?.metodos_pago}>
                      {configuraciones.integraciones?.metodos_pago ? 'Activo' : 'Configurar'}
                    </ToggleSwitch>
                  </IntegrationItem>
                </IntegrationsList>
              </IntegrationsSection>
            )}

            {activeTab === 'escalabilidad' && (
              <ScalabilitySection>
                <SectionHeader>
                  <h3>Escalabilidad del Sistema</h3>
                  <p>Límites y capacidades de crecimiento</p>
                </SectionHeader>
                
                <ScalabilityGrid>
                  <ScalabilityCard>
                    <ScalabilityMetric>
                      <MetricValue>{configuraciones.escalabilidad.max_pisos}</MetricValue>
                      <MetricLabel>Máximo de Pisos</MetricLabel>
                    </ScalabilityMetric>
                    <ScalabilityProgress>
                      <ProgressBar $percentage={(configuraciones.edificio.pisos / configuraciones.escalabilidad.max_pisos) * 100} />
                    </ScalabilityProgress>
                    <ScalabilityInfo>
                      Actual: {configuraciones.edificio.pisos} / {configuraciones.escalabilidad.max_pisos}
                    </ScalabilityInfo>
                  </ScalabilityCard>
                  
                  <ScalabilityCard>
                    <ScalabilityMetric>
                      <MetricValue>{configuraciones.escalabilidad.max_departamentos}</MetricValue>
                      <MetricLabel>Máximo de Departamentos</MetricLabel>
                    </ScalabilityMetric>
                    <ScalabilityProgress>
                      <ProgressBar $percentage={(configuraciones.edificio.departamentos / configuraciones.escalabilidad.max_departamentos) * 100} />
                    </ScalabilityProgress>
                    <ScalabilityInfo>
                      Actual: {configuraciones.edificio.departamentos} / {configuraciones.escalabilidad.max_departamentos}
                    </ScalabilityInfo>
                  </ScalabilityCard>
                  
                  <ScalabilityCard>
                    <ScalabilityMetric>
                      <MetricValue>{configuraciones.escalabilidad.max_usuarios}</MetricValue>
                      <MetricLabel>Máximo de Usuarios</MetricLabel>
                    </ScalabilityMetric>
                    <ScalabilityProgress>
                      <ProgressBar $percentage={(usuarios.length / configuraciones.escalabilidad.max_usuarios) * 100} />
                    </ScalabilityProgress>
                    <ScalabilityInfo>
                      Actual: {usuarios.length} / {configuraciones.escalabilidad.max_usuarios}
                    </ScalabilityInfo>
                  </ScalabilityCard>
                </ScalabilityGrid>
              </ScalabilitySection>
            )}
          </>
        )}
      </ContentContainer>
    </Container>
  );
}

// Styled Components (condensed for space)
const Container = styled.div`
  padding: 20px;
  background: ${({ theme }) => theme.body};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
`;

const Header = styled.div`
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

const TabsContainer = styled.div`
  display: flex;
  gap: 5px;
  margin-bottom: 30px;
  background: ${({ theme }) => theme.bgcards};
  border-radius: 10px;
  padding: 5px;
`;

const Tab = styled.button`
  display: flex;
  align-items: center;
  padding: 12px 20px;
  background: ${({ $isActive, theme }) => $isActive ? theme.color1 : 'transparent'};
  color: ${({ $isActive, theme }) => $isActive ? 'white' : theme.text};
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  flex: 1;
  justify-content: center;
`;

const ContentContainer = styled.div`
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 300px;
  color: ${({ theme }) => theme.colorSubtitle};
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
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

const NewButton = styled.button`
  display: flex;
  align-items: center;
  padding: 10px 16px;
  background: ${({ theme }) => theme.color1};
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
`;

// Additional styled components would continue here...
// For brevity, I'm including key ones

const UsersSection = styled.div``;
const BuildingSection = styled.div``;
const IntegrationsSection = styled.div``;
const ScalabilitySection = styled.div``;

const UsersTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  
  th, td {
    padding: 12px;
    text-align: left;
    border-bottom: 1px solid ${({ theme }) => theme.color2};
  }
  
  th {
    background: ${({ theme }) => theme.bg2};
    color: ${({ theme }) => theme.colortitlecard};
    font-weight: 600;
  }
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const UserAvatar = styled.div`
  width: 35px;
  height: 35px;
  border-radius: 50%;
  background: ${({ theme }) => theme.color1};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const RoleBadge = styled.span`
  padding: 4px 12px;
  border-radius: 15px;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  color: white;
  background: ${({ $role }) => $role === 'Administrador' ? '#e74c3c' : '#27ae60'};
`;

const StatusBadge = styled.span`
  padding: 4px 12px;
  border-radius: 15px;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  color: white;
  background: ${({ $status }) => $status === 'activo' ? '#27ae60' : '#e74c3c'};
`;

const ActionButton = styled.button`
  padding: 8px;
  margin: 0 2px;
  border: none;
  border-radius: 6px;
  background: ${({ theme }) => theme.bg6};
  cursor: pointer;
  
  svg {
    font-size: 14px;
  }
`;

// More styled components for other sections would be included...
const ConfigGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
`;

const ConfigCard = styled.div`
  display: flex;
  align-items: flex-start;
  border: 1px solid ${({ theme }) => theme.color2};
  border-radius: 10px;
  padding: 20px;
  gap: 15px;
`;

const ConfigIcon = styled.div`
  color: ${({ theme }) => theme.color1};
  svg { font-size: 2rem; }
`;

const ConfigInfo = styled.div`
  flex: 1;
  h4 { margin: 0 0 15px 0; }
`;

const ConfigItem = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  span { color: ${({ theme }) => theme.colorSubtitle}; }
`;

const IntegrationsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const IntegrationItem = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.color2};
  border-radius: 10px;
  padding: 20px;
  gap: 15px;
`;

const IntegrationIcon = styled.div`
  color: ${({ $enabled }) => $enabled ? '#27ae60' : '#95a5a6'};
  svg { font-size: 2rem; }
`;

const IntegrationInfo = styled.div`
  flex: 1;
  h4 { margin: 0 0 5px 0; }
  p { margin: 0; color: ${({ theme }) => theme.colorSubtitle}; font-size: ${({ theme }) => theme.fontsm}; }
`;

const ToggleSwitch = styled.span`
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: 600;
  color: white;
  background: ${({ $enabled }) => $enabled ? '#27ae60' : '#f39c12'};
`;

const ScalabilityGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
`;

const ScalabilityCard = styled.div`
  border: 1px solid ${({ theme }) => theme.color2};
  border-radius: 10px;
  padding: 20px;
  text-align: center;
`;

const ScalabilityMetric = styled.div`
  margin-bottom: 15px;
`;

const MetricValue = styled.div`
  font-size: ${({ theme }) => theme.fontxxl};
  font-weight: bold;
  color: ${({ theme }) => theme.color1};
`;

const MetricLabel = styled.div`
  color: ${({ theme }) => theme.colorSubtitle};
  margin-top: 5px;
`;

const ScalabilityProgress = styled.div`
  width: 100%;
  height: 8px;
  background: ${({ theme }) => theme.bg2};
  border-radius: 4px;
  margin-bottom: 10px;
  overflow: hidden;
`;

const ProgressBar = styled.div`
  height: 100%;
  background: ${({ theme }) => theme.color1};
  width: ${({ $percentage }) => $percentage}%;
  transition: width 0.3s ease;
`;

const ScalabilityInfo = styled.div`
  color: ${({ theme }) => theme.colorSubtitle};
  font-size: ${({ theme }) => theme.fontsm};
`;