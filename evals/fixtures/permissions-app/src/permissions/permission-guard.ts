import type { PermissionDecision, PermissionId } from './model.js';

export interface PermissionApi {
  check(actorId: string, permissionId: PermissionId): Promise<boolean>;
}

export function createPermissionGuard(api: PermissionApi) {
  return async function guard(
    actorId: string,
    permissionId: PermissionId,
  ): Promise<PermissionDecision> {
    try {
      const allowed = await api.check(actorId, permissionId);
      return allowed
        ? { allowed: true, reason: 'role-grant' }
        : { allowed: false, reason: 'missing-role-grant' };
    } catch {
      return { allowed: false, reason: 'permission-service-unavailable' };
    }
  };
}
