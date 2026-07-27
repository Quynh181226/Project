import { BaseEntity } from './base.entity.js'

export type LeadStatus = 'new' | 'assigned' | 'contacted' | 'quoted' | 'won' | 'lost' | 'pending'

export class ContactLead extends BaseEntity {
  constructor(
    id: string,
    createdAt: Date,
    updatedAt: Date,
    public readonly fullName: string,
    public readonly requestType: string,
    public readonly message: string,
    public readonly status: LeadStatus,
    public readonly email?: string,
    public readonly phone?: string,
    public readonly sourceUrl?: string,
    public readonly campaignSource?: string,
    public readonly assignedTo?: string,
  ) {
    super(id, createdAt, updatedAt)
  }
}

export class B2BQuoteRequest extends BaseEntity {
  constructor(
    id: string,
    createdAt: Date,
    updatedAt: Date,
    public readonly organizationName: string,
    public readonly contactName: string,
    public readonly phone: string,
    public readonly requestType: string,
    public readonly fnbRequired: boolean,
    public readonly status: LeadStatus,
    public readonly email?: string,
    public readonly expectedDate?: Date,
    public readonly guestCount?: number,
    public readonly message?: string,
    public readonly assignedTo?: string,
  ) {
    super(id, createdAt, updatedAt)
  }
}
