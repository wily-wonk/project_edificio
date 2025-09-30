import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaChartLine, FaUsers, FaDollarSign, FaFileAlt, FaBolt, FaShieldAlt, FaCalendarAlt, FaExclamationTriangle, FaCheckCircle, FaChartBar, FaCreditCard, FaBell } from 'react-icons/fa';

// Import our new services and contexts
import { useAuthContext } from '../context/AuthContext.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { usePagos } from '../hooks/usePagos.js';
import { useReservas } from '../hooks/useReservas.js';
import { useApi } from '../hooks/useApi.js';
import { LoadingSpinner } from '../components/ui/LoadingSpinner.jsx';
import { pagoService, reservaService, departamentoService } from '../services/index.js';

export function Dashboard() {
  const { user } = useAuthContext();
  const { showToast, setPageTitle, formatCurrency } = useAppContext();
  const { fetchPagosPendientes, fetchEstadisticas: fetchPagosEstadisticas } = usePagos();
  const { fetchEstadisticas: fetchReservasEstadisticas } = useReservas();
  const { execute, isLoading } = useApi();
  
  const [metrics, setMetrics] = useState({
    totalResidentes: 0,
    totalDepartamentos: 0,
    pagosVencidos: 0,
    pagosDelMes: 0,
    solicitudesPendientes: 0,
    consumoMensual: 0,
    incidenciasSeguridad: 0,
    reservasActivas: 0,
    ingresosMensual: 0
  });
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    setPageTitle('Dashboard');
    fetchAllMetrics();
    
    // Set up real-time updates every 5 minutes
    const interval = setInterval(() => {
      fetchAllMetrics(true);
    }, 300000);
    
    return () => clearInterval(interval);
  }, []);

  const fetchAllMetrics = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    }

    try {
      // Fetch multiple metrics in parallel
      await execute(async () => {
        const results = await Promise.allSettled([
          // Fetch payment statistics
          pagoService.getEstadisticas(),
          // Fetch reservation statistics  
          reservaService.getEstadisticas(),
          // Fetch department statistics
          departamentoService.getEstadisticas(),
          // Fetch pending payments
          pagoService.getPendientes({ per_page: 1 })
        ]);

        const [pagosStats, reservasStats, departamentosStats, pagosPendientes] = results;

        // Process payment statistics
        let pagosData = { pagos_vencidos: 0, total_ingresos_mes: 0, pagos_mes: 0 };
        if (pagosStats.status === 'fulfilled' && pagosStats.value.success) {
          pagosData = pagosStats.value.data;
        }

        // Process reservation statistics
        let reservasData = { reservas_activas: 0 };
        if (reservasStats.status === 'fulfilled' && reservasStats.value.success) {
          reservasData = reservasStats.value.data;
        }

        // Process department statistics
        let departamentosData = { total_departamentos: 0, total_residentes: 0 };
        if (departamentosStats.status === 'fulfilled' && departamentosStats.value.success) {
          departamentosData = departamentosStats.value.data;
        }

        // Update metrics state
        setMetrics({
          totalResidentes: departamentosData.total_residentes || 0,
          totalDepartamentos: departamentosData.total_departamentos || 0,
          pagosVencidos: pagosData.pagos_vencidos || 0,
          pagosDelMes: pagosData.pagos_mes || 0,
          solicitudesPendientes: 0, // This would come from a solicitudes service
          consumoMensual: 0, // This would come from a consumos service
          incidenciasSeguridad: 0, // This would come from a seguridad service
          reservasActivas: reservasData.reservas_activas || 0,
          ingresosMensual: pagosData.total_ingresos_mes || 0
        });

        if (isRefresh) {
          showToast('Dashboard actualizado correctamente', 'success');
        }
      }, {
        onError: (error) => {
          console.error('Error fetching dashboard metrics:', error);
          showToast('Error al cargar las métricas del dashboard', 'error');
          
          // Set mock data for development
          setMetrics({
            totalResidentes: 142,
            totalDepartamentos: 48,
            pagosVencidos: 8,
            pagosDelMes: 35,
            solicitudesPendientes: 15,
            consumoMensual: 2850.75,
            incidenciasSeguridad: 2,
            reservasActivas: 12,
            ingresosMensual: 125000000
          });
        }
      });
    } finally {
      setRefreshing(false);
    }
  };

  const handleQuickAction = (action) => {
    showToast(`Función "${action}" próximamente disponible`, 'info');
  };

  const metricsCards = [
    {
      title: 'Total Residentes',
      value: metrics.totalResidentes,
      icon: FaUsers,
      color: '#1cb0f6',
      suffix: ''
    },
    {
      title: 'Total Departamentos',
      value: metrics.totalDepartamentos,
      icon: FaFileAlt,
      color: '#10b981',
      suffix: ''
    },
    {
      title: 'Pagos Vencidos',
      value: metrics.pagosVencidos,
      icon: FaDollarSign,
      color: '#ef4444',
      suffix: ''
    },
    {
      title: 'Ingresos del Mes',
      value: metrics.ingresosMensual,
      icon: FaDollarSign,
      color: '#10b981',
      suffix: '',
      format: 'currency'
    },
    {
      title: 'Reservas Activas',
      value: metrics.reservasActivas,
      icon: FaCalendarAlt,
      color: '#3b82f6',
      suffix: ''
    },
    {
      title: 'Consumo Mensual',
      value: metrics.consumoMensual,
      icon: FaBolt,
      color: '#f59e0b',
      suffix: ' kWh'
    }
  ];

  if (isLoading && !refreshing) {
    return <LoadingSpinner size="large" text="Cargando dashboard..." />;
  }

  return (
    <Container>
      <Header>
        <Title>
          <FaChartLine style={{ marginRight: '10px' }} />
          Dashboard - Bienvenido {user?.nombres || 'Usuario'}
        </Title>
        <HeaderActions>
          <RefreshButton 
            onClick={() => fetchAllMetrics(true)} 
            disabled={refreshing}
          >
            {refreshing ? 'Actualizando...' : 'Actualizar'}
          </RefreshButton>
          <LastUpdate>
            Última actualización: {new Date().toLocaleTimeString()}
          </LastUpdate>
        </HeaderActions>
      </Header>

      <MetricsGrid>
        {metricsCards.map((metric, index) => {
          const IconComponent = metric.icon;
          const displayValue = metric.format === 'currency' 
            ? formatCurrency(metric.value)
            : `${metric.value.toLocaleString()}${metric.suffix}`;
            
          return (
            <MetricCard key={index} $color={metric.color}>
              <CardHeader>
                <IconContainer $color={metric.color}>
                  <IconComponent />
                </IconContainer>
                <CardTitle>{metric.title}</CardTitle>
              </CardHeader>
              <CardValue>
                {displayValue}
              </CardValue>
              <CardFooter $isAlert={metric.title === 'Pagos Vencidos' && metric.value > 0}>
                {metric.title === 'Pagos Vencidos' && metric.value > 0 ? (
                  <>
                    <FaExclamationTriangle style={{ marginRight: '5px' }} />
                    Requiere atención inmediata
                  </>
                ) : (
                  <>
                    <FaCheckCircle style={{ marginRight: '5px' }} />
                    Estado normal
                  </>
                )}
              </CardFooter>
            </MetricCard>
          );
        })}
      </MetricsGrid>

      <ChartsSection>
        <ChartContainer>
          <ChartTitle>Resumen Financiero del Mes</ChartTitle>
          <ChartPlaceholder>
            <FaChartBar style={{ fontSize: '4rem', opacity: 0.5 }} />
            <p>Ingresos: {formatCurrency(metrics.ingresosMensual)}</p>
            <p>Pagos procesados: {metrics.pagosDelMes}</p>
            <small>Gráfico detallado próximamente</small>
          </ChartPlaceholder>
        </ChartContainer>

        <ChartContainer>
          <ChartTitle>Estado de Departamentos</ChartTitle>
          <ChartPlaceholder>
            <FaUsers style={{ fontSize: '4rem', opacity: 0.5 }} />
            <p>Total departamentos: {metrics.totalDepartamentos}</p>
            <p>Residentes activos: {metrics.totalResidentes}</p>
            <small>Distribución por piso próximamente</small>
          </ChartPlaceholder>
        </ChartContainer>
      </ChartsSection>

      <QuickActions>
        <ActionTitle>Acciones Rápidas</ActionTitle>
        <ActionsGrid>
          <ActionButton onClick={() => handleQuickAction('Registrar Pago')}>
            <FaCreditCard />
            <span>Registrar Pago</span>
          </ActionButton>
          <ActionButton onClick={() => handleQuickAction('Nueva Solicitud')}>
            <FaFileAlt />
            <span>Nueva Solicitud</span>
          </ActionButton>
          <ActionButton onClick={() => handleQuickAction('Hacer Reserva')}>
            <FaCalendarAlt />
            <span>Hacer Reserva</span>
          </ActionButton>
          <ActionButton onClick={() => handleQuickAction('Enviar Notificación')}>
            <FaBell />
            <span>Enviar Notificación</span>
          </ActionButton>
        </ActionsGrid>
      </QuickActions>

      {metrics.pagosVencidos > 0 && (
        <AlertSection>
          <AlertTitle>
            <FaExclamationTriangle style={{ marginRight: '10px' }} />
            Atención Requerida
          </AlertTitle>
          <AlertMessage>
            Hay {metrics.pagosVencidos} pagos vencidos que requieren seguimiento.
          </AlertMessage>
          <AlertButton onClick={() => handleQuickAction('Ver Pagos Vencidos')}>
            Ver Detalles
          </AlertButton>
        </AlertSection>
      )}
    </Container>
  );
}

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
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
`;

const RefreshButton = styled.button`
  padding: 8px 16px;
  background: ${({ theme }) => theme.color1};
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${({ theme }) => theme.color2};
    transform: translateY(-2px);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const Title = styled.h1`
  display: flex;
  align-items: center;
  font-size: ${({ theme }) => theme.fontxl};
  color: ${({ theme }) => theme.color1};
  margin: 0;
`;

const LastUpdate = styled.span`
  font-size: ${({ theme }) => theme.fontsm};
  color: ${({ theme }) => theme.colorSubtitle};
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
`;

const MetricCard = styled.div`
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  border-left: 5px solid ${({ $color }) => $color};
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 15px;
  gap: 15px;
`;

const IconContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: ${({ $color }) => $color}20;
  color: ${({ $color }) => $color};
  
  svg {
    font-size: 2rem;
  }
`;

const CardTitle = styled.h3`
  margin: 0;
  font-size: ${({ theme }) => theme.fontmd};
  color: ${({ theme }) => theme.colortitlecard};
`;

const CardValue = styled.div`
  font-size: ${({ theme }) => theme.fontxxl};
  font-weight: bold;
  color: ${({ theme }) => theme.color1};
  margin-bottom: 10px;
`;

const CardFooter = styled.div`
  display: flex;
  align-items: center;
  font-size: ${({ theme }) => theme.fontsm};
  color: ${({ $isAlert, theme }) => $isAlert ? '#ff6b6b' : theme.colorSubtitle};
`;

const ChartsSection = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  margin-bottom: 40px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ChartContainer = styled.div`
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const ChartTitle = styled.h3`
  margin: 0 0 20px 0;
  color: ${({ theme }) => theme.colortitlecard};
  font-size: ${({ theme }) => theme.fontlg};
`;

const ChartPlaceholder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200px;
  color: ${({ theme }) => theme.colorSubtitle};
  text-align: center;
  
  p {
    margin: 10px 0 0 0;
    font-style: italic;
  }
`;

const QuickActions = styled.div`
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const ActionTitle = styled.h3`
  margin: 0 0 20px 0;
  color: ${({ theme }) => theme.colortitlecard};
  font-size: ${({ theme }) => theme.fontlg};
`;

const ActionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 15px;
  background: ${({ theme }) => theme.bg6};
  border: 2px solid ${({ theme }) => theme.bg5};
  border-radius: 10px;
  color: ${({ theme }) => theme.color1};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.bg5};
    transform: translateY(-2px);
  }

  svg {
    font-size: 1.5rem;
  }
`;

const AlertSection = styled.div`
  background: linear-gradient(135deg, #fee2e2, #fef3c7);
  border: 1px solid #f87171;
  border-radius: 15px;
  padding: 20px;
  margin-top: 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
`;

const AlertTitle = styled.h3`
  display: flex;
  align-items: center;
  margin: 0;
  color: #dc2626;
  font-size: ${({ theme }) => theme.fontlg};
`;

const AlertMessage = styled.p`
  margin: 5px 0 0 0;
  color: #92400e;
  flex: 1;
`;

const AlertButton = styled.button`
  padding: 10px 20px;
  background: #dc2626;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    background: #b91c1c;
    transform: translateY(-2px);
  }
`;