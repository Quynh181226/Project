import { EnvelopeSimple, MapPin, Phone, Question } from '@phosphor-icons/react'
import { type FormEvent, useState } from 'react'
import { FormField, SelectField, SubmitState, TextAreaField } from '../components/FormField'
import { PageHeader } from '../components/PageHeader'
import { submitContactLead } from '../lib/api'

const faqItems = [
  'Giờ mở cửa và thời điểm nên đến?',
  'Giá vé trẻ em/người lớn áp dụng thế nào?',
  'Có hỗ trợ đoàn trường học hoặc công ty không?',
  'Nếu đặt vé online thì thanh toán ở đâu?',
]

export function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('saving')
    setMessage('Đang gửi liên hệ...')
    const formData = new FormData(event.currentTarget)
    const payload = Object.fromEntries(formData.entries())
    const result = await submitContactLead(payload)

    if (result.ok) {
      setStatus('success')
      setMessage('')
      event.currentTarget.reset()
      return
    }

    setStatus('error')
    setMessage(result.message ?? 'Không gửi được liên hệ.')
  }

  return (
    <>
      <PageHeader
        eyebrow="Liên hệ"
        title="Hỏi nhanh, nhận tư vấn đoàn hoặc gửi yêu cầu hỗ trợ."
        description="Khách tham quan, đối tác B2B và ứng viên có thể liên hệ qua form. Admin sẽ tiếp nhận và phản hồi thủ công."
      />

      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <aside className="grid gap-4">
          <div className="rounded-lg border border-line bg-surface p-5">
            <Phone size={26} weight="duotone" className="text-jikkei" />
            <h2 className="mt-3 text-xl font-black text-ink">Hotline</h2>
            <p className="mt-2 text-sm leading-6 text-muted">0900 000 000, dùng cho hỗ trợ vé, giờ mở cửa và thông tin đoàn.</p>
          </div>
          <div className="rounded-lg border border-line bg-surface p-5">
            <EnvelopeSimple size={26} weight="duotone" className="text-jikkei" />
            <h2 className="mt-3 text-xl font-black text-ink">Email</h2>
            <p className="mt-2 text-sm leading-6 text-muted">contact@jikkei.example, dùng cho báo giá B2B và hợp tác truyền thông.</p>
          </div>
          <div className="rounded-lg border border-line bg-surface p-5">
            <MapPin size={26} weight="duotone" className="text-jikkei" />
            <h2 className="mt-3 text-xl font-black text-ink">Địa chỉ</h2>
            <p className="mt-2 text-sm leading-6 text-muted">Khu vui chơi Jikkei, địa chỉ sẽ được cập nhật khi triển khai nội dung thật.</p>
          </div>
          <div className="rounded-lg border border-line bg-surface p-5">
            <Question size={26} weight="duotone" className="text-jikkei" />
            <h2 className="mt-3 text-xl font-black text-ink">FAQ nhanh</h2>
            <div className="mt-3 grid gap-2">
              {faqItems.map((item) => (
                <p key={item} className="rounded-lg bg-paper px-3 py-2 text-sm font-semibold text-ink">
                  {item}
                </p>
              ))}
            </div>
          </div>
        </aside>

        <form onSubmit={handleSubmit} className="rounded-lg border border-line bg-surface p-5 shadow-sm">
          <h2 className="text-2xl font-black text-ink">Gửi yêu cầu liên hệ</h2>
          <p className="mt-2 text-sm leading-6 text-muted">Thông tin sẽ được lưu thành lead để admin xử lý trong khu quản trị.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <FormField label="Họ và tên" name="fullName" required placeholder="Nguyễn Văn A" />
            <FormField label="Số điện thoại" name="phone" required placeholder="0900 000 000" />
            <FormField label="Email" name="email" type="email" placeholder="email@example.com" />
            <SelectField
              label="Loại yêu cầu"
              name="requestType"
              required
              options={[
                { label: 'Hỏi thông tin chung', value: 'general' },
                { label: 'Hỗ trợ vé', value: 'ticket_support' },
                { label: 'Tư vấn đoàn/B2B', value: 'b2b' },
                { label: 'Truyền thông/hợp tác', value: 'partnership' },
              ]}
            />
          </div>
          <div className="mt-4">
            <TextAreaField label="Nội dung" name="message" required placeholder="Bạn cần Jikkei hỗ trợ điều gì?" />
          </div>
          <div className="mt-5 grid gap-4">
            <SubmitState status={status} errorMessage={message} successMessage="Đã gửi liên hệ. Admin sẽ phản hồi lại sớm." />
            <button
              disabled={status === 'saving'}
              className="rounded-lg bg-jikkei px-5 py-3 text-sm font-bold text-white transition hover:bg-jikkei-deep active:translate-y-px disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'saving' ? 'Đang gửi...' : 'Gửi liên hệ'}
            </button>
          </div>
        </form>
      </section>
    </>
  )
}
