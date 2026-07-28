export type PermissionId =
  | 'orders.read'
  | 'orders.export'
  | 'settings.manage';

export interface Role {
  id: string;
  permissionIds: PermissionId[];
}

export type Actor =
  | {
      id: string;
      kind: 'owner';
    }
  | {
      id: string;
      kind: 'staff';
      roleIds: string[];
      deniedPermissionIds: PermissionId[];
    };

export interface PermissionContext {
  rolesById: ReadonlyMap<string, Role>;
}

export type PermissionDecision =
  | { allowed: true; reason: 'owner' | 'role-grant' }
  | {
      allowed: false;
      reason: 'explicit-deny' | 'missing-role-grant' | 'permission-service-unavailable';
    };
