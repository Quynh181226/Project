import { BaseEntity, type EntityStatus } from './base.entity.js'

export class TicketProduct extends BaseEntity {
  constructor(
    id: string,
    createdAt: Date,
    updatedAt: Date,
    public readonly name: string,
    public readonly priceAmount: number,
    public readonly currency: string,
    public readonly status: EntityStatus,
    public readonly sortOrder: number,
    public readonly description?: string,
    public readonly conditions?: string,
    public readonly bookingUrl?: string,
  ) {
    super(id, createdAt, updatedAt)
  }
}

export class RedirectLink extends BaseEntity {
  constructor(
    id: string,
    createdAt: Date,
    updatedAt: Date,
    public readonly key: string,
    public readonly label: string,
    public readonly targetUrl: string,
    public readonly isActive: boolean,
    public readonly description?: string,
  ) {
    super(id, createdAt, updatedAt)
  }
}
