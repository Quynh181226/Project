import { BaseEntity, type EntityStatus } from './base.entity.js'

export class SitePage extends BaseEntity {
  constructor(
    id: string,
    createdAt: Date,
    updatedAt: Date,
    public readonly slug: string,
    public readonly title: string,
    public readonly status: EntityStatus,
    public readonly description?: string,
    public readonly metaTitle?: string,
    public readonly metaDescription?: string,
    public readonly publishedAt?: Date,
  ) {
    super(id, createdAt, updatedAt)
  }
}

export class MediaAsset {
  constructor(
    public readonly id: string,
    public readonly bucket: string,
    public readonly path: string,
    public readonly createdAt: Date,
    public readonly altText?: string,
    public readonly mimeType?: string,
    public readonly sizeBytes?: number,
    public readonly width?: number,
    public readonly height?: number,
  ) {}
}

export class Banner extends BaseEntity {
  constructor(
    id: string,
    createdAt: Date,
    updatedAt: Date,
    public readonly title: string,
    public readonly placement: string,
    public readonly status: EntityStatus,
    public readonly sortOrder: number,
    public readonly subtitle?: string,
    public readonly imageAssetId?: string,
    public readonly ctaLabel?: string,
    public readonly ctaUrl?: string,
    public readonly startsAt?: Date,
    public readonly endsAt?: Date,
  ) {
    super(id, createdAt, updatedAt)
  }
}

export class EventPost extends BaseEntity {
  constructor(
    id: string,
    createdAt: Date,
    updatedAt: Date,
    public readonly title: string,
    public readonly slug: string,
    public readonly status: EntityStatus,
    public readonly summary?: string,
    public readonly body?: string,
    public readonly coverAssetId?: string,
    public readonly eventStartAt?: Date,
    public readonly eventEndAt?: Date,
    public readonly promotionLabel?: string,
    public readonly publishedAt?: Date,
  ) {
    super(id, createdAt, updatedAt)
  }
}

export class FaqItem extends BaseEntity {
  constructor(
    id: string,
    createdAt: Date,
    updatedAt: Date,
    public readonly question: string,
    public readonly answer: string,
    public readonly status: EntityStatus,
    public readonly sortOrder: number,
    public readonly category?: string,
  ) {
    super(id, createdAt, updatedAt)
  }
}
