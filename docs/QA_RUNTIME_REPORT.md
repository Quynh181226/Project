# QA Runtime Report - Jikkei

Ngay cap nhat: 2026-07-11

## 1. Pham vi da kiem tra

Bao cao nay ghi lai cac kiem tra runtime da thuc hien cho du an Jikkei, tap trung vao frontend build, backend build, public form API va admin API.

## 2. Ket qua build va static check

| Hang muc | Lenh | Ket qua |
|---|---|---|
| Backend typecheck | `npm.cmd run typecheck` trong `JikkeiBackend` | Pass |
| Backend build | `npm.cmd run build` trong `JikkeiBackend` | Pass |
| Frontend build | `npm.cmd run build` trong `Jikkei` | Pass |
| Frontend lint | `npm.cmd run lint` trong `Jikkei` | Pass |
| VS Code tasks | Parse `.vscode/tasks.json` | Pass |
| Frontend route smoke | `npm.cmd run smoke:routes` trong `Jikkei` | Pass |

## 2.1 Frontend route smoke test

Da them script `npm.cmd run smoke:routes` de khoi dong Vite server tam thoi va kiem tra cac route chinh tra HTTP 200, HTML co root mount.

| Route | Ket qua |
|---|---|
| `/` | Pass |
| `/gioi-thieu` | Pass |
| `/trai-nghiem` | Pass |
| `/trai-nghiem/adventure-gate` | Pass |
| `/gia-ve` | Pass |
| `/su-kien` | Pass |
| `/b2b` | Pass |
| `/lien-he` | Pass |
| `/tuyen-dung` | Pass |
| `/admin` | Pass |

## 3. Public form runtime smoke test

Da khoi dong backend app tam thoi trong process va goi HTTP truc tiep.

| API | Du lieu test | Ket qua |
|---|---|---|
| `POST /public/contact-leads` | Payload hop le | Pass, tra `201` voi Supabase live |
| `POST /public/contact-leads` | Ho ten qua ngan, message qua ngan | Pass, tra `400` voi message tieng Viet |
| `POST /public/b2b-quote-requests` | `guestCount` de trong | Pass, tra `201` voi Supabase live |
| `POST /public/job-applications` | Email sai dinh dang | Pass, tra `400` voi message tieng Viet |

Ghi chu: do backend dang dung Supabase live tu `.env`, cac request hop le da tao ban ghi that trong database.

## 4. Admin runtime smoke test

Da khoi dong backend app tam thoi trong process va goi HTTP truc tiep.

| API | Ket qua |
|---|---|
| `POST /admin/auth/login` voi `jikkei@dev.com / hash` | Pass, tra access token |
| `GET /admin/auth/me` | Pass, token hop le |
| `GET /admin/content/leads` | Pass, Supabase live tra 2 contact leads va 1 B2B lead |
| `GET /admin/content/summary` | Pass, summary tra 2 contact leads va 1 B2B lead |
| `PUT /admin/content/leads/contact/:id/status` | Pass, tao lead test `QA_RUNTIME_STATUS_TEST`, cap nhat status sang `contacted`, doc lai dung status |
| `POST/PUT/GET /admin/content/faqs` | Pass, tao FAQ test `QA_RUNTIME_FAQ_TEST` o `draft`, cap nhat sang `archived`, doc lai dung status |
| `POST/PUT/GET /admin/content/redirect-links` | Pass, tao redirect test `QA_RUNTIME_REDIRECT_TEST`, cap nhat target URL, giu `is_active=false`, doc lai dung du lieu |
| `POST/PUT/GET /admin/content/tickets` | Pass, tao ticket test `QA_RUNTIME_TICKET_TEST` o `draft`, cap nhat gia va status sang `archived`, doc lai dung du lieu |
| `POST/PUT/GET /admin/content/events` | Pass, tao event test `QA_RUNTIME_EVENT_TEST` o `draft`, cap nhat status sang `archived`, doc lai dung du lieu |
| `POST/PUT/GET /admin/content/experiences` | Pass, tao experience test `QA_RUNTIME_EXPERIENCE_TEST` o `draft`, cap nhat duration va status sang `archived`, doc lai dung du lieu |
| `POST/PUT/GET /admin/content/banners` | Pass, tao banner test `QA_RUNTIME_BANNER_TEST` o `draft`, placement `qa_runtime`, cap nhat status sang `archived`, doc lai dung du lieu |
| `POST/PUT/GET /admin/content/media-assets` | Pass, tao media asset test `QA_RUNTIME_MEDIA_TEST`, cap nhat alt text va kich thuoc, doc lai dung du lieu |
| `POST/PUT/GET /admin/content/careers/jobs` | Pass, tao job test `QA_RUNTIME_CAREER_TEST` o `draft`, cap nhat status sang `archived`, doc lai dung du lieu |
| `POST /public/job-applications` + `PUT /admin/content/careers/applications/:id/status` | Pass, tao application test `QA_RUNTIME_APPLICATION_TEST`, cap nhat status sang `reviewing`, doc lai dung du lieu |

## 5. Kiem tra schema validation

| Case | Ket qua |
|---|---|
| Contact invalid | Tra loi tieng Viet cho `fullName` va `message` |
| B2B `guestCount` rong | Pass, khong bi coerce thanh `0` |
| Job email invalid | Tra loi tieng Viet cho email |

## 6. Diem da sua sau QA

- Vite dev server da khoa `host: 127.0.0.1`, `port: 5173`, `strictPort: true` de khop backend CORS mac dinh.
- Public form co trang thai `saving`, disable nut submit trong luc gui.
- Frontend doc duoc `message` va `errors` tu backend validation response.
- Backend public validation response tra ca `message` va `errors`.
- Backend public validation schema da co message tieng Viet cho cac loi chinh.

## 7. Chua kiem tra xong

- Chua visual QA bang browser/screenshot tren desktop va mobile; route smoke HTML da pass.
- Migrations da duoc xac nhan chay tren Supabase SQL Editor theo cap nhat ngay 2026-07-11.
- CRUD admin chinh da duoc smoke test tren du lieu test rieng.
- Chua test quy trinh upload file that vao Supabase Storage.
- DOCX report da duoc tao tai `docs/BaoCao_Jikkei_Website_GioiThieu.docx`; render PNG/PDF chua thuc hien duoc do moi truong thieu LibreOffice/soffice.

## 8. De xuat buoc tiep theo

1. Chay visual QA cho cac route public chinh.
2. Cai LibreOffice/soffice hoac mo bang Microsoft Word de visual QA file DOCX.
3. Hoan thien quy trinh upload file that vao Supabase Storage.
4. Don data QA trong Supabase live neu can database sach truoc demo.
