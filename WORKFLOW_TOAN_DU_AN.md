# Workflow toàn dự án Jikkei

## 0. Progress log

### 2026-07-08

Đã hoàn thành:

- Thêm backend public read API:
  - `GET /public/home`
  - `GET /public/experiences`
  - `GET /public/tickets`
  - `GET /public/events`
  - `GET /public/faqs`
  - `GET /public/jobs`
- Thêm dữ liệu fallback cho public content ở backend để dự án chạy được khi chưa cấu hình Supabase.
- Thêm frontend fallback data và API helper cho dữ liệu Home/Experience/Ticket/Event/Job.
- Nâng cấp `/` để hiển thị trải nghiệm nổi bật, vé nổi bật và sự kiện mới từ public API.
- Nâng cấp `/trai-nghiem` với filter danh mục và card trải nghiệm chi tiết.
- Nâng cấp `/gia-ve` với pricing cards và CTA redirect đặt vé ngoài hệ thống.
- Nâng cấp `/su-kien` với danh sách tin/sự kiện/ưu đãi và CTA theo workflow.
- Nâng cấp `/tuyen-dung` để lấy danh sách vị trí từ `GET /public/jobs`.
- Thêm migration `004_add_job_application_cv_url.sql` để lưu link CV/portfolio của ứng viên.
- Cập nhật `JikkeiBackend/database-schema.md` sau khi thêm cột `job_applications.cv_url`.
- Xác nhận `JikkeiBackend/.env` đã có cấu hình Supabase/transaction pooler cần thiết mà không ghi lộ secret.
- Thêm `.vscode/tasks.json` gồm 3 task: `dev:frontend`, `dev:backend`, `devstack`.
- Sửa lỗi dữ liệu public bị flash rồi biến mất: nếu Supabase trả mảng rỗng khi chưa seed dữ liệu, backend giữ fallback data để UI không trống.
- Thêm migration `005_create_admin_accounts.sql` cho bảng login admin nội bộ.
- Thêm seed/admin auto-upsert cho tài khoản:
  - `id`: `11111111-1111-4111-8111-111111111111`
  - `email`: `jikkei@dev.com`
  - `password`: `hash`
- Thêm backend admin auth:
  - `POST /admin/auth/login`
  - `GET /admin/auth/me`
  - access token HMAC hết hạn sau 12 giờ.
- Thêm màn hình login khi truy cập `/admin`; dashboard chỉ hiển thị sau khi token hợp lệ.
- Bỏ tab/nút đặt vé trực tiếp khỏi header public; `/gia-ve` vẫn tồn tại cho CTA nội dung và redirect ngoài hệ thống.
- Nâng cấp `/trai-nghiem`: card khu vui chơi có ảnh mẫu làm background đầu card, toàn card có thể click.
- Thêm route `/trai-nghiem/:slug` để xem chi tiết từng khu vui chơi.
- Trang chi tiết trải nghiệm hiển thị ảnh hero, mô tả, độ tuổi, vị trí, thời lượng và thông tin đặt vé liên quan.
- Backend/frontend fallback experience data có thêm `sample_image_url` để UI luôn có visual khi chưa có media thật.
- Thêm migration `006_seed_public_content.sql` để seed dữ liệu public mẫu vào Supabase: danh mục trải nghiệm, trải nghiệm, vé, sự kiện, FAQ, tuyển dụng và redirect đặt vé.
- Thêm cột `experiences.sample_image_url` để DB có thể trả ảnh mẫu cho card/detail trải nghiệm.
- Backend public API đã select `sample_image_url` từ Supabase khi có dữ liệu thật.
- Thêm backend admin content API có xác thực token:
  - `GET /admin/content/experiences`
  - `POST /admin/content/experiences`
  - `PUT /admin/content/experiences/:id`
  - `GET /admin/content/tickets`
  - `POST /admin/content/tickets`
  - `PUT /admin/content/tickets/:id`
- Nâng cấp `/admin` thành màn hình CRUD đơn giản cho trải nghiệm và giá vé: chọn bản ghi, tạo mới, sửa nội dung, lưu thay đổi.
- Thêm CRUD admin cho sự kiện:
  - `GET /admin/content/events`
  - `POST /admin/content/events`
  - `PUT /admin/content/events/:id`
- Thêm CRUD admin cho FAQ:
  - `GET /admin/content/faqs`
  - `POST /admin/content/faqs`
  - `PUT /admin/content/faqs/:id`
- Nâng cấp `/admin` thành 4 tab quản trị: Trải nghiệm, Giá vé, Sự kiện, FAQ.
- Thêm quản lý lead trong admin:
  - `GET /admin/content/leads`
  - `PUT /admin/content/leads/contact/:id/status`
  - `PUT /admin/content/leads/b2b/:id/status`
- Nâng cấp `/admin` thêm tab Lead, hiển thị lead liên hệ và lead B2B, cho phép đổi trạng thái xử lý.
- Thêm quản lý tuyển dụng trong admin:
  - `GET /admin/content/careers`
  - `POST /admin/content/careers/jobs`
  - `PUT /admin/content/careers/jobs/:id`
  - `PUT /admin/content/careers/applications/:id/status`
- Nâng cấp `/admin` thêm tab Tuyển dụng: tạo/sửa tin tuyển dụng, xem hồ sơ ứng viên, mở link CV và đổi trạng thái hồ sơ.
- Thêm dashboard tổng quan admin:
  - `GET /admin/content/summary`
  - Tab `Tổng quan` trong `/admin` hiển thị tổng số nội dung public, lead liên hệ mới, lead B2B mới, hồ sơ ứng viên mới và các hàng chờ gần nhất.
- Thêm cơ chế tự refresh admin sau thao tác:
  - Sau khi tạo/sửa trải nghiệm, giá vé, sự kiện, FAQ hoặc tin tuyển dụng, `/admin` tự tải lại danh sách liên quan và summary.
  - Sau khi đổi trạng thái lead hoặc hồ sơ ứng viên, `/admin` tự tải lại hàng chờ và summary để số liệu tổng quan không bị cũ.
- Polish UX admin:
  - Thêm trạng thái `saving` cho form/login/admin actions.
  - Nút lưu và nút đăng nhập hiển thị trạng thái đang xử lý, đồng thời bị khóa để tránh bấm lặp.
  - Thông báo thành công hiển thị theo đúng thao tác vừa thực hiện.
  - Select đổi trạng thái lead/ứng viên bị khóa trong lúc admin action đang chạy.
- Thêm quản lý redirect/link đặt vé trong admin:
  - `GET /admin/content/redirect-links`
  - `POST /admin/content/redirect-links`
  - `PUT /admin/content/redirect-links/:id`
  - `/admin` có tab `Redirect` để tạo/sửa key, label, target URL, mô tả và trạng thái active.
  - Scope vẫn giữ redirect-only, không thêm thanh toán hoặc phát hành vé.
- Hoàn thiện media URL cho sự kiện:
  - Thêm migration `007_add_event_post_sample_image_url.sql` cho `event_posts.sample_image_url`.
  - Cập nhật `JikkeiBackend/database-schema.md` sau migration mới.
  - Public/admin event API đọc/ghi `sample_image_url`.
  - Admin form sự kiện có field `Ảnh mẫu URL`.
  - Trang `/su-kien` hiển thị ảnh đầu card cho từng sự kiện/tin tức.
- Hoàn thiện home hero/banner:
  - Thêm migration `008_add_banner_sample_image_url.sql` cho `banners.sample_image_url` và seed home hero banner mặc định.
  - Cập nhật `JikkeiBackend/database-schema.md` sau migration mới.
  - `GET /public/home` trả thêm `heroBanner` từ bảng `banners`, fallback khi chưa có Supabase/seed.
  - Trang `/` dùng ảnh nền, title, subtitle và CTA từ `heroBanner`.
- Thêm admin CRUD cho banner/home hero:
  - `GET /admin/content/banners`
  - `POST /admin/content/banners`
  - `PUT /admin/content/banners/:id`
  - `/admin` có tab `Banner` để tạo/sửa title, subtitle, CTA, placement, thứ tự, lịch hiển thị, status và ảnh mẫu URL.
  - `GET /public/home` lọc banner theo `status`, `placement`, `starts_at`, `ends_at` ở backend.
- Polish public home cards:
  - Featured experience cards trên `/` dùng `experience.sample_image_url` làm ảnh đầu card.
  - Latest event cards trên `/` dùng `event.sample_image_url` làm ảnh đầu card.
  - Layout giữ cùng dữ liệu hiện có, không đổi schema/API.
- Thêm quản lý media asset đơn giản:
  - `GET /admin/content/media-assets`
  - `POST /admin/content/media-assets`
  - `PUT /admin/content/media-assets/:id`
  - `/admin` có tab `Media` để tạo/sửa bucket, path, alt text, mime type, size, width và height.
  - Scope chỉ quản lý metadata/path, chưa upload file thật.
- Liên kết media asset vào content:
  - Admin API banner đọc/ghi `image_asset_id`.
  - Admin API trải nghiệm và sự kiện đọc/ghi `cover_asset_id`.
  - Form Banner, Trải nghiệm và Sự kiện có select `Media asset` lấy dữ liệu từ tab Media.
  - Public render vẫn dùng `sample_image_url`; liên kết asset là chuẩn bị dữ liệu cho bước render từ storage.
- Render public từ media asset path:
  - Public API dựng URL dạng `SUPABASE_URL/storage/v1/object/public/{bucket}/{path}` từ `media_assets`.
  - `GET /public/home` dùng `banners.image_asset_id` nếu có, fallback về `sample_image_url`.
  - `GET /public/home`, `GET /public/experiences`, `GET /public/events` dùng `cover_asset_id` nếu có, fallback về `sample_image_url`.
- Polish responsive/admin layout:
  - Tab bar `/admin` có horizontal scroll trên mobile, tránh vỡ hàng khi nhiều module.
  - Các tab button không co nhỏ gây tràn text.
  - Layout form/list chuyển sang 2 cột ở breakpoint rộng hơn (`xl`) để tablet dễ dùng hơn.
  - Sidebar list có max-height, scroll nội bộ và sticky trên desktop.
  - Item title/note trong list tự xuống dòng khi path/key dài.
- Dev server smoke test:
  - Khởi động Vite dev server tạm thời bằng Vite API.
  - Kiểm tra các route `/`, `/trai-nghiem`, `/su-kien`, `/admin`, `/gia-ve`, `/lien-he` trả HTTP 200 và HTML có root mount.
  - Đã đóng dev server sau khi test.
  - Chưa làm visual screenshot/browser QA vì lượt này không có browser automation khả dụng.
- Polish admin message state:
  - Khi chuyển tab trong `/admin`, trạng thái/thông báo lưu được reset về `idle`.
  - Tránh message của module cũ còn hiện ở module mới sau khi admin chuyển tab.
- Polish admin item selection:
  - Khi chọn bản ghi khác hoặc bấm tạo mới trong cùng tab admin, trạng thái/thông báo lưu được reset.
  - Tránh message của bản ghi cũ còn bám trên form mới.
- Polish admin empty states:
  - Sidebar `ItemList` hiển thị empty state khi danh sách rỗng.
  - Các module Media, Banner, Trải nghiệm, Giá vé, Redirect, Sự kiện, FAQ có câu empty riêng.
- Cập nhật admin summary:
  - `GET /admin/content/summary` đếm thêm `media_assets`, `banners`, `redirect_links`.
  - Tab `Tổng quan` có thêm card `Tài sản & link` để dashboard phản ánh đủ các module admin đang quản lý.

Đã kiểm tra:

- `JikkeiBackend`: `npm.cmd run typecheck` pass.
- `JikkeiBackend`: `npm.cmd run build` pass.
- `Jikkei`: `npm.cmd run build` pass.
- `Jikkei`: `npm.cmd run lint` pass.
- `.vscode/tasks.json`: JSON parse pass.
- `Jikkei`: home card click polish pass.
- `Jikkei`: mobile header navigation polish pass.
- `Jikkei`: public form submitting-state polish pass.
- `Jikkei`: public form validation-message polish pass.
- `JikkeiBackend`: public form validation response polish pass.
- `JikkeiBackend`: public form Vietnamese validation schema polish pass.
- `JikkeiBackend`: public validation schema runtime smoke test pass.
- `Jikkei`: Vite dev server port/CORS alignment pass.
- `JikkeiBackend`: public form HTTP runtime smoke test pass; env live Supabase returned 201 for valid contact/B2B submits.
- `JikkeiBackend`: admin auth/leads/summary HTTP runtime smoke test pass; live Supabase returned 2 contact leads and 1 B2B lead.
- `docs/QA_RUNTIME_REPORT.md`: runtime QA handoff report created.
- `JikkeiBackend`: admin contact lead status update runtime smoke test pass using marked live test lead `QA_RUNTIME_STATUS_TEST`.
- `JikkeiBackend`: admin FAQ CRUD runtime smoke test pass using marked archived live test FAQ `QA_RUNTIME_FAQ_TEST`.
- `JikkeiBackend`: admin redirect link CRUD runtime smoke test pass using marked inactive live test redirect `QA_RUNTIME_REDIRECT_TEST`.
- `JikkeiBackend`: admin ticket CRUD runtime smoke test pass using marked archived live test ticket `QA_RUNTIME_TICKET_TEST`.
- `JikkeiBackend`: admin event CRUD runtime smoke test pass using marked archived live test event `QA_RUNTIME_EVENT_TEST`.
- `JikkeiBackend`: admin experience CRUD runtime smoke test pass using marked archived live test experience `QA_RUNTIME_EXPERIENCE_TEST`.
- `JikkeiBackend`: admin banner CRUD runtime smoke test pass using marked archived live test banner `QA_RUNTIME_BANNER_TEST`.
- `JikkeiBackend`: admin media asset CRUD runtime smoke test pass using marked live test media asset `QA_RUNTIME_MEDIA_TEST`.
- `JikkeiBackend`: admin career job CRUD runtime smoke test pass using marked archived live test job `QA_RUNTIME_CAREER_TEST`.
- `JikkeiBackend`: admin job application status runtime smoke test pass using marked live test application `QA_RUNTIME_APPLICATION_TEST`.
- Full verification after runtime QA: backend typecheck/build and frontend build/lint pass.
- `Jikkei`: added reusable `npm.cmd run smoke:routes`; frontend route smoke test pass for public/admin routes.
- `docs/PROJECT_HANDOFF.md`: project handoff report created with run commands, scope, QA status, live QA markers and remaining work.
- `docs/BAO_CAO_JIKKEI_BUILD_PLAN.md`: report build plan created from `docs/Example Report.docx` template, including chapter map, table map and placeholder inventory.
- `.codex_work/report_template_distill/artifact.md`: template distillation artifact created; source DOCX remains unchanged.
- Supabase migrations confirmed run by user on 2026-07-11.
- `docs/BaoCao_Jikkei_Website_GioiThieu.docx`: created from the approved report build plan; structural check pass with 201 paragraphs, 47 tables, 27 headings and 31 placeholders.
- `docs/BaoCao_Jikkei_Website_GioiThieu_FULL.docx`: created after feedback that the first skeleton was too thin; full report check pass with 24,384 words, 684 paragraphs, 74 tables, 153 headings and 31 placeholders. This is now the report version to continue from.
- The original `docs/BaoCao_Jikkei_Website_GioiThieu.docx` could not be overwritten during this run because the file was locked/Permission denied, likely open in Word.
- DOCX render QA with `render_docx.py`: blocked because this machine currently cannot find LibreOffice/`soffice`; visual QA must be done in Microsoft Word/LibreOffice or retried after installing `soffice`.
- `docs/REPORT_PLACEHOLDER_GUIDE.md`: created with Mermaid code for 8 diagrams, UI screenshot instructions for 11 placeholders, and Postman request/payload instructions for 8 API evidence screenshots.

Việc tiếp theo:

- Report next task: thay placeholder trong DOCX bang anh Mermaid/UI/Postman that, hoac tiep tuc visual QA website de co anh giao dien sach.

### 2026-07-07

Đã hoàn thành:

- Tạo frontend `Jikkei` bằng React TSX + Vite + Tailwind.
- Tạo backend `JikkeiBackend` bằng Node.js + TypeScript + Express.
- Tạo migrations SQL và `JikkeiBackend/database-schema.md`.
- Tạo entity classes backend cho các bảng chính.
- Xác nhận scope tài khoản: chỉ admin đăng nhập, public/B2B/candidate không có tài khoản riêng.
- Tạo workflow toàn dự án.
- Sửa public navigation: bỏ nút `Admin` khỏi website public.
- Sửa footer public: bỏ dòng kỹ thuật `React TSX + Node.js + Supabase`, thay bằng CTA liên hệ doanh nghiệp.
- Cải thiện UI `/admin` từ placeholder card thô thành dashboard nội bộ có summary, module quản trị và hàng chờ xử lý.
- Thêm backend public API nhận form:
  - `POST /public/contact-leads`
  - `POST /public/b2b-quote-requests`
  - `POST /public/job-applications`
- Thêm Zod validation cho form public ở backend.
- Xây dựng UI form thật cho `/lien-he`, `/b2b`, `/tuyen-dung`.
- Thêm frontend API helper để submit form public đến backend.

Đang làm:

- Xây dựng theo workflow Phase 2/3: hoàn thiện public website UI và public form API.

Việc tiếp theo:

- Hoàn thiện Home theo dữ liệu public thật/mẫu.
- Xây dựng UI chi tiết cho trải nghiệm, giá vé, sự kiện.
- Thêm endpoint public read cho Home/Experience/Ticket/Event/FAQ/Job.
- Kết nối frontend với backend/Supabase khi có env thật.

## 1. Tổng quan hệ thống

Jikkei là website giới thiệu khu vui chơi / khu phức hợp giải trí. Hệ thống tập trung vào public website, chuyển đổi khách truy cập thành hành động cụ thể và cung cấp admin đơn giản để chủ dự án tự quản lý nội dung.

Nguyên tắc phạm vi:

- Khách bên ngoài không cần đăng nhập.
- Đối tác B2B không cần tài khoản riêng.
- Ứng viên không cần tài khoản riêng.
- Chỉ admin có đăng nhập.
- Đặt vé chỉ redirect sang hệ thống bán vé ngoài.
- Không xử lý thanh toán, xuất vé, POS/F&B, CRM đầy đủ hoặc mobile app native.

## 2. Nhóm người dùng

| Nhóm | Có đăng nhập? | Mục tiêu |
|---|---:|---|
| Khách vãng lai | Không | Xem thông tin, trải nghiệm, giá vé, sự kiện, liên hệ, đặt vé redirect |
| Đối tác B2B | Không | Xem gói đoàn và gửi yêu cầu báo giá |
| Ứng viên | Không | Xem tuyển dụng và gửi CV |
| Admin | Có | Quản lý nội dung, banner, giá vé hiển thị, sự kiện, lead và redirect link |

## 3. Workflow khách truy cập public website

### 3.1 Vào trang chủ

1. Khách mở website.
2. Hệ thống hiển thị hero, CTA chính, điểm nổi bật, trải nghiệm nổi bật, sự kiện/khuyến mãi và liên hệ nhanh.
3. Khách chọn một trong các hướng:
   - Xem trải nghiệm.
   - Xem giá vé.
   - Xem sự kiện.
   - Gửi yêu cầu B2B.
   - Liên hệ.

UI liên quan:

- `/`
- Header navigation
- Hero section
- Highlight cards
- CTA section
- Footer

Dữ liệu liên quan:

- `banners`
- `experiences`
- `ticket_products`
- `event_posts`
- `redirect_links`

### 3.2 Xem giới thiệu

1. Khách vào trang giới thiệu.
2. Hệ thống hiển thị câu chuyện thương hiệu, tầm nhìn, sứ mệnh, điểm khác biệt, cam kết an toàn và chất lượng dịch vụ.
3. Khách có thể chuyển sang trải nghiệm, giá vé hoặc liên hệ.

UI liên quan:

- `/gioi-thieu`
- Page header
- Brand story sections
- Mission/value blocks
- CTA cuối trang

Dữ liệu liên quan:

- `site_pages`
- `media_assets`

### 3.3 Xem trải nghiệm

1. Khách vào trang trải nghiệm.
2. Hệ thống hiển thị danh mục trải nghiệm: trò chơi, khu vui chơi, F&B, tiện ích.
3. Khách chọn một trải nghiệm để xem chi tiết.
4. Hệ thống hiển thị mô tả, hình ảnh, độ tuổi phù hợp, vị trí, thời lượng gợi ý và CTA xem giá vé.

UI liên quan:

- `/trai-nghiem`
- Experience category tabs/filter
- Experience cards
- Experience detail area
- Gallery

Dữ liệu liên quan:

- `experience_categories`
- `experiences`
- `media_assets`

### 3.4 Xem giá vé và đặt vé redirect

1. Khách vào trang giá vé.
2. Hệ thống hiển thị danh sách vé/combo, giá, điều kiện áp dụng.
3. Khách bấm CTA đặt vé.
4. Hệ thống lấy link đang active từ `redirect_links` hoặc `ticket_products.booking_url`.
5. Website redirect sang hệ thống bán vé ngoài.
6. Website có thể ghi nhận tracking sự kiện redirect nếu đã tích hợp analytics.

UI liên quan:

- `/gia-ve`
- Ticket price cards
- Booking CTA
- Notice: thanh toán được xử lý bởi hệ thống bán vé ngoài

Dữ liệu liên quan:

- `ticket_products`
- `redirect_links`

Quy tắc:

- Không nhập thông tin thanh toán trên Jikkei.
- Không lưu dữ liệu thẻ hoặc giao dịch.
- Nếu link đặt vé chưa cấu hình, hiển thị hướng dẫn liên hệ hotline/admin.

### 3.5 Xem sự kiện, tin tức, khuyến mãi

1. Khách vào trang sự kiện.
2. Hệ thống hiển thị danh sách bài viết/sự kiện đã publish.
3. Khách mở chi tiết bài viết.
4. Nếu bài viết có CTA, khách có thể đi đến giá vé, B2B hoặc liên hệ.

UI liên quan:

- `/su-kien`
- Event cards
- Event detail
- Promotion label
- CTA block

Dữ liệu liên quan:

- `event_posts`
- `media_assets`

### 3.6 Gửi form liên hệ

1. Khách vào trang liên hệ.
2. Khách xem FAQ, bản đồ, hotline, social link.
3. Khách nhập form liên hệ.
4. Frontend validate trường bắt buộc.
5. Backend lưu vào `contact_leads`.
6. Hệ thống trả thông báo gửi thành công.
7. Admin xử lý lead trong admin.

UI liên quan:

- `/lien-he`
- FAQ accordion
- Contact form
- Map/social block
- Success/error message

Dữ liệu liên quan:

- `faq_items`
- `contact_leads`
- `site_settings`

Trường form tối thiểu:

- Họ tên
- Email hoặc số điện thoại
- Loại yêu cầu
- Nội dung

### 3.7 Gửi yêu cầu báo giá B2B

1. Đối tác vào trang B2B.
2. Hệ thống hiển thị gói đoàn/trường học/doanh nghiệp.
3. Đối tác nhập form yêu cầu báo giá.
4. Frontend validate dữ liệu.
5. Backend lưu vào `b2b_quote_requests`.
6. Hệ thống trả thông báo gửi thành công.
7. Admin tiếp nhận, liên hệ lại và cập nhật trạng thái lead.

UI liên quan:

- `/b2b`
- B2B package sections
- Quote request form
- Process steps
- CTA liên hệ

Dữ liệu liên quan:

- `b2b_quote_requests`

Trường form tối thiểu:

- Tên tổ chức
- Người liên hệ
- Số điện thoại
- Email nếu có
- Loại nhu cầu
- Ngày dự kiến
- Số lượng khách
- Có yêu cầu F&B không
- Nội dung bổ sung

### 3.8 Ứng tuyển

1. Ứng viên vào trang tuyển dụng.
2. Hệ thống hiển thị danh sách việc làm đang publish.
3. Ứng viên mở chi tiết job.
4. Ứng viên gửi form ứng tuyển và CV.
5. Backend lưu thông tin vào `job_applications`.
6. Admin xem và xử lý hồ sơ.

UI liên quan:

- `/tuyen-dung`
- Job cards
- Job detail
- Application form

Dữ liệu liên quan:

- `job_posts`
- `job_applications`
- `media_assets`

## 4. Workflow admin

### 4.1 Đăng nhập admin

1. Admin mở `/admin`.
2. Nếu chưa đăng nhập, hệ thống hiển thị login.
3. Admin đăng nhập bằng tài khoản Supabase Auth.
4. Backend/frontend kiểm tra `admin_profiles`.
5. Nếu hợp lệ, admin vào dashboard quản trị.

UI liên quan:

- `/admin`
- Login form
- Admin shell
- Sidebar/module navigation

Dữ liệu liên quan:

- `auth.users`
- `admin_profiles`

Quy tắc:

- Chỉ admin có tài khoản.
- Admin profile do chủ dự án/admin tạo thủ công.
- Public user không có tài khoản ở phase này.

### 4.2 Quản lý nội dung trang

1. Admin vào module Nội dung.
2. Admin tạo/sửa trang hoặc nội dung tĩnh.
3. Admin cập nhật SEO metadata.
4. Admin lưu nháp hoặc publish.
5. Public website chỉ hiển thị nội dung `published`.

UI admin:

- Content list
- Content editor form
- Status selector
- SEO fields
- Save/publish actions

Dữ liệu:

- `site_pages`
- `media_assets`
- `audit_logs`

### 4.3 Quản lý banner

1. Admin vào module Banner.
2. Admin tạo banner theo placement: home hero, promotion popup, campaign block.
3. Admin chọn ảnh, CTA, thời gian hiệu lực.
4. Admin publish banner.
5. Public website hiển thị banner đúng placement và thời gian.

Dữ liệu:

- `banners`
- `media_assets`

### 4.4 Quản lý trải nghiệm

1. Admin tạo danh mục trải nghiệm.
2. Admin tạo trải nghiệm thuộc danh mục.
3. Admin thêm mô tả, ảnh, độ tuổi, vị trí, thời lượng, trạng thái featured.
4. Public website hiển thị trải nghiệm đã publish.

Dữ liệu:

- `experience_categories`
- `experiences`
- `media_assets`

### 4.5 Quản lý giá vé hiển thị

1. Admin vào module Giá vé.
2. Admin tạo vé/combo.
3. Admin nhập giá, điều kiện áp dụng, link đặt vé nếu có.
4. Admin publish.
5. Public website hiển thị vé và CTA redirect.

Dữ liệu:

- `ticket_products`
- `redirect_links`

Quy tắc:

- Giá vé ở đây là dữ liệu hiển thị.
- Không xử lý payment.
- Nếu giá thật do hệ thống vé ngoài quản lý, admin cần cập nhật thủ công hoặc sau này tích hợp API.

### 4.6 Quản lý sự kiện/tin tức

1. Admin vào module Sự kiện.
2. Admin tạo bài viết/sự kiện/khuyến mãi.
3. Admin nhập title, slug, summary, body, ảnh, thời gian sự kiện, label khuyến mãi.
4. Admin publish.
5. Public website hiển thị bài viết.

Dữ liệu:

- `event_posts`
- `media_assets`

### 4.7 Quản lý FAQ

1. Admin vào module FAQ.
2. Admin tạo câu hỏi/câu trả lời.
3. Admin gán category và sort order.
4. Public website hiển thị FAQ đã publish.

Dữ liệu:

- `faq_items`

### 4.8 Xử lý lead liên hệ

1. Admin vào module Lead liên hệ.
2. Admin xem lead mới.
3. Admin cập nhật trạng thái:
   - `new`
   - `assigned`
   - `contacted`
   - `pending`
   - `won`
   - `lost`
4. Admin liên hệ khách ngoài hệ thống bằng phone/email.
5. Admin có thể ghi nhận audit log khi cập nhật.

Dữ liệu:

- `contact_leads`
- `admin_profiles`
- `audit_logs`

### 4.9 Xử lý B2B lead

1. Admin vào module B2B.
2. Admin xem yêu cầu báo giá.
3. Admin phân loại nhu cầu và liên hệ lại.
4. Admin cập nhật trạng thái:
   - `new`
   - `assigned`
   - `contacted`
   - `quoted`
   - `pending`
   - `won`
   - `lost`
5. Báo giá chi tiết có thể xử lý ngoài hệ thống ở phase này.

Dữ liệu:

- `b2b_quote_requests`
- `admin_profiles`
- `audit_logs`

### 4.10 Quản lý tuyển dụng

1. Admin tạo job post.
2. Admin publish job.
3. Ứng viên gửi hồ sơ.
4. Admin xem application.
5. Admin xử lý ứng viên ngoài hệ thống hoặc cập nhật trạng thái cơ bản.

Dữ liệu:

- `job_posts`
- `job_applications`
- `media_assets`

### 4.11 Quản lý redirect link

1. Admin vào module Redirect.
2. Admin tạo/cập nhật link đặt vé ngoài.
3. Admin bật/tắt trạng thái active.
4. Public CTA chỉ dùng link active.

Dữ liệu:

- `redirect_links`

## 5. Workflow dữ liệu và backend

### 5.1 Public read

1. Frontend gọi API hoặc Supabase read endpoint.
2. Chỉ lấy dữ liệu `published` hoặc `active`.
3. Hiển thị lên public website.

Các nhóm dữ liệu public:

- `site_pages`
- `banners`
- `experience_categories`
- `experiences`
- `ticket_products`
- `event_posts`
- `faq_items`
- `job_posts`
- `redirect_links`

### 5.2 Public submit form

1. Frontend validate form.
2. Frontend gửi request đến backend.
3. Backend validate lại bằng schema.
4. Backend lưu vào database.
5. Backend trả response thành công/thất bại.

Form public:

- Contact form -> `contact_leads`
- B2B form -> `b2b_quote_requests`
- Job application form -> `job_applications`

### 5.3 Admin write

1. Admin đăng nhập.
2. Frontend gửi token/session.
3. Backend kiểm tra admin profile/role.
4. Backend thực hiện CRUD.
5. Backend ghi `audit_logs` cho hành động quan trọng.

## 6. UI map toàn hệ thống

| UI | Route | Người dùng | Dữ liệu chính |
|---|---|---|---|
| Home | `/` | Public | `banners`, `experiences`, `ticket_products`, `event_posts`, `redirect_links` |
| About | `/gioi-thieu` | Public | `site_pages`, `media_assets` |
| Experiences | `/trai-nghiem` | Public | `experience_categories`, `experiences` |
| Tickets | `/gia-ve` | Public | `ticket_products`, `redirect_links` |
| Events | `/su-kien` | Public | `event_posts` |
| B2B | `/b2b` | Public/B2B | `b2b_quote_requests` |
| Contact | `/lien-he` | Public | `faq_items`, `contact_leads`, `site_settings` |
| Careers | `/tuyen-dung` | Public/Candidate | `job_posts`, `job_applications` |
| Admin | `/admin` | Admin | All admin-managed tables |

## 7. Admin module map

| Module | CRUD? | Table |
|---|---:|---|
| Nội dung trang | Có | `site_pages` |
| Media | Có | `media_assets` |
| Banner | Có | `banners` |
| Danh mục trải nghiệm | Có | `experience_categories` |
| Trải nghiệm | Có | `experiences` |
| Giá vé hiển thị | Có | `ticket_products` |
| Sự kiện/tin tức | Có | `event_posts` |
| FAQ | Có | `faq_items` |
| Lead liên hệ | Xem/cập nhật trạng thái | `contact_leads` |
| Lead B2B | Xem/cập nhật trạng thái | `b2b_quote_requests` |
| Job post | Có | `job_posts` |
| Job application | Xem/cập nhật trạng thái | `job_applications` |
| Redirect link | Có | `redirect_links` |
| Setting | Có | `site_settings` |
| Audit log | Chỉ xem | `audit_logs` |

## 8. Trạng thái chính

### 8.1 Content status

```text
draft -> published -> archived
archived -> draft
```

Áp dụng cho:

- `site_pages`
- `banners`
- `experience_categories`
- `experiences`
- `ticket_products`
- `event_posts`
- `faq_items`
- `job_posts`

### 8.2 Lead status

```text
new -> assigned -> contacted -> pending -> contacted
contacted -> quoted -> won
contacted -> quoted -> lost
contacted -> lost
```

Áp dụng cho:

- `contact_leads`
- `b2b_quote_requests`

## 9. API dự kiến

### Public API

| Method | Path | Mục đích |
|---|---|---|
| `GET` | `/health` | Health check |
| `GET` | `/public/home` | Dữ liệu trang chủ |
| `GET` | `/public/pages/:slug` | Chi tiết page public |
| `GET` | `/public/experiences` | Danh sách trải nghiệm |
| `GET` | `/public/tickets` | Giá vé public |
| `GET` | `/public/events` | Danh sách sự kiện |
| `GET` | `/public/faqs` | FAQ |
| `GET` | `/public/jobs` | Job đang publish |
| `POST` | `/public/contact-leads` | Gửi liên hệ |
| `POST` | `/public/b2b-quote-requests` | Gửi yêu cầu B2B |
| `POST` | `/public/job-applications` | Gửi CV |

### Admin API

| Method | Path | Mục đích |
|---|---|---|
| `GET` | `/admin/me` | Thông tin admin hiện tại |
| `CRUD` | `/admin/site-pages` | Quản lý nội dung |
| `CRUD` | `/admin/banners` | Quản lý banner |
| `CRUD` | `/admin/experiences` | Quản lý trải nghiệm |
| `CRUD` | `/admin/ticket-products` | Quản lý giá vé |
| `CRUD` | `/admin/event-posts` | Quản lý sự kiện |
| `CRUD` | `/admin/faqs` | Quản lý FAQ |
| `GET/PATCH` | `/admin/contact-leads` | Xem/cập nhật lead |
| `GET/PATCH` | `/admin/b2b-quote-requests` | Xem/cập nhật B2B lead |
| `CRUD` | `/admin/job-posts` | Quản lý tuyển dụng |
| `GET/PATCH` | `/admin/job-applications` | Xem/cập nhật ứng viên |
| `CRUD` | `/admin/redirect-links` | Quản lý redirect |
| `CRUD` | `/admin/site-settings` | Quản lý setting |

## 10. Workflow triển khai code

### Phase 1: Foundation

1. Frontend layout, routes, UI style dùng chung.
2. Backend health check, env, Supabase client.
3. SQL migrations và schema doc.
4. Entity classes.

### Phase 2: Public website

1. Home.
2. About.
3. Experiences.
4. Tickets + redirect.
5. Events.
6. B2B form.
7. Contact form + FAQ.
8. Careers.

### Phase 3: Backend public API

1. Public read endpoints.
2. Form submit endpoints.
3. Validation bằng Zod.
4. Error response format thống nhất.

### Phase 4: Admin

1. Admin login.
2. Admin shell.
3. CRUD content.
4. CRUD banner/experience/ticket/event/FAQ/job.
5. Lead review and status update.
6. Redirect setting.

### Phase 5: QA and handoff

1. Build frontend/backend.
2. Test public flows.
3. Test admin flows.
4. Test SQL migrations in Supabase SQL Editor.
5. Update report/documentation.

## 11. Mermaid workflow tổng quát

```mermaid
flowchart TD
    A["Public user opens Jikkei website"] --> B{"Need?"}
    B -->|Explore| C["View Home / About / Experiences / Events"]
    B -->|Ticket| D["View Tickets"]
    B -->|Support| E["Submit Contact Form"]
    B -->|Group visit| F["Submit B2B Quote Request"]
    B -->|Career| G["Submit Job Application"]

    D --> H["Redirect to external booking system"]
    E --> I["Store contact_leads"]
    F --> J["Store b2b_quote_requests"]
    G --> K["Store job_applications"]

    L["Admin logs in"] --> M["Admin dashboard"]
    M --> N["Manage content/banner/experiences/tickets/events/FAQ/jobs"]
    M --> O["Review contact leads"]
    M --> P["Review B2B leads"]
    M --> Q["Review job applications"]
    N --> R["Published data appears on public website"]
    O --> S["Admin contacts user manually"]
    P --> S
    Q --> T["Admin handles candidate manually"]
```
