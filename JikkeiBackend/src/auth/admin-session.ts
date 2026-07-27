import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'
import { env } from '../config/env.js'
import { createSupabaseServerClient } from '../config/supabase.js'

const SESSION_TTL_SECONDS = 12 * 60 * 60
const supabase = createSupabaseServerClient()

type AdminAccount = {
  id: string
  email: string
  full_name: string
  role: string
  status: string
}

export type AdminSessionPayload = {
  sessionId: string
  csrfTokenHash: string
  admin: {
    id: string
    email: string
    fullName: string
    role: string
  }
}

type LocalSession = AdminSessionPayload & { tokenHash: string; expiresAt: number }
const localSessions = new Map<string, LocalSession>()

function hash(value: string) {
  return createHash('sha256').update(value).digest('hex')
}

function randomToken() {
  return randomBytes(32).toString('base64url')
}

function toPayload(sessionId: string, csrfTokenHash: string, account: AdminAccount): AdminSessionPayload {
  return {
    sessionId,
    csrfTokenHash,
    admin: {
      id: account.id,
      email: account.email,
      fullName: account.full_name,
      role: account.role,
    },
  }
}

export async function createAdminSession(account: AdminAccount) {
  const token = randomToken()
  const csrfToken = randomToken()
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000)
  const tokenHash = hash(token)
  const csrfTokenHash = hash(csrfToken)

  if (!supabase) {
    const sessionId = randomToken()
    localSessions.set(tokenHash, { ...toPayload(sessionId, csrfTokenHash, account), tokenHash, expiresAt: expiresAt.getTime() })
    return { token, csrfToken, expiresAt }
  }

  const { error } = await supabase.from('admin_sessions').insert({
    admin_account_id: account.id,
    token_hash: tokenHash,
    csrf_token_hash: csrfTokenHash,
    expires_at: expiresAt.toISOString(),
  })

  if (error) {
    throw new Error('Could not create admin session.')
  }

  return { token, csrfToken, expiresAt }
}

export async function getAdminSession(token: string | undefined): Promise<AdminSessionPayload | null> {
  if (!token) {
    return null
  }

  const tokenHash = hash(token)

  if (!supabase) {
    const session = localSessions.get(tokenHash)
    if (!session || session.expiresAt <= Date.now()) {
      localSessions.delete(tokenHash)
      return null
    }

    return session
  }

  const { data: session, error } = await supabase
    .from('admin_sessions')
    .select('id,admin_account_id,csrf_token_hash,expires_at,revoked_at')
    .eq('token_hash', tokenHash)
    .maybeSingle()

  if (error || !session || session.revoked_at || new Date(session.expires_at).getTime() <= Date.now()) {
    if (session && !session.revoked_at) {
      await supabase.from('admin_sessions').update({ revoked_at: new Date().toISOString() }).eq('id', session.id)
    }
    return null
  }

  const { data: account, error: accountError } = await supabase
    .from('admin_accounts')
    .select('id,email,full_name,role,status')
    .eq('id', session.admin_account_id)
    .maybeSingle()

  if (accountError || !account || account.status !== 'active') {
    return null
  }

  return toPayload(session.id, session.csrf_token_hash, account)
}

export async function rotateAdminCsrfToken(sessionId: string) {
  const csrfToken = randomToken()
  const csrfTokenHash = hash(csrfToken)

  if (!supabase) {
    for (const [key, session] of localSessions) {
      if (session.sessionId === sessionId) {
        localSessions.set(key, { ...session, csrfTokenHash })
        return csrfToken
      }
    }
    return null
  }

  const { error } = await supabase.from('admin_sessions').update({ csrf_token_hash: csrfTokenHash }).eq('id', sessionId).is('revoked_at', null)
  return error ? null : csrfToken
}

export async function revokeAdminSession(token: string | undefined) {
  if (!token) {
    return
  }

  const tokenHash = hash(token)
  if (!supabase) {
    localSessions.delete(tokenHash)
    return
  }

  await supabase.from('admin_sessions').update({ revoked_at: new Date().toISOString() }).eq('token_hash', tokenHash)
}

export function csrfTokenMatches(token: string | undefined, csrfTokenHash: string) {
  if (!token) {
    return false
  }

  const actual = Buffer.from(hash(token))
  const expected = Buffer.from(csrfTokenHash)
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}

export function getAdminSessionCookieOptions() {
  return {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: env.ADMIN_COOKIE_SAME_SITE,
    domain: env.ADMIN_COOKIE_DOMAIN,
    path: '/',
    maxAge: SESSION_TTL_SECONDS * 1000,
  } as const
}

export function readAdminSessionCookie(cookieHeader: string | undefined) {
  const cookie = cookieHeader?.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${env.ADMIN_SESSION_COOKIE_NAME}=`))
  return cookie ? decodeURIComponent(cookie.slice(env.ADMIN_SESSION_COOKIE_NAME.length + 1)) : undefined
}
