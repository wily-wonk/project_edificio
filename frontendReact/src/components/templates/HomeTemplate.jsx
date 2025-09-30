import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaHome, FaBuilding, FaUsers, FaDollarSign, FaCalendarAlt, FaBolt, FaShieldAlt, FaChartLine, FaBell, FaWrench } from 'react-icons/fa';
import { useAuthContext } from '../../context/AuthContext.jsx';
import { useAppContext } from '../../context/AppContext.jsx';
import { LoadingSpinner } from '../ui/LoadingSpinner.jsx';
import { useNavigate } from 'react-router-dom';

export function HomeTemplate() {
  const { user } = useAuthContext();
  const { setPageTitle, showToast } = useAppContext();
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setPageTitle('Inicio');
    // Simulate loading
    setTimeout(() => setIsLoading(false), 1000);
  }, [setPageTitle]);

  const modules = [
    {
      title: 'Dashboard',
      description: 'Vista general del edificio con métricas importantes',
      icon: FaChartLine,
      color: '#1cb0f6',
      path: '/dashboard'
    },
    {
      title: 'Finanzas',
      description: 'Gestión de pagos, facturación y reportes financieros',
      icon: FaDollarSign,
      color: '#10b981',
      path: '/finanzas'
    },
    {
      title: 'Residentes',
      description: 'Administración de residentes y departamentos',
      icon: FaUsers,
      color: '#f59e0b',
      path: '/residentes'
    },
    {
      title: 'Reservas',
      description: 'Gestión de reservas de áreas comunes',
      icon: FaCalendarAlt,
      color: '#8b5cf6',
      path: '/reservas'
    },
    {
      title: 'Seguridad',
      description: 'Control de acceso y monitoreo de seguridad',
      icon: FaShieldAlt,
      color: '#ef4444',
      path: '/seguridad'
    },
    {
      title: 'Consumos',
      description: 'Monitoreo de consumos de servicios públicos',
      icon: FaBolt,
      color: '#06b6d4',
      path: '/consumos'
    },
    {
      title: 'Empleados',
      description: 'Gestión de personal del edificio',
      icon: FaWrench,
      color: '#84cc16',
      path: '/empleados'
    },
    {
      title: 'Notificaciones',
      description: 'Centro de notificaciones y alertas',
      icon: FaBell,
      color: '#f97316',
      path: '/notificaciones'
    }
  ];

  const handleModuleClick = (path) => {
    navigate(path);
  };

  if (isLoading) {
    return <LoadingSpinner size="large" text="Cargando..." />;
  }

  return (
    <Container>
      <WelcomeSection>
        <BuildingIcon>
          <FaBuilding />
        </BuildingIcon>
        <WelcomeContent>
          <WelcomeTitle>
            Bienvenido a SISEDIFICIO CONTROL
          </WelcomeTitle>
          <WelcomeSubtitle>
            Sistema Integral de Gestión de Condominios
          </WelcomeSubtitle>
          <UserInfo>
            Hola, {user?.nombres || user?.name || 'Usuario'}
          </UserInfo>
        </WelcomeContent>
      </WelcomeSection>

      <ModulesSection>
        <SectionTitle>Módulos del Sistema</SectionTitle>
        <ModulesGrid>
          {modules.map((module, index) => (
            <ModuleCard 
              key={index}
              onClick={() => handleModuleClick(module.path)}
              $color={module.color}
            >
              <ModuleIcon $color={module.color}>
                <module.icon />
              </ModuleIcon>
              <ModuleContent>
                <ModuleTitle>{module.title}</ModuleTitle>
                <ModuleDescription>{module.description}</ModuleDescription>
              </ModuleContent>
            </ModuleCard>
          ))}
        </ModulesGrid>
      </ModulesSection>

      <QuickStats>
        <SectionTitle>Acceso Rápido</SectionTitle>
        <QuickStatsGrid>
          <QuickStatCard onClick={() => handleModuleClick('/dashboard')}>
            <StatIcon>
              <FaChartLine />
            </StatIcon>
            <StatText>Ver Dashboard</StatText>
          </QuickStatCard>
          <QuickStatCard onClick={() => handleModuleClick('/finanzas')}>
            <StatIcon>
              <FaDollarSign />
            </StatIcon>
            <StatText>Gestión Financiera</StatText>
          </QuickStatCard>
          <QuickStatCard onClick={() => handleModuleClick('/reservas')}>
            <StatIcon>
              <FaCalendarAlt />
            </StatIcon>
            <StatText>Hacer Reserva</StatText>
          </QuickStatCard>
          <QuickStatCard onClick={() => handleModuleClick('/seguridad')}>
            <StatIcon>
              <FaShieldAlt />
            </StatIcon>
            <StatText>Estado Seguridad</StatText>
          </QuickStatCard>
        </QuickStatsGrid>
      </QuickStats>
    </Container>
  );
}

// Styled Components
const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  background: ${({ theme }) => theme.bgtotal};
  min-height: 100vh;
`;

const WelcomeSection = styled.div`
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, ${({ theme }) => theme.color1} 0%, ${({ theme }) => theme.color2} 100%);
  border-radius: 15px;
  padding: 40px;
  margin-bottom: 30px;
  color: white;
  box-shadow: ${({ theme }) => theme.boxshadowGray};
`;

const BuildingIcon = styled.div`
  font-size: 4rem;
  margin-right: 30px;
  opacity: 0.8;
`;

const WelcomeContent = styled.div`
  flex: 1;
`;

const WelcomeTitle = styled.h1`
  font-size: 2.5rem;
  margin: 0 0 10px 0;
  font-weight: 700;
`;

const WelcomeSubtitle = styled.h2`
  font-size: 1.2rem;
  margin: 0 0 20px 0;
  opacity: 0.9;
  font-weight: 400;
`;

const UserInfo = styled.div`
  font-size: 1.1rem;
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  display: inline-block;
`;

const ModulesSection = styled.div`
  margin-bottom: 40px;
`;

const SectionTitle = styled.h3`
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colortitlecard};
  margin-bottom: 20px;
  font-weight: 600;
`;

const ModulesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
`;

const ModuleCard = styled.div`
  background: ${({ theme }) => theme.bg6};
  border: 1px solid ${({ theme }) => theme.color2};
  border-radius: 12px;
  padding: 25px;
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: ${({ theme }) => theme.boxshadowGray};

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.15);
    border-color: ${({ $color }) => $color};
  }
`;

const ModuleIcon = styled.div`
  font-size: 2.5rem;
  color: ${({ $color }) => $color};
  margin-right: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  background: ${({ $color }) => $color}15;
  border-radius: 12px;
`;

const ModuleContent = styled.div`
  flex: 1;
`;

const ModuleTitle = styled.h4`
  font-size: 1.3rem;
  color: ${({ theme }) => theme.colortitlecard};
  margin: 0 0 8px 0;
  font-weight: 600;
`;

const ModuleDescription = styled.p`
  color: ${({ theme }) => theme.colorSubtitleCard};
  margin: 0;
  line-height: 1.4;
`;

const QuickStats = styled.div`
  margin-top: 40px;
`;

const QuickStatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
`;

const QuickStatCard = styled.div`
  background: ${({ theme }) => theme.bg6};
  border: 1px solid ${({ theme }) => theme.color2};
  border-radius: 10px;
  padding: 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${({ theme }) => theme.boxshadowGray};
    border-color: ${({ theme }) => theme.color1};
  }
`;

const StatIcon = styled.div`
  font-size: 2rem;
  color: ${({ theme }) => theme.color1};
  margin-bottom: 10px;
`;

const StatText = styled.div`
  color: ${({ theme }) => theme.colortitlecard};
  font-weight: 600;
`;