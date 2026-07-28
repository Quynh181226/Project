import { ForkKnife, Handshake, ShieldCheck, Trophy } from '@phosphor-icons/react'
import { PageHeader } from '../components/PageHeader'

export function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Giới Thiệu FoodCourt"
        title="Thiên đường ẩm thực kết hợp công nghệ đặt món hiện đại."
        description="FoodCourt là mô hình khu ăn uống tập trung quy tụ hàng chục gian hàng ẩm thực đặc sắc từ truyền thống đến hiện đại. Chúng tôi cam kết mang lại trải nghiệm vị giác ấn tượng cùng dịch vụ nhanh chóng, tiện lợi nhất."
      />

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 space-y-12">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-line bg-surface p-6 shadow-sm">
            <ForkKnife size={32} weight="duotone" className="text-orange-600" />
            <h2 className="mt-4 text-xl font-black text-ink">Ẩm Thực Đa Dạng</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Đa dạng các món ăn từ Phở Việt Nam, Cơm tấm, Tokbokki Hàn Quốc, Ramen Nhật Bản đến các món tráng miệng, trà sữa thanh mát.
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6 shadow-sm">
            <ShieldCheck size={32} weight="duotone" className="text-orange-600" />
            <h2 className="mt-4 text-xl font-black text-ink">Vệ Sinh An Toàn</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              100% gian hàng đạt chuẩn An toàn vệ sinh thực phẩm (ATVSTP). Nguyên liệu luôn tươi mới được nhập và kiểm định trong ngày.
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6 shadow-sm">
            <Handshake size={32} weight="duotone" className="text-orange-600" />
            <h2 className="mt-4 text-xl font-black text-ink">Công Nghệ Tiện Lợi</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Hệ thống đặt món trực tuyến thông minh giúp khách hàng thoải mái chọn món, không cần xếp hàng thanh toán hay chờ đợi lâu.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-line bg-surface p-8 shadow-sm">
          <h2 className="text-2xl font-black text-ink flex items-center gap-2">
            <Trophy size={24} weight="duotone" className="text-orange-600" /> Tầm Nhìn & Sứ Mệnh
          </h2>
          <p className="mt-4 text-base leading-8 text-muted">
            FoodCourt hướng tới trở thành điểm đến ẩm thực hàng đầu cho gia đình, giới trẻ và dân văn phòng. Chúng tôi không ngừng nâng cao chất lượng món ăn, tối ưu quy trình phục vụ và xây dựng không gian thưởng thức ẩm thực hiện đại, ấm cúng và sạch sẽ.
          </p>
        </div>
      </section>
    </>
  )
}
