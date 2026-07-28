import type {
  Actor,
  PermissionContext,
  PermissionDecision,
  PermissionId,
} from './model.js';

export function evaluatePermission(
  actor: Actor,
  permissionId: PermissionId,
  context: PermissionContext,
): PermissionDecision {
  if (actor.kind === 'owner') {
    return { allowed: true, reason: 'owner' };
  }

  if (actor.deniedPermissionIds.includes(permissionId)) {
    return { allowed: false, reason: 'explicit-deny' };
  }

  const granted = actor.roleIds.some((roleId) =>
    context.rolesById.get(roleId)?.permissionIds.includes(permissionId),
  );

  return granted
    ? { allowed: true, reason: 'role-grant' }
    : { allowed: false, reason: 'missing-role-grant' };
}
