import { CheckCircle, Plus, ShoppingBag } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import { PageHeader } from '../components/PageHeader'
import { fallbackMenuSets, formatTicketPrice, type MenuSet } from '../data/publicContent'
import { getMenuSetsData } from '../lib/api'
import { useCartStore } from '../store/cartStore'

export function TicketsPage() {
  const [menuSets, setMenuSets] = useState<MenuSet[]>(fallbackMenuSets)
  const addItem = useCartStore((state) => state.addItem)

  useEffect(() => {
    let mounted = true

    getMenuSetsData().then((data) => {
      if (mounted) {
        setMenuSets(data || fallbackMenuSets)
      }
    })

    return () => {
      mounted = false
    }
  }, [])

  return (
    <>
      <PageHeader
        eyebrow="Thực Đơn Combo"
        title="Set Menu & Combo ẩm thực tiết kiệm cho gia đình và nhóm bạn."
        description="Thưởng thức các phần ăn kết hợp hài hòa giữa món chính, món phụ và đồ uống với mức giá cực kỳ ưu đãi."
      />

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {menuSets.map((set) => (
            <article key={set.id} className="flex min-h-[380px] flex-col justify-between rounded-xl border border-line bg-surface p-6 shadow-sm">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-xl font-black text-ink">{set.name}</h2>
                  <span className="inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-black text-orange-700 shrink-0">
                    Combo Hot
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-muted">{set.description}</p>
                <p className="mt-4 text-2xl font-black text-orange-600">{formatTicketPrice(set)}</p>
                <div className="mt-4 flex gap-2 text-xs leading-5 text-ink border-t border-line pt-4">
                  <CheckCircle size={16} weight="duotone" className="mt-0.5 shrink-0 text-emerald-600" />
                  <span>{set.conditions}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-line flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    addItem({
                      id: set.id,
                      itemType: 'menu_set',
                      name: set.name,
                      price: set.price_amount,
                      imageUrl: set.sample_image_url,
                    })
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-orange-700 active:translate-y-px"
                >
                  <Plus size={16} weight="bold" /> Thêm Combo Vào Giỏ
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3 rounded-xl border border-orange-200 bg-orange-50 p-5 text-sm leading-6 text-ink">
          <ShoppingBag size={24} weight="duotone" className="shrink-0 text-orange-600" />
          <p>
            Bạn có thể kết hợp vừa đặt <strong>Combo Set Menu</strong> vừa chọn thêm các <strong>món ăn lẻ</strong> từ bất kỳ gian hàng nào tại FoodCourt trong cùng một đơn hàng!
          </p>
        </div>
      </section>
    </>
  )
}
