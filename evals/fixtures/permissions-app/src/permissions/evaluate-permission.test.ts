import { describe, expect, it } from 'vitest';
import { evaluatePermission } from './evaluate-permission.js';
import type { PermissionContext, Role } from './model.js';

const exportRole: Role = {
  id: 'export-operator',
  permissionIds: ['orders.read', 'orders.export'],
};

const context: PermissionContext = {
  rolesById: new Map([[exportRole.id, exportRole]]),
};

describe('evaluatePermission', () => {
  it('allows owners without role assignments', () => {
    expect(
      evaluatePermission({ id: 'owner-1', kind: 'owner' }, 'settings.manage', context),
    ).toEqual({ allowed: true, reason: 'owner' });
  });

  it('combines role grants for staff', () => {
    expect(
      evaluatePermission(
        {
          id: 'staff-1',
          kind: 'staff',
          roleIds: ['export-operator'],
          deniedPermissionIds: [],
        },
        'orders.export',
        context,
      ),
    ).toEqual({ allowed: true, reason: 'role-grant' });
  });

  it('lets an explicit user deny override a role grant', () => {
    expect(
      evaluatePermission(
        {
          id: 'staff-1',
          kind: 'staff',
          roleIds: ['export-operator'],
          deniedPermissionIds: ['orders.export'],
        },
        'orders.export',
        context,
      ),
    ).toEqual({ allowed: false, reason: 'explicit-deny' });
  });
});
