import { Briefcase, Clock, MapPin } from '@phosphor-icons/react'
import { type FormEvent, useEffect, useState } from 'react'
import { FormField, SelectField, SubmitState, TextAreaField } from '../components/FormField'
import { PageHeader } from '../components/PageHeader'
import { fallbackJobs, type JobPost } from '../data/publicContent'
import { getJobsData, submitJobApplication } from '../lib/api'

export function CareersPage() {
  const [jobs, setJobs] = useState<JobPost[]>(fallbackJobs)
  const [status, setStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  useEffect(() => {
    let mounted = true

    getJobsData().then((data) => {
      if (mounted) {
        setJobs(data || fallbackJobs)
      }
    })

    return () => {
      mounted = false
    }
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('saving')
    setMessage('Đang gửi hồ sơ...')

    const formData = new FormData(event.currentTarget)
    const result = await submitJobApplication(Object.fromEntries(formData.entries()))

    if (result.ok) {
      setStatus('success')
      setMessage('')
      event.currentTarget.reset()
      return
    }

    setStatus('error')
    setMessage(result.message ?? 'Không thể gửi hồ sơ ứng tuyển.')
  }

  return (
    <>
      <PageHeader
        eyebrow="Tuyển Dụng"
        title="Gia nhập đội ngũ vận hành & dịch vụ tại FoodCourt."
        description="Cơ hội làm việc trong môi trường ẩm thực năng động, chuyên nghiệp với chế độ đãi ngộ hấp dẫn."
      />

      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="space-y-4">
          <h2 className="text-xl font-black text-ink">Vị Trí Đang Tuyển Dụng ({jobs.length})</h2>
          {jobs.map((job) => (
            <article key={job.id} className="rounded-xl border border-line bg-surface p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-lg bg-orange-100 text-orange-600">
                  <Briefcase size={20} weight="duotone" />
                </span>
                <div>
                  <h3 className="text-lg font-black text-ink">{job.title}</h3>
                  <p className="text-xs font-bold text-orange-600">{job.department}</p>
                </div>
              </div>

              <p className="mt-3 text-sm leading-6 text-muted">{job.description}</p>
              {job.requirements && <p className="mt-2 text-xs text-ink"><strong>Yêu cầu:</strong> {job.requirements}</p>}

              <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-muted pt-3 border-t border-line">
                <span className="inline-flex items-center gap-1 rounded-md bg-paper px-2.5 py-1">
                  <Clock size={14} /> {job.employment_type}
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-paper px-2.5 py-1">
                  <MapPin size={14} /> {job.location}
                </span>
              </div>
            </article>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="h-fit rounded-xl border border-line bg-surface p-6 shadow-sm">
          <h2 className="text-2xl font-black text-ink">Nộp Hồ Sơ Ứng Tuyển</h2>
          <p className="mt-1 text-sm text-muted">Điền thông tin và đính kèm link CV của bạn bên dưới.</p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <SelectField
              label="Vị trí ứng tuyển *"
              name="jobPostId"
              options={jobs.map((job) => ({ label: job.title, value: job.id }))}
            />
            <FormField label="Họ và tên *" name="fullName" required placeholder="Nguyễn Văn A" />
            <FormField label="Email *" name="email" type="email" required placeholder="email@example.com" />
            <FormField label="Số điện thoại" name="phone" placeholder="0912 345 678" />
            <FormField label="Link CV / Portfolio" name="cvUrl" placeholder="https://drive.google.com/..." />
          </div>

          <div className="mt-4">
            <TextAreaField label="Ghi chú ứng tuyển" name="coverNote" placeholder="Giới thiệu bản thân, thời gian có thể bắt đầu làm việc..." />
          </div>

          <div className="mt-6 space-y-3">
            <SubmitState status={status} errorMessage={message} successMessage="Đã nộp hồ sơ ứng tuyển thành công! Bộ phận nhân sự sẽ xem và liên hệ lại." />
            <button
              disabled={status === 'saving'}
              className="rounded-lg bg-orange-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-700 active:translate-y-px disabled:opacity-70"
            >
              {status === 'saving' ? 'Đang gửi...' : 'NỘP HỒ SƠ ỨNG TUYỂN'}
            </button>
          </div>
        </form>
      </section>
    </>
  )
}
