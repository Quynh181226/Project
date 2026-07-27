import { Router } from 'express'
import multer from 'multer'
import nodemailer from 'nodemailer'
import { env } from '../config/env.js'
import { createSupabaseServerClient } from '../config/supabase.js'
import {
  fallbackEventPosts,
  fallbackExperienceCategories,
  fallbackExperiences,
  fallbackFaqItems,
  fallbackJobPosts,
  fallbackTicketProducts,
} from '../data/public.data.js'
import { requireAdmin, requireAdminCsrf } from '../middleware/admin-auth.middleware.js'
import { deleteExperienceImage, uploadExperienceImage } from '../services/cloudinary.service.js'
import {
  adminEventSchema,
  adminExperienceSchema,
  adminFaqSchema,
  adminApplicationStatusSchema,
  adminBannerSchema,
  adminJobPostSchema,
  adminLeadReplySchema,
  adminLeadStatusSchema,
  adminMediaAssetSchema,
  adminRedirectLinkSchema,
  adminTicketSchema,
} from '../validation/admin.schemas.js'

export const adminContentRouter = Router()

const supabase = createSupabaseServerClient()
const MAX_EXPERIENCE_IMAGES = 5
const imageUpload = multer({
  storage: multer.memoryStorage(),
  limits: { files: MAX_EXPERIENCE_IMAGES, fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, callback) => {
    callback(null, ['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype))
  },
})

function cleanOptional(value: unknown) {
  return value === '' ? null : value
}

function parsePage(value: unknown) {
  const page = Number.parseInt(String(value ?? ''), 10)
  return Number.isFinite(page) && page > 0 ? page : 1
}

function parsePageSize(value: unknown) {
  const pageSize = Number.parseInt(String(value ?? ''), 10)
  return Number.isFinite(pageSize) ? Math.min(Math.max(pageSize, 1), 50) : 10
}

function pagination(page: number, pageSize: number, total: number) {
  return {
    page,
    pageSize,
    total,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  }
}

async function sendLeadReplyEmail(to: string, message: string) {
  if (!env.GMAIL_USER || !env.GMAIL_APP_PASSWORD) {
    return { ok: false, message: 'Email service chua duoc cau hinh.' }
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: env.GMAIL_USER,
      pass: env.GMAIL_APP_PASSWORD,
    },
  })

  await transporter.sendMail({
    from: `Jikkei Park <${env.GMAIL_USER}>`,
    to,
    subject: 'Phan hoi tu Jikkei Park',
    text: `Xin chao,\n\n${message}\n\nTran trong,\nJikkei Park`,
  })

  return { ok: true }
}

async function countRows(table: string, status?: string) {
  if (!supabase) {
    return 0
  }

  const query = supabase.from(table).select('id', { count: 'exact', head: true })
  const { count, error } = status ? await query.eq('status', status) : await query

  if (error) {
    throw error
  }

  return count ?? 0
}

adminContentRouter.use(requireAdmin)
adminContentRouter.use(requireAdminCsrf)

adminContentRouter.get('/summary', async (_req, res) => {
  if (!supabase) {
    return res.json({
      ok: true,
      mode: 'development',
      data: {
        content: {
          experiences: fallbackExperiences.length,
          tickets: fallbackTicketProducts.length,
          events: fallbackEventPosts.length,
          faqs: fallbackFaqItems.length,
          jobs: fallbackJobPosts.length,
          media: 0,
          banners: 1,
          redirects: 1,
        },
        leads: {
          contacts: 0,
          contactNew: 0,
          b2b: 0,
          b2bNew: 0,
        },
        applications: {
          total: 0,
          new: 0,
        },
      },
    })
  }

  try {
    const [
      experiences,
      tickets,
      events,
      faqs,
      jobs,
      media,
      banners,
      redirects,
      contacts,
      contactNew,
      b2b,
      b2bNew,
      applications,
      applicationNew,
    ] = await Promise.all([
      countRows('experiences'),
      countRows('ticket_products'),
      countRows('event_posts'),
      countRows('faq_items'),
      countRows('job_posts'),
      countRows('media_assets'),
      countRows('banners'),
      countRows('redirect_links'),
      countRows('contact_leads'),
      countRows('contact_leads', 'new'),
      countRows('b2b_quote_requests'),
      countRows('b2b_quote_requests', 'new'),
      countRows('job_applications'),
      countRows('job_applications', 'new'),
    ])

    return res.json({
      ok: true,
      mode: 'live',
      data: {
        content: {
          experiences,
          tickets,
          events,
          faqs,
          jobs,
          media,
          banners,
          redirects,
        },
        leads: {
          contacts,
          contactNew,
          b2b,
          b2bNew,
        },
        applications: {
          total: applications,
          new: applicationNew,
        },
      },
    })
  } catch {
    return res.status(500).json({ ok: false, message: 'Khong doc duoc thong ke admin.' })
  }
})

adminContentRouter.get('/media-assets', async (_req, res) => {
  if (!supabase) {
    return res.json({ ok: true, mode: 'development', data: [] })
  }

  const { data, error } = await supabase
    .from('media_assets')
    .select('id,bucket,path,alt_text,mime_type,size_bytes,width,height,created_at')
    .order('created_at', { ascending: false })

  if (error) {
    return res.status(500).json({ ok: false, message: 'Khong doc duoc media assets.' })
  }

  return res.json({ ok: true, mode: 'live', data: data ?? [] })
})

adminContentRouter.post('/media-assets', async (req, res) => {
  const parsed = adminMediaAssetSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  const payload = {
    bucket: parsed.data.bucket,
    path: parsed.data.path,
    alt_text: cleanOptional(parsed.data.altText),
    mime_type: cleanOptional(parsed.data.mimeType),
    size_bytes: parsed.data.sizeBytes ?? null,
    width: parsed.data.width ?? null,
    height: parsed.data.height ?? null,
  }

  if (!supabase) {
    return res.status(202).json({ ok: true, mode: 'development', data: payload })
  }

  const { data, error } = await supabase.from('media_assets').insert(payload).select('id').single()

  if (error) {
    return res.status(500).json({ ok: false, message: 'Khong tao duoc media asset.' })
  }

  return res.status(201).json({ ok: true, id: data.id })
})

adminContentRouter.put('/media-assets/:id', async (req, res) => {
  const parsed = adminMediaAssetSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  const payload = {
    bucket: parsed.data.bucket,
    path: parsed.data.path,
    alt_text: cleanOptional(parsed.data.altText),
    mime_type: cleanOptional(parsed.data.mimeType),
    size_bytes: parsed.data.sizeBytes ?? null,
    width: parsed.data.width ?? null,
    height: parsed.data.height ?? null,
  }

  if (!supabase) {
    return res.json({ ok: true, mode: 'development', data: { id: req.params.id, ...payload } })
  }

  const { error } = await supabase.from('media_assets').update(payload).eq('id', req.params.id)

  if (error) {
    return res.status(500).json({ ok: false, message: 'Khong cap nhat duoc media asset.' })
  }

  return res.json({ ok: true })
})

adminContentRouter.get('/experiences', async (_req, res) => {
  if (!supabase) {
    return res.json({
      ok: true,
      mode: 'development',
      data: {
        categories: fallbackExperienceCategories,
        experiences: fallbackExperiences,
      },
    })
  }

  const [categoriesResult, experiencesResult] = await Promise.all([
    supabase
      .from('experience_categories')
      .select('id,name,slug,description,sort_order,status')
      .order('sort_order', { ascending: true }),
    supabase
      .from('experiences')
      .select('id,category_id,name,slug,summary,description,cover_asset_id,age_range,location_label,duration_minutes,is_featured,sort_order,status,sample_image_url,category:experience_categories(slug),images:experience_images(id,secure_url,width,height,format,sort_order,created_at)')
      .order('sort_order', { ascending: true }),
  ])

  if (categoriesResult.error || experiencesResult.error) {
    return res.status(500).json({ ok: false, message: 'Không đọc được dữ liệu trải nghiệm.' })
  }

  const experiences = (experiencesResult.data ?? []).map((experience) => ({
    ...experience,
    images: [...(experience.images ?? [])].sort((left, right) => left.sort_order - right.sort_order),
  }))

  return res.json({
    ok: true,
    mode: 'live',
    data: {
      categories: categoriesResult.data ?? [],
      experiences,
    },
  })
})

adminContentRouter.post('/experiences', async (req, res) => {
  const parsed = adminExperienceSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  const payload = {
    category_id: cleanOptional(parsed.data.categoryId),
    name: parsed.data.name,
    slug: parsed.data.slug,
    summary: cleanOptional(parsed.data.summary),
    description: cleanOptional(parsed.data.description),
    age_range: cleanOptional(parsed.data.ageRange),
    location_label: cleanOptional(parsed.data.locationLabel),
    duration_minutes: parsed.data.durationMinutes ?? null,
    is_featured: parsed.data.isFeatured,
    sort_order: parsed.data.sortOrder,
    status: parsed.data.status,
    ...(parsed.data.sampleImageUrl !== undefined ? { sample_image_url: cleanOptional(parsed.data.sampleImageUrl) } : {}),
    cover_asset_id: cleanOptional(parsed.data.coverAssetId),
  }

  if (!supabase) {
    return res.status(202).json({ ok: true, mode: 'development', data: payload })
  }

  const { data, error } = await supabase.from('experiences').insert(payload).select('id').single()

  if (error) {
    return res.status(500).json({ ok: false, message: 'Không tạo được trải nghiệm.' })
  }

  return res.status(201).json({ ok: true, id: data.id })
})

adminContentRouter.put('/experiences/:id', async (req, res) => {
  const parsed = adminExperienceSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  const payload = {
    category_id: cleanOptional(parsed.data.categoryId),
    name: parsed.data.name,
    slug: parsed.data.slug,
    summary: cleanOptional(parsed.data.summary),
    description: cleanOptional(parsed.data.description),
    age_range: cleanOptional(parsed.data.ageRange),
    location_label: cleanOptional(parsed.data.locationLabel),
    duration_minutes: parsed.data.durationMinutes ?? null,
    is_featured: parsed.data.isFeatured,
    sort_order: parsed.data.sortOrder,
    status: parsed.data.status,
    ...(parsed.data.sampleImageUrl !== undefined ? { sample_image_url: cleanOptional(parsed.data.sampleImageUrl) } : {}),
    cover_asset_id: cleanOptional(parsed.data.coverAssetId),
  }

  if (!supabase) {
    return res.json({ ok: true, mode: 'development', data: { id: req.params.id, ...payload } })
  }

  const { error } = await supabase.from('experiences').update(payload).eq('id', req.params.id)

  if (error) {
    return res.status(500).json({ ok: false, message: 'Không cập nhật được trải nghiệm.' })
  }

  return res.json({ ok: true })
})

adminContentRouter.post('/experiences/:id/images', imageUpload.array('images', MAX_EXPERIENCE_IMAGES), async (req, res) => {
  const experienceId = typeof req.params.id === 'string' ? req.params.id : ''
  const files = req.files as Express.Multer.File[] | undefined

  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(experienceId)) {
    return res.status(400).json({ ok: false, message: 'ID trải nghiệm không hợp lệ.' })
  }
  if (!files?.length) {
    return res.status(400).json({ ok: false, message: 'Chọn ít nhất một ảnh JPG, PNG hoặc WEBP.' })
  }
  if (files.some((file) => !['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype))) {
    return res.status(400).json({ ok: false, message: 'Chỉ hỗ trợ ảnh JPG, PNG hoặc WEBP.' })
  }
  if (!supabase) {
    return res.status(503).json({ ok: false, message: 'Cần cấu hình Supabase để lưu ảnh trải nghiệm.' })
  }

  const [{ data: experience, error: experienceError }, { count, error: countError }] = await Promise.all([
    supabase.from('experiences').select('id').eq('id', experienceId).maybeSingle(),
    supabase.from('experience_images').select('id', { count: 'exact', head: true }).eq('experience_id', experienceId),
  ])

  if (experienceError || !experience || countError) {
    return res.status(404).json({ ok: false, message: 'Không tìm thấy trải nghiệm.' })
  }
  if ((count ?? 0) + files.length > MAX_EXPERIENCE_IMAGES) {
    return res.status(400).json({ ok: false, message: `Mỗi trải nghiệm chỉ có tối đa ${MAX_EXPERIENCE_IMAGES} ảnh.` })
  }

  const uploaded = [] as Awaited<ReturnType<typeof uploadExperienceImage>>[]
  try {
    for (const file of files) {
      uploaded.push(await uploadExperienceImage(file.buffer, file.originalname))
    }

    const payload = uploaded.map((image, index) => ({
      experience_id: experienceId,
      cloudinary_public_id: image.publicId,
      secure_url: image.secureUrl,
      width: image.width,
      height: image.height,
      bytes: image.bytes,
      format: image.format,
      sort_order: (count ?? 0) + index,
    }))
    const { data, error } = await supabase
      .from('experience_images')
      .insert(payload)
      .select('id,secure_url,width,height,format,sort_order,created_at')

    if (error) {
      throw error
    }
    return res.status(201).json({ ok: true, data: data ?? [] })
  } catch {
    await Promise.allSettled(uploaded.map((image) => deleteExperienceImage(image.publicId)))
    return res.status(502).json({ ok: false, message: 'Không tải được ảnh lên Cloudinary.' })
  }
})

adminContentRouter.delete('/experiences/:experienceId/images/:imageId', async (req, res) => {
  if (!supabase) {
    return res.status(503).json({ ok: false, message: 'Cần cấu hình Supabase để xóa ảnh trải nghiệm.' })
  }

  const { data: image, error } = await supabase
    .from('experience_images')
    .select('id,cloudinary_public_id')
    .eq('id', req.params.imageId)
    .eq('experience_id', req.params.experienceId)
    .maybeSingle()

  if (error || !image) {
    return res.status(404).json({ ok: false, message: 'Không tìm thấy ảnh trải nghiệm.' })
  }

  try {
    await deleteExperienceImage(image.cloudinary_public_id)
    const { error: deleteError } = await supabase.from('experience_images').delete().eq('id', image.id)
    if (deleteError) {
      return res.status(500).json({ ok: false, message: 'Không xóa được metadata ảnh.' })
    }
    return res.json({ ok: true })
  } catch {
    return res.status(502).json({ ok: false, message: 'Không xóa được ảnh trên Cloudinary.' })
  }
})

adminContentRouter.get('/tickets', async (_req, res) => {
  if (!supabase) {
    return res.json({ ok: true, mode: 'development', data: fallbackTicketProducts })
  }

  const { data, error } = await supabase
    .from('ticket_products')
    .select('id,name,description,price_amount,currency,conditions,booking_url,sort_order,status')
    .order('sort_order', { ascending: true })

  if (error) {
    return res.status(500).json({ ok: false, message: 'Không đọc được dữ liệu vé.' })
  }

  return res.json({ ok: true, mode: 'live', data: data ?? [] })
})

adminContentRouter.post('/tickets', async (req, res) => {
  const parsed = adminTicketSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  const payload = {
    name: parsed.data.name,
    description: cleanOptional(parsed.data.description),
    price_amount: parsed.data.priceAmount,
    currency: parsed.data.currency,
    conditions: cleanOptional(parsed.data.conditions),
    booking_url: cleanOptional(parsed.data.bookingUrl),
    sort_order: parsed.data.sortOrder,
    status: parsed.data.status,
  }

  if (!supabase) {
    return res.status(202).json({ ok: true, mode: 'development', data: payload })
  }

  const { data, error } = await supabase.from('ticket_products').insert(payload).select('id').single()

  if (error) {
    return res.status(500).json({ ok: false, message: 'Không tạo được vé.' })
  }

  return res.status(201).json({ ok: true, id: data.id })
})

adminContentRouter.put('/tickets/:id', async (req, res) => {
  const parsed = adminTicketSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  const payload = {
    name: parsed.data.name,
    description: cleanOptional(parsed.data.description),
    price_amount: parsed.data.priceAmount,
    currency: parsed.data.currency,
    conditions: cleanOptional(parsed.data.conditions),
    booking_url: cleanOptional(parsed.data.bookingUrl),
    sort_order: parsed.data.sortOrder,
    status: parsed.data.status,
  }

  if (!supabase) {
    return res.json({ ok: true, mode: 'development', data: { id: req.params.id, ...payload } })
  }

  const { error } = await supabase.from('ticket_products').update(payload).eq('id', req.params.id)

  if (error) {
    return res.status(500).json({ ok: false, message: 'Không cập nhật được vé.' })
  }

  return res.json({ ok: true })
})

adminContentRouter.get('/redirect-links', async (_req, res) => {
  if (!supabase) {
    return res.json({
      ok: true,
      mode: 'development',
      data: [
        {
          id: 'booking-default',
          key: 'booking_default',
          label: 'Đặt vé Jikkei',
          target_url: 'https://example.com/booking',
          description: 'Link redirect đặt vé ngoài hệ thống.',
          is_active: true,
        },
      ],
    })
  }

  const { data, error } = await supabase
    .from('redirect_links')
    .select('id,key,label,target_url,description,is_active,created_at,updated_at')
    .order('key', { ascending: true })

  if (error) {
    return res.status(500).json({ ok: false, message: 'Khong doc duoc redirect links.' })
  }

  return res.json({ ok: true, mode: 'live', data: data ?? [] })
})

adminContentRouter.post('/redirect-links', async (req, res) => {
  const parsed = adminRedirectLinkSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  const payload = {
    key: parsed.data.key,
    label: parsed.data.label,
    target_url: parsed.data.targetUrl,
    description: cleanOptional(parsed.data.description),
    is_active: parsed.data.isActive,
  }

  if (!supabase) {
    return res.status(202).json({ ok: true, mode: 'development', data: payload })
  }

  const { data, error } = await supabase.from('redirect_links').insert(payload).select('id').single()

  if (error) {
    return res.status(500).json({ ok: false, message: 'Khong tao duoc redirect link.' })
  }

  return res.status(201).json({ ok: true, id: data.id })
})

adminContentRouter.put('/redirect-links/:id', async (req, res) => {
  const parsed = adminRedirectLinkSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  const payload = {
    key: parsed.data.key,
    label: parsed.data.label,
    target_url: parsed.data.targetUrl,
    description: cleanOptional(parsed.data.description),
    is_active: parsed.data.isActive,
  }

  if (!supabase) {
    return res.json({ ok: true, mode: 'development', data: { id: req.params.id, ...payload } })
  }

  const { error } = await supabase.from('redirect_links').update(payload).eq('id', req.params.id)

  if (error) {
    return res.status(500).json({ ok: false, message: 'Khong cap nhat duoc redirect link.' })
  }

  return res.json({ ok: true })
})

adminContentRouter.get('/banners', async (_req, res) => {
  if (!supabase) {
    return res.json({
      ok: true,
      mode: 'development',
      data: [
        {
          id: '88888888-8888-4888-8888-888888888888',
          title: 'Jikkei Park Experience',
          subtitle: 'Mot website gioi thieu ro rang cho hanh trinh vui choi tron ngay.',
          cta_label: 'Kham pha trai nghiem',
          cta_url: '/trai-nghiem',
          placement: 'home_hero',
          sort_order: 1,
          starts_at: null,
          ends_at: null,
          status: 'published',
          image_asset_id: null,
          sample_image_url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=80',
        },
      ],
    })
  }

  const { data, error } = await supabase
    .from('banners')
    .select('id,title,subtitle,cta_label,cta_url,image_asset_id,placement,sort_order,starts_at,ends_at,status,sample_image_url')
    .order('sort_order', { ascending: true })

  if (error) {
    return res.status(500).json({ ok: false, message: 'Khong doc duoc banners.' })
  }

  return res.json({ ok: true, mode: 'live', data: data ?? [] })
})

adminContentRouter.post('/banners', async (req, res) => {
  const parsed = adminBannerSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  const payload = {
    title: parsed.data.title,
    subtitle: cleanOptional(parsed.data.subtitle),
    cta_label: cleanOptional(parsed.data.ctaLabel),
    cta_url: cleanOptional(parsed.data.ctaUrl),
    placement: parsed.data.placement,
    sort_order: parsed.data.sortOrder,
    starts_at: cleanOptional(parsed.data.startsAt),
    ends_at: cleanOptional(parsed.data.endsAt),
    status: parsed.data.status,
    sample_image_url: cleanOptional(parsed.data.sampleImageUrl),
    image_asset_id: cleanOptional(parsed.data.imageAssetId),
  }

  if (!supabase) {
    return res.status(202).json({ ok: true, mode: 'development', data: payload })
  }

  const { data, error } = await supabase.from('banners').insert(payload).select('id').single()

  if (error) {
    return res.status(500).json({ ok: false, message: 'Khong tao duoc banner.' })
  }

  return res.status(201).json({ ok: true, id: data.id })
})

adminContentRouter.put('/banners/:id', async (req, res) => {
  const parsed = adminBannerSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  const payload = {
    title: parsed.data.title,
    subtitle: cleanOptional(parsed.data.subtitle),
    cta_label: cleanOptional(parsed.data.ctaLabel),
    cta_url: cleanOptional(parsed.data.ctaUrl),
    placement: parsed.data.placement,
    sort_order: parsed.data.sortOrder,
    starts_at: cleanOptional(parsed.data.startsAt),
    ends_at: cleanOptional(parsed.data.endsAt),
    status: parsed.data.status,
    sample_image_url: cleanOptional(parsed.data.sampleImageUrl),
    image_asset_id: cleanOptional(parsed.data.imageAssetId),
  }

  if (!supabase) {
    return res.json({ ok: true, mode: 'development', data: { id: req.params.id, ...payload } })
  }

  const { error } = await supabase.from('banners').update(payload).eq('id', req.params.id)

  if (error) {
    return res.status(500).json({ ok: false, message: 'Khong cap nhat duoc banner.' })
  }

  return res.json({ ok: true })
})

adminContentRouter.get('/events', async (_req, res) => {
  if (!supabase) {
    return res.json({ ok: true, mode: 'development', data: fallbackEventPosts })
  }

  const { data, error } = await supabase
    .from('event_posts')
    .select('id,title,slug,summary,body,cover_asset_id,event_start_at,event_end_at,promotion_label,sample_image_url,status,published_at')
    .order('published_at', { ascending: false })

  if (error) {
    return res.status(500).json({ ok: false, message: 'Không đọc được dữ liệu sự kiện.' })
  }

  return res.json({ ok: true, mode: 'live', data: data ?? [] })
})

adminContentRouter.post('/events', async (req, res) => {
  const parsed = adminEventSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  const payload = {
    title: parsed.data.title,
    slug: parsed.data.slug,
    summary: cleanOptional(parsed.data.summary),
    body: cleanOptional(parsed.data.body),
    event_start_at: cleanOptional(parsed.data.eventStartAt),
    event_end_at: cleanOptional(parsed.data.eventEndAt),
    promotion_label: cleanOptional(parsed.data.promotionLabel),
    sample_image_url: cleanOptional(parsed.data.sampleImageUrl),
    cover_asset_id: cleanOptional(parsed.data.coverAssetId),
    status: parsed.data.status,
    published_at: cleanOptional(parsed.data.publishedAt) ?? new Date().toISOString(),
  }

  if (!supabase) {
    return res.status(202).json({ ok: true, mode: 'development', data: payload })
  }

  const { data, error } = await supabase.from('event_posts').insert(payload).select('id').single()

  if (error) {
    return res.status(500).json({ ok: false, message: 'Không tạo được sự kiện.' })
  }

  return res.status(201).json({ ok: true, id: data.id })
})

adminContentRouter.put('/events/:id', async (req, res) => {
  const parsed = adminEventSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  const payload = {
    title: parsed.data.title,
    slug: parsed.data.slug,
    summary: cleanOptional(parsed.data.summary),
    body: cleanOptional(parsed.data.body),
    event_start_at: cleanOptional(parsed.data.eventStartAt),
    event_end_at: cleanOptional(parsed.data.eventEndAt),
    promotion_label: cleanOptional(parsed.data.promotionLabel),
    sample_image_url: cleanOptional(parsed.data.sampleImageUrl),
    cover_asset_id: cleanOptional(parsed.data.coverAssetId),
    status: parsed.data.status,
    published_at: cleanOptional(parsed.data.publishedAt),
  }

  if (!supabase) {
    return res.json({ ok: true, mode: 'development', data: { id: req.params.id, ...payload } })
  }

  const { error } = await supabase.from('event_posts').update(payload).eq('id', req.params.id)

  if (error) {
    return res.status(500).json({ ok: false, message: 'Không cập nhật được sự kiện.' })
  }

  return res.json({ ok: true })
})

adminContentRouter.get('/faqs', async (_req, res) => {
  if (!supabase) {
    return res.json({ ok: true, mode: 'development', data: fallbackFaqItems })
  }

  const { data, error } = await supabase
    .from('faq_items')
    .select('id,question,answer,category,sort_order,status')
    .order('sort_order', { ascending: true })

  if (error) {
    return res.status(500).json({ ok: false, message: 'Không đọc được dữ liệu FAQ.' })
  }

  return res.json({ ok: true, mode: 'live', data: data ?? [] })
})

adminContentRouter.post('/faqs', async (req, res) => {
  const parsed = adminFaqSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  const payload = {
    question: parsed.data.question,
    answer: parsed.data.answer,
    category: cleanOptional(parsed.data.category),
    sort_order: parsed.data.sortOrder,
    status: parsed.data.status,
  }

  if (!supabase) {
    return res.status(202).json({ ok: true, mode: 'development', data: payload })
  }

  const { data, error } = await supabase.from('faq_items').insert(payload).select('id').single()

  if (error) {
    return res.status(500).json({ ok: false, message: 'Không tạo được FAQ.' })
  }

  return res.status(201).json({ ok: true, id: data.id })
})

adminContentRouter.put('/faqs/:id', async (req, res) => {
  const parsed = adminFaqSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  const payload = {
    question: parsed.data.question,
    answer: parsed.data.answer,
    category: cleanOptional(parsed.data.category),
    sort_order: parsed.data.sortOrder,
    status: parsed.data.status,
  }

  if (!supabase) {
    return res.json({ ok: true, mode: 'development', data: { id: req.params.id, ...payload } })
  }

  const { error } = await supabase.from('faq_items').update(payload).eq('id', req.params.id)

  if (error) {
    return res.status(500).json({ ok: false, message: 'Không cập nhật được FAQ.' })
  }

  return res.json({ ok: true })
})

adminContentRouter.get('/leads', async (req, res) => {
  const contactPage = parsePage(req.query.contactPage)
  const b2bPage = parsePage(req.query.b2bPage)
  const pageSize = parsePageSize(req.query.pageSize)
  const contactFrom = (contactPage - 1) * pageSize
  const b2bFrom = (b2bPage - 1) * pageSize

  if (!supabase) {
    return res.json({
      ok: true,
      mode: 'development',
      data: {
        contacts: { items: [], pagination: pagination(contactPage, pageSize, 0) },
        b2b: { items: [], pagination: pagination(b2bPage, pageSize, 0) },
      },
    })
  }

  const [contactsResult, b2bResult] = await Promise.all([
    supabase
      .from('contact_leads')
      .select('id,full_name,email,phone,request_type,message,source_url,campaign_source,status,created_at', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(contactFrom, contactFrom + pageSize - 1),
    supabase
      .from('b2b_quote_requests')
      .select('id,organization_name,contact_name,email,phone,request_type,expected_date,guest_count,fnb_required,message,status,created_at', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(b2bFrom, b2bFrom + pageSize - 1),
  ])

  if (contactsResult.error || b2bResult.error) {
    return res.status(500).json({ ok: false, message: 'Không đọc được dữ liệu lead.' })
  }

  return res.json({
    ok: true,
    mode: 'live',
    data: {
      contacts: {
        items: contactsResult.data ?? [],
        pagination: pagination(contactPage, pageSize, contactsResult.count ?? 0),
      },
      b2b: {
        items: b2bResult.data ?? [],
        pagination: pagination(b2bPage, pageSize, b2bResult.count ?? 0),
      },
    },
  })
})

adminContentRouter.post('/leads/:type/:id/reply', async (req, res) => {
  const type = req.params.type
  const parsed = adminLeadReplySchema.safeParse(req.body)

  if (type !== 'contact' && type !== 'b2b') {
    return res.status(404).json({ ok: false, message: 'Loai lead khong hop le.' })
  }

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  if (!supabase) {
    return res.status(503).json({ ok: false, message: 'Khong the gui email khi backend chay che do development.' })
  }

  const table = type === 'contact' ? 'contact_leads' : 'b2b_quote_requests'
  const { data, error } = await supabase.from(table).select('email').eq('id', req.params.id).maybeSingle()

  if (error) {
    return res.status(500).json({ ok: false, message: 'Khong doc duoc email cua lead.' })
  }

  const email = data?.email?.trim()

  if (!email) {
    return res.status(422).json({ ok: false, message: 'Lead nay khong co email de nhan phan hoi.' })
  }

  try {
    const emailResult = await sendLeadReplyEmail(email, parsed.data.message)

    if (!emailResult.ok) {
      return res.status(503).json({ ok: false, message: emailResult.message })
    }
  } catch {
    return res.status(502).json({ ok: false, message: 'Khong gui duoc email phan hoi.' })
  }

  return res.json({ ok: true })
})

adminContentRouter.put('/leads/contact/:id/status', async (req, res) => {
  const parsed = adminLeadStatusSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  if (!supabase) {
    return res.json({ ok: true, mode: 'development', data: { id: req.params.id, status: parsed.data.status } })
  }

  const { error } = await supabase.from('contact_leads').update({ status: parsed.data.status }).eq('id', req.params.id)

  if (error) {
    return res.status(500).json({ ok: false, message: 'Không cập nhật được lead liên hệ.' })
  }

  return res.json({ ok: true })
})

adminContentRouter.put('/leads/b2b/:id/status', async (req, res) => {
  const parsed = adminLeadStatusSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  if (!supabase) {
    return res.json({ ok: true, mode: 'development', data: { id: req.params.id, status: parsed.data.status } })
  }

  const { error } = await supabase.from('b2b_quote_requests').update({ status: parsed.data.status }).eq('id', req.params.id)

  if (error) {
    return res.status(500).json({ ok: false, message: 'Không cập nhật được lead B2B.' })
  }

  return res.json({ ok: true })
})

adminContentRouter.get('/careers', async (_req, res) => {
  if (!supabase) {
    return res.json({
      ok: true,
      mode: 'development',
      data: {
        jobs: [],
        applications: [],
      },
    })
  }

  const [jobsResult, applicationsResult] = await Promise.all([
    supabase
      .from('job_posts')
      .select('id,title,slug,department,location,employment_type,description,requirements,benefits,status,published_at')
      .order('published_at', { ascending: false }),
    supabase
      .from('job_applications')
      .select('id,job_post_id,full_name,email,phone,cv_url,cover_note,status,created_at,job:job_posts(title)')
      .order('created_at', { ascending: false }),
  ])

  if (jobsResult.error || applicationsResult.error) {
    return res.status(500).json({ ok: false, message: 'Không đọc được dữ liệu tuyển dụng.' })
  }

  return res.json({
    ok: true,
    mode: 'live',
    data: {
      jobs: jobsResult.data ?? [],
      applications: applicationsResult.data ?? [],
    },
  })
})

adminContentRouter.post('/careers/jobs', async (req, res) => {
  const parsed = adminJobPostSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  const payload = {
    title: parsed.data.title,
    slug: parsed.data.slug,
    department: cleanOptional(parsed.data.department),
    location: cleanOptional(parsed.data.location),
    employment_type: cleanOptional(parsed.data.employmentType),
    description: cleanOptional(parsed.data.description),
    requirements: cleanOptional(parsed.data.requirements),
    benefits: cleanOptional(parsed.data.benefits),
    status: parsed.data.status,
    published_at: cleanOptional(parsed.data.publishedAt) ?? new Date().toISOString(),
  }

  if (!supabase) {
    return res.status(202).json({ ok: true, mode: 'development', data: payload })
  }

  const { data, error } = await supabase.from('job_posts').insert(payload).select('id').single()

  if (error) {
    return res.status(500).json({ ok: false, message: 'Không tạo được tin tuyển dụng.' })
  }

  return res.status(201).json({ ok: true, id: data.id })
})

adminContentRouter.put('/careers/jobs/:id', async (req, res) => {
  const parsed = adminJobPostSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  const payload = {
    title: parsed.data.title,
    slug: parsed.data.slug,
    department: cleanOptional(parsed.data.department),
    location: cleanOptional(parsed.data.location),
    employment_type: cleanOptional(parsed.data.employmentType),
    description: cleanOptional(parsed.data.description),
    requirements: cleanOptional(parsed.data.requirements),
    benefits: cleanOptional(parsed.data.benefits),
    status: parsed.data.status,
    published_at: cleanOptional(parsed.data.publishedAt),
  }

  if (!supabase) {
    return res.json({ ok: true, mode: 'development', data: { id: req.params.id, ...payload } })
  }

  const { error } = await supabase.from('job_posts').update(payload).eq('id', req.params.id)

  if (error) {
    return res.status(500).json({ ok: false, message: 'Không cập nhật được tin tuyển dụng.' })
  }

  return res.json({ ok: true })
})

adminContentRouter.put('/careers/applications/:id/status', async (req, res) => {
  const parsed = adminApplicationStatusSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors })
  }

  if (!supabase) {
    return res.json({ ok: true, mode: 'development', data: { id: req.params.id, status: parsed.data.status } })
  }

  const { error } = await supabase.from('job_applications').update({ status: parsed.data.status }).eq('id', req.params.id)

  if (error) {
    return res.status(500).json({ ok: false, message: 'Không cập nhật được hồ sơ ứng viên.' })
  }

  return res.json({ ok: true })
})
