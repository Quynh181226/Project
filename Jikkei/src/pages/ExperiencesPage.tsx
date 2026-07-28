import { ArrowRight, Clock, MapPin } from '@phosphor-icons/react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { fallbackCategories, fallbackFoodStalls, type FoodStall, type FoodStallCategory } from '../data/publicContent'
import { getFoodStallsData } from '../lib/api'

export function ExperiencesPage() {
  const [categories, setCategories] = useState<FoodStallCategory[]>(fallbackCategories)
  const [foodStalls, setFoodStalls] = useState<FoodStall[]>(fallbackFoodStalls)
  const [activeCategory, setActiveCategory] = useState('tat-ca')

  useEffect(() => {
    let mounted = true

    getFoodStallsData().then((data) => {
      if (mounted) {
        setCategories(data.categories || fallbackCategories)
        setFoodStalls(data.foodStalls || data.experiences || fallbackFoodStalls)
      }
    })

    return () => {
      mounted = false
    }
  }, [])

  const visibleStalls = useMemo(() => {
    if (activeCategory === 'tat-ca') {
      return foodStalls
    }
    return foodStalls.filter((stall) => stall.category_slug === activeCategory)
  }, [activeCategory, foodStalls])

  return (
    <>
      <PageHeader
        eyebrow="Gian Hàng Ẩm Thực"
        title="Khám phá các gian hàng ẩm thực phong phú tại FoodCourt."
        description="Mỗi gian hàng hội tụ những món ăn đặc trưng, nguyên liệu tươi ngon cùng quy trình chế biến đảm bảo an toàn vệ sinh thực phẩm."
      />

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => setActiveCategory('tat-ca')}
            className={`rounded-lg border px-4 py-2 text-sm font-bold transition ${
              activeCategory === 'tat-ca'
                ? 'border-orange-600 bg-orange-600 text-white'
                : 'border-line bg-surface text-ink hover:border-orange-300'
            }`}
          >
            Tất cả gian hàng
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.slug)}
              className={`whitespace-nowrap rounded-lg border px-4 py-2 text-sm font-bold transition ${
                activeCategory === category.slug
                  ? 'border-orange-600 bg-orange-600 text-white'
                  : 'border-line bg-surface text-ink hover:border-orange-300'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleStalls.map((stall) => (
            <div
              key={stall.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-sm transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-md"
            >
              <div
                className="relative min-h-48 bg-cover bg-center"
                style={{ backgroundImage: `url(${stall.sample_image_url})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-orange-600 px-3 py-1 text-xs font-black text-white">
                    {stall.cuisine_type || 'Ẩm thực'}
                  </span>
                  <span className="rounded-full bg-slate-950/70 px-3 py-1 text-xs font-bold text-white flex items-center gap-1">
                    <MapPin size={13} weight="duotone" /> {stall.location_label}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-2xl font-black text-ink">{stall.name}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{stall.summary}</p>
                <p className="mt-3 text-sm leading-6 text-ink">{stall.description}</p>

                <div className="mt-auto pt-6 border-t border-line space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-muted">
                    <Clock size={16} weight="duotone" className="text-orange-600" />
                    Giờ mở cửa: {stall.opening_hours || '08:00 - 22:00'}
                  </div>

                  <Link
                    to={`/gian-hang/${stall.slug}`}
                    className="flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-orange-700"
                  >
                    Xem Thực Đơn & Đặt Món <ArrowRight size={16} weight="bold" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
