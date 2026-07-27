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
        setJobs(data)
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
    setMessage(result.message ?? 'Không gửi được hồ sơ.')
  }

  return (
    <>
      <PageHeader
        eyebrow="Tuyển dụng"
        title="Cơ hội làm việc trong hệ sinh thái trải nghiệm của Jikkei."
        description="Ứng viên không cần tài khoản. Form ứng tuyển sẽ lưu hồ sơ để admin xem và xử lý thủ công."
      />

      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="grid gap-4">
          {jobs.map((job) => (
            <article key={job.id} className="rounded-lg border border-line bg-surface p-5 shadow-sm">
              <Briefcase size={28} weight="duotone" className="text-jikkei" />
              <h2 className="mt-3 text-xl font-black text-ink">{job.title}</h2>
              <p className="mt-2 text-sm font-bold text-jikkei-deep">{job.department}</p>
              <p className="mt-3 text-sm leading-6 text-muted">{job.description}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-sm font-semibold text-muted">
                <span className="inline-flex items-center gap-1 rounded-lg bg-paper px-3 py-1">
                  <Clock size={16} /> {job.employment_type}
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg bg-paper px-3 py-1">
                  <MapPin size={16} /> {job.location}
                </span>
              </div>
            </article>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="rounded-lg border border-line bg-surface p-5 shadow-sm">
          <h2 className="text-2xl font-black text-ink">Nộp hồ sơ</h2>
          <p className="mt-2 text-sm leading-6 text-muted">Ở phase này CV dùng dạng link tệp đã upload hoặc link portfolio.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <SelectField
              label="Vị trí ứng tuyển"
              name="jobPostId"
              options={jobs.map((job) => ({ label: job.title, value: job.id }))}
            />
            <FormField label="Họ và tên" name="fullName" required placeholder="Nguyễn Văn A" />
            <FormField label="Email" name="email" type="email" required placeholder="email@example.com" />
            <FormField label="Số điện thoại" name="phone" placeholder="0900 000 000" />
            <FormField label="Link CV/Portfolio" name="cvUrl" placeholder="https://..." />
          </div>
          <div className="mt-4">
            <TextAreaField label="Ghi chú ứng tuyển" name="coverNote" placeholder="Giới thiệu ngắn về kinh nghiệm hoặc lịch có thể làm." />
          </div>
          <div className="mt-5 grid gap-4">
            <SubmitState status={status} errorMessage={message} successMessage="Đã gửi hồ sơ. Admin sẽ xem và phản hồi nếu phù hợp." />
            <button
              disabled={status === 'saving'}
              className="rounded-lg bg-jikkei px-5 py-3 text-sm font-bold text-white transition hover:bg-jikkei-deep active:translate-y-px disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'saving' ? 'Đang gửi...' : 'Gửi hồ sơ'}
            </button>
          </div>
        </form>
      </section>
    </>
  )
}
