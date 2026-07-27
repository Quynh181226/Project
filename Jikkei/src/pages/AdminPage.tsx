import { Briefcase, CalendarDots, ChartBar, EnvelopeSimple, FloppyDisk, ImageSquare, Images, LinkSimple, LockKey, Question, SignOut, Ticket, TreeStructure } from '@phosphor-icons/react'
import { type ComponentType, type FormEvent, type ReactNode, useEffect, useMemo, useState } from 'react'
import { FormField, SelectField, SubmitState, TextAreaField } from '../components/FormField'
import type { ExperienceCategory } from '../data/publicContent'
import {
  getAdminEvents,
  getAdminBanners,
  getAdminExperiences,
  getAdminFaqs,
  getAdminCareers,
  getAdminLeads,
  getAdminMediaAssets,
  getAdminMe,
  getAdminRedirectLinks,
  getAdminSummary,
  getAdminTickets,
  loginAdmin,
  logoutAdmin,
  uploadAdminExperienceImages,
  deleteAdminExperienceImage,
  replyToAdminLead,
  saveAdminEvent,
  saveAdminBanner,
  saveAdminExperience,
  saveAdminFaq,
  saveAdminJobPost,
  saveAdminMediaAsset,
  saveAdminRedirectLink,
  saveAdminTicket,
  updateAdminApplicationStatus,
  updateAdminLeadStatus,
  type AdminB2BLead,
  type AdminBanner,
  type AdminContactLead,
  type AdminEvent,
  type AdminExperience,
  type AdminFaq,
  type AdminJobApplication,
  type AdminJobPost,
  type LeadPagination,
  type AdminMediaAsset,
  type AdminRedirectLink,
  type AdminSession,
  type AdminSummary,
  type AdminTicket,
} from '../lib/api'

type AdminTab = 'overview' | 'media' | 'banners' | 'experiences' | 'tickets' | 'redirects' | 'events' | 'faqs' | 'leads' | 'careers'
type SaveState = 'idle' | 'saving' | 'success' | 'error'

const emptySummary: AdminSummary = {
  content: {
    experiences: 0,
    tickets: 0,
    events: 0,
    faqs: 0,
    jobs: 0,
    media: 0,
    banners: 0,
    redirects: 0,
  },
  leads: {
    contacts: 0,
    contactNew: 0,
    b2b: 0,
    b2bNew: 0,
  },
  applications: {
    total: 0,
    new: 0,
  },
}

const emptyLeadPagination: LeadPagination = {
  page: 1,
  pageSize: 10,
  total: 0,
  totalPages: 1,
}

export function AdminPage() {
  const [session, setSession] = useState<AdminSession | null>(null)
  const [checkingSession, setCheckingSession] = useState(true)
  const [loginStatus, setLoginStatus] = useState<SaveState>('idle')
  const [loginMessage, setLoginMessage] = useState('')
  const [activeTab, setActiveTab] = useState<AdminTab>('overview')
  const [summary, setSummary] = useState<AdminSummary>(emptySummary)
  const [mediaAssets, setMediaAssets] = useState<AdminMediaAsset[]>([])
  const [banners, setBanners] = useState<AdminBanner[]>([])
  const [categories, setCategories] = useState<ExperienceCategory[]>([])
  const [experiences, setExperiences] = useState<AdminExperience[]>([])
  const [tickets, setTickets] = useState<AdminTicket[]>([])
  const [redirectLinks, setRedirectLinks] = useState<AdminRedirectLink[]>([])
  const [events, setEvents] = useState<AdminEvent[]>([])
  const [faqs, setFaqs] = useState<AdminFaq[]>([])
  const [contactLeads, setContactLeads] = useState<AdminContactLead[]>([])
  const [b2bLeads, setB2bLeads] = useState<AdminB2BLead[]>([])
  const [contactLeadPagination, setContactLeadPagination] = useState<LeadPagination>(emptyLeadPagination)
  const [b2bLeadPagination, setB2bLeadPagination] = useState<LeadPagination>(emptyLeadPagination)
  const [jobs, setJobs] = useState<AdminJobPost[]>([])
  const [applications, setApplications] = useState<AdminJobApplication[]>([])
  const [selectedExperienceId, setSelectedExperienceId] = useState('')
  const [selectedMediaId, setSelectedMediaId] = useState('')
  const [selectedBannerId, setSelectedBannerId] = useState('')
  const [selectedTicketId, setSelectedTicketId] = useState('')
  const [selectedRedirectId, setSelectedRedirectId] = useState('')
  const [selectedEventId, setSelectedEventId] = useState('')
  const [selectedFaqId, setSelectedFaqId] = useState('')
  const [selectedJobId, setSelectedJobId] = useState('')
  const [saveState, setSaveState] = useState<SaveState>('idle')
  const [saveMessage, setSaveMessage] = useState('')

  useEffect(() => {
    setSaveState('idle')
    setSaveMessage('')
  }, [activeTab])

  useEffect(() => {
    let mounted = true
    getAdminMe().then((result) => {
      if (!mounted) {
        return
      }
      if (result.ok) {
        setSession(result.session)
      }
      setCheckingSession(false)
    })
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    if (!session?.accessToken) {
      return
    }

    let mounted = true

    Promise.all([
      getAdminSummary(session.accessToken),
      getAdminMediaAssets(session.accessToken),
      getAdminBanners(session.accessToken),
      getAdminExperiences(session.accessToken),
      getAdminTickets(session.accessToken),
      getAdminRedirectLinks(session.accessToken),
      getAdminEvents(session.accessToken),
      getAdminFaqs(session.accessToken),
      getAdminLeads(session.accessToken),
      getAdminCareers(session.accessToken),
    ]).then(([summaryResult, mediaResult, bannerResult, experienceResult, ticketResult, redirectResult, eventResult, faqResult, leadResult, careerResult]) => {
      if (!mounted) {
        return
      }

      if (summaryResult.ok) {
        setSummary(summaryResult.data)
      }

      if (mediaResult.ok) {
        setMediaAssets(mediaResult.data)
        setSelectedMediaId(mediaResult.data[0]?.id ?? '')
      }

      if (bannerResult.ok) {
        setBanners(bannerResult.data)
        setSelectedBannerId(bannerResult.data[0]?.id ?? '')
      }

      if (experienceResult.ok) {
        setCategories(experienceResult.data.categories)
        setExperiences(experienceResult.data.experiences)
        setSelectedExperienceId(experienceResult.data.experiences[0]?.id ?? '')
      }

      if (ticketResult.ok) {
        setTickets(ticketResult.data)
        setSelectedTicketId(ticketResult.data[0]?.id ?? '')
      }

      if (redirectResult.ok) {
        setRedirectLinks(redirectResult.data)
        setSelectedRedirectId(redirectResult.data[0]?.id ?? '')
      }

      if (eventResult.ok) {
        setEvents(eventResult.data)
        setSelectedEventId(eventResult.data[0]?.id ?? '')
      }

      if (faqResult.ok) {
        setFaqs(faqResult.data)
        setSelectedFaqId(faqResult.data[0]?.id ?? '')
      }

      if (leadResult.ok) {
        setContactLeads(leadResult.data.contacts.items)
        setB2bLeads(leadResult.data.b2b.items)
        setContactLeadPagination(leadResult.data.contacts.pagination)
        setB2bLeadPagination(leadResult.data.b2b.pagination)
      }

      if (careerResult.ok) {
        setJobs(careerResult.data.jobs)
        setApplications(careerResult.data.applications)
        setSelectedJobId(careerResult.data.jobs[0]?.id ?? '')
      }
    })

    return () => {
      mounted = false
    }
  }, [session?.accessToken])

  const selectedExperience = useMemo(
    () => selectedExperienceId ? experiences.find((item) => item.id === selectedExperienceId) : undefined,
    [experiences, selectedExperienceId],
  )
  const selectedMedia = useMemo(
    () => selectedMediaId ? mediaAssets.find((item) => item.id === selectedMediaId) : undefined,
    [mediaAssets, selectedMediaId],
  )
  const selectedBanner = useMemo(
    () => selectedBannerId ? banners.find((item) => item.id === selectedBannerId) : undefined,
    [banners, selectedBannerId],
  )
  const selectedTicket = useMemo(
    () => selectedTicketId ? tickets.find((item) => item.id === selectedTicketId) : undefined,
    [tickets, selectedTicketId],
  )
  const selectedRedirect = useMemo(
    () => selectedRedirectId ? redirectLinks.find((item) => item.id === selectedRedirectId) : undefined,
    [redirectLinks, selectedRedirectId],
  )
  const selectedEvent = useMemo(
    () => selectedEventId ? events.find((item) => item.id === selectedEventId) : undefined,
    [events, selectedEventId],
  )
  const selectedFaq = useMemo(
    () => selectedFaqId ? faqs.find((item) => item.id === selectedFaqId) : undefined,
    [faqs, selectedFaqId],
  )
  const selectedJob = useMemo(
    () => selectedJobId ? jobs.find((item) => item.id === selectedJobId) : undefined,
    [jobs, selectedJobId],
  )

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoginStatus('saving')
    setLoginMessage('Đang đăng nhập...')
    const formData = new FormData(event.currentTarget)
    const result = await loginAdmin({
      email: String(formData.get('email') ?? ''),
      password: String(formData.get('password') ?? ''),
    })

    if (!result.ok) {
      setLoginStatus('error')
      setLoginMessage(result.message)
      return
    }

    setSession(result.session)
    setLoginStatus('success')
    setLoginMessage('')
    event.currentTarget.reset()
  }

  async function handleLogout() {
    if (session) {
      await logoutAdmin(session.accessToken)
    }
    setSession(null)
  }

  function resetSaveFeedback() {
    setSaveState('idle')
    setSaveMessage('')
  }

  function selectItem(setSelectedId: (id: string) => void, id: string) {
    resetSaveFeedback()
    setSelectedId(id)
  }

  async function refreshSummaryData(accessToken: string) {
    const result = await getAdminSummary(accessToken)

    if (result.ok) {
      setSummary(result.data)
    }
  }

  async function refreshMediaData(accessToken: string, preferredId: string) {
    const result = await getAdminMediaAssets(accessToken)

    if (result.ok) {
      setMediaAssets(result.data)
      setSelectedMediaId(result.data.some((item) => item.id === preferredId) ? preferredId : result.data[0]?.id ?? '')
    }
  }

  async function refreshExperienceData(accessToken: string, preferredId: string) {
    const result = await getAdminExperiences(accessToken)

    if (result.ok) {
      setCategories(result.data.categories)
      setExperiences(result.data.experiences)
      setSelectedExperienceId(result.data.experiences.some((item) => item.id === preferredId) ? preferredId : result.data.experiences[0]?.id ?? '')
    }
  }

  async function refreshBannerData(accessToken: string, preferredId: string) {
    const result = await getAdminBanners(accessToken)

    if (result.ok) {
      setBanners(result.data)
      setSelectedBannerId(result.data.some((item) => item.id === preferredId) ? preferredId : result.data[0]?.id ?? '')
    }
  }

  async function refreshTicketData(accessToken: string, preferredId: string) {
    const result = await getAdminTickets(accessToken)

    if (result.ok) {
      setTickets(result.data)
      setSelectedTicketId(result.data.some((item) => item.id === preferredId) ? preferredId : result.data[0]?.id ?? '')
    }
  }

  async function refreshRedirectData(accessToken: string, preferredId: string) {
    const result = await getAdminRedirectLinks(accessToken)

    if (result.ok) {
      setRedirectLinks(result.data)
      setSelectedRedirectId(result.data.some((item) => item.id === preferredId) ? preferredId : result.data[0]?.id ?? '')
    }
  }

  async function refreshEventData(accessToken: string, preferredId: string) {
    const result = await getAdminEvents(accessToken)

    if (result.ok) {
      setEvents(result.data)
      setSelectedEventId(result.data.some((item) => item.id === preferredId) ? preferredId : result.data[0]?.id ?? '')
    }
  }

  async function refreshFaqData(accessToken: string, preferredId: string) {
    const result = await getAdminFaqs(accessToken)

    if (result.ok) {
      setFaqs(result.data)
      setSelectedFaqId(result.data.some((item) => item.id === preferredId) ? preferredId : result.data[0]?.id ?? '')
    }
  }

  async function refreshLeadData(accessToken: string, contactPage = contactLeadPagination.page, b2bPage = b2bLeadPagination.page) {
    const result = await getAdminLeads(accessToken, contactPage, b2bPage)

    if (result.ok) {
      setContactLeads(result.data.contacts.items)
      setB2bLeads(result.data.b2b.items)
      setContactLeadPagination(result.data.contacts.pagination)
      setB2bLeadPagination(result.data.b2b.pagination)
    }
  }

  async function refreshCareerData(accessToken: string, preferredJobId: string) {
    const result = await getAdminCareers(accessToken)

    if (result.ok) {
      setJobs(result.data.jobs)
      setApplications(result.data.applications)
      setSelectedJobId(result.data.jobs.some((item) => item.id === preferredJobId) ? preferredJobId : result.data.jobs[0]?.id ?? '')
    }
  }

  async function handleSaveExperience(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!session) {
      return
    }

    setSaveState('saving')
    setSaveMessage('Đang lưu trải nghiệm và tải lại dữ liệu...')
    const formData = new FormData(event.currentTarget)
    const id = String(formData.get('id') ?? '')
    const result = await saveAdminExperience(session.accessToken, {
      categoryId: String(formData.get('categoryId') ?? ''),
      name: String(formData.get('name') ?? ''),
      slug: String(formData.get('slug') ?? ''),
      summary: String(formData.get('summary') ?? ''),
      description: String(formData.get('description') ?? ''),
      ageRange: String(formData.get('ageRange') ?? ''),
      locationLabel: String(formData.get('locationLabel') ?? ''),
      durationMinutes: Number(formData.get('durationMinutes') ?? 0),
      isFeatured: formData.has('isFeatured'),
      sortOrder: Number(formData.get('sortOrder') ?? 0),
      status: String(formData.get('status') ?? 'published'),
      coverAssetId: String(formData.get('coverAssetId') ?? ''),
    }, id || undefined)

    if (!result.ok) {
      setSaveState('error')
      setSaveMessage(result.message)
      return
    }

    await Promise.all([
      refreshSummaryData(session.accessToken),
      refreshExperienceData(session.accessToken, id),
    ])
    setSaveState('success')
    setSaveMessage('Đã lưu trải nghiệm và cập nhật dashboard.')
  }

  async function handleUploadExperienceImages(files: FileList | null) {
    if (!session || !selectedExperienceId || !files?.length) {
      return
    }

    const selectedFiles = Array.from(files)
    const remaining = 5 - (selectedExperience?.images?.length ?? 0)
    if (selectedFiles.length > remaining) {
      setSaveState('error')
      setSaveMessage(`Chỉ có thể thêm tối đa ${remaining} ảnh.`)
      return
    }

    setSaveState('saving')
    setSaveMessage('Đang tải ảnh lên Cloudinary...')
    const result = await uploadAdminExperienceImages(session.accessToken, selectedExperienceId, selectedFiles)
    if (!result.ok) {
      setSaveState('error')
      setSaveMessage(result.message)
      return
    }

    await refreshExperienceData(session.accessToken, selectedExperienceId)
    setSaveState('success')
    setSaveMessage('Đã tải ảnh trải nghiệm lên Cloudinary.')
  }

  async function handleDeleteExperienceImage(imageId: string) {
    if (!session || !selectedExperienceId) {
      return
    }

    setSaveState('saving')
    setSaveMessage('Đang xóa ảnh...')
    const result = await deleteAdminExperienceImage(session.accessToken, selectedExperienceId, imageId)
    if (!result.ok) {
      setSaveState('error')
      setSaveMessage(result.message)
      return
    }

    await refreshExperienceData(session.accessToken, selectedExperienceId)
    setSaveState('success')
    setSaveMessage('Đã xóa ảnh trải nghiệm.')
  }

  async function handleSaveMedia(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!session) {
      return
    }

    setSaveState('saving')
    setSaveMessage('Đang lưu media asset...')
    const formData = new FormData(event.currentTarget)
    const id = String(formData.get('id') ?? '')
    const optionalNumber = (name: string) => {
      const value = String(formData.get(name) ?? '')
      return value === '' ? undefined : Number(value)
    }
    const result = await saveAdminMediaAsset(session.accessToken, {
      bucket: String(formData.get('bucket') ?? 'public'),
      path: String(formData.get('path') ?? ''),
      altText: String(formData.get('altText') ?? ''),
      mimeType: String(formData.get('mimeType') ?? ''),
      sizeBytes: optionalNumber('sizeBytes'),
      width: optionalNumber('width'),
      height: optionalNumber('height'),
    }, id || undefined)

    if (!result.ok) {
      setSaveState('error')
      setSaveMessage(result.message)
      return
    }

    await refreshMediaData(session.accessToken, id)
    setSaveState('success')
    setSaveMessage('Đã lưu media asset.')
  }

  async function handleSaveBanner(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!session) {
      return
    }

    setSaveState('saving')
    setSaveMessage('Đang lưu banner...')
    const formData = new FormData(event.currentTarget)
    const id = String(formData.get('id') ?? '')
    const result = await saveAdminBanner(session.accessToken, {
      title: String(formData.get('title') ?? ''),
      subtitle: String(formData.get('subtitle') ?? ''),
      ctaLabel: String(formData.get('ctaLabel') ?? ''),
      ctaUrl: String(formData.get('ctaUrl') ?? ''),
      placement: String(formData.get('placement') ?? 'home_hero'),
      sortOrder: Number(formData.get('sortOrder') ?? 0),
      startsAt: String(formData.get('startsAt') ?? ''),
      endsAt: String(formData.get('endsAt') ?? ''),
      status: String(formData.get('status') ?? 'published'),
      sampleImageUrl: String(formData.get('sampleImageUrl') ?? ''),
      imageAssetId: String(formData.get('imageAssetId') ?? ''),
    }, id || undefined)

    if (!result.ok) {
      setSaveState('error')
      setSaveMessage(result.message)
      return
    }

    await refreshBannerData(session.accessToken, id)
    setSaveState('success')
    setSaveMessage('Đã lưu banner/home hero.')
  }

  async function handleSaveTicket(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!session) {
      return
    }

    setSaveState('saving')
    setSaveMessage('Đang lưu giá vé và tải lại dữ liệu...')
    const formData = new FormData(event.currentTarget)
    const id = String(formData.get('id') ?? '')
    const result = await saveAdminTicket(session.accessToken, {
      name: String(formData.get('name') ?? ''),
      description: String(formData.get('description') ?? ''),
      priceAmount: Number(formData.get('priceAmount') ?? 0),
      currency: String(formData.get('currency') ?? 'VND'),
      conditions: String(formData.get('conditions') ?? ''),
      bookingUrl: String(formData.get('bookingUrl') ?? ''),
      sortOrder: Number(formData.get('sortOrder') ?? 0),
      status: String(formData.get('status') ?? 'published'),
    }, id || undefined)

    if (!result.ok) {
      setSaveState('error')
      setSaveMessage(result.message)
      return
    }

    await Promise.all([
      refreshSummaryData(session.accessToken),
      refreshTicketData(session.accessToken, id),
    ])
    setSaveState('success')
    setSaveMessage('Đã lưu giá vé và cập nhật dashboard.')
  }

  async function handleSaveRedirect(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!session) {
      return
    }

    setSaveState('saving')
    setSaveMessage('Đang lưu redirect link...')
    const formData = new FormData(event.currentTarget)
    const id = String(formData.get('id') ?? '')
    const result = await saveAdminRedirectLink(session.accessToken, {
      key: String(formData.get('key') ?? ''),
      label: String(formData.get('label') ?? ''),
      targetUrl: String(formData.get('targetUrl') ?? ''),
      description: String(formData.get('description') ?? ''),
      isActive: formData.has('isActive'),
    }, id || undefined)

    if (!result.ok) {
      setSaveState('error')
      setSaveMessage(result.message)
      return
    }

    await refreshRedirectData(session.accessToken, id)
    setSaveState('success')
    setSaveMessage('Đã lưu redirect link đặt vé.')
  }

  async function handleSaveEvent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!session) {
      return
    }

    setSaveState('saving')
    setSaveMessage('Đang lưu sự kiện và tải lại dữ liệu...')
    const formData = new FormData(event.currentTarget)
    const id = String(formData.get('id') ?? '')
    const result = await saveAdminEvent(session.accessToken, {
      title: String(formData.get('title') ?? ''),
      slug: String(formData.get('slug') ?? ''),
      summary: String(formData.get('summary') ?? ''),
      body: String(formData.get('body') ?? ''),
      eventStartAt: String(formData.get('eventStartAt') ?? ''),
      eventEndAt: String(formData.get('eventEndAt') ?? ''),
      promotionLabel: String(formData.get('promotionLabel') ?? ''),
      sampleImageUrl: String(formData.get('sampleImageUrl') ?? ''),
      coverAssetId: String(formData.get('coverAssetId') ?? ''),
      status: String(formData.get('status') ?? 'published'),
      publishedAt: String(formData.get('publishedAt') ?? ''),
    }, id || undefined)

    if (!result.ok) {
      setSaveState('error')
      setSaveMessage(result.message)
      return
    }

    await Promise.all([
      refreshSummaryData(session.accessToken),
      refreshEventData(session.accessToken, id),
    ])
    setSaveState('success')
    setSaveMessage('Đã lưu sự kiện và cập nhật dashboard.')
  }

  async function handleSaveFaq(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!session) {
      return
    }

    setSaveState('saving')
    setSaveMessage('Đang lưu FAQ và tải lại dữ liệu...')
    const formData = new FormData(event.currentTarget)
    const id = String(formData.get('id') ?? '')
    const result = await saveAdminFaq(session.accessToken, {
      question: String(formData.get('question') ?? ''),
      answer: String(formData.get('answer') ?? ''),
      category: String(formData.get('category') ?? ''),
      sortOrder: Number(formData.get('sortOrder') ?? 0),
      status: String(formData.get('status') ?? 'published'),
    }, id || undefined)

    if (!result.ok) {
      setSaveState('error')
      setSaveMessage(result.message)
      return
    }

    await Promise.all([
      refreshSummaryData(session.accessToken),
      refreshFaqData(session.accessToken, id),
    ])
    setSaveState('success')
    setSaveMessage('Đã lưu FAQ và cập nhật dashboard.')
  }

  async function handleUpdateLeadStatus(type: 'contact' | 'b2b', id: string, status: string) {
    if (!session) {
      return
    }

    setSaveState('saving')
    setSaveMessage('Đang cập nhật trạng thái lead...')
    const result = await updateAdminLeadStatus(session.accessToken, type, id, status)

    if (!result.ok) {
      setSaveState('error')
      setSaveMessage(result.message)
      return
    }

    if (type === 'contact') {
      setContactLeads((items) => items.map((item) => item.id === id ? { ...item, status } : item))
    } else {
      setB2bLeads((items) => items.map((item) => item.id === id ? { ...item, status } : item))
    }
    await Promise.all([
      refreshSummaryData(session.accessToken),
      refreshLeadData(session.accessToken),
    ])
    setSaveState('success')
    setSaveMessage('Đã cập nhật trạng thái lead và dashboard.')
  }

  async function handleChangeLeadPage(type: 'contact' | 'b2b', page: number) {
    if (!session) {
      return
    }

    resetSaveFeedback()
    await refreshLeadData(
      session.accessToken,
      type === 'contact' ? page : contactLeadPagination.page,
      type === 'b2b' ? page : b2bLeadPagination.page,
    )
  }

  async function handleReplyToLead(type: 'contact' | 'b2b', id: string, message: string) {
    if (!session) {
      return false
    }

    setSaveState('saving')
    setSaveMessage('Đang gửi email phản hồi...')
    const result = await replyToAdminLead(session.accessToken, type, id, message)

    if (!result.ok) {
      setSaveState('error')
      setSaveMessage(result.message)
      return false
    }

    setSaveState('success')
    setSaveMessage('Đã gửi email phản hồi cho lead.')
    return true
  }

  async function handleSaveJob(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!session) {
      return
    }

    setSaveState('saving')
    setSaveMessage('Đang lưu tin tuyển dụng và tải lại dữ liệu...')
    const formData = new FormData(event.currentTarget)
    const id = String(formData.get('id') ?? '')
    const result = await saveAdminJobPost(session.accessToken, {
      title: String(formData.get('title') ?? ''),
      slug: String(formData.get('slug') ?? ''),
      department: String(formData.get('department') ?? ''),
      location: String(formData.get('location') ?? ''),
      employmentType: String(formData.get('employmentType') ?? ''),
      description: String(formData.get('description') ?? ''),
      requirements: String(formData.get('requirements') ?? ''),
      benefits: String(formData.get('benefits') ?? ''),
      status: String(formData.get('status') ?? 'published'),
      publishedAt: String(formData.get('publishedAt') ?? ''),
    }, id || undefined)

    if (!result.ok) {
      setSaveState('error')
      setSaveMessage(result.message)
      return
    }

    await Promise.all([
      refreshSummaryData(session.accessToken),
      refreshCareerData(session.accessToken, id),
    ])
    setSaveState('success')
    setSaveMessage('Đã lưu tin tuyển dụng và cập nhật dashboard.')
  }

  async function handleUpdateApplicationStatus(id: string, status: string) {
    if (!session) {
      return
    }

    setSaveState('saving')
    setSaveMessage('Đang cập nhật trạng thái ứng viên...')
    const result = await updateAdminApplicationStatus(session.accessToken, id, status)

    if (!result.ok) {
      setSaveState('error')
      setSaveMessage(result.message)
      return
    }

    setApplications((items) => items.map((item) => item.id === id ? { ...item, status } : item))
    await Promise.all([
      refreshSummaryData(session.accessToken),
      refreshCareerData(session.accessToken, selectedJobId),
    ])
    setSaveState('success')
    setSaveMessage('Đã cập nhật trạng thái ứng viên và dashboard.')
  }

  if (checkingSession) {
    return (
      <section className="grid min-h-[calc(100dvh-72px)] place-items-center bg-paper px-4">
        <p className="rounded-lg border border-line bg-surface px-5 py-4 text-sm font-bold text-muted">Đang kiểm tra phiên admin...</p>
      </section>
    )
  }

  if (!session) {
    return (
      <section className="grid min-h-[calc(100dvh-72px)] place-items-center bg-[linear-gradient(135deg,#f8fafc_0%,#dff5f2_55%,#fff7df_100%)] px-4 py-12">
        <form onSubmit={handleLogin} className="w-full max-w-md rounded-lg border border-line bg-surface p-6 shadow-sm">
          <span className="grid size-12 place-items-center rounded-lg bg-jikkei text-white">
            <LockKey size={24} weight="bold" />
          </span>
          <h1 className="mt-5 text-3xl font-black text-ink">Đăng nhập admin</h1>
          <p className="mt-2 text-sm leading-6 text-muted">Khu vực nội bộ cho chủ dự án quản lý nội dung, lead và redirect đặt vé.</p>
          <div className="mt-6 grid gap-4">
            <FormField label="Email" name="email" type="email" required placeholder="jikkei@dev.com" />
            <FormField label="Mật khẩu" name="password" type="password" required placeholder="hash" />
          </div>
          <div className="mt-5 grid gap-4">
            <SubmitState status={loginStatus} errorMessage={loginMessage} successMessage="Đăng nhập thành công." />
            <button
              disabled={loginStatus === 'saving'}
              className="rounded-lg bg-jikkei px-5 py-3 text-sm font-bold text-white transition hover:bg-jikkei-deep active:translate-y-px disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loginStatus === 'saving' ? 'Đang đăng nhập...' : 'Vào dashboard'}
            </button>
          </div>
        </form>
      </section>
    )
  }

  return (
    <div className="bg-[#f4f8fb]">
      <section className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-jikkei-deep">Admin nội bộ</p>
            <h1 className="mt-3 text-4xl font-black text-ink md:text-5xl">Quản lý nội dung public</h1>
            <p className="mt-3 text-sm leading-6 text-muted">Đang đăng nhập: {session.admin.fullName} · {session.admin.email}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex w-fit items-center justify-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-bold text-ink hover:border-coral hover:text-coral"
          >
            <SignOut size={17} weight="bold" />
            Đăng xuất
          </button>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <div className="flex min-w-max gap-2 pb-1 sm:min-w-0 sm:flex-wrap">
          <TabButton active={activeTab === 'overview'} icon={ChartBar} label="Tổng quan" onClick={() => setActiveTab('overview')} />
          <TabButton active={activeTab === 'media'} icon={Images} label="Media" onClick={() => setActiveTab('media')} />
          <TabButton active={activeTab === 'banners'} icon={ImageSquare} label="Banner" onClick={() => setActiveTab('banners')} />
          <TabButton active={activeTab === 'experiences'} icon={TreeStructure} label="Trải nghiệm" onClick={() => setActiveTab('experiences')} />
          <TabButton active={activeTab === 'tickets'} icon={Ticket} label="Giá vé" onClick={() => setActiveTab('tickets')} />
          <TabButton active={activeTab === 'redirects'} icon={LinkSimple} label="Redirect" onClick={() => setActiveTab('redirects')} />
          <TabButton active={activeTab === 'events'} icon={CalendarDots} label="Sự kiện" onClick={() => setActiveTab('events')} />
          <TabButton active={activeTab === 'faqs'} icon={Question} label="FAQ" onClick={() => setActiveTab('faqs')} />
          <TabButton active={activeTab === 'leads'} icon={EnvelopeSimple} label="Lead" onClick={() => setActiveTab('leads')} />
          <TabButton active={activeTab === 'careers'} icon={Briefcase} label="Tuyển dụng" onClick={() => setActiveTab('careers')} />
          </div>
        </div>

        <div className={activeTab === 'overview' || activeTab === 'leads' || activeTab === 'careers' ? 'mt-6' : 'mt-6 grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]'}>
          {activeTab === 'overview' && (
            <OverviewPanel
              summary={summary}
              contactLeads={contactLeads}
              b2bLeads={b2bLeads}
              applications={applications}
            />
          )}

          {activeTab === 'media' && (
            <>
              <ItemList
                title="Media assets"
                items={mediaAssets.map((item) => ({ id: item.id, title: item.alt_text || item.path, note: `${item.bucket}/${item.path}` }))}
                selectedId={selectedMediaId}
                emptyText="Chưa có media asset."
                onSelect={(id) => selectItem(setSelectedMediaId, id)}
                onCreate={() => selectItem(setSelectedMediaId, '')}
              />
              <MediaForm
                key={selectedMedia?.id ?? 'new-media'}
                asset={selectedMedia}
                onSubmit={handleSaveMedia}
                saveState={saveState}
                saveMessage={saveMessage}
              />
            </>
          )}

          {activeTab === 'banners' && (
            <>
              <ItemList
                title="Danh sách banner"
                items={banners.map((item) => ({ id: item.id, title: item.title, note: item.status ?? 'published' }))}
                selectedId={selectedBannerId}
                emptyText="Chưa có banner."
                onSelect={(id) => selectItem(setSelectedBannerId, id)}
                onCreate={() => selectItem(setSelectedBannerId, '')}
              />
              <BannerForm
                key={selectedBanner?.id ?? 'new-banner'}
                banner={selectedBanner}
                mediaAssets={mediaAssets}
                onSubmit={handleSaveBanner}
                saveState={saveState}
                saveMessage={saveMessage}
              />
            </>
          )}

          {activeTab === 'experiences' && (
            <>
              <ItemList
                title="Danh sách trải nghiệm"
                items={experiences.map((item) => ({ id: item.id, title: item.name, note: item.status ?? 'published' }))}
                selectedId={selectedExperienceId}
                emptyText="Chưa có trải nghiệm."
                onSelect={(id) => selectItem(setSelectedExperienceId, id)}
                onCreate={() => selectItem(setSelectedExperienceId, '')}
              />
              <ExperienceForm
                key={selectedExperience?.id ?? 'new-experience'}
                experience={selectedExperience}
                categories={categories}
                mediaAssets={mediaAssets}
                onSubmit={handleSaveExperience}
                onUploadImages={handleUploadExperienceImages}
                onDeleteImage={handleDeleteExperienceImage}
                saveState={saveState}
                saveMessage={saveMessage}
              />
            </>
          )}

          {activeTab === 'tickets' && (
            <>
              <ItemList
                title="Danh sách vé"
                items={tickets.map((item) => ({ id: item.id, title: item.name, note: item.status ?? 'published' }))}
                selectedId={selectedTicketId}
                emptyText="Chưa có giá vé."
                onSelect={(id) => selectItem(setSelectedTicketId, id)}
                onCreate={() => selectItem(setSelectedTicketId, '')}
              />
              <TicketForm
                key={selectedTicket?.id ?? 'new-ticket'}
                ticket={selectedTicket}
                onSubmit={handleSaveTicket}
                saveState={saveState}
                saveMessage={saveMessage}
              />
            </>
          )}

          {activeTab === 'redirects' && (
            <>
              <ItemList
                title="Redirect links"
                items={redirectLinks.map((item) => ({ id: item.id, title: item.label, note: item.is_active ? item.key : `${item.key} · inactive` }))}
                selectedId={selectedRedirectId}
                emptyText="Chưa có redirect link."
                onSelect={(id) => selectItem(setSelectedRedirectId, id)}
                onCreate={() => selectItem(setSelectedRedirectId, '')}
              />
              <RedirectForm
                key={selectedRedirect?.id ?? 'new-redirect'}
                redirect={selectedRedirect}
                onSubmit={handleSaveRedirect}
                saveState={saveState}
                saveMessage={saveMessage}
              />
            </>
          )}

          {activeTab === 'events' && (
            <>
              <ItemList
                title="Danh sách sự kiện"
                items={events.map((item) => ({ id: item.id, title: item.title, note: item.status ?? 'published' }))}
                selectedId={selectedEventId}
                emptyText="Chưa có sự kiện."
                onSelect={(id) => selectItem(setSelectedEventId, id)}
                onCreate={() => selectItem(setSelectedEventId, '')}
              />
              <EventForm
                key={selectedEvent?.id ?? 'new-event'}
                event={selectedEvent}
                mediaAssets={mediaAssets}
                onSubmit={handleSaveEvent}
                saveState={saveState}
                saveMessage={saveMessage}
              />
            </>
          )}

          {activeTab === 'faqs' && (
            <>
              <ItemList
                title="Danh sách FAQ"
                items={faqs.map((item) => ({ id: item.id, title: item.question, note: item.status ?? 'published' }))}
                selectedId={selectedFaqId}
                emptyText="Chưa có FAQ."
                onSelect={(id) => selectItem(setSelectedFaqId, id)}
                onCreate={() => selectItem(setSelectedFaqId, '')}
              />
              <FaqForm
                key={selectedFaq?.id ?? 'new-faq'}
                faq={selectedFaq}
                onSubmit={handleSaveFaq}
                saveState={saveState}
                saveMessage={saveMessage}
              />
            </>
          )}

          {activeTab === 'leads' && (
            <LeadsPanel
              contactLeads={contactLeads}
              b2bLeads={b2bLeads}
              contactPagination={contactLeadPagination}
              b2bPagination={b2bLeadPagination}
              onUpdateStatus={handleUpdateLeadStatus}
              onPageChange={handleChangeLeadPage}
              onReply={handleReplyToLead}
              saveState={saveState}
              saveMessage={saveMessage}
            />
          )}

          {activeTab === 'careers' && (
            <CareersPanel
              jobs={jobs}
              applications={applications}
              selectedJobId={selectedJobId}
              selectedJob={selectedJob}
              onSelectJob={(id) => selectItem(setSelectedJobId, id)}
              onCreateJob={() => selectItem(setSelectedJobId, '')}
              onSubmitJob={handleSaveJob}
              onUpdateApplicationStatus={handleUpdateApplicationStatus}
              saveState={saveState}
              saveMessage={saveMessage}
            />
          )}
        </div>
      </section>
    </div>
  )
}

type TabButtonProps = {
  active: boolean
  icon: ComponentType<{ size?: number; weight?: 'bold'; className?: string }>
  label: string
  onClick: () => void
}

type OverviewPanelProps = {
  summary: AdminSummary
  contactLeads: AdminContactLead[]
  b2bLeads: AdminB2BLead[]
  applications: AdminJobApplication[]
}

function OverviewPanel({ summary, contactLeads, b2bLeads, applications }: OverviewPanelProps) {
  const latestContacts = contactLeads.slice(0, 3)
  const latestB2B = b2bLeads.slice(0, 3)
  const latestApplications = applications.slice(0, 3)

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <SummaryCard label="Nội dung public" value={summary.content.experiences + summary.content.tickets + summary.content.events + summary.content.faqs + summary.content.jobs} note={`${summary.content.experiences} trải nghiệm · ${summary.content.events} sự kiện`} />
        <SummaryCard label="Tài sản & link" value={summary.content.media + summary.content.banners + summary.content.redirects} note={`${summary.content.media} media · ${summary.content.banners} banner`} />
        <SummaryCard label="Lead liên hệ mới" value={summary.leads.contactNew} note={`${summary.leads.contacts} lead liên hệ`} />
        <SummaryCard label="Lead B2B mới" value={summary.leads.b2bNew} note={`${summary.leads.b2b} yêu cầu B2B`} />
        <SummaryCard label="Ứng viên mới" value={summary.applications.new} note={`${summary.applications.total} hồ sơ ứng viên`} />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <QueueSection title="Lead liên hệ gần nhất" emptyText="Chưa có lead liên hệ.">
          {latestContacts.map((lead) => (
            <QueueItem
              key={lead.id}
              title={lead.full_name}
              meta={[lead.email, lead.phone].filter(Boolean).join(' · ') || lead.request_type}
              status={lead.status}
              createdAt={lead.created_at}
            />
          ))}
        </QueueSection>

        <QueueSection title="Lead B2B gần nhất" emptyText="Chưa có lead B2B.">
          {latestB2B.map((lead) => (
            <QueueItem
              key={lead.id}
              title={lead.organization_name}
              meta={`${lead.contact_name} · ${lead.phone}`}
              status={lead.status}
              createdAt={lead.created_at}
            />
          ))}
        </QueueSection>

        <QueueSection title="Hồ sơ ứng viên gần nhất" emptyText="Chưa có hồ sơ ứng viên.">
          {latestApplications.map((application) => (
            <QueueItem
              key={application.id}
              title={application.full_name}
              meta={application.job?.title ?? application.email}
              status={application.status}
              createdAt={application.created_at}
            />
          ))}
        </QueueSection>
      </div>
    </div>
  )
}

function SummaryCard({ label, value, note }: { label: string; value: number; note: string }) {
  return (
    <article className="rounded-lg border border-line bg-surface p-5 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{label}</p>
      <p className="mt-3 text-4xl font-black text-ink">{value}</p>
      <p className="mt-2 text-sm font-semibold text-muted">{note}</p>
    </article>
  )
}

function QueueSection({ title, emptyText, children }: { title: string; emptyText: string; children: ReactNode }) {
  const hasChildren = Array.isArray(children) ? children.length > 0 : Boolean(children)

  return (
    <section className="min-w-0 overflow-hidden rounded-lg border border-line bg-surface p-5 shadow-sm">
      <h2 className="text-xl font-black text-ink">{title}</h2>
      <div className="mt-4 grid gap-3">
        {hasChildren ? children : <p className="rounded-lg bg-paper p-4 text-sm font-semibold text-muted">{emptyText}</p>}
      </div>
    </section>
  )
}

function QueueItem({ title, meta, status, createdAt }: { title: string; meta: string; status: string; createdAt: string }) {
  return (
    <article className="min-w-0 rounded-lg border border-line bg-paper p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="break-words font-black text-ink">{title}</h3>
          <p className="mt-1 break-words text-sm font-semibold text-muted">{meta}</p>
          <p className="mt-1 text-xs font-semibold text-muted">{formatAdminDate(createdAt)}</p>
        </div>
        <span className="rounded-full bg-jikkei/10 px-3 py-1 text-xs font-black text-jikkei-deep">{status}</span>
      </div>
    </article>
  )
}

function TabButton({ active, icon: Icon, label, onClick }: TabButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-4 py-2 text-sm font-bold ${
        active ? 'border-jikkei bg-jikkei text-white' : 'border-line bg-surface text-ink hover:border-jikkei/40'
      }`}
    >
      <Icon size={17} weight="bold" />
      {label}
    </button>
  )
}

type ItemListProps = {
  title: string
  items: Array<{ id: string; title: string; note: string }>
  selectedId: string
  emptyText?: string
  onSelect: (id: string) => void
  onCreate: () => void
}

function ItemList({ title, items, selectedId, emptyText = 'Chưa có bản ghi.', onSelect, onCreate }: ItemListProps) {
  return (
    <aside className="h-fit rounded-lg border border-line bg-surface p-4 shadow-sm xl:sticky xl:top-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-black text-ink">{title}</h2>
        <button type="button" onClick={onCreate} className="rounded-lg bg-jikkei px-3 py-2 text-xs font-bold text-white">
          Tạo mới
        </button>
      </div>
      <div className="mt-4 grid max-h-[360px] gap-2 overflow-y-auto pr-1 xl:max-h-[calc(100dvh-220px)]">
        {items.length ? items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className={`rounded-lg border p-3 text-left ${
              selectedId === item.id ? 'border-jikkei bg-jikkei/10' : 'border-line bg-paper hover:border-jikkei/40'
            }`}
          >
            <p className="break-words text-sm font-black text-ink">{item.title}</p>
            <p className="mt-1 break-words text-xs font-semibold text-muted">{item.note}</p>
          </button>
        )) : <p className="rounded-lg border border-dashed border-line bg-paper p-3 text-sm font-semibold text-muted">{emptyText}</p>}
      </div>
    </aside>
  )
}

type LeadsPanelProps = {
  contactLeads: AdminContactLead[]
  b2bLeads: AdminB2BLead[]
  contactPagination: LeadPagination
  b2bPagination: LeadPagination
  onUpdateStatus: (type: 'contact' | 'b2b', id: string, status: string) => void
  onPageChange: (type: 'contact' | 'b2b', page: number) => void
  onReply: (type: 'contact' | 'b2b', id: string, message: string) => Promise<boolean>
  saveState: SaveState
  saveMessage: string
}

function LeadsPanel({ contactLeads, b2bLeads, contactPagination, b2bPagination, onUpdateStatus, onPageChange, onReply, saveState, saveMessage }: LeadsPanelProps) {
  const isSaving = saveState === 'saving'

  return (
    <div className="grid gap-6">
      <SubmitState status={saveState} errorMessage={saveMessage} successMessage="Đã cập nhật trạng thái lead." />
      <div className="grid gap-6 2xl:grid-cols-2">
        <LeadSection title="Lead liên hệ" emptyText="Chưa có lead liên hệ." hasItems={contactLeads.length > 0}>
          {contactLeads.map((lead) => (
            <LeadCard
              key={lead.id}
              leadId={lead.id}
              title={lead.full_name}
              email={lead.email}
              subtitle={[lead.email, lead.phone].filter(Boolean).join(' · ') || lead.request_type}
              message={lead.message}
              status={lead.status}
              createdAt={lead.created_at}
              disabled={isSaving}
              onStatusChange={(status) => onUpdateStatus('contact', lead.id, status)}
              onReply={(message) => onReply('contact', lead.id, message)}
            />
          ))}
          <LeadPaginationControl pagination={contactPagination} onPageChange={(page) => onPageChange('contact', page)} />
        </LeadSection>

        <LeadSection title="Lead B2B" emptyText="Chưa có lead B2B." hasItems={b2bLeads.length > 0}>
          {b2bLeads.map((lead) => (
            <LeadCard
              key={lead.id}
              leadId={lead.id}
              title={lead.organization_name}
              email={lead.email}
              subtitle={`${lead.contact_name} · ${lead.phone}`}
              message={lead.message || `${lead.guest_count ?? 'N/A'} khách · F&B: ${lead.fnb_required ? 'Có' : 'Không'}`}
              status={lead.status}
              createdAt={lead.created_at}
              disabled={isSaving}
              onStatusChange={(status) => onUpdateStatus('b2b', lead.id, status)}
              onReply={(message) => onReply('b2b', lead.id, message)}
            />
          ))}
          <LeadPaginationControl pagination={b2bPagination} onPageChange={(page) => onPageChange('b2b', page)} />
        </LeadSection>
      </div>
    </div>
  )
}

function LeadSection({ title, emptyText, hasItems, children }: { title: string; emptyText: string; hasItems?: boolean; children: ReactNode }) {
  const hasChildren = hasItems ?? (Array.isArray(children) ? children.length > 0 : Boolean(children))

  return (
    <section className="rounded-lg border border-line bg-surface p-5 shadow-sm">
      <h2 className="text-xl font-black text-ink">{title}</h2>
      <div className="mt-4 grid gap-3">
        {hasChildren ? children : <p className="rounded-lg bg-paper p-4 text-sm font-semibold text-muted">{emptyText}</p>}
      </div>
    </section>
  )
}

function LeadPaginationControl({ pagination, onPageChange }: { pagination: LeadPagination; onPageChange: (page: number) => void }) {
  if (pagination.totalPages <= 1) {
    return null
  }

  return (
    <div className="flex items-center justify-between gap-3 pt-1 text-sm font-semibold text-muted">
      <span>{pagination.total} leads</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={pagination.page === 1}
          onClick={() => onPageChange(pagination.page - 1)}
          className="rounded-lg border border-line bg-white px-3 py-2 font-bold text-ink disabled:cursor-not-allowed disabled:opacity-50"
        >
          Trang trước
        </button>
        <span>{pagination.page}/{pagination.totalPages}</span>
        <button
          type="button"
          disabled={pagination.page === pagination.totalPages}
          onClick={() => onPageChange(pagination.page + 1)}
          className="rounded-lg border border-line bg-white px-3 py-2 font-bold text-ink disabled:cursor-not-allowed disabled:opacity-50"
        >
          Trang sau
        </button>
      </div>
    </div>
  )
}

type LeadCardProps = {
  leadId: string
  title: string
  subtitle: string
  email?: string
  message: string
  status: string
  createdAt: string
  disabled?: boolean
  onStatusChange: (status: string) => void
  onReply: (message: string) => Promise<boolean>
}

function LeadCard({ leadId, title, subtitle, email, message, status, createdAt, disabled, onStatusChange, onReply }: LeadCardProps) {
  const [reply, setReply] = useState('')
  const [isReplyOpen, setIsReplyOpen] = useState(false)

  async function handleReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (await onReply(reply)) {
      setReply('')
      setIsReplyOpen(false)
    }
  }

  return (
    <article className="rounded-lg border border-line bg-paper p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="font-black text-ink">{title}</h3>
          <p className="mt-1 text-sm font-semibold text-muted">{subtitle}</p>
          <p className="mt-1 text-xs font-semibold text-muted">{formatAdminDate(createdAt)}</p>
        </div>
        <select
          value={status}
          disabled={disabled}
          onChange={(event) => onStatusChange(event.target.value)}
          className="min-h-10 rounded-lg border border-line bg-white px-3 text-sm font-bold text-ink outline-none focus:border-jikkei disabled:cursor-not-allowed disabled:opacity-70"
        >
          {leadStatusOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink">{message}</p>
      {email && (
        <button
          type="button"
          onClick={() => setIsReplyOpen((open) => !open)}
          className="mt-4 rounded-lg border border-jikkei/40 px-4 py-2 text-sm font-bold text-jikkei-deep hover:border-jikkei"
        >
          {isReplyOpen ? 'Đóng phản hồi' : 'Phản hồi qua email'}
        </button>
      )}
      {email && isReplyOpen ? (
        <form className="mt-4 grid gap-2" onSubmit={handleReply}>
          <label className="text-sm font-bold text-ink" htmlFor={`reply-${leadId}`}>Phản hồi qua email</label>
          <textarea
            id={`reply-${leadId}`}
            value={reply}
            disabled={disabled}
            onChange={(event) => setReply(event.target.value)}
            required
            maxLength={5000}
            rows={4}
            className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-jikkei disabled:cursor-not-allowed disabled:opacity-70"
          />
          <button
            type="submit"
            disabled={disabled || !reply.trim()}
            className="justify-self-start rounded-lg bg-jikkei px-4 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-70"
          >
            Gửi email
          </button>
        </form>
      ) : <p className="mt-4 text-sm font-semibold text-muted">Lead chưa có email để phản hồi trực tiếp.</p>}
    </article>
  )
}

const leadStatusOptions = ['new', 'assigned', 'contacted', 'quoted', 'won', 'lost', 'pending']
const applicationStatusOptions = ['new', 'reviewing', 'shortlisted', 'interviewing', 'accepted', 'rejected']

function toMediaOptions(mediaAssets: AdminMediaAsset[]) {
  return [
    { label: 'Không dùng media asset', value: '' },
    ...mediaAssets.map((asset) => ({
      label: asset.alt_text || `${asset.bucket}/${asset.path}`,
      value: asset.id,
    })),
  ]
}

function formatAdminDate(value: string) {
  if (!value) {
    return 'Chưa có ngày'
  }

  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

type CareersPanelProps = {
  jobs: AdminJobPost[]
  applications: AdminJobApplication[]
  selectedJobId: string
  selectedJob?: AdminJobPost
  onSelectJob: (id: string) => void
  onCreateJob: () => void
  onSubmitJob: (event: FormEvent<HTMLFormElement>) => void
  onUpdateApplicationStatus: (id: string, status: string) => void
  saveState: SaveState
  saveMessage: string
}

function CareersPanel({
  jobs,
  applications,
  selectedJobId,
  selectedJob,
  onSelectJob,
  onCreateJob,
  onSubmitJob,
  onUpdateApplicationStatus,
  saveState,
  saveMessage,
}: CareersPanelProps) {
  return (
    <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
      <ItemList
        title="Tin tuyển dụng"
        items={jobs.map((job) => ({ id: job.id, title: job.title, note: job.status ?? 'published' }))}
        selectedId={selectedJobId}
        onSelect={onSelectJob}
        onCreate={onCreateJob}
      />
      <div className="grid gap-6">
        <JobForm
          key={selectedJob?.id ?? 'new-job'}
          job={selectedJob}
          onSubmit={onSubmitJob}
          saveState={saveState}
          saveMessage={saveMessage}
        />
        <section className="rounded-lg border border-line bg-surface p-5 shadow-sm">
          <h2 className="text-xl font-black text-ink">Hồ sơ ứng viên</h2>
          <div className="mt-4 grid gap-3">
            {applications.length ? (
              applications.map((application) => (
                <ApplicationCard
                  key={application.id}
                  application={application}
                  disabled={saveState === 'saving'}
                  onStatusChange={(status) => onUpdateApplicationStatus(application.id, status)}
                />
              ))
            ) : (
              <p className="rounded-lg bg-paper p-4 text-sm font-semibold text-muted">Chưa có hồ sơ ứng viên.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

type JobFormProps = {
  job?: AdminJobPost
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  saveState: SaveState
  saveMessage: string
}

function JobForm({ job, onSubmit, saveState, saveMessage }: JobFormProps) {
  return (
    <form onSubmit={onSubmit} className="rounded-lg border border-line bg-surface p-5 shadow-sm">
      <input type="hidden" name="id" defaultValue={job?.id ?? ''} />
      <h2 className="text-2xl font-black text-ink">Chi tiết tin tuyển dụng</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <FormField label="Tiêu đề" name="title" required placeholder="Guest Support Staff" defaultValue={job?.title ?? ''} />
        <FormField label="Slug" name="slug" required placeholder="guest-support-staff" defaultValue={job?.slug ?? ''} />
        <FormField label="Phòng ban" name="department" placeholder="Operations" defaultValue={job?.department ?? ''} />
        <FormField label="Địa điểm" name="location" placeholder="Jikkei Park" defaultValue={job?.location ?? ''} />
        <FormField label="Hình thức" name="employmentType" placeholder="Full-time" defaultValue={job?.employment_type ?? ''} />
        <StatusSelect defaultValue={job?.status ?? 'published'} />
        <FormField label="Published at" name="publishedAt" placeholder="2026-07-07T04:00:00.000Z" defaultValue={job?.published_at ?? ''} />
      </div>
      <div className="mt-4 grid gap-4">
        <TextAreaField label="Mô tả" name="description" defaultValue={job?.description ?? ''} />
        <TextAreaField label="Yêu cầu" name="requirements" defaultValue={job?.requirements ?? ''} />
        <TextAreaField label="Quyền lợi" name="benefits" defaultValue={job?.benefits ?? ''} />
      </div>
      <SaveFooter saveState={saveState} saveMessage={saveMessage} />
    </form>
  )
}

function ApplicationCard({ application, disabled, onStatusChange }: { application: AdminJobApplication; disabled?: boolean; onStatusChange: (status: string) => void }) {
  return (
    <article className="rounded-lg border border-line bg-paper p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="font-black text-ink">{application.full_name}</h3>
          <p className="mt-1 text-sm font-semibold text-muted">{application.email}{application.phone ? ` · ${application.phone}` : ''}</p>
          <p className="mt-1 text-xs font-semibold text-muted">
            {application.job?.title ?? 'Chưa gắn vị trí'} · {formatAdminDate(application.created_at)}
          </p>
        </div>
        <select
          value={application.status}
          disabled={disabled}
          onChange={(event) => onStatusChange(event.target.value)}
          className="min-h-10 rounded-lg border border-line bg-white px-3 text-sm font-bold text-ink outline-none focus:border-jikkei disabled:cursor-not-allowed disabled:opacity-70"
        >
          {applicationStatusOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      {application.cv_url && (
        <a href={application.cv_url} target="_blank" rel="noreferrer" className="mt-3 inline-flex text-sm font-bold text-jikkei-deep">
          Mở CV/Portfolio
        </a>
      )}
      {application.cover_note && <p className="mt-3 text-sm leading-6 text-ink">{application.cover_note}</p>}
    </article>
  )
}

type ExperienceFormProps = {
  experience?: AdminExperience
  categories: ExperienceCategory[]
  mediaAssets: AdminMediaAsset[]
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onUploadImages: (files: FileList | null) => void
  onDeleteImage: (imageId: string) => void
  saveState: SaveState
  saveMessage: string
}

type MediaFormProps = {
  asset?: AdminMediaAsset
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  saveState: SaveState
  saveMessage: string
}

function MediaForm({ asset, onSubmit, saveState, saveMessage }: MediaFormProps) {
  return (
    <form onSubmit={onSubmit} className="rounded-lg border border-line bg-surface p-5 shadow-sm">
      <input type="hidden" name="id" defaultValue={asset?.id ?? ''} />
      <h2 className="text-2xl font-black text-ink">Chi tiết media</h2>
      <p className="mt-2 text-sm font-semibold leading-6 text-muted">
        Lưu metadata/path cho asset đã có sẵn trong storage hoặc URL nội bộ. Chức năng này chưa upload file.
      </p>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <FormField label="Bucket" name="bucket" required placeholder="public" defaultValue={asset?.bucket ?? 'public'} />
        <FormField label="Path" name="path" required placeholder="banners/home-hero.jpg" defaultValue={asset?.path ?? ''} />
        <FormField label="Mime type" name="mimeType" placeholder="image/jpeg" defaultValue={asset?.mime_type ?? ''} />
        <FormField label="Size bytes" name="sizeBytes" type="number" defaultValue={String(asset?.size_bytes ?? '')} />
        <FormField label="Width" name="width" type="number" defaultValue={String(asset?.width ?? '')} />
        <FormField label="Height" name="height" type="number" defaultValue={String(asset?.height ?? '')} />
      </div>
      <div className="mt-4 grid gap-4">
        <TextAreaField label="Alt text" name="altText" defaultValue={asset?.alt_text ?? ''} />
      </div>
      <SaveFooter saveState={saveState} saveMessage={saveMessage} />
    </form>
  )
}

type BannerFormProps = {
  banner?: AdminBanner
  mediaAssets: AdminMediaAsset[]
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  saveState: SaveState
  saveMessage: string
}

function BannerForm({ banner, mediaAssets, onSubmit, saveState, saveMessage }: BannerFormProps) {
  return (
    <form onSubmit={onSubmit} className="rounded-lg border border-line bg-surface p-5 shadow-sm">
      <input type="hidden" name="id" defaultValue={banner?.id ?? ''} />
      <h2 className="text-2xl font-black text-ink">Chi tiết banner</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <FormField label="Tiêu đề" name="title" required placeholder="Jikkei Park Experience" defaultValue={banner?.title ?? ''} />
        <FormField label="Placement" name="placement" required placeholder="home_hero" defaultValue={banner?.placement ?? 'home_hero'} />
        <FormField label="CTA label" name="ctaLabel" placeholder="Khám phá trải nghiệm" defaultValue={banner?.cta_label ?? ''} />
        <FormField label="CTA URL" name="ctaUrl" placeholder="/trai-nghiem" defaultValue={banner?.cta_url ?? ''} />
        <SelectField
          label="Media asset"
          name="imageAssetId"
          options={toMediaOptions(mediaAssets)}
          defaultValue={banner?.image_asset_id ?? ''}
        />
        <FormField label="Thứ tự" name="sortOrder" type="number" defaultValue={String(banner?.sort_order ?? 0)} />
        <StatusSelect defaultValue={banner?.status ?? 'published'} />
        <FormField label="Bắt đầu" name="startsAt" placeholder="2026-07-10T02:00:00.000Z" defaultValue={banner?.starts_at ?? ''} />
        <FormField label="Kết thúc" name="endsAt" placeholder="2026-07-17T14:00:00.000Z" defaultValue={banner?.ends_at ?? ''} />
      </div>
      <div className="mt-4 grid gap-4">
        <FormField label="Ảnh mẫu URL" name="sampleImageUrl" placeholder="https://..." defaultValue={banner?.sample_image_url ?? ''} />
        <TextAreaField label="Subtitle" name="subtitle" defaultValue={banner?.subtitle ?? ''} />
      </div>
      <SaveFooter saveState={saveState} saveMessage={saveMessage} />
    </form>
  )
}

function ExperienceForm({ experience, categories, mediaAssets, onSubmit, onUploadImages, onDeleteImage, saveState, saveMessage }: ExperienceFormProps) {
  return (
    <form onSubmit={onSubmit} className="rounded-lg border border-line bg-surface p-5 shadow-sm">
      <input type="hidden" name="id" defaultValue={experience?.id ?? ''} />
      <h2 className="text-2xl font-black text-ink">Chi tiết trải nghiệm</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <FormField label="Tên" name="name" required placeholder="Adventure Gate" defaultValue={experience?.name ?? ''} />
        <FormField label="Slug" name="slug" required placeholder="adventure-gate" defaultValue={experience?.slug ?? ''} />
        <SelectField
          label="Danh mục"
          name="categoryId"
          options={categories.map((category) => ({ label: category.name, value: category.id }))}
          defaultValue={experience?.category_id ?? ''}
        />
        <SelectField
          label="Media asset"
          name="coverAssetId"
          options={toMediaOptions(mediaAssets)}
          defaultValue={experience?.cover_asset_id ?? ''}
        />
        <StatusSelect defaultValue={experience?.status ?? 'published'} />
        <FormField label="Độ tuổi" name="ageRange" placeholder="Từ 8 tuổi" defaultValue={experience?.age_range ?? ''} />
        <FormField label="Vị trí" name="locationLabel" placeholder="Khu A" defaultValue={experience?.location_label ?? ''} />
        <FormField label="Thời lượng phút" name="durationMinutes" type="number" defaultValue={String(experience?.duration_minutes ?? 0)} />
        <FormField label="Thứ tự" name="sortOrder" type="number" defaultValue={String(experience?.sort_order ?? 0)} />
      </div>
      <div className="mt-4 grid gap-4">
        <section className="rounded-lg border border-line bg-paper p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-black text-ink">Ảnh mẫu trải nghiệm</h3>
              <p className="mt-1 text-xs font-semibold leading-5 text-muted">Tải tối đa 5 ảnh JPG, PNG hoặc WEBP; mỗi ảnh tối đa 5 MB.</p>
            </div>
            <span className="text-sm font-black text-jikkei-deep">{experience?.images?.length ?? 0}/5</span>
          </div>
          {experience ? (
            <>
              {experience.images?.length ? (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {experience.images.map((image) => (
                    <figure key={image.id} className="overflow-hidden rounded-lg border border-line bg-surface">
                      <img src={image.secure_url} alt="Ảnh trải nghiệm" className="h-32 w-full object-cover" />
                      <figcaption className="flex items-center justify-between gap-2 p-2 text-xs font-semibold text-muted">
                        <span>{image.format?.toUpperCase() ?? 'IMAGE'}</span>
                        <button type="button" disabled={saveState === 'saving'} onClick={() => onDeleteImage(image.id)} className="font-black text-coral disabled:opacity-60">Xóa</button>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : null}
              <label className="mt-4 flex cursor-pointer items-center justify-center rounded-lg border border-dashed border-jikkei/40 bg-surface px-4 py-3 text-sm font-bold text-jikkei-deep">
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  disabled={saveState === 'saving' || (experience.images?.length ?? 0) >= 5}
                  className="sr-only"
                  onChange={(event) => {
                    onUploadImages(event.currentTarget.files)
                    event.currentTarget.value = ''
                  }}
                />
                {(experience.images?.length ?? 0) >= 5 ? 'Đã đạt tối đa 5 ảnh' : 'Chọn ảnh từ máy tính'}
              </label>
            </>
          ) : (
            <p className="mt-3 text-sm font-semibold text-muted">Lưu trải nghiệm trước, sau đó chọn lại để tải ảnh lên.</p>
          )}
        </section>
        <TextAreaField label="Tóm tắt" name="summary" defaultValue={experience?.summary ?? ''} />
        <TextAreaField label="Mô tả" name="description" defaultValue={experience?.description ?? ''} />
        <label className="inline-flex items-center gap-2 text-sm font-bold text-ink">
          <input type="checkbox" name="isFeatured" defaultChecked={Boolean(experience?.is_featured)} className="size-4 accent-jikkei" />
          Hiển thị nổi bật
        </label>
      </div>
      <SaveFooter saveState={saveState} saveMessage={saveMessage} />
    </form>
  )
}

type TicketFormProps = {
  ticket?: AdminTicket
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  saveState: SaveState
  saveMessage: string
}

function TicketForm({ ticket, onSubmit, saveState, saveMessage }: TicketFormProps) {
  return (
    <form onSubmit={onSubmit} className="rounded-lg border border-line bg-surface p-5 shadow-sm">
      <input type="hidden" name="id" defaultValue={ticket?.id ?? ''} />
      <h2 className="text-2xl font-black text-ink">Chi tiết vé</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <FormField label="Tên vé" name="name" required placeholder="Vé vào cổng" defaultValue={ticket?.name ?? ''} />
        <FormField label="Giá" name="priceAmount" type="number" required defaultValue={String(ticket?.price_amount ?? 0)} />
        <FormField label="Tiền tệ" name="currency" required defaultValue={ticket?.currency ?? 'VND'} />
        <StatusSelect defaultValue={ticket?.status ?? 'published'} />
        <FormField label="Thứ tự" name="sortOrder" type="number" defaultValue={String(ticket?.sort_order ?? 0)} />
        <FormField label="Booking URL" name="bookingUrl" placeholder="https://..." defaultValue={ticket?.booking_url ?? ''} />
      </div>
      <div className="mt-4 grid gap-4">
        <TextAreaField label="Mô tả" name="description" defaultValue={ticket?.description ?? ''} />
        <TextAreaField label="Điều kiện" name="conditions" defaultValue={ticket?.conditions ?? ''} />
      </div>
      <SaveFooter saveState={saveState} saveMessage={saveMessage} />
    </form>
  )
}

type RedirectFormProps = {
  redirect?: AdminRedirectLink
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  saveState: SaveState
  saveMessage: string
}

function RedirectForm({ redirect, onSubmit, saveState, saveMessage }: RedirectFormProps) {
  return (
    <form onSubmit={onSubmit} className="rounded-lg border border-line bg-surface p-5 shadow-sm">
      <input type="hidden" name="id" defaultValue={redirect?.id ?? ''} />
      <h2 className="text-2xl font-black text-ink">Chi tiết redirect</h2>
      <p className="mt-2 text-sm font-semibold leading-6 text-muted">
        Dùng để quản lý link chuyển khách sang hệ thống đặt vé ngoài. Không xử lý thanh toán trong website.
      </p>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <FormField label="Key" name="key" required placeholder="booking_default" defaultValue={redirect?.key ?? ''} />
        <FormField label="Tên hiển thị" name="label" required placeholder="Đặt vé Jikkei" defaultValue={redirect?.label ?? ''} />
      </div>
      <div className="mt-4 grid gap-4">
        <FormField label="Target URL" name="targetUrl" required placeholder="https://..." defaultValue={redirect?.target_url ?? ''} />
        <TextAreaField label="Mô tả" name="description" defaultValue={redirect?.description ?? ''} />
        <label className="inline-flex items-center gap-2 text-sm font-bold text-ink">
          <input type="checkbox" name="isActive" defaultChecked={redirect?.is_active ?? true} className="size-4 accent-jikkei" />
          Đang active
        </label>
      </div>
      <SaveFooter saveState={saveState} saveMessage={saveMessage} />
    </form>
  )
}

type EventFormProps = {
  event?: AdminEvent
  mediaAssets: AdminMediaAsset[]
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  saveState: SaveState
  saveMessage: string
}

function EventForm({ event, mediaAssets, onSubmit, saveState, saveMessage }: EventFormProps) {
  return (
    <form onSubmit={onSubmit} className="rounded-lg border border-line bg-surface p-5 shadow-sm">
      <input type="hidden" name="id" defaultValue={event?.id ?? ''} />
      <h2 className="text-2xl font-black text-ink">Chi tiết sự kiện</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <FormField label="Tiêu đề" name="title" required placeholder="Summer Play Week" defaultValue={event?.title ?? ''} />
        <FormField label="Slug" name="slug" required placeholder="summer-play-week" defaultValue={event?.slug ?? ''} />
        <FormField label="Nhãn ưu đãi" name="promotionLabel" placeholder="Hè 2026" defaultValue={event?.promotion_label ?? ''} />
        <SelectField
          label="Media asset"
          name="coverAssetId"
          options={toMediaOptions(mediaAssets)}
          defaultValue={event?.cover_asset_id ?? ''}
        />
        <StatusSelect defaultValue={event?.status ?? 'published'} />
        <FormField label="Bắt đầu" name="eventStartAt" placeholder="2026-07-10T02:00:00.000Z" defaultValue={event?.event_start_at ?? ''} />
        <FormField label="Kết thúc" name="eventEndAt" placeholder="2026-07-17T14:00:00.000Z" defaultValue={event?.event_end_at ?? ''} />
        <FormField label="Published at" name="publishedAt" placeholder="2026-07-07T03:00:00.000Z" defaultValue={event?.published_at ?? ''} />
      </div>
      <div className="mt-4 grid gap-4">
        <FormField label="Ảnh mẫu URL" name="sampleImageUrl" placeholder="https://..." defaultValue={event?.sample_image_url ?? ''} />
        <TextAreaField label="Tóm tắt" name="summary" defaultValue={event?.summary ?? ''} />
        <TextAreaField label="Nội dung" name="body" defaultValue={event?.body ?? ''} />
      </div>
      <SaveFooter saveState={saveState} saveMessage={saveMessage} />
    </form>
  )
}

type FaqFormProps = {
  faq?: AdminFaq
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  saveState: SaveState
  saveMessage: string
}

function FaqForm({ faq, onSubmit, saveState, saveMessage }: FaqFormProps) {
  return (
    <form onSubmit={onSubmit} className="rounded-lg border border-line bg-surface p-5 shadow-sm">
      <input type="hidden" name="id" defaultValue={faq?.id ?? ''} />
      <h2 className="text-2xl font-black text-ink">Chi tiết FAQ</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <FormField label="Nhóm" name="category" placeholder="ticket / b2b" defaultValue={faq?.category ?? ''} />
        <FormField label="Thứ tự" name="sortOrder" type="number" defaultValue={String(faq?.sort_order ?? 0)} />
        <StatusSelect defaultValue={faq?.status ?? 'published'} />
      </div>
      <div className="mt-4 grid gap-4">
        <TextAreaField label="Câu hỏi" name="question" required defaultValue={faq?.question ?? ''} />
        <TextAreaField label="Câu trả lời" name="answer" required defaultValue={faq?.answer ?? ''} />
      </div>
      <SaveFooter saveState={saveState} saveMessage={saveMessage} />
    </form>
  )
}

function StatusSelect({ defaultValue }: { defaultValue: string }) {
  return (
    <SelectField
      label="Trạng thái"
      name="status"
      options={[
        { label: 'Published', value: 'published' },
        { label: 'Draft', value: 'draft' },
        { label: 'Archived', value: 'archived' },
      ]}
      defaultValue={defaultValue}
    />
  )
}

function SaveFooter({ saveState, saveMessage }: { saveState: SaveState; saveMessage: string }) {
  const isSaving = saveState === 'saving'

  return (
    <div className="mt-5 grid gap-4">
      <SubmitState status={saveState} errorMessage={saveMessage} successMessage="Đã lưu thay đổi." />
      <button
        disabled={isSaving}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-jikkei px-5 py-3 text-sm font-bold text-white transition hover:bg-jikkei-deep active:translate-y-px disabled:cursor-not-allowed disabled:opacity-70"
      >
        <FloppyDisk size={18} weight="bold" />
        {isSaving ? 'Đang lưu...' : 'Lưu thay đổi'}
      </button>
    </div>
  )
}
