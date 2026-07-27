import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import multer from 'multer'
import morgan from 'morgan'
import { env } from './config/env.js'
import { adminAuthRouter } from './routes/admin-auth.routes.js'
import { adminContentRouter } from './routes/admin-content.routes.js'
import { healthRouter } from './routes/health.routes.js'
import { publicRouter } from './routes/public.routes.js'

export function createApp() {
  const app = express()

  if (env.NODE_ENV === 'production') {
    app.set('trust proxy', 1)
  }

  app.use(helmet())
  app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }))
  app.use(express.json({ limit: '1mb' }))
  app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'))

  app.use('/health', healthRouter)
  app.use('/public', publicRouter)
  app.use('/admin/auth', adminAuthRouter)
  app.use('/admin/content', adminContentRouter)

  app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    if (error instanceof multer.MulterError) {
      const message = error.code === 'LIMIT_FILE_SIZE'
        ? 'Mỗi ảnh tối đa 5 MB.'
        : error.code === 'LIMIT_FILE_COUNT'
          ? 'Mỗi lần chỉ tải tối đa 5 ảnh.'
          : 'Tệp tải lên không hợp lệ.'
      return res.status(400).json({ ok: false, message })
    }
    return res.status(500).json({ ok: false, message: 'Máy chủ gặp lỗi không mong muốn.' })
  })

  return app
}
