import { ArrowSquareOut, CheckCircle, ShieldCheck } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import { PageHeader } from '../components/PageHeader'
import { fallbackTickets, formatTicketPrice, type TicketProduct } from '../data/publicContent'
import { getTicketsData } from '../lib/api'

export function TicketsPage() {
  const [tickets, setTickets] = useState<TicketProduct[]>(fallbackTickets)

  useEffect(() => {
    let mounted = true

    getTicketsData().then((data) => {
      if (mounted) {
        setTickets(data)
      }
    })

    return () => {
      mounted = false
    }
  }, [])

  return (
    <>
      <PageHeader
        eyebrow="Giá vé"
        title="Bảng giá minh bạch, CTA đặt vé chuyển sang hệ thống bán vé ngoài."
        description="Website chỉ giới thiệu giá vé, combo và điều kiện áp dụng. Thanh toán và xuất vé được xử lý bởi hệ thống bán vé riêng."
      />

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-3">
          {tickets.map((ticket) => (
            <article key={ticket.id} className="flex min-h-[360px] flex-col rounded-lg border border-line bg-surface p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-2xl font-black text-ink">{ticket.name}</h2>
                <TicketBadge />
              </div>
              <p className="mt-4 text-sm leading-6 text-muted">{ticket.description}</p>
              <p className="mt-6 text-3xl font-black text-coral">{formatTicketPrice(ticket)}</p>
              <div className="mt-5 flex gap-2 text-sm leading-6 text-ink">
                <CheckCircle size={20} weight="duotone" className="mt-0.5 shrink-0 text-jikkei" />
                <span>{ticket.conditions}</span>
              </div>
              <a
                href={ticket.booking_url}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-jikkei px-5 py-3 text-sm font-bold text-white transition hover:bg-jikkei-deep active:translate-y-px"
              >
                Đặt vé ngoài hệ thống <ArrowSquareOut size={18} weight="bold" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-8 flex gap-3 rounded-lg border border-jikkei/20 bg-jikkei/5 p-5 text-sm leading-6 text-ink">
          <ShieldCheck size={24} weight="duotone" className="shrink-0 text-jikkei-deep" />
          <p>
            Jikkei không nhập thông tin thẻ, không lưu giao dịch thanh toán và không tự phát hành vé. Nếu link đặt vé chưa được cấu hình,
            khách sẽ được hướng dẫn liên hệ hotline hoặc form liên hệ.
          </p>
        </div>
      </section>
    </>
  )
}

function TicketBadge() {
  return (
    <span className="inline-flex rounded-full bg-sun/20 px-3 py-1 text-xs font-black text-ink">
      Redirect
    </span>
  )
}
