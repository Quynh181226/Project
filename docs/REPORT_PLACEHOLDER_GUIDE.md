# Huong dan thay placeholder bao cao Jikkei

File bao cao can hoan thien:

```text
docs/BaoCao_Jikkei_Website_GioiThieu_FULL.docx
```

Muc tieu cua file nay:

- Cung cap code Mermaid de dan vao https://mermaid.live va export PNG/SVG.
- Huong dan chup UI theo tung route de thay placeholder anh giao dien.
- Huong dan test Postman va chup anh minh chung API.
- Giu dung scope du an: website gioi thieu, ticket redirect-only, khong thanh toan, khong phat hanh ve, khong tai khoan public user.

## 1. Checklist placeholder trong DOCX

### Front matter

| Placeholder | Cach thay |
|---|---|
| `PLACEHOLDER_INSTRUCTOR_COMMENT` | Giu vung nhan xet de giang vien ghi truc tiep hoac xoa neu truong khong yeu cau. |
| `PLACEHOLDER_TOC` | Mo DOCX bang Word, vao References > Table of Contents hoac Update Table. |
| `PLACEHOLDER_LIST_OF_TABLES` | Sau khi cap nhat caption bang, them/refresh danh muc bang neu can. |
| `PLACEHOLDER_LIST_OF_FIGURES` | Sau khi thay anh so do/UI/Postman, them/refresh danh muc hinh neu can. |

### Diagram placeholders

| Placeholder | Noi dung can thay |
|---|---|
| `PLACEHOLDER_DIAGRAM_01_SYSTEM_CONTEXT` | So do ngu canh he thong. |
| `PLACEHOLDER_DIAGRAM_02_USE_CASE` | Use case diagram tong quat. |
| `PLACEHOLDER_DIAGRAM_03_PUBLIC_USER_FLOW` | Luong nguoi dung public. |
| `PLACEHOLDER_DIAGRAM_04_ADMIN_FLOW` | Luong admin. |
| `PLACEHOLDER_DIAGRAM_05_ARCHITECTURE` | Kien truc frontend/backend/Supabase/external ticketing. |
| `PLACEHOLDER_DIAGRAM_06_ERD` | ERD database. |
| `PLACEHOLDER_DIAGRAM_07_CONTACT_FORM_SEQUENCE` | Sequence gui contact form. |
| `PLACEHOLDER_DIAGRAM_08_ADMIN_LOGIN_SEQUENCE` | Sequence dang nhap admin. |

### UI placeholders

| Placeholder | Route can chup |
|---|---|
| `PLACEHOLDER_UI_01_HOME` | `http://127.0.0.1:5173/` |
| `PLACEHOLDER_UI_02_EXPERIENCES` | `http://127.0.0.1:5173/trai-nghiem` |
| `PLACEHOLDER_UI_03_EXPERIENCE_DETAIL` | `http://127.0.0.1:5173/trai-nghiem/adventure-gate` |
| `PLACEHOLDER_UI_04_TICKETS` | `http://127.0.0.1:5173/gia-ve` |
| `PLACEHOLDER_UI_05_EVENTS` | `http://127.0.0.1:5173/su-kien` |
| `PLACEHOLDER_UI_06_B2B` | `http://127.0.0.1:5173/b2b` |
| `PLACEHOLDER_UI_07_CONTACT` | `http://127.0.0.1:5173/lien-he` |
| `PLACEHOLDER_UI_08_CAREERS` | `http://127.0.0.1:5173/tuyen-dung` |
| `PLACEHOLDER_UI_09_ADMIN_LOGIN` | `http://127.0.0.1:5173/admin` khi chua dang nhap |
| `PLACEHOLDER_UI_10_ADMIN_DASHBOARD` | `http://127.0.0.1:5173/admin` sau khi dang nhap |
| `PLACEHOLDER_UI_11_ADMIN_CRUD` | Mot tab CRUD trong admin, nen dung FAQ/Trai nghiem/Su kien |

### Postman placeholders

| Placeholder | Request can chup |
|---|---|
| `PLACEHOLDER_POSTMAN_01_HEALTH` | `GET http://127.0.0.1:4000/health` |
| `PLACEHOLDER_POSTMAN_02_PUBLIC_HOME` | `GET http://127.0.0.1:4000/public/home` |
| `PLACEHOLDER_POSTMAN_03_CONTACT_LEAD` | `POST http://127.0.0.1:4000/public/contact-leads` |
| `PLACEHOLDER_POSTMAN_04_B2B_QUOTE` | `POST http://127.0.0.1:4000/public/b2b-quote-requests` |
| `PLACEHOLDER_POSTMAN_05_JOB_APPLICATION` | `POST http://127.0.0.1:4000/public/job-applications` |
| `PLACEHOLDER_POSTMAN_06_ADMIN_LOGIN` | `POST http://127.0.0.1:4000/admin/auth/login` |
| `PLACEHOLDER_POSTMAN_07_ADMIN_SUMMARY` | `GET http://127.0.0.1:4000/admin/content/summary` |
| `PLACEHOLDER_POSTMAN_08_ADMIN_CRUD` | Mot request admin CRUD, nen dung FAQ hoac redirect link |

## 2. Chuan bi truoc khi chup anh

Chay backend:

```powershell
cd JikkeiBackend
npm.cmd run dev
```

Chay frontend:

```powershell
cd Jikkei
npm.cmd run dev
```

Dang nhap admin:

```text
URL: http://127.0.0.1:5173/admin
Email: jikkei@dev.com
Password: hash
```

Kich thuoc chup UI de de chen vao Word:

- Desktop: 1440 x 900 hoac 1366 x 768.
- Mobile neu can them minh chung responsive: 390 x 844.
- Nen chup PNG, khong nen chup JPG bi mo chu.
- Truoc khi chup admin, nen refresh page sau khi dang nhap de dashboard co du lieu moi.

## 3. Mermaid code cho so do

Huong dan chung:

1. Mo https://mermaid.live
2. Dan code vao khung editor.
3. Neu so do qua rong, chon layout PNG/SVG va zoom phu hop.
4. Export PNG hoac SVG.
5. Chen vao DOCX thay placeholder tuong ung.

### 3.1 `PLACEHOLDER_DIAGRAM_01_SYSTEM_CONTEXT`

```mermaid
flowchart LR
    Visitor["Visitor / Guest"] --> Web["Jikkei Public Website"]
    B2B["B2B Partner"] --> Web
    Candidate["Candidate"] --> Web
    Admin["Admin"] --> AdminUI["/admin Dashboard"]

    Web --> API["Node.js Express API"]
    AdminUI --> API
    API --> DB[("Supabase PostgreSQL")]
    API --> Storage["Supabase Storage metadata / public object URLs"]
    Web --> Ticketing["External Ticketing System"]

    DB --> API
    API --> Web
    API --> AdminUI

    subgraph Scope["Jikkei scope"]
        Web
        AdminUI
        API
        DB
        Storage
    end

    subgraph OutScope["Outside scope"]
        Ticketing
    end
```

### 3.2 `PLACEHOLDER_DIAGRAM_02_USE_CASE`

```mermaid
flowchart TB
    Visitor["Visitor / Guest"]
    B2B["B2B Partner"]
    Candidate["Candidate"]
    Admin["Admin"]

    UC01["View home/about"]
    UC02["Browse experiences"]
    UC03["View experience detail"]
    UC04["View tickets"]
    UC05["Redirect booking"]
    UC06["View events/promotions"]
    UC07["Submit contact form"]
    UC08["Submit B2B quote request"]
    UC09["View careers"]
    UC10["Submit job application"]
    UC11["Login admin"]
    UC12["View dashboard summary"]
    UC13["Manage CMS content"]
    UC14["Manage leads"]
    UC15["Manage careers"]
    UC16["Manage redirect links"]

    Visitor --> UC01
    Visitor --> UC02
    Visitor --> UC03
    Visitor --> UC04
    Visitor --> UC05
    Visitor --> UC06
    Visitor --> UC07

    B2B --> UC08
    Candidate --> UC09
    Candidate --> UC10

    Admin --> UC11
    Admin --> UC12
    Admin --> UC13
    Admin --> UC14
    Admin --> UC15
    Admin --> UC16
```

### 3.3 `PLACEHOLDER_DIAGRAM_03_PUBLIC_USER_FLOW`

```mermaid
flowchart TD
    A["Open Jikkei website"] --> B["View home page"]
    B --> C{"User intent"}
    C -->|Explore| D["Browse experiences"]
    D --> E["Open experience detail"]
    E --> F["View ticket CTA"]
    C -->|Ticket| G["View ticket products"]
    F --> H["Redirect to external booking"]
    G --> H
    C -->|Support| I["Open contact page"]
    I --> J["Submit contact form"]
    J --> K["Store contact_leads"]
    C -->|Group visit| L["Open B2B page"]
    L --> M["Submit quote request"]
    M --> N["Store b2b_quote_requests"]
    C -->|Career| O["Open careers page"]
    O --> P["Submit job application"]
    P --> Q["Store job_applications"]
    K --> R["Admin handles manually"]
    N --> R
    Q --> R
```

### 3.4 `PLACEHOLDER_DIAGRAM_04_ADMIN_FLOW`

```mermaid
flowchart TD
    A["Admin opens /admin"] --> B{"Has valid token?"}
    B -->|No| C["Show login form"]
    C --> D["Submit email/password"]
    D --> E["POST /admin/auth/login"]
    E --> F{"Credentials valid?"}
    F -->|No| C
    F -->|Yes| G["Store 12h access token"]
    B -->|Yes| H["Show dashboard"]
    G --> H
    H --> I{"Choose module"}
    I -->|Summary| J["View content/lead/application counters"]
    I -->|Content| K["Create/update banners, experiences, tickets, events, FAQ"]
    I -->|Lead| L["Review contact and B2B leads"]
    I -->|Career| M["Manage job posts and applications"]
    I -->|Redirect| N["Manage external links"]
    K --> O["Refresh list and summary"]
    L --> O
    M --> O
    N --> O
```

### 3.5 `PLACEHOLDER_DIAGRAM_05_ARCHITECTURE`

```mermaid
flowchart LR
    Browser["Browser"]
    Frontend["React TSX + Vite + Tailwind"]
    Router["React Router pages"]
    APIClient["API helper"]
    Backend["Node.js + TypeScript + Express"]
    Validation["Zod validation"]
    Auth["Admin HMAC token middleware"]
    Supabase["Supabase PostgreSQL"]
    Storage["Supabase public storage URLs"]
    ExternalTicket["External ticketing / booking URL"]

    Browser --> Frontend
    Frontend --> Router
    Router --> APIClient
    APIClient --> Backend
    Backend --> Validation
    Backend --> Auth
    Backend --> Supabase
    Backend --> Storage
    Frontend --> ExternalTicket

    subgraph FrontendLayer["Frontend"]
        Frontend
        Router
        APIClient
    end

    subgraph BackendLayer["Backend"]
        Backend
        Validation
        Auth
    end

    subgraph DataLayer["Data"]
        Supabase
        Storage
    end
```

### 3.6 `PLACEHOLDER_DIAGRAM_06_ERD`

```mermaid
erDiagram
    admin_accounts {
        uuid id PK
        text email UK
        text password_hash
        text full_name
        admin_role role
        text status
        timestamptz last_login_at
    }

    admin_profiles {
        uuid id PK
        text full_name
        admin_role role
        text status
    }

    media_assets {
        uuid id PK
        text bucket
        text path
        text alt_text
        text mime_type
    }

    banners {
        uuid id PK
        uuid image_asset_id FK
        text title
        text placement
        content_status status
    }

    experience_categories {
        uuid id PK
        text name
        text slug UK
        content_status status
    }

    experiences {
        uuid id PK
        uuid category_id FK
        uuid cover_asset_id FK
        text name
        text slug UK
        content_status status
    }

    ticket_products {
        uuid id PK
        text name
        numeric price_amount
        text booking_url
        content_status status
    }

    event_posts {
        uuid id PK
        uuid cover_asset_id FK
        text title
        text slug UK
        content_status status
    }

    faq_items {
        uuid id PK
        text question
        text answer
        content_status status
    }

    contact_leads {
        uuid id PK
        uuid assigned_to FK
        text full_name
        text phone
        lead_status status
    }

    b2b_quote_requests {
        uuid id PK
        uuid assigned_to FK
        text organization_name
        text phone
        lead_status status
    }

    job_posts {
        uuid id PK
        text title
        text slug UK
        content_status status
    }

    job_applications {
        uuid id PK
        uuid job_post_id FK
        uuid cv_asset_id FK
        text full_name
        text email
        text status
    }

    redirect_links {
        uuid id PK
        text key UK
        text target_url
        boolean is_active
    }

    audit_logs {
        uuid id PK
        uuid actor_id FK
        text action
        text entity_table
    }

    media_assets ||--o{ banners : image_asset_id
    experience_categories ||--o{ experiences : category_id
    media_assets ||--o{ experiences : cover_asset_id
    media_assets ||--o{ event_posts : cover_asset_id
    job_posts ||--o{ job_applications : job_post_id
    media_assets ||--o{ job_applications : cv_asset_id
    admin_profiles ||--o{ contact_leads : assigned_to
    admin_profiles ||--o{ b2b_quote_requests : assigned_to
    admin_profiles ||--o{ audit_logs : actor_id
```

### 3.7 `PLACEHOLDER_DIAGRAM_07_CONTACT_FORM_SEQUENCE`

```mermaid
sequenceDiagram
    autonumber
    actor Visitor as Visitor
    participant UI as React ContactPage
    participant API as Express API
    participant Zod as Zod Validator
    participant DB as Supabase PostgreSQL

    Visitor->>UI: Fill contact form
    UI->>UI: Basic client-side state handling
    UI->>API: POST /public/contact-leads
    API->>Zod: Validate fullName, email, phone, message
    alt Invalid payload
        Zod-->>API: Validation errors
        API-->>UI: 400 message + errors
        UI-->>Visitor: Show Vietnamese validation message
    else Valid payload
        Zod-->>API: Parsed payload
        API->>DB: Insert contact_leads
        DB-->>API: Created row
        API-->>UI: 201 success
        UI-->>Visitor: Show success message
    end
```

### 3.8 `PLACEHOLDER_DIAGRAM_08_ADMIN_LOGIN_SEQUENCE`

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Admin
    participant UI as React AdminPage
    participant API as Express API
    participant DB as Supabase admin_accounts
    participant Token as HMAC Token Service

    Admin->>UI: Open /admin
    UI-->>Admin: Show login form
    Admin->>UI: Enter jikkei@dev.com / hash
    UI->>API: POST /admin/auth/login
    API->>DB: Find active admin by email
    DB-->>API: Admin account + password hash
    API->>API: Compare password hash
    alt Invalid credentials
        API-->>UI: 401 error
        UI-->>Admin: Show login error
    else Valid credentials
        API->>Token: Sign access token, TTL 12h
        Token-->>API: accessToken
        API->>DB: Update last_login_at
        API-->>UI: accessToken + admin profile
        UI-->>Admin: Show dashboard
    end
```

## 4. Huong dan chup UI

### 4.1 Trang chu - `PLACEHOLDER_UI_01_HOME`

Mo:

```text
http://127.0.0.1:5173/
```

Can thay trong anh:

- Hero banner Jikkei.
- CTA chinh.
- It nhat mot phan section trai nghiem hoac su kien ben duoi.

Goi y chen vao bao cao: anh desktop ngang, ty le 16:9.

### 4.2 Trang trai nghiem - `PLACEHOLDER_UI_02_EXPERIENCES`

Mo:

```text
http://127.0.0.1:5173/trai-nghiem
```

Can thay:

- Page header.
- Nhieu card trai nghiem co anh nen.
- Neu co filter/category thi chup kem filter.

### 4.3 Trang chi tiet trai nghiem - `PLACEHOLDER_UI_03_EXPERIENCE_DETAIL`

Mo:

```text
http://127.0.0.1:5173/trai-nghiem/adventure-gate
```

Can thay:

- Hero/detail cua mot trai nghiem.
- Anh, mo ta, do tuoi, vi tri, thoi luong.
- CTA lien quan toi gia ve/dat ve.

### 4.4 Trang gia ve - `PLACEHOLDER_UI_04_TICKETS`

Mo:

```text
http://127.0.0.1:5173/gia-ve
```

Can thay:

- Cac card ve/combo.
- Gia ve, dieu kien, nut dat ve.
- Note rang booking/thanh toan do he thong ngoai xu ly.

### 4.5 Trang su kien - `PLACEHOLDER_UI_05_EVENTS`

Mo:

```text
http://127.0.0.1:5173/su-kien
```

Can thay:

- Event/news cards.
- Anh dau card.
- Promotion label neu co.

### 4.6 Trang B2B - `PLACEHOLDER_UI_06_B2B`

Mo:

```text
http://127.0.0.1:5173/b2b
```

Can thay:

- Gioi thieu goi B2B/doan/truong hoc/doanh nghiep.
- Form yeu cau bao gia.
- Co the chup sau khi dien du lieu mau, truoc khi submit.

### 4.7 Trang lien he - `PLACEHOLDER_UI_07_CONTACT`

Mo:

```text
http://127.0.0.1:5173/lien-he
```

Can thay:

- FAQ.
- Form lien he.
- Thong tin ho tro/contact block.

### 4.8 Trang tuyen dung - `PLACEHOLDER_UI_08_CAREERS`

Mo:

```text
http://127.0.0.1:5173/tuyen-dung
```

Can thay:

- Job cards.
- Application form.
- Truong CV URL neu co.

### 4.9 Admin login - `PLACEHOLDER_UI_09_ADMIN_LOGIN`

Mo:

```text
http://127.0.0.1:5173/admin
```

Can thay:

- Login form.
- Email/password fields.
- Khong can chup mat khau that dang go; co the de password field rong hoac da mask.

### 4.10 Admin dashboard - `PLACEHOLDER_UI_10_ADMIN_DASHBOARD`

Sau khi dang nhap:

```text
Email: jikkei@dev.com
Password: hash
```

Can thay:

- Summary cards.
- Hang cho lead/application neu co.
- Tab navigation admin.

### 4.11 Admin CRUD - `PLACEHOLDER_UI_11_ADMIN_CRUD`

Nen chup mot trong cac tab:

- FAQ: de thay form question/answer/status.
- Trai nghiem: de thay nhieu field noi dung hon.
- Su kien: de thay image URL, promotion label.

Can thay:

- Sidebar/list item.
- Form edit/create.
- Nut luu va status selector.

## 5. Huong dan Postman

### 5.1 Bien moi truong Postman nen tao

Tao environment `Jikkei Local`:

| Variable | Initial value |
|---|---|
| `baseUrl` | `http://127.0.0.1:4000` |
| `adminToken` | De rong, dien sau khi login |

Header mac dinh cho JSON:

```text
Content-Type: application/json
```

Voi admin request:

```text
Authorization: Bearer {{adminToken}}
```

### 5.2 `PLACEHOLDER_POSTMAN_01_HEALTH`

Request:

```text
GET {{baseUrl}}/health
```

Expected:

```text
Status: 200 OK
```

Can chup:

- Method GET.
- URL.
- Status 200.
- Body response.

### 5.3 `PLACEHOLDER_POSTMAN_02_PUBLIC_HOME`

Request:

```text
GET {{baseUrl}}/public/home
```

Expected:

```text
Status: 200 OK
```

Can chup response co cac nhom du lieu nhu:

- `heroBanner`
- `featuredExperiences`
- `featuredTickets`
- `latestEvents`

### 5.4 `PLACEHOLDER_POSTMAN_03_CONTACT_LEAD`

Request:

```text
POST {{baseUrl}}/public/contact-leads
Content-Type: application/json
```

Body:

```json
{
  "fullName": "Nguyen Van Test",
  "email": "test.contact@example.com",
  "phone": "0900000001",
  "requestType": "general",
  "message": "QA_RUNTIME_DOC_CONTACT - Toi muon hoi thong tin gio mo cua va gia ve.",
  "sourceUrl": "http://127.0.0.1:5173/lien-he",
  "campaignSource": "report_postman"
}
```

Expected:

```text
Status: 201 Created
```

Can chup:

- Body request.
- Status 201.
- Response JSON co thong bao thanh cong hoac row/id.

### 5.5 `PLACEHOLDER_POSTMAN_04_B2B_QUOTE`

Request:

```text
POST {{baseUrl}}/public/b2b-quote-requests
Content-Type: application/json
```

Body:

```json
{
  "organizationName": "Cong ty Demo Travel",
  "contactName": "Tran Thi B2B",
  "email": "b2b.demo@example.com",
  "phone": "0900000002",
  "requestType": "group_visit",
  "expectedDate": "2026-07-17",
  "guestCount": 45,
  "fnbRequired": true,
  "message": "QA_RUNTIME_DOC_B2B - Can bao gia goi tham quan cho doan 45 khach."
}
```

Expected:

```text
Status: 201 Created
```

### 5.6 `PLACEHOLDER_POSTMAN_05_JOB_APPLICATION`

Request:

```text
POST {{baseUrl}}/public/job-applications
Content-Type: application/json
```

Body:

```json
{
  "jobPostId": null,
  "fullName": "Le Van Candidate",
  "email": "candidate.demo@example.com",
  "phone": "0900000003",
  "cvUrl": "https://example.com/cv-demo.pdf",
  "coverNote": "QA_RUNTIME_DOC_APPLICATION - Toi muon ung tuyen vi tri nhan vien van hanh."
}
```

Expected:

```text
Status: 201 Created
```

Neu backend yeu cau `jobPostId` that, lay id tu:

```text
GET {{baseUrl}}/public/jobs
```

roi thay `jobPostId` bang id trong response.

### 5.7 `PLACEHOLDER_POSTMAN_06_ADMIN_LOGIN`

Request:

```text
POST {{baseUrl}}/admin/auth/login
Content-Type: application/json
```

Body:

```json
{
  "email": "jikkei@dev.com",
  "password": "hash"
}
```

Expected:

```text
Status: 200 OK
```

Sau khi response tra token:

1. Copy `accessToken`.
2. Gan vao environment variable `adminToken`.
3. Khi chup anh bao cao, nen che bot token neu token qua dai.

### 5.8 `PLACEHOLDER_POSTMAN_07_ADMIN_SUMMARY`

Request:

```text
GET {{baseUrl}}/admin/content/summary
Authorization: Bearer {{adminToken}}
```

Expected:

```text
Status: 200 OK
```

Can chup:

- Header Authorization da co Bearer token, co the che token.
- Response co counters/summary.

### 5.9 `PLACEHOLDER_POSTMAN_08_ADMIN_CRUD`

De minh chung CRUD, nen dung FAQ vi payload ngan.

Request tao FAQ:

```text
POST {{baseUrl}}/admin/content/faqs
Authorization: Bearer {{adminToken}}
Content-Type: application/json
```

Body:

```json
{
  "question": "QA_RUNTIME_DOC_FAQ - Jikkei co phu hop cho tre em khong?",
  "answer": "Co. Jikkei co nhieu khu trai nghiem phu hop cho gia dinh va tre em, tuy tung khu vuc se co khuyen nghi do tuoi rieng.",
  "category": "general",
  "sortOrder": 99,
  "status": "draft"
}
```

Expected:

```text
Status: 201 Created
```

Request cap nhat FAQ:

```text
PUT {{baseUrl}}/admin/content/faqs/{faqId}
Authorization: Bearer {{adminToken}}
Content-Type: application/json
```

Body:

```json
{
  "question": "QA_RUNTIME_DOC_FAQ - Jikkei co phu hop cho tre em khong?",
  "answer": "Co. Khu vui choi co nhieu trai nghiem phu hop cho gia dinh, tre em va nhom ban.",
  "category": "general",
  "sortOrder": 99,
  "status": "archived"
}
```

Expected:

```text
Status: 200 OK
```

Nen de `status: archived` sau khi test de khong hien thi tren public website.

## 6. Cach chen anh vao DOCX

1. Mo `docs/BaoCao_Jikkei_Website_GioiThieu_FULL.docx` bang Microsoft Word.
2. Tim placeholder bang `Ctrl + F`.
3. Xoa box placeholder hoac chon dong placeholder.
4. Insert > Pictures > This Device.
5. Chon anh PNG/SVG da export/chup.
6. Dat width anh khoang 13-15 cm neu la anh ngang.
7. Giu caption ben duoi hinh, sua so hinh neu can.
8. Sau khi thay het anh, cap nhat muc luc/danh muc bang/hinh.

## 7. Ghi chu ve du lieu QA

Mot so request Postman tao du lieu that tren Supabase live. Nen dung marker de sau nay tim va don:

```text
QA_RUNTIME_DOC_CONTACT
QA_RUNTIME_DOC_B2B
QA_RUNTIME_DOC_APPLICATION
QA_RUNTIME_DOC_FAQ
```

Voi content admin test, nen dat `status: archived` hoac `draft` de khong anh huong website public.

## 8. Thu tu nen hoan thien

1. Tao 8 so do Mermaid va thay diagram placeholders.
2. Chay frontend/backend va chup 11 anh UI.
3. Chay Postman va chup 8 anh API.
4. Mo Word update muc luc, danh muc bang, danh muc hinh.
5. Doc luot lai toan bo DOCX de xoa placeholder con sot.
6. Visual QA thu cong vi moi truong hien tai chua co LibreOffice/`soffice` de render PNG tu dong.
