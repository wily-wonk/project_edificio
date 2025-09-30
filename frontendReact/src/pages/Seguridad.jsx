import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaShieldAlt, FaExclamationTriangle, FaVideo, FaWifi, FaCheckCircle, FaSpinner, FaEye, FaImage, FaMapMarkerAlt, FaClock, FaCog, FaDesktop, FaChartLine, FaUserLock, FaQrcode, FaUserCircle, FaFingerprint, FaKey, FaBell, FaLock, FaUnlock, FaCamera, FaMobile, FaUsers, FaHistory, FaTimes, FaPlus } from 'react-icons/fa';


export function Seguridad() {
  const [activeTab, setActiveTab] = useState('eventos');
  const [eventos, setEventos] = useState([]);
  const [dispositivos, setDispositivos] = useState([]);
  const [sensores, setSensores] = useState([]);
  const [accesos, setAccesos] = useState([]);
  const [amenazas, setAmenazas] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [realTimeMode, setRealTimeMode] = useState(false);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Enhanced mock data for comprehensive security system
      if (activeTab === 'eventos') {
        setEventos([
          {
            id: 1,
            tipo: 'Acceso autorizado',
            fecha_hora: '2025-09-10 08:15:30',
            resultado: 'exitoso',
            nivel_riesgo: 'bajo',
            metodo_autenticacion: 'Reconocimiento Facial',
            persona: 'Carlos López',
            ubicacion: 'Entrada principal',
            codigo_qr: 'QR-789456123',
            temperatura_detectada: '36.5°C',
            evidencia_url: '/images/access_001.jpg',
            tiempo_respuesta: '0.8s'
          },
          {
            id: 2,
            tipo: 'Intento de acceso fallido',
            fecha_hora: '2025-09-10 03:22:15',
            resultado: 'fallido',
            nivel_riesgo: 'alto',
            metodo_autenticacion: 'Código QR',
            persona: 'Desconocido',
            ubicacion: 'Puerta trasera',
            codigo_qr: 'INVALID',
            intentos_fallidos: 3,
            evidencia_url: '/images/failed_001.jpg',
            accion_tomada: 'Alerta enviada a seguridad'
          },
          {
            id: 3,
            tipo: 'Acceso con autenticación múltiple',
            fecha_hora: '2025-09-10 14:45:20',
            resultado: 'exitoso',
            nivel_riesgo: 'bajo',
            metodo_autenticacion: 'Facial + Huella',
            persona: 'Ana Rojas',
            ubicacion: 'Área restringida',
            verificacion_doble: true,
            evidencia_url: '/images/access_002.jpg',
            tiempo_respuesta: '1.2s'
          }
        ]);
      } else if (activeTab === 'dispositivos') {
        setDispositivos([
          {
            id: 1,
            tipo: 'Cámara de seguridad inteligente',
            marca: 'Hikvision',
            modelo: 'DS-2CD2147G2-LU',
            ubicacion: 'Entrada principal',
            estado: 'activo',
            ultima_conexion: '2025-09-10 08:00',
            funciones: ['Detección facial', 'Visión nocturna', 'Análisis de comportamiento'],
            resolucion: '4MP',
            almacenamiento: 'Cloud + Local',
            alertas_configuradas: 5
          },
          {
            id: 2,
            tipo: 'Lector biométrico',
            marca: 'ZKTeco',
            modelo: 'SpeedFace-V5L',
            ubicacion: 'Acceso residencial',
            estado: 'activo',
            ultima_conexion: '2025-09-10 07:45',
            funciones: ['Reconocimiento facial', 'Huella dactilar', 'Código QR'],
            capacidad_usuarios: 3000,
            velocidad_reconocimiento: '< 1s',
            temperatura_corporal: true
          },
          {
            id: 3,
            tipo: 'Sistema de intercomunicación',
            marca: 'Dahua',
            modelo: 'VTO2000A',
            ubicacion: 'Hall principal',
            estado: 'activo',
            ultima_conexion: '2025-09-10 09:15',
            funciones: ['Video llamada', 'Apertura remota', 'Grabación'],
            integracion_app: true,
            calidad_video: 'HD 1080p'
          }
        ]);
      } else if (activeTab === 'sensores') {
        setSensores([
          {
            id: 1,
            tipo: 'Sensor de movimiento PIR',
            ubicacion: 'Pasillo piso 1',
            marca: 'Paradox',
            modelo: 'DG75',
            estado: 'activo',
            ultima_lectura: '2025-09-10 08:30',
            rango_deteccion: '12m',
            angulo_deteccion: '110°',
            sensibilidad: 'Media',
            alertas_24h: 12
          },
          {
            id: 2,
            tipo: 'Detector de humo inteligente',
            ubicacion: 'Área común',
            marca: 'Honeywell',
            modelo: 'SIXSMOKE',
            estado: 'activo',
            ultima_lectura: '2025-09-10 08:25',
            conectividad: 'WiFi + RF',
            bateria: '95%',
            autotest: 'Semanal',
            alertas_configuradas: 3
          },
          {
            id: 3,
            tipo: 'Sensor de apertura magnético',
            ubicacion: 'Puerta de emergencia',
            marca: 'DSC',
            modelo: 'PG9945',
            estado: 'activo',
            ultima_lectura: '2025-09-10 06:00',
            tipo_contacto: 'NC (Normalmente Cerrado)',
            resistencia_sabotaje: true,
            rango_transmision: '2km'
          }
        ]);
      } else if (activeTab === 'accesos') {
        setAccesos([
          {
            id: 1,
            usuario: 'Carlos López',
            departamento: '101',
            metodo: 'Reconocimiento Facial',
            ubicacion: 'Entrada principal',
            fecha_hora: '2025-09-10 08:15:30',
            estado: 'autorizado',
            codigo_qr: 'QR-CL-20250910-001',
            vigencia_qr: '2025-09-10 23:59',
            foto_capturada: true
          },
          {
            id: 2,
            usuario: 'María González',
            departamento: '102',
            metodo: 'Código QR Dinámico',
            ubicacion: 'Entrada principal',
            fecha_hora: '2025-09-10 09:30:45',
            estado: 'autorizado',
            codigo_qr: 'QR-MG-20250910-002',
            vigencia_qr: '2025-09-10 23:59',
            generado_por: 'App Móvil'
          }
        ]);
      } else if (activeTab === 'amenazas') {
        setAmenazas([
          {
            id: 1,
            tipo: 'Movimiento sospechoso',
            nivel: 'medio',
            ubicacion: 'Parking subterráneo',
            fecha_hora: '2025-09-10 02:15:30',
            descripcion: 'Persona no identificada merodeando vehículos',
            estado: 'investigando',
            evidencia: ['video_001.mp4', 'screenshot_001.jpg'],
            accion_tomada: 'Guardia de seguridad notificado'
          },
          {
            id: 2,
            tipo: 'Intento de forzar entrada',
            nivel: 'alto',
            ubicacion: 'Puerta de emergencia',
            fecha_hora: '2025-09-09 23:45:10',
            descripcion: 'Intento de apertura no autorizada detectado',
            estado: 'resuelto',
            evidencia: ['sensor_log.txt', 'alert_002.jpg'],
            accion_tomada: 'Policía contactada, área asegurada'
          }
        ]);
      } else if (activeTab === 'usuarios') {
        setUsuarios([
          {
            id: 1,
            nombre: 'Carlos López',
            departamento: '101',
            rol: 'Propietario',
            metodos_acceso: ['Facial', 'QR', 'Huella'],
            estado: 'activo',
            ultimo_acceso: '2025-09-10 08:15:30',
            qr_activo: true,
            face_id_registrado: true,
            huella_registrada: true
          },
          {
            id: 2,
            nombre: 'Ana Rojas',
            departamento: '103',
            rol: 'Inquilino',
            metodos_acceso: ['QR', 'Huella'],
            estado: 'activo',
            ultimo_acceso: '2025-09-09 19:30:15',
            qr_activo: true,
            face_id_registrado: false,
            huella_registrada: true
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching security data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Enhanced security functions
  const generateDynamicQR = async (userId) => {
    const qrCode = `QR-${userId}-${Date.now()}`;
    const vigencia = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    console.log('📱 Código QR dinámico generado:', qrCode);
    return { codigo: qrCode, vigencia };
  };
  
  const registerFaceID = async (userId) => {
    console.log('👤 Registrando Face ID para usuario:', userId);
    // Simulation of face registration process
    setTimeout(() => {
      setUsuarios(prev => prev.map(user => 
        user.id === userId ? { ...user, face_id_registrado: true } : user
      ));
    }, 2000);
  };
  
  const enableMultiFactorAuth = async (userId) => {
    console.log('🔐 Habilitando autenticación multifactor para:', userId);
    setUsuarios(prev => prev.map(user => 
      user.id === userId ? { ...user, metodos_acceso: ['Facial', 'QR', 'Huella'] } : user
    ));
  };
  
  const handleSecurityAlert = (type, location) => {
    const newAlert = {
      id: Date.now(),
      type,
      location,
      timestamp: new Date().toISOString(),
      status: 'activa'
    };
    setAlerts(prev => [...prev, newAlert]);
    console.log('🚨 Alerta de seguridad:', newAlert);
  };
  
  const startRealTimeMonitoring = () => {
    setRealTimeMode(true);
    console.log('📹 Monitoreo en tiempo real activado');
    // Simulate real-time data updates
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        handleSecurityAlert('movimiento_detectado', 'Parking');
      }
    }, 5000);
    
    setTimeout(() => {
      clearInterval(interval);
      setRealTimeMode(false);
    }, 30000); // Stop after 30 seconds for demo
  };

  const tabs = [
    { id: 'eventos', label: 'Eventos de Seguridad', icon: FaShieldAlt },
    { id: 'accesos', label: 'Control de Acceso', icon: FaUserLock },
    { id: 'dispositivos', label: 'Dispositivos Inteligentes', icon: FaVideo },
    { id: 'sensores', label: 'Sensores IoT', icon: FaWifi },
    { id: 'amenazas', label: 'Detección de Amenazas', icon: FaExclamationTriangle },
    { id: 'usuarios', label: 'Usuarios Autorizados', icon: FaUsers }
  ];

  const getRiskColor = (nivel) => {
    switch (nivel) {
      case 'alto': return '#e74c3c';
      case 'medio': return '#f39c12';
      case 'bajo': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  const getStatusColor = (estado) => {
    switch (estado) {
      case 'activo': return '#27ae60';
      case 'inactivo': return '#e74c3c';
      case 'mantenimiento': return '#f39c12';
      default: return '#95a5a6';
    }
  };

  return (
    <Container>
      <Header>
        <Title>
          <FaShieldAlt style={{ marginRight: '10px' }} />
          Control de Seguridad
        </Title>
        <AlertButton>
          <FaExclamationTriangle style={{ marginRight: '5px' }} />
          Emergencia
        </AlertButton>
      </Header>

      <StatsGrid>
        <StatCard $alertType="success">
          <StatIcon>
            <FaCheckCircle />
          </StatIcon>
          <StatContent>
            <StatTitle>Accesos Autorizados (Hoy)</StatTitle>
            <StatValue>47</StatValue>
          </StatContent>
        </StatCard>
        
        <StatCard $alertType="warning">
          <StatIcon>
            <FaExclamationTriangle />
          </StatIcon>
          <StatContent>
            <StatTitle>Intentos Fallidos</StatTitle>
            <StatValue>3</StatValue>
          </StatContent>
        </StatCard>
        
        <StatCard $alertType="info">
          <StatIcon>
            <FaVideo />
          </StatIcon>
          <StatContent>
            <StatTitle>Cámaras Activas</StatTitle>
            <StatValue>12</StatValue>
          </StatContent>
        </StatCard>
        
        <StatCard $alertType="success">
          <StatIcon>
            <FaWifi />
          </StatIcon>
          <StatContent>
            <StatTitle>Sensores IoT</StatTitle>
            <StatValue>25</StatValue>
          </StatContent>
        </StatCard>
      </StatsGrid>

      <TabsContainer>
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          return (
            <Tab
              key={tab.id}
              $isActive={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              <IconComponent style={{ marginRight: '8px' }} />
              {tab.label}
            </Tab>
          );
        })}
      </TabsContainer>

      <ContentContainer>
        {loading ? (
          <LoadingContainer>
            <FaSpinner style={{ fontSize: '3rem' }} />
            <p>Cargando datos de seguridad...</p>
          </LoadingContainer>
        ) : (
          <>
            {activeTab === 'eventos' && (
              <TableContainer>
                <TableHeader>
                  <h3>Registro de Eventos de Seguridad</h3>
                  <p>Monitoreo de accesos e incidentes de seguridad</p>
                </TableHeader>
                <Table>
                  <thead>
                    <tr>
                      <th>Tipo de Evento</th>
                      <th>Fecha y Hora</th>
                      <th>Persona</th>
                      <th>Ubicación</th>
                      <th>Método</th>
                      <th>Resultado</th>
                      <th>Riesgo</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {eventos.map((evento) => (
                      <tr key={evento.id}>
                        <td>
                          <EventType $type={evento.tipo}>
                            {evento.tipo.includes('autorizado') ? '✅' : '❌'}
                            {evento.tipo}
                          </EventType>
                        </td>
                        <td>{evento.fecha_hora}</td>
                        <td>{evento.persona}</td>
                        <td>{evento.ubicacion}</td>
                        <td>
                          <MethodBadge>
                            {evento.metodo_autenticacion === 'Facial' ? '👤' :
                             evento.metodo_autenticacion === 'Código QR' ? '📱' :
                             '👆'}
                            {evento.metodo_autenticacion}
                          </MethodBadge>
                        </td>
                        <td>
                          <ResultBadge $result={evento.resultado}>
                            {evento.resultado}
                          </ResultBadge>
                        </td>
                        <td>
                          <RiskBadge $color={getRiskColor(evento.nivel_riesgo)}>
                            {evento.nivel_riesgo}
                          </RiskBadge>
                        </td>
                        <td>
                          <ActionButton $type="view">
                            <FaEye />
                          </ActionButton>
                          <ActionButton $type="evidence">
                            <FaImage />
                          </ActionButton>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </TableContainer>
            )}

            {activeTab === 'accesos' && (
              <AccessControlSection>
                <SectionHeader>
                  <div>
                    <h3>Control de Acceso Inteligente</h3>
                    <p>Reconocimiento facial, códigos QR dinámicos y autenticación multifactor</p>
                  </div>
                  <SectionActions>
                    <ActionButton onClick={() => generateDynamicQR('all')}>
                      <FaQrcode /> Generar QR Masivo
                    </ActionButton>
                    <ActionButton onClick={() => setShowModal(true)}>
                      <FaPlus /> Nuevo Usuario
                    </ActionButton>
                  </SectionActions>
                </SectionHeader>
                
                <AccessStatsGrid>
                  <AccessStatCard>
                    <AccessStatIcon><FaUserCircle /></AccessStatIcon>
                    <div>
                      <h4>Reconocimiento Facial</h4>
                      <p>89% Accesos hoy</p>
                    </div>
                  </AccessStatCard>
                  <AccessStatCard>
                    <AccessStatIcon><FaQrcode /></AccessStatIcon>
                    <div>
                      <h4>Códigos QR Dinámicos</h4>
                      <p>156 generados hoy</p>
                    </div>
                  </AccessStatCard>
                  <AccessStatCard>
                    <AccessStatIcon><FaKey /></AccessStatIcon>
                    <div>
                      <h4>Autenticación Múltiple</h4>
                      <p>12 usuarios configurados</p>
                    </div>
                  </AccessStatCard>
                </AccessStatsGrid>
                
                <Table>
                  <thead>
                    <tr>
                      <th>Usuario</th>
                      <th>Método</th>
                      <th>Ubicación</th>
                      <th>Fecha/Hora</th>
                      <th>Estado</th>
                      <th>Código QR</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {accesos.map((acceso) => (
                      <tr key={acceso.id}>
                        <td>
                          <UserInfo>
                            <strong>{acceso.usuario}</strong>
                            <span>Depto. {acceso.departamento}</span>
                          </UserInfo>
                        </td>
                        <td>
                          <MethodBadge>
                            {acceso.metodo.includes('Facial') && '👤'}
                            {acceso.metodo.includes('QR') && '📱'}
                            {acceso.metodo.includes('Huella') && '👆'}
                            {acceso.metodo}
                          </MethodBadge>
                        </td>
                        <td>{acceso.ubicacion}</td>
                        <td>{acceso.fecha_hora}</td>
                        <td>
                          <ResultBadge $result={acceso.estado}>
                            {acceso.estado}
                          </ResultBadge>
                        </td>
                        <td>
                          <QRInfo>
                            <span>{acceso.codigo_qr}</span>
                            <small>Vigencia: {acceso.vigencia_qr}</small>
                          </QRInfo>
                        </td>
                        <td>
                          <ActionButton onClick={() => generateDynamicQR(acceso.id)}>
                            <FaQrcode /> Nuevo QR
                          </ActionButton>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </AccessControlSection>
            )}

            {activeTab === 'amenazas' && (
              <ThreatDetectionSection>
                <SectionHeader>
                  <div>
                    <h3>Detección de Amenazas en Tiempo Real</h3>
                    <p>Supervisión inteligente con alertas automáticas</p>
                  </div>
                  <SectionActions>
                    <ActionButton 
                      onClick={startRealTimeMonitoring}
                      $monitoring={realTimeMode}
                    >
                      <FaVideo /> {realTimeMode ? 'Detener' : 'Monitoreo'} Tiempo Real
                    </ActionButton>
                  </SectionActions>
                </SectionHeader>
                
                {realTimeMode && (
                  <RealTimeAlert>
                    <FaBell /> Monitoreo en tiempo real activo - Analizando feeds de cámaras y sensores
                  </RealTimeAlert>
                )}
                
                <ThreatsGrid>
                  {amenazas.map((amenaza) => (
                    <ThreatCard key={amenaza.id} $nivel={amenaza.nivel}>
                      <ThreatHeader>
                        <ThreatIcon $nivel={amenaza.nivel}>
                          {amenaza.nivel === 'alto' && '🚨'}
                          {amenaza.nivel === 'medio' && '⚠️'}
                          {amenaza.nivel === 'bajo' && '🟡'}
                        </ThreatIcon>
                        <div>
                          <h4>{amenaza.tipo}</h4>
                          <span>{amenaza.ubicacion} - {amenaza.fecha_hora}</span>
                        </div>
                        <ThreatLevel $nivel={amenaza.nivel}>
                          {amenaza.nivel.toUpperCase()}
                        </ThreatLevel>
                      </ThreatHeader>
                      
                      <ThreatDescription>
                        {amenaza.descripcion}
                      </ThreatDescription>
                      
                      <ThreatEvidence>
                        <h5>Evidencia:</h5>
                        <div>
                          {amenaza.evidencia.map((item, index) => (
                            <EvidenceItem key={index}>
                              <FaImage /> {item}
                            </EvidenceItem>
                          ))}
                        </div>
                      </ThreatEvidence>
                      
                      <ThreatActions>
                        <ActionButton>
                          <FaEye /> Ver Detalles
                        </ActionButton>
                        <ActionButton>
                          <FaImage /> Evidencia
                        </ActionButton>
                      </ThreatActions>
                      
                      <ThreatStatus>
                        <strong>Acción tomada:</strong> {amenaza.accion_tomada}
                      </ThreatStatus>
                    </ThreatCard>
                  ))}
                </ThreatsGrid>
              </ThreatDetectionSection>
            )}

            {activeTab === 'usuarios' && (
              <UsersSection>
                <SectionHeader>
                  <div>
                    <h3>Usuarios Autorizados</h3>
                    <p>Gestión de acceso con autenticación multifactor</p>
                  </div>
                  <SectionActions>
                    <ActionButton onClick={() => setShowModal(true)}>
                      <FaPlus /> Agregar Usuario
                    </ActionButton>
                  </SectionActions>
                </SectionHeader>
                
                <UsersGrid>
                  {usuarios.map((usuario) => (
                    <UserCard key={usuario.id}>
                      <UserHeader>
                        <UserAvatar>
                          <FaUsers />
                        </UserAvatar>
                        <UserInfo>
                          <h4>{usuario.nombre}</h4>
                          <span>Depto. {usuario.departamento} - {usuario.rol}</span>
                          <span>Acceso: {usuario.ultimo_acceso}</span>
                        </UserInfo>
                        <UserStatus $status={usuario.estado} />
                      </UserHeader>
                      
                      <AuthMethods>
                        <h5>Métodos de Autenticación:</h5>
                        <MethodsList>
                          <AuthMethod $active={usuario.face_id_registrado}>
                            <FaUserCircle />
                            <span>Face ID</span>
                            {!usuario.face_id_registrado && (
                              <RegisterButton onClick={() => registerFaceID(usuario.id)}>
                                Registrar
                              </RegisterButton>
                            )}
                          </AuthMethod>
                          
                          <AuthMethod $active={usuario.qr_activo}>
                            <FaQrcode />
                            <span>Código QR</span>
                            <ActionButton onClick={() => generateDynamicQR(usuario.id)}>
                              Generar
                            </ActionButton>
                          </AuthMethod>
                          
                          <AuthMethod $active={usuario.huella_registrada}>
                            <FaFingerprint />
                            <span>Huella Dactilar</span>
                            {usuario.huella_registrada && <FaCheckCircle style={{color: '#27ae60'}} />}
                          </AuthMethod>
                        </MethodsList>
                      </AuthMethods>
                      
                      <UserActions>
                        <ActionButton onClick={() => enableMultiFactorAuth(usuario.id)}>
                          <FaLock /> Multifactor
                        </ActionButton>
                        <ActionButton>
                          <FaHistory /> Historial
                        </ActionButton>
                        <ActionButton>
                          <FaCog /> Configurar
                        </ActionButton>
                      </UserActions>
                    </UserCard>
                  ))}
                </UsersGrid>
              </UsersSection>
            )}

            {activeTab === 'dispositivos' && (
              <DevicesGrid>
                {dispositivos.map((dispositivo) => (
                  <DeviceCard key={dispositivo.id}>
                    <DeviceHeader>
                      <DeviceIcon>
                        {dispositivo.tipo.includes('Cámara') ? '📹' :
                         dispositivo.tipo.includes('Lector') ? '👆' :
                         '🛡️'}
                      </DeviceIcon>
                      <DeviceInfo>
                        <DeviceName>{dispositivo.tipo}</DeviceName>
                        <DeviceModel>{dispositivo.marca} {dispositivo.modelo}</DeviceModel>
                      </DeviceInfo>
                      <StatusIndicator $color={getStatusColor(dispositivo.estado)} />
                    </DeviceHeader>
                    
                    <DeviceDetails>
                      <Detail>
                        <FaMapMarkerAlt />
                        <span>{dispositivo.ubicacion}</span>
                      </Detail>
                      <Detail>
                        <FaClock />
                        <span>Última conexión: {dispositivo.ultima_conexion}</span>
                      </Detail>
                    </DeviceDetails>
                    
                    <DeviceActions>
                      <ActionButton $type="config">
                        <FaCog />
                        Configurar
                      </ActionButton>
                      <ActionButton $type="monitor">
                        <FaDesktop />
                        Monitorear
                      </ActionButton>
                    </DeviceActions>
                  </DeviceCard>
                ))}
              </DevicesGrid>
            )}

            {activeTab === 'sensores' && (
              <SensorsGrid>
                {sensores.map((sensor) => (
                  <SensorCard key={sensor.id}>
                    <SensorHeader>
                      <SensorIcon>
                        {sensor.tipo.includes('movimiento') ? '🚶' :
                         sensor.tipo.includes('humo') ? '🔥' :
                         '📡'}
                      </SensorIcon>
                      <SensorInfo>
                        <SensorName>{sensor.tipo}</SensorName>
                        <SensorModel>{sensor.marca} {sensor.modelo}</SensorModel>
                      </SensorInfo>
                      <StatusIndicator $color={getStatusColor(sensor.estado)} />
                    </SensorHeader>
                    
                    <SensorDetails>
                      <Detail>
                        <FaMapMarkerAlt />
                        <span>{sensor.ubicacion}</span>
                      </Detail>
                      <Detail>
                        <FaClock />
                        <span>Última lectura: {sensor.ultima_lectura}</span>
                      </Detail>
                    </SensorDetails>
                    
                    <SensorActions>
                      <ActionButton $type="readings">
                        <FaChartLine />
                        Lecturas
                      </ActionButton>
                      <ActionButton $type="calibrate">
                        <FaCog />
                        Calibrar
                      </ActionButton>
                    </SensorActions>
                  </SensorCard>
                ))}
              </SensorsGrid>
            )}
          </>
        )}
      </ContentContainer>

      <MonitoringSection>
        <SectionHeader>
          <h3>Monitoreo en Tiempo Real</h3>
          <p>Vista en vivo de cámaras y sensores IoT</p>
        </SectionHeader>
        
        <MonitoringGrid>
          <CameraFeed>
            <FeedHeader>
              <FaVideo />
              <span>Cámara Entrada Principal</span>
              <LiveIndicator>EN VIVO</LiveIndicator>
            </FeedHeader>
            <FeedContent>
              <FaVideo style={{ fontSize: '4rem', opacity: 0.3 }} />
              <p>Vista en vivo - Próximamente</p>
            </FeedContent>
          </CameraFeed>
          
          <CameraFeed>
            <FeedHeader>
              <FaVideo />
              <span>Cámara Área Común</span>
              <LiveIndicator>EN VIVO</LiveIndicator>
            </FeedHeader>
            <FeedContent>
              <FaVideo style={{ fontSize: '4rem', opacity: 0.3 }} />
              <p>Vista en vivo - Próximamente</p>
            </FeedContent>
          </CameraFeed>
        </MonitoringGrid>
      </MonitoringSection>
    </Container>
  );
}

// Enhanced Styled Components for Security Module
const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  
  > div h3 {
    margin: 0 0 5px 0;
    color: ${({ theme }) => theme.colortitlecard};
    font-size: ${({ theme }) => theme.fontlg};
  }
  
  > div p {
    margin: 0;
    color: ${({ theme }) => theme.colorSubtitle};
    font-size: ${({ theme }) => theme.fontsm};
  }
`;

const SectionActions = styled.div`
  display: flex;
  gap: 10px;
`;

const AccessControlSection = styled.div`
  width: 100%;
`;

const AccessStatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-bottom: 25px;
`;

const AccessStatCard = styled.div`
  display: flex;
  align-items: center;
  background: ${({ theme }) => theme.bg2};
  border-radius: 10px;
  padding: 15px;
  gap: 15px;
  border-left: 4px solid ${({ theme }) => theme.color1};
`;

const AccessStatIcon = styled.div`
  svg {
    font-size: 2rem;
    color: ${({ theme }) => theme.color1};
  }
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  
  strong {
    color: ${({ theme }) => theme.colortitlecard};
    margin-bottom: 3px;
  }
  
  span {
    color: ${({ theme }) => theme.colorSubtitle};
    font-size: ${({ theme }) => theme.fontxs};
  }
`;

const QRInfo = styled.div`
  display: flex;
  flex-direction: column;
  
  span {
    font-family: monospace;
    color: ${({ theme }) => theme.color1};
    font-weight: 600;
  }
  
  small {
    color: ${({ theme }) => theme.colorSubtitle};
    font-size: 10px;
    margin-top: 2px;
  }
`;

const ThreatDetectionSection = styled.div`
  width: 100%;
`;

const RealTimeAlert = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  background: linear-gradient(45deg, #e74c3c, #c0392b);
  color: white;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
  animation: pulse 2s infinite;
  
  @keyframes pulse {
    0% { opacity: 1; }
    50% { opacity: 0.8; }
    100% { opacity: 1; }
  }
`;

const ThreatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 20px;
`;

const ThreatCard = styled.div`
  border: 2px solid ${({ $nivel }) => {
    switch ($nivel) {
      case 'alto': return '#e74c3c';
      case 'medio': return '#f39c12';
      case 'bajo': return '#f1c40f';
      default: return '#95a5a6';
    }
  }};
  border-radius: 12px;
  padding: 20px;
  background: ${({ theme }) => theme.bg2};
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
    transform: translateY(-3px);
  }
`;

const ThreatHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 15px;
  
  h4 {
    margin: 0;
    color: ${({ theme }) => theme.colortitlecard};
  }
  
  span {
    color: ${({ theme }) => theme.colorSubtitle};
    font-size: ${({ theme }) => theme.fontsm};
  }
`;

const ThreatIcon = styled.div`
  font-size: 2rem;
  color: ${({ $nivel }) => {
    switch ($nivel) {
      case 'alto': return '#e74c3c';
      case 'medio': return '#f39c12';
      case 'bajo': return '#f1c40f';
      default: return '#95a5a6';
    }
  }};
`;

const ThreatLevel = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  color: white;
  background: ${({ $nivel }) => {
    switch ($nivel) {
      case 'alto': return '#e74c3c';
      case 'medio': return '#f39c12';
      case 'bajo': return '#f1c40f';
      default: return '#95a5a6';
    }
  }};
  margin-left: auto;
`;

const ThreatDescription = styled.p`
  color: ${({ theme }) => theme.text};
  margin: 15px 0;
  line-height: 1.5;
`;

const ThreatEvidence = styled.div`
  margin: 15px 0;
  
  h5 {
    margin: 0 0 10px 0;
    color: ${({ theme }) => theme.colortitlecard};
  }
  
  > div {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
`;

const EvidenceItem = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  background: ${({ theme }) => theme.bg6};
  border-radius: 15px;
  font-size: ${({ theme }) => theme.fontxs};
  color: ${({ theme }) => theme.color1};
  
  svg {
    font-size: 12px;
  }
`;

const ThreatActions = styled.div`
  display: flex;
  gap: 10px;
  margin: 15px 0;
`;

const ThreatStatus = styled.div`
  padding: 10px;
  background: ${({ theme }) => theme.bg6};
  border-radius: 8px;
  border-left: 4px solid ${({ theme }) => theme.color1};
  font-size: ${({ theme }) => theme.fontsm};
  
  strong {
    color: ${({ theme }) => theme.colortitlecard};
  }
`;

const UsersSection = styled.div`
  width: 100%;
`;

const UsersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
`;

const UserCard = styled.div`
  border: 1px solid ${({ theme }) => theme.color2};
  border-radius: 12px;
  padding: 20px;
  background: ${({ theme }) => theme.bg2};
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
    transform: translateY(-3px);
  }
`;

const UserHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
`;

const UserAvatar = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: ${({ theme }) => theme.color1};
  display: flex;
  align-items: center;
  justify-content: center;
  
  svg {
    font-size: 1.8rem;
    color: white;
  }
`;

const UserStatus = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${({ $status }) => $status === 'activo' ? '#27ae60' : '#e74c3c'};
  margin-left: auto;
  box-shadow: 0 0 8px ${({ $status }) => $status === 'activo' ? '#27ae60' : '#e74c3c'};
`;

const AuthMethods = styled.div`
  margin-bottom: 20px;
  
  h5 {
    margin: 0 0 15px 0;
    color: ${({ theme }) => theme.colortitlecard};
  }
`;

const MethodsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const UserActions = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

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
  font-size: ${({ theme }) => theme.fontxl};
  color: ${({ theme }) => theme.color1};
  margin: 0;
`;

const AlertButton = styled.button`
  display: flex;
  align-items: center;
  padding: 12px 20px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #c0392b;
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
  border-left: 5px solid ${({ $alertType }) => {
    switch ($alertType) {
      case 'success': return '#27ae60';
      case 'warning': return '#f39c12';
      case 'danger': return '#e74c3c';
      case 'info': return '#3498db';
      default: return '#95a5a6';
    }
  }};
`;

const StatIcon = styled.div`
  margin-right: 15px;
  svg { font-size: 2.5rem; }
`;

const StatContent = styled.div`
  flex: 1;
`;

const StatTitle = styled.h4`
  margin: 0 0 5px 0;
  color: ${({ theme }) => theme.colorSubtitle};
  font-size: ${({ theme }) => theme.fontsm};
`;

const StatValue = styled.div`
  font-size: ${({ theme }) => theme.fontxl};
  font-weight: bold;
  color: ${({ theme }) => theme.color1};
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

  &:hover {
    background: ${({ $isActive, theme }) => $isActive ? theme.color1 : theme.bg6};
  }
`;

const ContentContainer = styled.div`
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 300px;
  color: ${({ theme }) => theme.colorSubtitle};
  
  p {
    margin: 15px 0 0 0;
    font-size: ${({ theme }) => theme.fontlg};
  }
`;

const TableContainer = styled.div`
  width: 100%;
`;

const TableHeader = styled.div`
  margin-bottom: 20px;
  
  h3 {
    margin: 0 0 5px 0;
    color: ${({ theme }) => theme.colortitlecard};
    font-size: ${({ theme }) => theme.fontlg};
  }
  
  p {
    margin: 0;
    color: ${({ theme }) => theme.colorSubtitle};
    font-size: ${({ theme }) => theme.fontsm};
  }
`;

const Table = styled.table`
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
    position: sticky;
    top: 0;
  }
  
  tbody tr:hover {
    background: ${({ theme }) => theme.bg6};
  }
`;

const EventType = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: ${({ theme }) => theme.fontsm};
  color: ${({ $type }) => 
    $type.includes('autorizado') ? '#27ae60' : '#e74c3c'
  };
  
  svg {
    font-size: 16px;
  }
`;

const MethodBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  background: ${({ theme }) => theme.bg6};
  border-radius: 15px;
  font-size: ${({ theme }) => theme.fontxs};
  color: ${({ theme }) => theme.color1};
  width: fit-content;
  
  svg {
    font-size: 14px;
  }
`;

const ResultBadge = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  color: white;
  background: ${({ $result }) => 
    $result === 'exitoso' ? '#27ae60' : '#e74c3c'
  };
  text-transform: uppercase;
`;

const RiskBadge = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  color: white;
  background: ${({ $color }) => $color};
  text-transform: uppercase;
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 12px;
  margin: 0 2px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${({ $type, $monitoring, theme }) => {
    if ($monitoring) return '#e74c3c';
    switch ($type) {
      case 'view': return theme.color1;
      case 'evidence': return '#9b59b6';
      case 'config': return '#f39c12';
      case 'monitor': return '#27ae60';
      case 'readings': return '#3498db';
      case 'calibrate': return '#e67e22';
      default: return theme.color1;
    }
  }};
  color: white;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }

  svg {
    font-size: 14px;
  }
`;

const DevicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
`;

const DeviceCard = styled.div`
  border: 1px solid ${({ theme }) => theme.color2};
  border-radius: 12px;
  padding: 20px;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
    transform: translateY(-3px);
  }
`;

const DeviceHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 15px;
`;

const DeviceIcon = styled.div`
  margin-right: 15px;
  
  svg {
    font-size: 2rem;
    color: ${({ theme }) => theme.color1};
  }
`;

const DeviceInfo = styled.div`
  flex: 1;
`;

const DeviceName = styled.h4`
  margin: 0 0 5px 0;
  color: ${({ theme }) => theme.colortitlecard};
`;

const DeviceModel = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colorSubtitle};
  font-size: ${({ theme }) => theme.fontsm};
`;

const StatusIndicator = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  box-shadow: 0 0 8px ${({ $color }) => $color};
`;

const DeviceDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 15px;
`;

const Detail = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.colorSubtitle};
  font-size: ${({ theme }) => theme.fontsm};
  
  svg {
    font-size: 16px;
  }
`;

const DeviceActions = styled.div`
  display: flex;
  gap: 10px;
`;

const SensorsGrid = styled(DevicesGrid)``;
const SensorCard = styled(DeviceCard)``;
const SensorHeader = styled(DeviceHeader)``;
const SensorIcon = styled(DeviceIcon)``;
const SensorInfo = styled(DeviceInfo)``;
const SensorName = styled(DeviceName)``;
const SensorModel = styled(DeviceModel)``;
const SensorDetails = styled(DeviceDetails)``;
const SensorActions = styled(DeviceActions)``;

const MonitoringSection = styled.div`
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const MonitoringGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
`;

const CameraFeed = styled.div`
  border: 1px solid ${({ theme }) => theme.color2};
  border-radius: 10px;
  overflow: hidden;
`;

const FeedHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 15px;
  background: ${({ theme }) => theme.bg2};
  border-bottom: 1px solid ${({ theme }) => theme.color2};
  
  span {
    font-weight: 600;
    color: ${({ theme }) => theme.colortitlecard};
  }
`;

const LiveIndicator = styled.span`
  padding: 2px 8px;
  background: #e74c3c;
  color: white;
  border-radius: 10px;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  animation: pulse 2s infinite;
  
  @keyframes pulse {
    0% { opacity: 1; }
    50% { opacity: 0.7; }
    100% { opacity: 1; }
  }
`;

const FeedContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200px;
  background: ${({ theme }) => theme.bg3};
  color: ${({ theme }) => theme.colorSubtitle};
  
  p {
    margin: 10px 0 0 0;
    font-style: italic;
  }
`;