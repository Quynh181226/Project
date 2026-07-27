# Project Handoff - Jikkei

Ngay cap nhat: 2026-07-11

## 1. Tong quan

Jikkei la website gioi thieu khu vui choi / khu phuc hop giai tri. Scope hien tai tap trung vao public website, redirect dat ve ngoai he thong, public lead forms va admin dashboard don gian.

He thong khong xu ly thanh toan, khong phat hanh ve, khong lam POS/F&B va khong co tai khoan public user trong phase nay.

## 2. Thu muc chinh

| Duong dan | Vai tro |
|---|---|
| `Jikkei` | Frontend React TSX + Vite + Tailwind |
| `JikkeiBackend` | Backend Node.js + TypeScript + Express + Supabase |
| `JikkeiBackend/migrations` | SQL migrations dung cho Supabase SQL Editor |
| `JikkeiBackend/database-schema.md` | Tai lieu schema database |
| `docs/QA_RUNTIME_REPORT.md` | Bao cao QA runtime |
| `docs/BaoCao_Jikkei_Website_GioiThieu.docx` | Bao cao cuoi theo template Example Report |
| `.vscode/tasks.json` | VS Code tasks de chay frontend/backend/devstack |

## 3. Cach chay local

### Frontend

```powershell
cd Jikkei
npm.cmd run dev
```

Frontend dev server duoc khoa o:

```text
http://127.0.0.1:5173
```

### Backend

```powershell
cd JikkeiBackend
npm.cmd run dev
```

Backend mac dinh:

```text
http://127.0.0.1:4000
```

### Chay ca hai bang VS Code task

Dung task:

```text
devstack
```

Task nay chay song song:

- `dev:backend`
- `dev:frontend`

## 4. Tai khoan admin

Admin URL:

```text
/admin
```

Thong tin dang nhap development:

```text
Email: jikkei@dev.com
Password: hash
```

Backend se tao/upsert admin mac dinh neu Supabase live chua co ban ghi tuong ung.

Access token admin het han sau 12 gio.

## 5. Script kiem tra

### Backend

```powershell
cd JikkeiBackend
npm.cmd run typecheck
npm.cmd run build
```

### Frontend

```powershell
cd Jikkei
npm.cmd run lint
npm.cmd run build
npm.cmd run smoke:routes
```

`smoke:routes` khoi dong Vite server tam thoi va kiem tra cac route chinh tra HTTP 200, HTML co root mount.

## 6. Route public da co

| Route | Trang |
|---|---|
| `/` | Home |
| `/gioi-thieu` | Gioi thieu |
| `/trai-nghiem` | Danh sach trai nghiem |
| `/trai-nghiem/:slug` | Chi tiet trai nghiem |
| `/gia-ve` | Gia ve / redirect dat ve |
| `/su-kien` | Su kien / uu dai |
| `/b2b` | Form yeu cau bao gia B2B |
| `/lien-he` | Form lien he |
| `/tuyen-dung` | Tuyen dung / nop ho so |
| `/admin` | Admin dashboard |

## 7. API chinh da co

### Public API

- `GET /health`
- `GET /public/home`
- `GET /public/experiences`
- `GET /public/tickets`
- `GET /public/events`
- `GET /public/faqs`
- `GET /public/jobs`
- `POST /public/contact-leads`
- `POST /public/b2b-quote-requests`
- `POST /public/job-applications`

### Admin API

- `POST /admin/auth/login`
- `GET /admin/auth/me`
- `GET /admin/content/summary`
- CRUD admin cho media assets, banners, experiences, tickets, redirect links, events, FAQ, careers.
- Lead status update cho contact/B2B leads.
- Application status update cho job applications.

## 8. QA da hoan thanh

Da pass:

- Backend typecheck/build.
- Frontend lint/build.
- Frontend route smoke test.
- Public form runtime smoke test.
- Admin auth/me/leads/summary runtime smoke test.
- Admin CRUD smoke test cho:
  - FAQ
  - Redirect links
  - Tickets
  - Events
  - Experiences
  - Banners
  - Media assets
  - Career jobs
  - Job application status

Chi tiet xem:

```text
docs/QA_RUNTIME_REPORT.md
```

## 9. Du lieu QA da tao tren Supabase live

Do backend dang ket noi Supabase live, cac smoke test hop le da tao du lieu test that. Cac marker can biet:

- `QA_RUNTIME_STATUS_TEST`
- `QA_RUNTIME_FAQ_TEST`
- `QA_RUNTIME_REDIRECT_TEST`
- `QA_RUNTIME_TICKET_TEST`
- `QA_RUNTIME_EVENT_TEST`
- `QA_RUNTIME_EXPERIENCE_TEST`
- `QA_RUNTIME_BANNER_TEST`
- `QA_RUNTIME_MEDIA_TEST`
- `QA_RUNTIME_CAREER_TEST`
- `QA_RUNTIME_APPLICATION_TEST`

Phan lon content test da duoc de `archived`, `draft`, hoac inactive de khong anh huong public website.

## 10. Viec con lai

Can lam neu muon hoan thien de demo/nop bai:

1. Visual QA bang browser/screenshot tren desktop va mobile.
2. Visual QA file DOCX bang Microsoft Word/LibreOffice vi moi truong hien tai thieu `soffice`.
3. Lam quy trinh upload file that vao Supabase Storage hoac huong dan upload thu cong.
4. Don data QA trong Supabase live neu muon database sach truoc demo.

## 11. Danh gia trang thai

MVP demo website + admin don gian: khoang 85-90%.

Tong du an day du kem visual QA, storage upload workflow va don du lieu demo: khoang 84-88%.
