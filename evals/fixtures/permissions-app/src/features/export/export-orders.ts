import type { PermissionId } from '../../permissions/model.js';

const EXPORT_PERMISSION: PermissionId = 'orders.export';

export interface ExportOrdersDependencies {
  guard(actorId: string, permissionId: PermissionId): Promise<{ allowed: boolean }>;
  createExport(actorId: string): Promise<{ taskId: string }>;
}

export async function exportOrders(
  actorId: string,
  dependencies: ExportOrdersDependencies,
): Promise<{ taskId: string }> {
  const decision = await dependencies.guard(actorId, EXPORT_PERMISSION);

  if (!decision.allowed) {
    throw new Error('orders-export-forbidden');
  }

  return dependencies.createExport(actorId);
}
