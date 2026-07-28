import { ArrowLeft, Clock, MapPin, Plus, ShoppingBag, Storefront } from '@phosphor-icons/react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  fallbackFoodStalls,
  formatPrice,
  type Dish,
  type FoodStall,
} from '../data/publicContent'
import { getFoodStallDetail, getFoodStallsData } from '../lib/api'
import { useCartStore } from '../store/cartStore'

export function ExperienceDetailPage() {
  const { slug } = useParams()
  const [foodStalls, setFoodStalls] = useState<FoodStall[]>(fallbackFoodStalls)
  const [currentStall, setCurrentStall] = useState<FoodStall | null>(null)
  const addItem = useCartStore((state) => state.addItem)
  const cartItemsCount = useCartStore((state) => state.getTotalItems())

  useEffect(() => {
    let mounted = true

    if (slug) {
      getFoodStallDetail(slug).then((detail) => {
        if (mounted && detail) {
          setCurrentStall(detail)
        }
      })
    }

    getFoodStallsData().then((data) => {
      if (mounted) {
        setFoodStalls(data.foodStalls || data.experiences || fallbackFoodStalls)
      }
    })

    return () => {
      mounted = false
    }
  }, [slug])

  const stall = useMemo(() => {
    if (currentStall) return currentStall
    return foodStalls.find((item) => item.slug === slug) ?? fallbackFoodStalls[0]
  }, [currentStall, foodStalls, slug])

  const dishes: Dish[] = stall.dishes && stall.dishes.length > 0 ? stall.dishes : [
    {
      id: `dish-${stall.id}-1`,
      food_stall_id: stall.id,
      food_stall_name: stall.name,
      name: `Món Đặc Biệt tại ${stall.name}`,
      slug: 'mon-dac-biet',
      summary: 'Món ăn bán chạy nhất của gian hàng, chế biến nêm nếm vừa vặn.',
      description: 'Nguyên liệu tươi sạch chọn lọc trong ngày, giao cho khách nóng hổi.',
      price_amount: 55000,
      price: 55000,
      unit: 'Phần',
      sample_image_url: stall.sample_image_url,
      is_available: true,
      is_featured: true,
      sort_order: 1,
    },
    {
      id: `dish-${stall.id}-2`,
      food_stall_id: stall.id,
      food_stall_name: stall.name,
      name: `Thực Đơn Đi Kèm`,
      slug: 'thuc-don-di-kem',
      summary: 'Phần ăn kèm trọn vị cho bữa trưa và chiều.',
      description: 'Phù hợp dùng kèm các món chính.',
      price_amount: 35000,
      price: 35000,
      unit: 'Phần',
      sample_image_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
      is_available: true,
      is_featured: false,
      sort_order: 2,
    },
  ]

  return (
    <>
      <section
        className="relative min-h-[420px] bg-cover bg-center"
        style={{ backgroundImage: `url(${stall.sample_image_url})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/20" />
        <div className="relative mx-auto flex min-h-[420px] max-w-7xl flex-col justify-end px-4 py-10 text-white sm:px-6 lg:px-8">
          <Link
            to="/gian-hang"
            className="mb-6 inline-flex w-fit items-center gap-2 rounded-lg bg-white/15 px-4 py-2 text-sm font-bold backdrop-blur transition hover:bg-white/25"
          >
            <ArrowLeft size={17} weight="bold" /> Quay lại danh sách gian hàng
          </Link>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-orange-600 px-3 py-1 text-xs font-black text-white">
              {stall.cuisine_type || 'Ẩm thực'}
            </span>
            <span className="flex items-center gap-1 text-sm font-semibold text-white/80">
              <MapPin size={16} weight="duotone" /> {stall.location_label}
            </span>
          </div>
          <h1 className="mt-3 max-w-4xl text-4xl font-black leading-tight md:text-6xl">{stall.name}</h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-white/85">{stall.summary}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <div>
          {/* STALL INFO */}
          <div className="rounded-xl border border-line bg-surface p-6 shadow-xs">
            <h2 className="text-2xl font-black text-ink">Giới thiệu gian hàng</h2>
            <p className="mt-3 text-base leading-7 text-muted">{stall.description}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold text-ink border-t border-line pt-4">
              <span className="flex items-center gap-1.5 text-muted">
                <Clock size={18} weight="duotone" className="text-orange-600" />
                Giờ phục vụ: {stall.opening_hours || '08:00 - 22:00'}
              </span>
              <span className="flex items-center gap-1.5 text-muted">
                <Storefront size={18} weight="duotone" className="text-orange-600" />
                Vị trí: {stall.location_label}
              </span>
            </div>
          </div>

          {/* DISHES LIST */}
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black text-ink">Thực Đơn Món Ăn ({dishes.length})</h2>
              <span className="text-xs text-muted">Chọn món và thêm vào giỏ để đặt hàng</span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {dishes.map((dish) => (
                <div
                  key={dish.id}
                  className="flex flex-col justify-between rounded-xl border border-line bg-surface p-4 shadow-sm transition hover:border-orange-300"
                >
                  <div className="flex gap-4">
                    {(dish.sample_image_url || dish.image_url) && (
                      <img
                        src={dish.sample_image_url || dish.image_url}
                        alt={dish.name}
                        className="h-20 w-20 rounded-lg object-cover border border-line shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-black text-ink truncate">{dish.name}</h3>
                      <p className="mt-1 text-xs leading-5 text-muted line-clamp-2">{dish.summary || dish.description}</p>
                      <p className="mt-2 text-base font-black text-orange-600">{formatPrice(dish.price_amount || dish.price)}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      addItem({
                        id: dish.id,
                        itemType: 'dish',
                        name: dish.name,
                        price: dish.price_amount || dish.price,
                        foodStallId: stall.id,
                        foodStallName: stall.name,
                        imageUrl: dish.sample_image_url || dish.image_url,
                      })
                    }}
                    className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg bg-orange-600 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-orange-700 active:translate-y-px"
                  >
                    <Plus size={15} weight="bold" /> Thêm Vào Giỏ Món
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SIDEBAR CART SHORTCUT */}
        <aside className="h-fit space-y-4">
          <div className="rounded-xl border border-line bg-surface p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-lg bg-orange-600 text-white">
                <ShoppingBag size={22} weight="duotone" />
              </span>
              <div>
                <h2 className="text-lg font-black text-ink">Giỏ hàng của bạn</h2>
                <p className="text-xs text-muted">Đã chọn {cartItemsCount} món ăn</p>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-orange-600 py-3 text-center text-sm font-bold text-white shadow-sm transition hover:bg-orange-700"
            >
              Xem Giỏ Hàng & Đặt Món
            </Link>
          </div>

          <div className="rounded-xl border border-line bg-paper p-5 text-xs text-muted leading-relaxed">
            <p className="font-bold text-ink mb-1">💡 Hướng dẫn đặt món:</p>
            Bạn có thể chọn món từ nhiều gian hàng khác nhau trong cùng một đơn hàng. Không cần đăng nhập!
          </div>
        </aside>
      </section>
    </>
  )
}
