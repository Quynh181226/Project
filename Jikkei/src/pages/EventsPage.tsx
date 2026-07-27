import { CalendarDots, Megaphone } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { fallbackEvents, type EventPost } from '../data/publicContent'
import { getEventsData } from '../lib/api'

const formatDate = (value: string) =>
  new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(value))

export function EventsPage() {
  const [events, setEvents] = useState<EventPost[]>(fallbackEvents)

  useEffect(() => {
    let mounted = true

    getEventsData().then((data) => {
      if (mounted) {
        setEvents(data)
      }
    })

    return () => {
      mounted = false
    }
  }, [])

  return (
    <>
      <PageHeader
        eyebrow="Sự kiện"
        title="Tin tức, ưu đãi và chiến dịch theo mùa."
        description="Trang sự kiện phục vụ SEO, marketing campaign, popup khuyến mãi và nội dung cập nhật thường xuyên từ admin đơn giản."
      />

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="grid gap-4">
            {events.map((event) => (
              <article key={event.id} className="overflow-hidden rounded-lg border border-line bg-surface shadow-sm">
                <div
                  className="relative min-h-56 bg-cover bg-center"
                  style={{ backgroundImage: `url(${event.sample_image_url})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" />
                  <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-sun px-3 py-1 text-xs font-black text-ink">
                    <Megaphone size={15} weight="duotone" />
                    {event.promotion_label}
                  </span>
                  <div className="absolute bottom-5 left-5 right-5">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-sm font-bold text-ink">
                      <CalendarDots size={17} weight="duotone" className="text-jikkei" />
                      {formatDate(event.event_start_at)} - {formatDate(event.event_end_at)}
                    </span>
                    <h2 className="mt-4 text-3xl font-black text-white">{event.title}</h2>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm leading-6 text-muted">{event.summary}</p>
                  <p className="mt-4 text-sm leading-6 text-ink">{event.body}</p>
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-lg border border-line bg-surface p-5 shadow-sm">
            <h2 className="text-xl font-black text-ink">CTA theo workflow</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Mỗi sự kiện có thể dẫn khách sang giá vé, B2B hoặc liên hệ. Giai đoạn sau admin sẽ quản lý CTA riêng cho từng bài.
            </p>
            <div className="mt-5 grid gap-3">
              <Link to="/gia-ve" className="rounded-lg bg-jikkei px-4 py-3 text-center text-sm font-bold text-white hover:bg-jikkei-deep">
                Xem giá vé
              </Link>
              <Link to="/b2b" className="rounded-lg border border-jikkei/30 px-4 py-3 text-center text-sm font-bold text-jikkei-deep hover:bg-jikkei/5">
                Yêu cầu gói đoàn
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
