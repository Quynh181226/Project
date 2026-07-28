import { Buildings, GraduationCap, UsersThree } from '@phosphor-icons/react'
import { type FormEvent, useState } from 'react'
import { FormField, SelectField, SubmitState, TextAreaField } from '../components/FormField'
import { PageHeader } from '../components/PageHeader'
import { submitCateringRequest } from '../lib/api'

const packages = [
  { title: 'Tiệc Công Ty & Đoàn Doanh Nghiệp', icon: Buildings, text: 'Phục vụ tiệc buffet, set menu tiệc trưa/tối cho sự kiện nội bộ, Year End Party, Family Day.' },
  { title: 'Đoàn Học Sinh & Trường Học', icon: GraduationCap, text: 'Thực đơn đảm bảo dinh dưỡng, vị dễ ăn, khu vực ngồi tập trung an toàn cho học sinh.' },
  { title: 'Đoàn Du Lịch & Hội Nhóm', icon: UsersThree, text: 'Gói ăn uống theo số lượng khách, thời gian phục vụ linh hoạt, tư vấn món theo yêu cầu.' },
]

export function B2BPage() {
  const [status, setStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('saving')
    setMessage('Đang gửi yêu cầu đặt tiệc B2B...')

    const formData = new FormData(event.currentTarget)
    const payload = {
      ...Object.fromEntries(formData.entries()),
      fnbRequired: formData.get('fnbRequired') === 'on',
    }

    const result = await submitCateringRequest(payload)

    if (result.ok) {
      setStatus('success')
      setMessage('')
      event.currentTarget.reset()
      return
    }

    setStatus('error')
    setMessage(result.message ?? 'Không thể gửi yêu cầu báo giá.')
  }

  return (
    <>
      <PageHeader
        eyebrow="Dịch Vụ B2B & Đặt Tiệc"
        title="Dịch vụ catering, tiệc công ty và gói ăn uống cho đoàn đông."
        description="Đăng ký tư vấn thực đơn riêng cho doanh nghiệp, trường học và đoàn tham quan. Chuyên viên FoodCourt sẽ liên hệ báo giá trong vòng 30 phút."
      />

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {packages.map((item) => (
            <article key={item.title} className="rounded-xl border border-line bg-surface p-5 shadow-sm">
              <item.icon size={30} weight="duotone" className="text-orange-600" />
              <h2 className="mt-4 text-xl font-black text-ink">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit} className="rounded-xl border border-line bg-surface p-6 shadow-sm">
          <h2 className="text-2xl font-black text-ink">Yêu Cầu Báo Giá Tiệc & Đoàn</h2>
          <p className="mt-1 text-sm leading-6 text-muted">Vui lòng điền thông tin bên dưới, nhân viên tư vấn FoodCourt sẽ hỗ trợ ngay.</p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <FormField label="Tên công ty / Trường học / Đoàn *" name="organizationName" required placeholder="Ví dụ: Công ty ABC" />
            <FormField label="Người đại diện liên hệ *" name="contactName" required placeholder="Ví dụ: Nguyễn Văn A" />
            <FormField label="Số điện thoại liên hệ *" name="phone" required placeholder="0912 345 678" />
            <FormField label="Email" name="email" type="email" placeholder="email@example.com" />
            <SelectField
              label="Nhu cầu dịch vụ *"
              name="requestType"
              required
              options={[
                { label: '🍱 Tiệc Buffet B2B', value: 'catering_buffet' },
                { label: '🏢 Cơm trưa văn phòng định kỳ', value: 'office_lunch' },
                { label: '🎓 Đoàn trường học', value: 'school_group' },
                { label: '🚌 Đoàn du lịch', value: 'tour_group' },
                { label: '🎉 Sự kiện đặc biệt', value: 'special_event' },
              ]}
            />
            <FormField label="Ngày dự kiến tổ chức" name="expectedDate" type="date" />
            <FormField label="Số lượng khách dự kiến" name="guestCount" type="number" placeholder="Ví dụ: 50" />
            <label className="flex min-h-12 items-center gap-3 rounded-lg border border-line bg-paper px-4 text-sm font-semibold text-ink cursor-pointer">
              <input name="fnbRequired" type="checkbox" defaultChecked className="size-4 accent-orange-600" />
              Yêu cầu dịch vụ đồ uống & tráng miệng đi kèm
            </label>
          </div>

          <div className="mt-4">
            <TextAreaField label="Nội dung ghi chú thêm" name="message" placeholder="Ví dụ: Ngân sách dự kiến/khách, yêu cầu món chay, món dị ứng..." />
          </div>

          <div className="mt-6 space-y-3">
            <SubmitState status={status} errorMessage={message} successMessage="Đã gửi yêu cầu đặt tiệc B2B thành công! Chuyên viên FoodCourt sẽ liên hệ lại quý khách sớm nhất." />
            <button
              disabled={status === 'saving'}
              className="rounded-lg bg-orange-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-700 active:translate-y-px disabled:opacity-70"
            >
              {status === 'saving' ? 'Đang gửi...' : 'GỬI YÊU CẦU BÁO GIÁ TIỆC'}
            </button>
          </div>
        </form>
      </section>
    </>
  )
}
