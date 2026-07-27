import { z } from 'zod'

const optionalText = z.union([z.literal(''), z.string().trim().min(1)]).optional()
const leadStatus = z.enum(['new', 'assigned', 'contacted', 'quoted', 'won', 'lost', 'pending'])
const applicationStatus = z.enum(['new', 'reviewing', 'shortlisted', 'interviewing', 'accepted', 'rejected'])

export const adminExperienceSchema = z.object({
  categoryId: optionalText,
  name: z.string().trim().min(2).max(160),
  slug: z.string().trim().min(2).max(120),
  summary: optionalText,
  description: optionalText,
  ageRange: optionalText,
  locationLabel: optionalText,
  durationMinutes: z.coerce.number().int().min(0).optional(),
  isFeatured: z.coerce.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).default(0),
  status: z.enum(['draft', 'published', 'archived']).default('published'),
  sampleImageUrl: optionalText,
  coverAssetId: optionalText,
})

export const adminTicketSchema = z.object({
  name: z.string().trim().min(2).max(160),
  description: optionalText,
  priceAmount: z.coerce.number().min(0),
  currency: z.string().trim().min(3).max(8).default('VND'),
  conditions: optionalText,
  bookingUrl: optionalText,
  sortOrder: z.coerce.number().int().min(0).default(0),
  status: z.enum(['draft', 'published', 'archived']).default('published'),
})

export const adminRedirectLinkSchema = z.object({
  key: z.string().trim().min(2).max(80),
  label: z.string().trim().min(2).max(160),
  targetUrl: z.string().trim().url().max(2000),
  description: optionalText,
  isActive: z.coerce.boolean().default(true),
})

export const adminBannerSchema = z.object({
  title: z.string().trim().min(2).max(180),
  subtitle: optionalText,
  ctaLabel: optionalText,
  ctaUrl: optionalText,
  placement: z.string().trim().min(2).max(80).default('home_hero'),
  sortOrder: z.coerce.number().int().min(0).default(0),
  startsAt: optionalText,
  endsAt: optionalText,
  status: z.enum(['draft', 'published', 'archived']).default('published'),
  sampleImageUrl: optionalText,
  imageAssetId: optionalText,
})

export const adminMediaAssetSchema = z.object({
  bucket: z.string().trim().min(2).max(80).default('public'),
  path: z.string().trim().min(2).max(500),
  altText: optionalText,
  mimeType: optionalText,
  sizeBytes: z.coerce.number().int().min(0).optional(),
  width: z.coerce.number().int().min(0).optional(),
  height: z.coerce.number().int().min(0).optional(),
})

export const adminEventSchema = z.object({
  title: z.string().trim().min(2).max(180),
  slug: z.string().trim().min(2).max(140),
  summary: optionalText,
  body: optionalText,
  eventStartAt: optionalText,
  eventEndAt: optionalText,
  promotionLabel: optionalText,
  sampleImageUrl: optionalText,
  coverAssetId: optionalText,
  status: z.enum(['draft', 'published', 'archived']).default('published'),
  publishedAt: optionalText,
})

export const adminFaqSchema = z.object({
  question: z.string().trim().min(2).max(240),
  answer: z.string().trim().min(2).max(2000),
  category: optionalText,
  sortOrder: z.coerce.number().int().min(0).default(0),
  status: z.enum(['draft', 'published', 'archived']).default('published'),
})

export const adminLeadStatusSchema = z.object({
  status: leadStatus,
})

export const adminLeadReplySchema = z.object({
  message: z.string().trim().min(1).max(5000),
})

export const adminJobPostSchema = z.object({
  title: z.string().trim().min(2).max(180),
  slug: z.string().trim().min(2).max(140),
  department: optionalText,
  location: optionalText,
  employmentType: optionalText,
  description: optionalText,
  requirements: optionalText,
  benefits: optionalText,
  status: z.enum(['draft', 'published', 'archived']).default('published'),
  publishedAt: optionalText,
})

export const adminApplicationStatusSchema = z.object({
  status: applicationStatus,
})
