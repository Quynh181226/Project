import { ArrowRight, CalendarDots, MapPin, Plus, ShoppingBag, Storefront } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { coreFeatures } from '../data/site'
import { fallbackHomeData, formatTicketPrice, type PublicHomeData } from '../data/publicContent'
import { getHomeData } from '../lib/api'
import { useCartStore } from '../store/cartStore'

const highlights = [
  { title: 'Gian Hàng Đa Dạng', icon: Storefront, text: 'Quy tụ hàng chục thương hiệu ẩm thực Việt Nam, Châu Á và tráng miệng.' },
  { title: 'Đặt Món Tiện Lợi', icon: ShoppingBag, text: 'Đặt món trực tiếp không cần tài khoản, chọn Ăn tại chỗ hoặc Mang về.' },
  { title: 'Sự Kiện Ẩm Thực', icon: CalendarDots, text: 'Chương trình khuyến mãi giờ vàng, tuần lễ ẩm thực và combo ưu đãi.' },
]

export function HomePage() {
  const [homeData, setHomeData] = useState<PublicHomeData>(fallbackHomeData)
  const heroBanner = homeData.heroBanner ?? fallbackHomeData.heroBanner
  const addItem = useCartStore((state) => state.addItem)

  useEffect(() => {
    let mounted = true

    getHomeData().then((data) => {
      if (mounted) {
        setHomeData(data)
      }
    })

    return () => {
      mounted = false
    }
  }, [])

  return (
    <>
      <section
        className="relative overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBanner.sample_image_url})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/25" />
        <div className="relative mx-auto grid min-h-[calc(100dvh-72px)] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-orange-400">FOODCOURT HỆ THỐNG ĐẶT MÓN TRỰC TUYẾN</p>
            <h1 className="mt-5 max-w-4xl text-5xl font-black leading-[1.04] text-white md:text-7xl">
              {heroBanner.subtitle}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">
              Khám phá hàng trăm món ăn hấp dẫn từ các gian hàng ẩm thực hàng đầu. Đặt món dễ dàng, nhận món nhanh chóng!
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/gian-hang"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-700 active:translate-y-px shadow-md"
              >
                Khám Phá Gian Hàng <ArrowRight size={18} weight="bold" />
              </Link>
              <Link
                to="/thuc-don"
                className="inline-flex items-center justify-center rounded-lg border border-white/40 bg-white/12 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Xem Combo Set Menu
              </Link>
            </div>
          </div>
          <div className="grid gap-4">
            {highlights.map((item) => (
              <article key={item.title} className="rounded-xl border border-white/70 bg-white/85 p-5 shadow-sm backdrop-blur">
                <item.icon size={28} weight="duotone" className="text-orange-600" />
                <h2 className="mt-3 text-xl font-black text-ink">{item.title}</h2>
                <p className="mt-1 text-sm leading-6 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-5">
          {coreFeatures.map((feature) => (
            <div key={feature} className="rounded-xl border border-line bg-surface p-4 text-sm font-semibold leading-6 text-ink shadow-xs">
              {feature}
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED FOOD STALLS */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-orange-600">Gian Hàng Nổi Bật</p>
            <h2 className="mt-3 text-3xl font-black text-ink md:text-4xl">Không gian ẩm thực đa phong cách</h2>
          </div>
          <Link to="/gian-hang" className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 hover:underline">
            Xem tất cả gian hàng <ArrowRight size={16} weight="bold" />
          </Link>
        </div>
        <div className="mt-7 grid gap-6 md:grid-cols-3">
          {(homeData.featuredFoodStalls || homeData.featuredExperiences || []).map((stall) => (
            <div
              key={stall.id}
              className="group overflow-hidden rounded-xl border border-line bg-surface shadow-sm transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md flex flex-col justify-between"
            >
              <div>
                <div
                  className="relative min-h-48 bg-cover bg-center transition duration-300 group-hover:scale-[1.02]"
                  style={{ backgroundImage: `url(${stall.sample_image_url})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-sm font-bold text-white">
                    <span className="flex items-center gap-1.5"><MapPin size={16} weight="duotone" />{stall.location_label}</span>
                    <span className="rounded-full bg-orange-600 px-2.5 py-0.5 text-xs">{stall.cuisine_type || 'Ẩm thực'}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-black text-ink">{stall.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{stall.summary}</p>
                </div>
              </div>

              <div className="p-5 pt-0 mt-auto">
                <Link
                  to={`/gian-hang/${stall.slug}`}
                  className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-orange-600/30 bg-orange-50 px-4 py-2.5 text-sm font-bold text-orange-600 transition hover:bg-orange-600 hover:text-white"
                >
                  Xem Thực Đơn Gian Hàng <ArrowRight size={16} weight="bold" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COMBOS / MENU SETS SECTION */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-orange-600">Tiết Kiệm Hơn</p>
              <h2 className="mt-3 text-3xl font-black text-ink md:text-4xl">Combo & Set Menu Ẩm Thực</h2>
              <p className="mt-2 text-base leading-7 text-muted">
                Lựa chọn lý tưởng cho bữa ăn gia đình, nhóm bạn hoặc văn phòng với chi phí cực kỳ ưu đãi.
              </p>
            </div>
            <Link to="/thuc-don" className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 hover:underline">
              Tất cả Combo <ArrowRight size={16} weight="bold" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {(homeData.menuSets || homeData.ticketProducts || []).slice(0, 3).map((menuSet) => (
              <article key={menuSet.id} className="flex flex-col justify-between rounded-xl border border-line bg-paper p-5 shadow-xs">
                <div>
                  <h3 className="text-lg font-black text-ink">{menuSet.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{menuSet.description}</p>
                </div>
                <div className="mt-6 flex items-center justify-between pt-4 border-t border-line">
                  <p className="text-xl font-black text-orange-600">{formatTicketPrice(menuSet)}</p>
                  <button
                    type="button"
                    onClick={() => {
                      addItem({
                        id: menuSet.id,
                        itemType: 'menu_set',
                        name: menuSet.name,
                        price: menuSet.price_amount,
                        imageUrl: menuSet.sample_image_url,
                      })
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-orange-700"
                  >
                    <Plus size={15} weight="bold" /> Thêm Giỏ
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST EVENTS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-orange-600">Sự Kiện & Ưu Đãi</p>
            <h2 className="mt-3 text-3xl font-black text-ink md:text-4xl">Chương trình ẩm thực hấp dẫn</h2>
          </div>
          <Link to="/su-kien" className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 hover:underline">
            Xem sự kiện <ArrowRight size={16} weight="bold" />
          </Link>
        </div>
        <div className="mt-7 grid gap-6 md:grid-cols-2">
          {homeData.latestEvents.map((event) => (
            <Link
              key={event.id}
              to="/su-kien"
              className="group overflow-hidden rounded-xl border border-line bg-surface shadow-sm transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md"
            >
              <div
                className="relative min-h-44 bg-cover bg-center transition duration-300 group-hover:scale-[1.02]"
                style={{ backgroundImage: `url(${event.sample_image_url})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                <span className="absolute left-4 top-4 inline-flex rounded-full bg-amber-400 px-3 py-1 text-xs font-black text-ink">{event.promotion_label}</span>
                <h3 className="absolute bottom-4 left-4 right-4 text-xl font-black text-white">{event.title}</h3>
              </div>
              <div className="p-5">
                <p className="text-sm leading-6 text-muted">{event.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
