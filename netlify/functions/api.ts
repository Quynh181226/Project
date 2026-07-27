import express from 'express'
import serverless from 'serverless-http'
import { createApp } from '../../JikkeiBackend/src/app.js'

const api = express()

// Netlify redirects /api/* here. Keeping the API under the same origin means
// the admin session cookie remains first-party even on a free netlify.app URL.
api.use('/api', createApp())

export const handler = serverless(api)
