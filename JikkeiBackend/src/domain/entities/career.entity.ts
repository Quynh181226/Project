import { BaseEntity, type EntityStatus } from './base.entity.js'

export class JobPost extends BaseEntity {
  constructor(
    id: string,
    createdAt: Date,
    updatedAt: Date,
    public readonly title: string,
    public readonly slug: string,
    public readonly status: EntityStatus,
    public readonly department?: string,
    public readonly location?: string,
    public readonly employmentType?: string,
    public readonly description?: string,
    public readonly requirements?: string,
    public readonly benefits?: string,
    public readonly publishedAt?: Date,
  ) {
    super(id, createdAt, updatedAt)
  }
}

export class JobApplication extends BaseEntity {
  constructor(
    id: string,
    createdAt: Date,
    updatedAt: Date,
    public readonly fullName: string,
    public readonly email: string,
    public readonly status: string,
    public readonly jobPostId?: string,
    public readonly phone?: string,
    public readonly cvAssetId?: string,
    public readonly coverNote?: string,
  ) {
    super(id, createdAt, updatedAt)
  }
}
