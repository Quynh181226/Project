import { createSupabaseServerClient } from '../config/supabase.js'
import {
  fallbackEventPosts,
  fallbackExperiences,
  fallbackFaqItems,
  fallbackJobPosts,
  fallbackTicketProducts,
} from '../data/public.data.js'

type KnowledgeItem = {
  text: string
  searchableText: string
}

type ChatKnowledge = {
  context: string
  matchedItems: number
}

const supabase = createSupabaseServerClient()
const cacheDurationMs = 5 * 60 * 1000
let cachedKnowledge: KnowledgeItem[] | null = null
let cachedAt = 0

function toKnowledgeItem(text: string): KnowledgeItem {
  return { text, searchableText: text.toLocaleLowerCase('vi-VN') }
}

function toTokens(value: string) {
  const ignored = new Set(['của', 'và', 'là', 'có', 'cho', 'với', 'được', 'không', 'tôi', 'mình', 'bạn', 'jikkei', 'ở', 'về', 'thế', 'nào'])

  return [...new Set(
    value
      .toLocaleLowerCase('vi-VN')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .split(' ')
      .filter((token) => token.length > 1 && !ignored.has(token)),
  )]
}

function limitText(value: string, maxLength = 650) {
  return value.length <= maxLength ? value : `${value.slice(0, maxLength).trimEnd()}...`
}

async function readKnowledgeItems() {
  if (cachedKnowledge && Date.now() - cachedAt < cacheDurationMs) {
    return cachedKnowledge
  }

  const [faqs, tickets, experiences, events, jobs] = supabase
    ? await Promise.all([
      supabase.from('faq_items').select('question,answer,category,sort_order').eq('status', 'published').order('sort_order'),
      supabase.from('ticket_products').select('name,description,price_amount,currency,conditions,sort_order').eq('status', 'published').order('sort_order'),
      supabase.from('experiences').select('name,summary,description,age_range,location_label,duration_minutes,sort_order').eq('status', 'published').order('sort_order'),
      supabase.from('event_posts').select('title,summary,body,event_start_at,event_end_at,promotion_label,published_at').eq('status', 'published').order('published_at', { ascending: false }),
      supabase.from('job_posts').select('title,department,location,employment_type,description,requirements,benefits,published_at').eq('status', 'published').order('published_at', { ascending: false }),
    ])
    : [
      { data: fallbackFaqItems },
      { data: fallbackTicketProducts },
      { data: fallbackExperiences },
      { data: fallbackEventPosts },
      { data: fallbackJobPosts },
    ]

  const items = [
    ...(faqs.data ?? fallbackFaqItems).map((item) => toKnowledgeItem(`FAQ\nCâu hỏi: ${item.question}\nTrả lời: ${item.answer}`)),
    ...(tickets.data ?? fallbackTicketProducts).map((item) => toKnowledgeItem(`Giá vé\nTên: ${item.name}\nMô tả: ${item.description}\nGiá: ${item.price_amount} ${item.currency}\nĐiều kiện: ${item.conditions}`)),
    ...(experiences.data ?? fallbackExperiences).map((item) => toKnowledgeItem(`Trải nghiệm\nTên: ${item.name}\nTóm tắt: ${item.summary}\nMô tả: ${item.description}\nĐộ tuổi: ${item.age_range}\nVị trí: ${item.location_label}\nThời lượng: ${item.duration_minutes} phút`)),
    ...(events.data ?? fallbackEventPosts).map((item) => toKnowledgeItem(`Sự kiện\nTên: ${item.title}\nTóm tắt: ${item.summary}\nNội dung: ${item.body}\nBắt đầu: ${item.event_start_at}\nKết thúc: ${item.event_end_at}\nNhãn: ${item.promotion_label}`)),
    ...(jobs.data ?? fallbackJobPosts).map((item) => toKnowledgeItem(`Tuyển dụng\nVị trí: ${item.title}\nBộ phận: ${item.department}\nĐịa điểm: ${item.location}\nHình thức: ${item.employment_type}\nMô tả: ${item.description}\nYêu cầu: ${item.requirements}\nQuyền lợi: ${item.benefits}`)),
  ]

  cachedKnowledge = items
  cachedAt = Date.now()
  return items
}

export async function getChatKnowledge(question: string, historyText = ''): Promise<ChatKnowledge> {
  const tokens = toTokens(`${historyText} ${question}`)
  const items = await readKnowledgeItems()
  const rankedItems = items
    .map((item) => ({
      item,
      score: tokens.reduce((total, token) => total + (item.searchableText.includes(token) ? 1 : 0), 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((left, right) => right.score - left.score)
    .slice(0, 5)

  return {
    context: rankedItems.map(({ item }) => limitText(item.text)).join('\n\n---\n\n'),
    matchedItems: rankedItems.length,
  }
}
