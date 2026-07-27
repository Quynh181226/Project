# Deploy miễn phí trên Netlify

Frontend Vite và API Express được triển khai cùng một Netlify site. Browser gọi API bằng `/api`, do đó cookie admin `HttpOnly` là first-party trên chính URL `*.netlify.app`.

## Cấu hình khi import Git repository

- Build command: `npm run build`
- Publish directory: `Jikkei/dist`
- Functions directory: `netlify/functions`
- Node version: `22` (được cố định bằng `.nvmrc`)

## Environment variables trên Netlify

Thêm các biến sau trong **Project configuration > Environment variables**. Không đưa các secret này vào frontend hoặc Git.

```env
NODE_ENV=production
CORS_ORIGIN=https://your-site.netlify.app
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
GMAIL_USER=...
GMAIL_APP_PASSWORD=...
GEMINI_API_KEY=...
ADMIN_SESSION_COOKIE_NAME=jikkei_admin_session
ADMIN_COOKIE_DOMAIN=
ADMIN_COOKIE_SAME_SITE=lax
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

`ADMIN_COOKIE_DOMAIN` phải để trống khi dùng URL Netlify. Không cần `VITE_API_BASE_URL`: production mặc định dùng `/api`.

Sau deploy, kiểm tra `https://your-site.netlify.app/api/health` trước, rồi đăng nhập tại `/admin`.
