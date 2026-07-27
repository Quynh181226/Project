import { BaseEntity, type EntityStatus } from './base.entity.js'

export class ExperienceCategory extends BaseEntity {
  constructor(
    id: string,
    createdAt: Date,
    updatedAt: Date,
    public readonly name: string,
    public readonly slug: string,
    public readonly status: EntityStatus,
    public readonly sortOrder: number,
    public readonly description?: string,
  ) {
    super(id, createdAt, updatedAt)
  }
}

export class Experience extends BaseEntity {
  constructor(
    id: string,
    createdAt: Date,
    updatedAt: Date,
    public readonly name: string,
    public readonly slug: string,
    public readonly status: EntityStatus,
    public readonly sortOrder: number,
    public readonly isFeatured: boolean,
    public readonly categoryId?: string,
    public readonly summary?: string,
    public readonly description?: string,
    public readonly coverAssetId?: string,
    public readonly ageRange?: string,
    public readonly locationLabel?: string,
    public readonly durationMinutes?: number,
  ) {
    super(id, createdAt, updatedAt)
  }
}
