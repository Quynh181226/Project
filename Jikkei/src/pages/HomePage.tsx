import { ArrowRight, CalendarDots, MapPin, MapTrifold, Ticket } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { coreFeatures } from '../data/site'
import { fallbackHomeData, formatTicketPrice, type PublicHomeData } from '../data/publicContent'
import { getHomeData } from '../lib/api'

const highlights = [
  { title: 'Khu trải nghiệm', icon: MapTrifold, text: 'Danh sách trò chơi, dịch vụ F&B, tiện ích và điểm nổi bật.' },
  { title: 'Giá vé rõ ràng', icon: Ticket, text: 'Hiển thị vé/combo và chuyển sang hệ thống bán vé ngoài.' },
  { title: 'Sự kiện mới', icon: CalendarDots, text: 'Tin tức, ưu đãi và landing page chiến dịch marketing.' },
]

export function HomePage() {
  const [homeData, setHomeData] = useState<PublicHomeData>(fallbackHomeData)
  const heroBanner = homeData.heroBanner ?? fallbackHomeData.heroBanner

  useEffect(() => {
    let mounted = true

    getHomeData().then((data) => {
      if (mounted) {
        setHomeData(data)
      }
    })

    return () => {
      mounted = false
    }
  }, [])

  return (
    <>
      <section
        className="relative overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBanner.sample_image_url})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-ink/88 via-ink/58 to-ink/20" />
        <div className="relative mx-auto grid min-h-[calc(100dvh-72px)] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-sun">{heroBanner.title}</p>
            <h1 className="mt-5 max-w-4xl text-5xl font-black leading-[1.04] text-white md:text-7xl">
              {heroBanner.subtitle}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/82">
              Jikkei giúp khách xem trải nghiệm, giá vé, sự kiện và gửi yêu cầu B2B trước khi đến khu vui chơi.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to={heroBanner.cta_url || '/trai-nghiem'}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-jikkei px-5 py-3 text-sm font-bold text-white transition hover:bg-jikkei-deep active:translate-y-px"
              >
                {heroBanner.cta_label || 'Khám phá trải nghiệm'} <ArrowRight size={18} weight="bold" />
              </Link>
              <Link
                to="/gia-ve"
                className="inline-flex items-center justify-center rounded-lg border border-white/40 bg-white/12 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Xem giá vé
              </Link>
            </div>
          </div>
          <div className="grid gap-4">
            {highlights.map((item) => (
              <article key={item.title} className="rounded-lg border border-white/70 bg-white/78 p-5 shadow-sm backdrop-blur">
                <item.icon size={28} weight="duotone" className="text-jikkei" />
                <h2 className="mt-4 text-xl font-black text-ink">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-5">
          {coreFeatures.map((feature) => (
            <div key={feature} className="rounded-lg border border-line bg-surface p-4 text-sm font-semibold leading-6 text-ink">
              {feature}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-jikkei-deep">Nổi bật</p>
            <h2 className="mt-3 text-3xl font-black text-ink md:text-4xl">Trải nghiệm nên xem trước khi đến</h2>
          </div>
          <Link to="/trai-nghiem" className="inline-flex items-center gap-2 text-sm font-bold text-jikkei-deep">
            Xem tất cả <ArrowRight size={16} weight="bold" />
          </Link>
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {homeData.featuredExperiences.map((experience) => (
            <Link
              key={experience.id}
              to={`/trai-nghiem/${experience.slug}`}
              className="group overflow-hidden rounded-lg border border-line bg-surface shadow-sm transition hover:-translate-y-0.5 hover:border-jikkei/40 hover:shadow-md"
            >
              <div
                className="relative min-h-44 bg-cover bg-center transition duration-300 group-hover:scale-[1.02]"
                style={{ backgroundImage: `url(${experience.sample_image_url})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 text-sm font-bold text-white">
                  <MapPin size={17} weight="duotone" />
                  {experience.location_label}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-black text-ink">{experience.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{experience.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-muted">
                  <span className="rounded-full bg-paper px-3 py-1">{experience.age_range}</span>
                  <span className="rounded-full bg-paper px-3 py-1">{experience.duration_minutes} phút</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-jikkei-deep">Chuyển đổi</p>
            <h2 className="mt-3 text-3xl font-black text-ink md:text-4xl">Giá vé rõ ràng, đặt vé qua hệ thống ngoài</h2>
            <p className="mt-4 text-base leading-7 text-muted">
              Website Jikkei chỉ giới thiệu và điều hướng. Thanh toán, xuất vé và kiểm soát giao dịch được xử lý bởi hệ thống bán vé riêng.
            </p>
          </div>
          <div className="grid gap-3">
            {homeData.ticketProducts.slice(0, 2).map((ticket) => (
              <article key={ticket.id} className="flex flex-col gap-4 rounded-lg border border-line bg-paper p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-black text-ink">{ticket.name}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{ticket.description}</p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xl font-black text-coral">{formatTicketPrice(ticket)}</p>
                  <Link to="/gia-ve" className="mt-2 inline-flex text-sm font-bold text-jikkei-deep">
                    Chi tiết
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-jikkei-deep">Cập nhật</p>
            <h2 className="mt-3 text-3xl font-black text-ink md:text-4xl">Sự kiện và ưu đãi mới</h2>
          </div>
          <Link to="/su-kien" className="inline-flex items-center gap-2 text-sm font-bold text-jikkei-deep">
            Xem tin tức <ArrowRight size={16} weight="bold" />
          </Link>
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {homeData.latestEvents.map((event) => (
            <Link
              key={event.id}
              to="/su-kien"
              className="group overflow-hidden rounded-lg border border-line bg-surface shadow-sm transition hover:-translate-y-0.5 hover:border-jikkei/40 hover:shadow-md"
            >
              <div
                className="relative min-h-40 bg-cover bg-center transition duration-300 group-hover:scale-[1.02]"
                style={{ backgroundImage: `url(${event.sample_image_url})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" />
                <span className="absolute left-4 top-4 inline-flex rounded-full bg-sun px-3 py-1 text-xs font-black text-ink">{event.promotion_label}</span>
                <h3 className="absolute bottom-4 left-4 right-4 text-xl font-black text-white">{event.title}</h3>
              </div>
              <div className="p-5">
                <p className="text-sm leading-6 text-muted">{event.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
