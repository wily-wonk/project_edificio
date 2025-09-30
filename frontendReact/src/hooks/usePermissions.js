import { useCallback } from 'react';
import { useAuthContext } from '../context/AuthContext.jsx';

/**
 * Custom hook para manejo de permisos y roles
 * @returns {Object} Funciones de verificación de permisos
 */
export const usePermissions = () => {
  const { user, hasRole, hasAnyRole, hasPermission, hasAnyPermission } = useAuthContext();

  /**
   * Verificar si el usuario puede acceder a un módulo específico
   * @param {String} module - Nombre del módulo
   * @returns {Boolean} Si puede acceder
   */
  const canAccessModule = useCallback((module) => {
    if (!user) return false;

    // Los administradores pueden acceder a todo
    if (hasAnyRole(['admin', 'super_admin'])) {
      return true;
    }

    // Verificar permisos específicos del módulo
    const modulePermissions = {
      'dashboard': ['view_dashboard'],
      'pagos': ['view_pagos', 'manage_pagos'],
      'reservas': ['view_reservas', 'manage_reservas'],
      'departamentos': ['view_departamentos', 'manage_departamentos'],
      'residentes': ['view_residentes', 'manage_residentes'],
      'empleados': ['view_empleados', 'manage_empleados'],
      'reportes': ['view_reportes', 'generate_reportes'],
      'configuracion': ['view_configuracion', 'manage_configuracion'],
      'auditoria': ['view_auditoria'],
      'notificaciones': ['view_notificaciones', 'send_notificaciones'],
      'servicios': ['view_servicios', 'manage_servicios'],
      'consumos': ['view_consumos', 'manage_consumos'],
      'seguridad': ['view_seguridad', 'manage_seguridad'],
      'finanzas': ['view_finanzas', 'manage_finanzas']
    };

    const requiredPermissions = modulePermissions[module] || [];
    return hasAnyPermission(requiredPermissions);
  }, [user, hasAnyRole, hasAnyPermission]);

  /**
   * Verificar si el usuario puede realizar una acción específica
   * @param {String} action - Acción a verificar (create, read, update, delete)
   * @param {String} resource - Recurso sobre el que actuar
   * @returns {Boolean} Si puede realizar la acción
   */
  const canPerformAction = useCallback((action, resource) => {
    if (!user) return false;

    // Los administradores pueden hacer todo
    if (hasAnyRole(['admin', 'super_admin'])) {
      return true;
    }

    // Mapeo de acciones a permisos
    const actionPermissions = {
      'create': [`create_${resource}`, `manage_${resource}`],
      'read': [`view_${resource}`, `read_${resource}`, `manage_${resource}`],
      'update': [`update_${resource}`, `edit_${resource}`, `manage_${resource}`],
      'delete': [`delete_${resource}`, `remove_${resource}`, `manage_${resource}`],
      'export': [`export_${resource}`, `download_${resource}`, `manage_${resource}`],
      'import': [`import_${resource}`, `upload_${resource}`, `manage_${resource}`]
    };

    const requiredPermissions = actionPermissions[action] || [];
    return hasAnyPermission(requiredPermissions);
  }, [user, hasAnyRole, hasAnyPermission]);

  /**
   * Verificar si el usuario puede ver datos financieros
   * @returns {Boolean} Si puede ver datos financieros
   */
  const canViewFinancialData = useCallback(() => {
    return hasAnyRole(['admin', 'super_admin', 'contador', 'tesorero']) ||
           hasAnyPermission(['view_financial_data', 'manage_finances']);
  }, [hasAnyRole, hasAnyPermission]);

  /**
   * Verificar si el usuario puede gestionar otros usuarios
   * @returns {Boolean} Si puede gestionar usuarios
   */
  const canManageUsers = useCallback(() => {
    return hasAnyRole(['admin', 'super_admin']) ||
           hasAnyPermission(['manage_users', 'manage_empleados', 'manage_residentes']);
  }, [hasAnyRole, hasAnyPermission]);

  /**
   * Verificar si el usuario puede acceder a configuración del sistema
   * @returns {Boolean} Si puede acceder a configuración
   */
  const canAccessSystemConfig = useCallback(() => {
    return hasAnyRole(['admin', 'super_admin']) ||
           hasPermission('manage_system_config');
  }, [hasAnyRole, hasPermission]);

  /**
   * Verificar si el usuario puede ver datos de otros departamentos
   * @param {Number} departamentoId - ID del departamento a verificar
   * @returns {Boolean} Si puede ver datos del departamento
   */
  const canViewDepartment = useCallback((departamentoId) => {
    if (!user) return false;

    // Los administradores y empleados pueden ver todos los departamentos
    if (hasAnyRole(['admin', 'super_admin', 'empleado'])) {
      return true;
    }

    // Los residentes solo pueden ver su propio departamento
    if (hasRole('residente')) {
      return user.departamento_id === departamentoId;
    }

    return false;
  }, [user, hasAnyRole, hasRole]);

  /**
   * Verificar si el usuario puede crear reservas
   * @returns {Boolean} Si puede crear reservas
   */
  const canCreateReservations = useCallback(() => {
    return hasAnyRole(['residente', 'empleado', 'admin', 'super_admin']) ||
           hasAnyPermission(['create_reservas', 'manage_reservas']);
  }, [hasAnyRole, hasAnyPermission]);

  /**
   * Verificar si el usuario puede cancelar reservas de otros
   * @returns {Boolean} Si puede cancelar reservas de otros
   */
  const canCancelOthersReservations = useCallback(() => {
    return hasAnyRole(['empleado', 'admin', 'super_admin']) ||
           hasPermission('cancel_any_reservation');
  }, [hasAnyRole, hasPermission]);

  /**
   * Verificar si el usuario puede ver reportes
   * @returns {Boolean} Si puede ver reportes
   */
  const canViewReports = useCallback(() => {
    return hasAnyRole(['admin', 'super_admin', 'empleado']) ||
           hasAnyPermission(['view_reportes', 'generate_reportes']);
  }, [hasAnyRole, hasAnyPermission]);

  /**
   * Verificar si el usuario puede enviar notificaciones
   * @returns {Boolean} Si puede enviar notificaciones
   */
  const canSendNotifications = useCallback(() => {
    return hasAnyRole(['empleado', 'admin', 'super_admin']) ||
           hasPermission('send_notificaciones');
  }, [hasAnyRole, hasPermission]);

  /**
   * Obtener lista de módulos accesibles para el usuario
   * @returns {Array} Lista de módulos accesibles
   */
  const getAccessibleModules = useCallback(() => {
    const allModules = [
      'dashboard',
      'pagos',
      'reservas',
      'departamentos',
      'residentes',
      'empleados',
      'reportes',
      'configuracion',
      'auditoria',
      'notificaciones',
      'servicios',
      'consumos',
      'seguridad',
      'finanzas'
    ];

    return allModules.filter(module => canAccessModule(module));
  }, [canAccessModule]);

  return {
    // Verificaciones generales
    canAccessModule,
    canPerformAction,
    canViewFinancialData,
    canManageUsers,
    canAccessSystemConfig,
    
    // Verificaciones específicas
    canViewDepartment,
    canCreateReservations,
    canCancelOthersReservations,
    canViewReports,
    canSendNotifications,
    
    // Utilidades
    getAccessibleModules,
    
    // Re-exportar funciones básicas del contexto
    hasRole,
    hasAnyRole,
    hasPermission,
    hasAnyPermission,
  };
};

export default usePermissions;