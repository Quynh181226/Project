import { ArrowRight, Clock, UsersThree } from '@phosphor-icons/react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { fallbackCategories, fallbackExperiences, type Experience, type ExperienceCategory } from '../data/publicContent'
import { getExperiencesData } from '../lib/api'

export function ExperiencesPage() {
  const [categories, setCategories] = useState<ExperienceCategory[]>(fallbackCategories)
  const [experiences, setExperiences] = useState<Experience[]>(fallbackExperiences)
  const [activeCategory, setActiveCategory] = useState('tat-ca')

  useEffect(() => {
    let mounted = true

    getExperiencesData().then((data) => {
      if (mounted) {
        setCategories(data.categories)
        setExperiences(data.experiences)
      }
    })

    return () => {
      mounted = false
    }
  }, [])

  const visibleExperiences = useMemo(() => {
    if (activeCategory === 'tat-ca') {
      return experiences
    }

    return experiences.filter((experience) => experience.category_slug === activeCategory)
  }, [activeCategory, experiences])

  return (
    <>
      <PageHeader
        eyebrow="Trải nghiệm"
        title="Nơi giới thiệu chính các khu vui chơi, trò chơi, F&B và tiện ích của Jikkei."
        description="Mỗi khu trải nghiệm có trang chi tiết riêng để khách xem mô tả, độ tuổi phù hợp, vị trí, thời lượng và thông tin đặt vé liên quan."
      />

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => setActiveCategory('tat-ca')}
            className={`rounded-lg border px-4 py-2 text-sm font-bold transition ${
              activeCategory === 'tat-ca'
                ? 'border-jikkei bg-jikkei text-white'
                : 'border-line bg-surface text-ink hover:border-jikkei/40'
            }`}
          >
            Tất cả
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.slug)}
              className={`whitespace-nowrap rounded-lg border px-4 py-2 text-sm font-bold transition ${
                activeCategory === category.slug
                  ? 'border-jikkei bg-jikkei text-white'
                  : 'border-line bg-surface text-ink hover:border-jikkei/40'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {visibleExperiences.map((experience) => (
            <Link
              key={experience.id}
              to={`/trai-nghiem/${experience.slug}`}
              className="group flex min-h-[420px] flex-col overflow-hidden rounded-lg border border-line bg-surface shadow-sm transition hover:-translate-y-1 hover:border-jikkei/40 hover:shadow-md"
            >
              <div
                className="relative min-h-44 bg-cover bg-center"
                style={{ backgroundImage: `url(${experience.sample_image_url})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-black text-jikkei-deep">
                    {experience.is_featured ? 'Nổi bật' : 'Trải nghiệm'}
                  </span>
                  <span className="rounded-full bg-ink/70 px-3 py-1 text-xs font-bold text-white">{experience.location_label}</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-2xl font-black text-ink">{experience.name}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{experience.summary}</p>
                <p className="mt-4 text-sm leading-6 text-ink">{experience.description}</p>
                <div className="mt-auto grid gap-2 pt-6 text-sm font-bold text-muted">
                  <span className="inline-flex items-center gap-2">
                    <UsersThree size={18} weight="duotone" className="text-jikkei" />
                    {experience.age_range}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock size={18} weight="duotone" className="text-jikkei" />
                    Khoảng {experience.duration_minutes} phút
                  </span>
                  <span className="inline-flex items-center gap-2 text-jikkei-deep">
                    Xem chi tiết và thông tin vé
                    <ArrowRight size={17} weight="bold" className="transition group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
