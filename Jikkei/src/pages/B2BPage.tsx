import { Buildings, GraduationCap, UsersThree } from '@phosphor-icons/react'
import { type FormEvent, useState } from 'react'
import { FormField, SelectField, SubmitState, TextAreaField } from '../components/FormField'
import { PageHeader } from '../components/PageHeader'
import { submitB2BQuoteRequest } from '../lib/api'

const packages = [
  { title: 'Trường học', icon: GraduationCap, text: 'Lịch trình tham quan, hoạt động nhóm và gợi ý F&B cho học sinh.' },
  { title: 'Công ty du lịch', icon: UsersThree, text: 'Gói đoàn theo số lượng khách, khung giờ và nhu cầu dịch vụ.' },
  { title: 'Doanh nghiệp', icon: Buildings, text: 'Team building, sự kiện nội bộ, family day và thuê khu vực.' },
]

export function B2BPage() {
  const [status, setStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('saving')
    setMessage('Đang gửi yêu cầu báo giá...')
    const formData = new FormData(event.currentTarget)
    const payload = {
      ...Object.fromEntries(formData.entries()),
      fnbRequired: formData.get('fnbRequired') === 'on',
    }
    const result = await submitB2BQuoteRequest(payload)

    if (result.ok) {
      setStatus('success')
      setMessage('')
      event.currentTarget.reset()
      return
    }

    setStatus('error')
    setMessage(result.message ?? 'Không gửi được yêu cầu báo giá.')
  }

  return (
    <>
      <PageHeader
        eyebrow="B2B"
        title="Gói đoàn cho trường học, công ty du lịch và doanh nghiệp."
        description="Đối tác không cần tài khoản riêng. Chỉ cần gửi form, admin sẽ tiếp nhận và liên hệ lại để tư vấn hoặc báo giá."
      />

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {packages.map((item) => (
            <article key={item.title} className="rounded-lg border border-line bg-surface p-5 shadow-sm">
              <item.icon size={30} weight="duotone" className="text-jikkei" />
              <h2 className="mt-4 text-xl font-black text-ink">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit} className="rounded-lg border border-line bg-surface p-5 shadow-sm">
          <h2 className="text-2xl font-black text-ink">Yêu cầu báo giá đoàn</h2>
          <p className="mt-2 text-sm leading-6 text-muted">Lead sẽ lưu vào `b2b_quote_requests` để admin theo dõi trạng thái xử lý.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <FormField label="Tên tổ chức" name="organizationName" required placeholder="Tên trường/công ty/đơn vị" />
            <FormField label="Người liên hệ" name="contactName" required placeholder="Đinh Đình Thành" />
            <FormField label="Số điện thoại" name="phone" required placeholder="0900 000 000" />
            <FormField label="Email" name="email" type="email" placeholder="email@example.com" />
            <SelectField
              label="Loại nhu cầu"
              name="requestType"
              required
              options={[
                { label: 'Tham quan đoàn', value: 'group_visit' },
                { label: 'Trường học', value: 'school_trip' },
                { label: 'Team building', value: 'team_building' },
                { label: 'Tổ chức sự kiện', value: 'event' },
              ]}
            />
            <FormField label="Ngày dự kiến" name="expectedDate" type="date" />
            <FormField label="Số lượng khách" name="guestCount" type="number" placeholder="120" />
            <label className="flex min-h-12 items-center gap-3 rounded-lg border border-line bg-white px-4 text-sm font-semibold text-ink">
              <input name="fnbRequired" type="checkbox" className="size-4 accent-jikkei" />
              Có nhu cầu F&B
            </label>
          </div>
          <div className="mt-4">
            <TextAreaField label="Nội dung bổ sung" name="message" placeholder="Ghi chú thêm về lịch trình, ngân sách, yêu cầu dịch vụ." />
          </div>
          <div className="mt-5 grid gap-4">
            <SubmitState status={status} errorMessage={message} successMessage="Đã gửi yêu cầu B2B. Admin sẽ liên hệ lại để tư vấn." />
            <button
              disabled={status === 'saving'}
              className="rounded-lg bg-jikkei px-5 py-3 text-sm font-bold text-white transition hover:bg-jikkei-deep active:translate-y-px disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'saving' ? 'Đang gửi...' : 'Gửi yêu cầu báo giá'}
            </button>
          </div>
        </form>
      </section>
    </>
  )
}
