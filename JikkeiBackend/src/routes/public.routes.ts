import { Router } from 'express'
import { env } from '../config/env.js'
import { createSupabaseServerClient } from '../config/supabase.js'
import { getChatKnowledge } from '../services/chatbot.service.js'
import {
  fallbackEventPosts,
  fallbackExperienceCategories,
  fallbackExperiences,
  fallbackHeroBanner,
  fallbackFaqItems,
  fallbackJobPosts,
  fallbackTicketProducts,
  type EventPostDto,
  type ExperienceDto,
  type HeroBannerDto,
  type JobPostDto,
} from '../data/public.data.js'
import {
  b2bQuoteRequestSchema,
  contactLeadSchema,
  jobApplicationSchema,
  publicChatSchema,
} from '../validation/public.schemas.js'

export const publicRouter = Router()

const supabase = createSupabaseServerClient()

type GeminiResponse = {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>
    }
  }>
}

const experienceImageBySlug: Record<string, string> = {
  'adventure-gate': 'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=1200&q=80',
  'kids-harbor': 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=80',
  'jikkei-food-court': 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
}

type MediaAssetRef = {
  bucket?: string
  path?: string
} | null

type ExperienceImageRef = {
  id: string
  secure_url: string
  width?: number | null
  height?: number | null
  format?: string | null
  sort_order: number
}[]

function cleanOptional(value: unknown) {
  return value === '' ? null : value
}

function validationErrorResponse(errors: Record<string, string[] | undefined>) {
  const firstError = Object.values(errors).flatMap((fieldErrors) => fieldErrors ?? [])[0]

  return {
    ok: false,
    message: firstError ? `Thông tin chưa hợp lệ: ${firstError}` : 'Thông tin chưa hợp lệ. Vui lòng kiểm tra lại form.',
    errors,
  }
}

function getPublicAssetUrl(asset?: MediaAssetRef) {
  if (!env.SUPABASE_URL || !asset?.bucket || !asset.path) {
    return null
  }

  const baseUrl = env.SUPABASE_URL.replace(/\/$/, '')
  const bucket = encodeURIComponent(asset.bucket)
  const path = asset.path.split('/').map((part) => encodeURIComponent(part)).join('/')
  return `${baseUrl}/storage/v1/object/public/${bucket}/${path}`
}

function normalizeExperience(item: ExperienceDto & { category?: { slug?: string } | null; cover_asset?: MediaAssetRef; images?: ExperienceImageRef }) {
  const assetUrl = getPublicAssetUrl(item.cover_asset)
  const images = [...(item.images ?? [])].sort((left, right) => left.sort_order - right.sort_order)

  return {
    ...item,
    images,
    category_slug: item.category_slug ?? item.category?.slug ?? 'tro-choi',
    sample_image_url:
      images[0]?.secure_url ??
      assetUrl ??
      item.sample_image_url ??
      experienceImageBySlug[item.slug] ??
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  }
}

function normalizeEvent(item: EventPostDto & { cover_asset?: MediaAssetRef }) {
  return {
    ...item,
    sample_image_url: getPublicAssetUrl(item.cover_asset) ?? item.sample_image_url,
  }
}

async function readPublishedRows<T>(
  table: string,
  select: string,
  fallback: T[],
  orderColumn = 'sort_order',
) {
  if (!supabase) {
    return { data: fallback, mode: 'development' }
  }

  const { data, error } = await supabase
    .from(table)
    .select(select)
    .eq('status', 'published')
    .order(orderColumn, { ascending: true })

  if (error) {
    return { data: fallback, mode: 'fallback', error: error.message }
  }

  if (!data?.length && fallback.length) {
    return { data: fallback, mode: 'fallback' }
  }

  return { data: data as T[], mode: 'live' }
}

async function readHomeHeroBanner() {
  if (!supabase) {
    return fallbackHeroBanner
  }

  const { data, error } = await supabase
    .from('banners')
    .select('id,title,subtitle,cta_label,cta_url,sample_image_url,image_asset:media_assets(bucket,path)')
    .eq('status', 'published')
    .eq('placement', 'home_hero')
    .or('starts_at.is.null,starts_at.lte.now()')
    .or('ends_at.is.null,ends_at.gte.now()')
    .order('sort_order', { ascending: true })
    .limit(1)
    .maybeSingle()

  if (error || !data) {
    return fallbackHeroBanner
  }

  return {
    id: data.id,
    title: data.title ?? fallbackHeroBanner.title,
    subtitle: data.subtitle ?? fallbackHeroBanner.subtitle,
    cta_label: data.cta_label ?? fallbackHeroBanner.cta_label,
    cta_url: data.cta_url ?? fallbackHeroBanner.cta_url,
    sample_image_url: getPublicAssetUrl(data.image_asset as MediaAssetRef) ?? data.sample_image_url ?? fallbackHeroBanner.sample_image_url,
  } satisfies HeroBannerDto
}

publicRouter.get('/home', async (_req, res) => {
  const [heroBanner, experiences, tickets, events] = await Promise.all([
    readHomeHeroBanner(),
    readPublishedRows<ExperienceDto>(
      'experiences',
      'id,name,slug,summary,description,age_range,location_label,duration_minutes,is_featured,sort_order,sample_image_url,cover_asset:media_assets(bucket,path),category:experience_categories(slug),images:experience_images(id,secure_url,width,height,format,sort_order)',
      fallbackExperiences,
    ),
    readPublishedRows('ticket_products', 'id,name,description,price_amount,currency,conditions,booking_url,sort_order', fallbackTicketProducts),
    readPublishedRows<EventPostDto>(
      'event_posts',
      'id,title,slug,summary,body,event_start_at,event_end_at,promotion_label,sample_image_url,published_at,cover_asset:media_assets(bucket,path)',
      fallbackEventPosts,
      'published_at',
    ),
  ])

  const normalizedExperiences = experiences.data.map((item) => normalizeExperience(item as ExperienceDto & { category?: { slug?: string } | null; cover_asset?: MediaAssetRef; images?: ExperienceImageRef }))
  const normalizedEvents = events.data.map((item) => normalizeEvent(item as EventPostDto & { cover_asset?: MediaAssetRef }))

  return res.json({
    ok: true,
    mode: supabase ? 'live' : 'development',
    data: {
      heroBanner,
      featuredExperiences: normalizedExperiences.filter((item) => item.is_featured).slice(0, 3),
      ticketProducts: tickets.data.slice(0, 3),
      latestEvents: normalizedEvents.slice(0, 3),
    },
  })
})

publicRouter.get('/experiences', async (_req, res) => {
  const [categories, experiences] = await Promise.all([
    readPublishedRows('experience_categories', 'id,name,slug,description,sort_order', fallbackExperienceCategories),
    readPublishedRows<ExperienceDto>(
      'experiences',
      'id,name,slug,summary,description,age_range,location_label,duration_minutes,is_featured,sort_order,sample_image_url,cover_asset:media_assets(bucket,path),category:experience_categories(slug),images:experience_images(id,secure_url,width,height,format,sort_order)',
      fallbackExperiences,
    ),
  ])

  const normalizedExperiences = experiences.data.map((item) => normalizeExperience(item as ExperienceDto & { category?: { slug?: string } | null; cover_asset?: MediaAssetRef; images?: ExperienceImageRef }))

  return res.json({
    ok: true,
    mode: supabase ? 'live' : 'development',
    data: {
      categories: categories.data,
      experiences: normalizedExperiences,
    },
  })
})

publicRouter.get('/tickets', async (_req, res) => {
  const tickets = await readPublishedRows(
    'ticket_products',
    'id,name,description,price_amount,currency,conditions,booking_url,sort_order',
    fallbackTicketProducts,
  )

  return res.json({ ok: true, mode: tickets.mode, data: tickets.data })
})

publicRouter.get('/events', async (_req, res) => {
  const events = await readPublishedRows<EventPostDto>(
    'event_posts',
    'id,title,slug,summary,body,event_start_at,event_end_at,promotion_label,sample_image_url,published_at,cover_asset:media_assets(bucket,path)',
    fallbackEventPosts,
    'published_at',
  )

  const normalizedEvents = events.data.map((item) => normalizeEvent(item as EventPostDto & { cover_asset?: MediaAssetRef }))

  return res.json({ ok: true, mode: events.mode, data: normalizedEvents })
})

publicRouter.get('/faqs', async (_req, res) => {
  const faqs = await readPublishedRows('faq_items', 'id,question,answer,category,sort_order', fallbackFaqItems)

  return res.json({ ok: true, mode: faqs.mode, data: faqs.data })
})

publicRouter.get('/jobs', async (_req, res) => {
  const jobs = await readPublishedRows<JobPostDto>(
    'job_posts',
    'id,title,slug,department,location,employment_type,description,requirements,benefits,published_at',
    fallbackJobPosts,
    'published_at',
  )

  return res.json({ ok: true, mode: jobs.mode, data: jobs.data })
})

publicRouter.post('/chat', async (req, res) => {
  const parsed = publicChatSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json(validationErrorResponse(parsed.error.flatten().fieldErrors))
  }

  if (!env.GEMINI_API_KEY) {
    return res.status(503).json({ ok: false, message: 'Chatbot chua duoc cau hinh Gemini API key.' })
  }

  try {
    const knowledge = await getChatKnowledge(
      parsed.data.message,
      parsed.data.history.slice(-4).map((item) => item.content).join(' '),
    )

    if (!knowledge.matchedItems) {
      return res.json({
        ok: true,
        data: { answer: 'Mình chưa có thông tin này trên website Jikkei. Bạn có thể hỏi về trải nghiệm, giá vé, sự kiện, B2B hoặc tuyển dụng.' },
      })
    }

    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{
            text: `Bạn là chatbot hỏi đáp của website Jikkei. Chỉ trả lời bằng tiếng Việt dựa trên DỮ LIỆU JIKKEI bên dưới. Không bịa thông tin, giá, lịch hay chính sách. Nếu dữ liệu không đủ, hãy nói rõ bạn chưa có thông tin. Trả lời ngắn gọn, thân thiện và không đề xuất hành động ngoài việc hỏi thêm thông tin.\n\nDỮ LIỆU JIKKEI:\n${knowledge.context}`,
          }],
        },
        contents: [
          ...parsed.data.history.map((item) => ({ role: item.role, parts: [{ text: item.content }] })),
          { role: 'user', parts: [{ text: parsed.data.message }] },
        ],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 400,
        },
      }),
    })

    if (!response.ok) {
      return res.status(502).json({ ok: false, message: 'Chatbot tam thoi khong phan hoi duoc.' })
    }

    const result = await response.json() as GeminiResponse
    const answer = result.candidates?.[0]?.content?.parts?.map((part) => part.text ?? '').join('').trim()

    if (!answer) {
      return res.status(502).json({ ok: false, message: 'Chatbot tam thoi khong phan hoi duoc.' })
    }

    return res.json({ ok: true, data: { answer } })
  } catch {
    return res.status(502).json({ ok: false, message: 'Chatbot tam thoi khong phan hoi duoc.' })
  }
})

publicRouter.post('/contact-leads', async (req, res) => {
  const parsed = contactLeadSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json(validationErrorResponse(parsed.error.flatten().fieldErrors))
  }

  const payload = {
    full_name: parsed.data.fullName,
    email: cleanOptional(parsed.data.email),
    phone: cleanOptional(parsed.data.phone),
    request_type: parsed.data.requestType,
    message: parsed.data.message,
    source_url: cleanOptional(parsed.data.sourceUrl),
    campaign_source: cleanOptional(parsed.data.campaignSource),
  }

  if (!supabase) {
    return res.status(202).json({ ok: true, mode: 'development', data: payload })
  }

  const { data, error } = await supabase.from('contact_leads').insert(payload).select('id').single()

  if (error) {
    return res.status(500).json({ ok: false, message: 'Could not save contact lead.' })
  }

  return res.status(201).json({ ok: true, id: data.id })
})

publicRouter.post('/b2b-quote-requests', async (req, res) => {
  const parsed = b2bQuoteRequestSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json(validationErrorResponse(parsed.error.flatten().fieldErrors))
  }

  const payload = {
    organization_name: parsed.data.organizationName,
    contact_name: parsed.data.contactName,
    email: cleanOptional(parsed.data.email),
    phone: parsed.data.phone,
    request_type: parsed.data.requestType,
    expected_date: cleanOptional(parsed.data.expectedDate),
    guest_count: parsed.data.guestCount ?? null,
    fnb_required: parsed.data.fnbRequired,
    message: cleanOptional(parsed.data.message),
  }

  if (!supabase) {
    return res.status(202).json({ ok: true, mode: 'development', data: payload })
  }

  const { data, error } = await supabase.from('b2b_quote_requests').insert(payload).select('id').single()

  if (error) {
    return res.status(500).json({ ok: false, message: 'Could not save B2B quote request.' })
  }

  return res.status(201).json({ ok: true, id: data.id })
})

publicRouter.post('/job-applications', async (req, res) => {
  const parsed = jobApplicationSchema.safeParse(req.body)

  if (!parsed.success) {
    return res.status(400).json(validationErrorResponse(parsed.error.flatten().fieldErrors))
  }

  const payload = {
    job_post_id: cleanOptional(parsed.data.jobPostId),
    full_name: parsed.data.fullName,
    email: parsed.data.email,
    phone: cleanOptional(parsed.data.phone),
    cv_asset_id: cleanOptional(parsed.data.cvAssetId),
    cv_url: cleanOptional(parsed.data.cvUrl),
    cover_note: cleanOptional(parsed.data.coverNote),
  }

  if (!supabase) {
    return res.status(202).json({ ok: true, mode: 'development', data: payload })
  }

  const { data, error } = await supabase.from('job_applications').insert(payload).select('id').single()

  if (error) {
    return res.status(500).json({ ok: false, message: 'Could not save job application.' })
  }

  return res.status(201).json({ ok: true, id: data.id })
})
