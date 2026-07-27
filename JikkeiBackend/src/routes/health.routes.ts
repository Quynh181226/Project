import { Router } from 'express'

export const healthRouter = Router()

healthRouter.get('/', (_req, res) => {
  res.status(200).json({
    ok: true,
    service: 'JikkeiBackend',
    timestamp: new Date().toISOString(),
  })
})
