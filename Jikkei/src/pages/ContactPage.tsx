import { EnvelopeSimple, MapPin, Phone, Question } from '@phosphor-icons/react'
import { type FormEvent, useState } from 'react'
import { FormField, SelectField, SubmitState, TextAreaField } from '../components/FormField'
import { PageHeader } from '../components/PageHeader'
import { submitContactLead } from '../lib/api'

const faqItems = [
  'Đặt món trực tuyến tại FoodCourt có cần đăng nhập tài khoản không?',
  'Khung giờ mở cửa của các gian hàng tại FoodCourt?',
  'Tôi có thể yêu cầu xuất hóa đơn VAT cho đơn hàng tiệc B2B không?',
  'Hình thức thanh toán nào được chấp nhận tại FoodCourt?',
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
    setMessage(result.message ?? 'Không thể gửi liên hệ.')
  }

  return (
    <>
      <PageHeader
        eyebrow="Liên Hệ"
        title="Gửi thắc mắc, đóng góp ý kiến hoặc yêu cầu hỗ trợ."
        description="Đội ngũ hỗ trợ FoodCourt luôn sẵn sàng giải đáp thắc mắc của quý khách về gian hàng, món ăn, quy trình đặt hàng và dịch vụ B2B."
      />

      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <aside className="grid gap-4">
          <div className="rounded-xl border border-line bg-surface p-5 shadow-xs">
            <Phone size={24} weight="duotone" className="text-orange-600" />
            <h2 className="mt-2 text-lg font-black text-ink">Hotline Hỗ Trợ</h2>
            <p className="mt-1 text-sm text-muted">1900 6868 - Hỗ trợ đặt món và phản hồi dịch vụ.</p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-5 shadow-xs">
            <EnvelopeSimple size={24} weight="duotone" className="text-orange-600" />
            <h2 className="mt-2 text-lg font-black text-ink">Email Phản Hồi</h2>
            <p className="mt-1 text-sm text-muted">support@foodcourt.vn</p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-5 shadow-xs">
            <MapPin size={24} weight="duotone" className="text-orange-600" />
            <h2 className="mt-2 text-lg font-black text-ink">Địa Chỉ Trung Tâm</h2>
            <p className="mt-1 text-sm text-muted">Khu Ẩm Thực FoodCourt - Tầng 1 Trung Tâm Thương Mại</p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-5 shadow-xs">
            <Question size={24} weight="duotone" className="text-orange-600" />
            <h2 className="mt-2 text-lg font-black text-ink">Câu Hỏi Thường Gặp</h2>
            <div className="mt-3 space-y-2">
              {faqItems.map((item) => (
                <p key={item} className="rounded-lg bg-paper p-3 text-xs font-semibold text-ink border border-line">
                  {item}
                </p>
              ))}
            </div>
          </div>
        </aside>

        <form onSubmit={handleSubmit} className="rounded-xl border border-line bg-surface p-6 shadow-sm">
          <h2 className="text-2xl font-black text-ink">Gửi Thông Tin Liên Hệ</h2>
          <p className="mt-1 text-sm text-muted">Vui lòng điền thông tin chi tiết để chúng tôi tiếp nhận và giải đáp sớm nhất.</p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <FormField label="Họ và tên *" name="fullName" required placeholder="Nguyễn Văn A" />
            <FormField label="Số điện thoại *" name="phone" required placeholder="0912 345 678" />
            <FormField label="Email" name="email" type="email" placeholder="email@example.com" />
            <SelectField
              label="Loại thắc mắc *"
              name="requestType"
              required
              options={[
                { label: 'Hỏi thông tin gian hàng & món ăn', value: 'general' },
                { label: 'Hỗ trợ sự cố đơn hàng', value: 'order_support' },
                { label: 'Góp ý chất lượng dịch vụ', value: 'feedback' },
                { label: 'Đăng ký thuê gian hàng ẩm thực', value: 'stall_rental' },
              ]}
            />
          </div>

          <div className="mt-4">
            <TextAreaField label="Nội dung cần hỗ trợ *" name="message" required placeholder="Nhập nội dung thắc mắc hoặc phản hồi của bạn..." />
          </div>

          <div className="mt-6 space-y-3">
            <SubmitState status={status} errorMessage={message} successMessage="Đã gửi thông tin liên hệ thành công. Chúng tôi sẽ phản hồi sớm!" />
            <button
              disabled={status === 'saving'}
              className="rounded-lg bg-orange-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-700 active:translate-y-px disabled:opacity-70"
            >
              {status === 'saving' ? 'Đang gửi...' : 'GỬI LIÊN HỆ'}
            </button>
          </div>
        </form>
      </section>
    </>
  )
}
