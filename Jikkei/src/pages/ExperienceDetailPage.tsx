import { ArrowLeft, ArrowSquareOut, Clock, MapPin, Ticket, UsersThree } from '@phosphor-icons/react'
import type { ComponentType } from 'react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  fallbackExperiences,
  fallbackTickets,
  formatTicketPrice,
  type Experience,
  type TicketProduct,
} from '../data/publicContent'
import { getExperiencesData, getTicketsData } from '../lib/api'

export function ExperienceDetailPage() {
  const { slug } = useParams()
  const [experiences, setExperiences] = useState<Experience[]>(fallbackExperiences)
  const [tickets, setTickets] = useState<TicketProduct[]>(fallbackTickets)

  useEffect(() => {
    let mounted = true

    Promise.all([getExperiencesData(), getTicketsData()]).then(([experienceData, ticketData]) => {
      if (mounted) {
        setExperiences(experienceData.experiences)
        setTickets(ticketData)
      }
    })

    return () => {
      mounted = false
    }
  }, [])

  const experience = useMemo(() => experiences.find((item) => item.slug === slug) ?? fallbackExperiences[0], [experiences, slug])
  const suggestedTickets = tickets.slice(0, 2)
  const galleryImages = experience.images ?? []

  return (
    <>
      <section
        className="relative min-h-[520px] bg-cover bg-center"
        style={{ backgroundImage: `url(${experience.sample_image_url})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
        <div className="relative mx-auto flex min-h-[520px] max-w-7xl flex-col justify-end px-4 py-10 text-white sm:px-6 lg:px-8">
          <Link to="/trai-nghiem" className="mb-8 inline-flex w-fit items-center gap-2 rounded-lg bg-white/15 px-4 py-2 text-sm font-bold backdrop-blur transition hover:bg-white/25">
            <ArrowLeft size={17} weight="bold" />
            Quay lại trải nghiệm
          </Link>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-white/80">{experience.location_label}</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-black leading-tight md:text-7xl">{experience.name}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/86">{experience.summary}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8">
        <article>
          <div className="grid gap-3 sm:grid-cols-3">
            <InfoPill icon={UsersThree} label="Độ tuổi" value={experience.age_range} />
            <InfoPill icon={MapPin} label="Vị trí" value={experience.location_label} />
            <InfoPill icon={Clock} label="Thời lượng" value={`Khoảng ${experience.duration_minutes} phút`} />
          </div>

          <div className="mt-8 rounded-lg border border-line bg-surface p-6 shadow-sm">
            <h2 className="text-2xl font-black text-ink">Thông tin khu vui chơi</h2>
            <p className="mt-4 text-base leading-8 text-muted">{experience.description}</p>
            <div className="mt-6 grid gap-3 text-sm leading-6 text-ink">
              <p>
                <strong>Gợi ý:</strong> khách nên xem điều kiện vé trước khi đến, đặc biệt với combo gia đình hoặc đoàn có F&B.
              </p>
              <p>
                <strong>Điều hướng:</strong> trang này là điểm giới thiệu chính, từ đây khách có thể chuyển sang xem giá vé hoặc gửi yêu cầu B2B.
              </p>
            </div>
          </div>
          {galleryImages.length > 1 ? (
            <section className="mt-8">
              <h2 className="text-2xl font-black text-ink">Hình ảnh trải nghiệm</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {galleryImages.slice(1).map((image) => (
                  <img
                    key={image.id}
                    src={image.secure_url}
                    alt={`Hình ảnh ${experience.name}`}
                    className="h-52 w-full rounded-lg border border-line object-cover shadow-sm"
                    loading="lazy"
                  />
                ))}
              </div>
            </section>
          ) : null}
        </article>

        <aside className="h-fit rounded-lg border border-line bg-surface p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-lg bg-jikkei text-white">
              <Ticket size={22} weight="bold" />
            </span>
            <div>
              <h2 className="text-xl font-black text-ink">Thông tin đặt vé</h2>
              <p className="text-sm text-muted">Redirect sang hệ thống bán vé ngoài.</p>
            </div>
          </div>

          <div className="mt-5 grid gap-3">
            {suggestedTickets.map((ticket) => (
              <article key={ticket.id} className="rounded-lg border border-line bg-paper p-4">
                <h3 className="font-black text-ink">{ticket.name}</h3>
                <p className="mt-1 text-sm leading-6 text-muted">{ticket.description}</p>
                <p className="mt-3 text-xl font-black text-coral">{formatTicketPrice(ticket)}</p>
                <a
                  href={ticket.booking_url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-jikkei-deep"
                >
                  Mở link đặt vé <ArrowSquareOut size={16} weight="bold" />
                </a>
              </article>
            ))}
          </div>

          <Link
            to="/b2b"
            className="mt-5 inline-flex w-full items-center justify-center rounded-lg border border-jikkei/30 px-4 py-3 text-sm font-bold text-jikkei-deep hover:bg-jikkei/5"
          >
            Yêu cầu báo giá đoàn
          </Link>
        </aside>
      </section>
    </>
  )
}

type InfoPillProps = {
  icon: ComponentType<{ size?: number; weight?: 'duotone'; className?: string }>
  label: string
  value: string
}

function InfoPill({ icon: Icon, label, value }: InfoPillProps) {
  return (
    <div className="rounded-lg border border-line bg-surface p-4 shadow-sm">
      <Icon size={24} weight="duotone" className="text-jikkei" />
      <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-muted">{label}</p>
      <p className="mt-1 text-base font-black text-ink">{value}</p>
    </div>
  )
}
