import { CalendarDots, Megaphone, Sparkle } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { fallbackEvents, type FoodEvent } from '../data/publicContent'
import { getFoodEventsData } from '../lib/api'

const formatDate = (value: string) =>
  new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(value))

export function EventsPage() {
  const [events, setEvents] = useState<FoodEvent[]>(fallbackEvents)

  useEffect(() => {
    let mounted = true

    getFoodEventsData().then((data) => {
      if (mounted) {
        setEvents(data || fallbackEvents)
      }
    })

    return () => {
      mounted = false
    }
  }, [])

  return (
    <>
      <PageHeader
        eyebrow="Sự Kiện Ẩm Thực"
        title="Tuần lễ ẩm thực, chương trình khuyến mãi & ưu đãi mới nhất."
        description="Cập nhật thường xuyên các lễ hội ẩm thực phong phú và chương trình quà tặng hấp dẫn dành cho khách hàng ghé thăm FoodCourt."
      />

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="grid gap-6">
            {events.map((event) => (
              <article key={event.id} className="overflow-hidden rounded-xl border border-line bg-surface shadow-sm">
                <div
                  className="relative min-h-60 bg-cover bg-center"
                  style={{ backgroundImage: `url(${event.sample_image_url})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-black text-ink">
                    <Megaphone size={14} weight="duotone" />
                    {event.promotion_label}
                  </span>
                  <div className="absolute bottom-5 left-5 right-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-ink">
                      <CalendarDots size={15} weight="duotone" className="text-orange-600" />
                      {formatDate(event.event_start_at)} - {formatDate(event.event_end_at)}
                    </span>
                    <h2 className="mt-3 text-2xl font-black text-white">{event.title}</h2>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm leading-6 text-muted">{event.summary}</p>
                  <p className="mt-3 text-sm leading-6 text-ink">{event.body}</p>
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-xl border border-line bg-surface p-5 shadow-sm space-y-4">
            <h2 className="text-xl font-black text-ink flex items-center gap-2">
              <Sparkle className="text-orange-600" size={20} weight="fill" /> Trải nghiệm ẩm thực ngay
            </h2>
            <p className="text-sm leading-6 text-muted">
              Đừng bỏ lỡ các ưu đãi giờ vàng! Đặt món trực tuyến để nhận món nhanh chóng không phải xếp hàng chờ đợi.
            </p>
            <div className="grid gap-3 pt-2">
              <Link to="/gian-hang" className="rounded-lg bg-orange-600 px-4 py-3 text-center text-sm font-bold text-white hover:bg-orange-700">
                Khám Phá Gian Hàng
              </Link>
              <Link to="/thuc-don" className="rounded-lg border border-orange-600/30 px-4 py-3 text-center text-sm font-bold text-orange-600 hover:bg-orange-50">
                Xem Combo Set Menu
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
