import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'
import { Router } from 'express'
import { z } from 'zod'
import {
  createAdminSession,
  getAdminSessionCookieOptions,
  readAdminSessionCookie,
  revokeAdminSession,
  rotateAdminCsrfToken,
} from '../auth/admin-session.js'
import { env } from '../config/env.js'
import { createSupabaseServerClient } from '../config/supabase.js'
import { requireAdmin, requireAdminCsrf } from '../middleware/admin-auth.middleware.js'

type AdminAccount = {
  id: string
  email: string
  passwordHash: string
  fullName: string
  role: string
  status?: string
}

const DEV_ADMIN: AdminAccount = {
  id: '11111111-1111-4111-8111-111111111111',
  email: 'jikkei@dev.com',
  passwordHash: 'd04b98f48e8f8bcc15c6ae5ac050801cd6dcfd428fb5f9e65c4e16e7807340fa',
  fullName: 'Đinh Đình Thành',
  role: 'owner',
}

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1).max(512),
})

const supabase = createSupabaseServerClient()
const scrypt = promisify(scryptCallback)
const failedLogins = new Map<string, { count: number; resetAt: number }>()
const LOGIN_MAX_FAILURES = 5
const LOGIN_WINDOW_MS = 15 * 60 * 1000

export const adminAuthRouter = Router()

function sha256(value: string) {
  return createHash('sha256').update(value).digest('hex')
}

async function createPasswordHash(password: string) {
  const salt = randomBytes(16).toString('base64url')
  const derived = await scrypt(password, salt, 64) as Buffer
  return `scrypt$${salt}$${derived.toString('base64url')}`
}

async function passwordMatches(password: string, passwordHash: string) {
  if (!passwordHash.startsWith('scrypt$')) {
    const input = Buffer.from(sha256(password))
    const expected = Buffer.from(passwordHash)
    return input.length === expected.length && timingSafeEqual(input, expected)
  }

  const [, salt, encodedHash] = passwordHash.split('$')
  if (!salt || !encodedHash) {
    return false
  }

  const expected = Buffer.from(encodedHash, 'base64url')
  const actual = await scrypt(password, salt, expected.length) as Buffer
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}

function getLoginKey(req: { ip?: string }, email: string) {
  return `${req.ip ?? 'unknown'}:${email}`
}

function canAttemptLogin(key: string) {
  const entry = failedLogins.get(key)
  if (!entry || entry.resetAt <= Date.now()) {
    failedLogins.delete(key)
    return true
  }
  return entry.count < LOGIN_MAX_FAILURES
}

function recordFailedLogin(key: string) {
  const entry = failedLogins.get(key)
  if (!entry || entry.resetAt <= Date.now()) {
    failedLogins.set(key, { count: 1, resetAt: Date.now() + LOGIN_WINDOW_MS })
    return
  }
  failedLogins.set(key, { ...entry, count: entry.count + 1 })
}

async function upsertDevAdminAccount() {
  if (!supabase || env.NODE_ENV === 'production') {
    return env.NODE_ENV === 'production' ? null : DEV_ADMIN
  }

  const { data, error } = await supabase
    .from('admin_accounts')
    .upsert(
      {
        id: DEV_ADMIN.id,
        email: DEV_ADMIN.email,
        password_hash: DEV_ADMIN.passwordHash,
        full_name: DEV_ADMIN.fullName,
        role: DEV_ADMIN.role,
        status: 'active',
      },
      { onConflict: 'email' },
    )
    .select('id,email,password_hash,full_name,role,status')
    .single()

  if (error) {
    return null
  }

  return { id: data.id, email: data.email, passwordHash: data.password_hash, fullName: data.full_name, role: data.role, status: data.status }
}

adminAuthRouter.post('/login', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ ok: false, message: 'Thông tin đăng nhập chưa hợp lệ.' })
  }

  if (env.NODE_ENV === 'production' && !supabase) {
    return res.status(503).json({ ok: false, message: 'Dịch vụ đăng nhập chưa được cấu hình.' })
  }

  const email = parsed.data.email.toLowerCase()
  const loginKey = getLoginKey(req, email)
  if (!canAttemptLogin(loginKey)) {
    return res.status(429).json({ ok: false, message: 'Đã có quá nhiều lần đăng nhập không thành công. Vui lòng thử lại sau 15 phút.' })
  }

  let admin: AdminAccount | null = env.NODE_ENV === 'production' ? null : DEV_ADMIN

  if (supabase) {
    const { data, error } = await supabase
      .from('admin_accounts')
      .select('id,email,password_hash,full_name,role,status')
      .eq('email', email)
      .maybeSingle()

    if (error) {
      return res.status(500).json({ ok: false, message: 'Không kiểm tra được tài khoản admin.' })
    }

    if (!data && email === DEV_ADMIN.email && env.NODE_ENV !== 'production') {
      admin = await upsertDevAdminAccount()
    } else if (data?.status === 'active') {
      admin = { id: data.id, email: data.email, passwordHash: data.password_hash, fullName: data.full_name, role: data.role, status: data.status }
    }
  }

  if (!admin || admin.email !== email || !(await passwordMatches(parsed.data.password, admin.passwordHash))) {
    recordFailedLogin(loginKey)
    return res.status(401).json({ ok: false, message: 'Sai tài khoản hoặc mật khẩu.' })
  }

  failedLogins.delete(loginKey)
  if (supabase) {
    const updates: Record<string, string> = { last_login_at: new Date().toISOString() }
    if (!admin.passwordHash.startsWith('scrypt$')) {
      updates.password_hash = await createPasswordHash(parsed.data.password)
    }
    await supabase.from('admin_accounts').update(updates).eq('id', admin.id)
  }

  try {
    const session = await createAdminSession({ id: admin.id, email: admin.email, full_name: admin.fullName, role: admin.role, status: 'active' })
    res.cookie(env.ADMIN_SESSION_COOKIE_NAME, session.token, getAdminSessionCookieOptions())
    return res.json({
      ok: true,
      csrfToken: session.csrfToken,
      admin: { id: admin.id, email: admin.email, fullName: admin.fullName, role: admin.role },
    })
  } catch {
    return res.status(500).json({ ok: false, message: 'Không tạo được phiên đăng nhập an toàn.' })
  }
})

adminAuthRouter.get('/me', requireAdmin, async (req, res) => {
  const csrfToken = req.admin ? await rotateAdminCsrfToken(req.admin.sessionId) : null
  if (!req.admin || !csrfToken) {
    return res.status(401).json({ ok: false, message: 'Phiên đăng nhập đã hết hạn.' })
  }

  return res.json({ ok: true, csrfToken, admin: req.admin.admin })
})

adminAuthRouter.post('/logout', requireAdmin, requireAdminCsrf, async (req, res) => {
  await revokeAdminSession(readAdminSessionCookie(req.header('cookie')))
  res.clearCookie(env.ADMIN_SESSION_COOKIE_NAME, getAdminSessionCookieOptions())
  return res.json({ ok: true })
})
