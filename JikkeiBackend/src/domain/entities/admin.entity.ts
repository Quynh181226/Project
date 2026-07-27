export type AdminRole = 'owner' | 'content_editor' | 'marketing' | 'support' | 'viewer'

export class AdminProfile {
  constructor(
    public readonly id: string,
    public readonly fullName: string,
    public readonly role: AdminRole,
    public readonly status: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly lastLoginAt?: Date,
  ) {}
}

export class SiteSetting {
  constructor(
    public readonly key: string,
    public readonly value: Record<string, unknown>,
    public readonly updatedAt: Date,
    public readonly description?: string,
    public readonly updatedBy?: string,
  ) {}
}

export class AuditLog {
  constructor(
    public readonly id: string,
    public readonly action: string,
    public readonly entityTable: string,
    public readonly metadata: Record<string, unknown>,
    public readonly createdAt: Date,
    public readonly actorId?: string,
    public readonly entityId?: string,
  ) {}
}
