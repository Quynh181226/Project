import type { NextFunction, Request, Response } from 'express'
import { csrfTokenMatches, getAdminSession, readAdminSessionCookie, type AdminSessionPayload } from '../auth/admin-session.js'

declare global {
  namespace Express {
    interface Request {
      admin?: AdminSessionPayload
    }
  }
}

export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const payload = await getAdminSession(readAdminSessionCookie(req.header('cookie')))

  if (!payload) {
    return res.status(401).json({ ok: false, message: 'Phiên admin đã hết hạn.' })
  }

  req.admin = payload
  return next()
}

export function requireAdminCsrf(req: Request, res: Response, next: NextFunction) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    return next()
  }

  if (!req.admin || !csrfTokenMatches(req.header('x-csrf-token'), req.admin.csrfTokenHash)) {
    return res.status(403).json({ ok: false, message: 'Yeu cau admin khong hop le.' })
  }

  return next()
}
