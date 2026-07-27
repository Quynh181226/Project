import { createServer } from 'vite'

const routes = [
  '/',
  '/gioi-thieu',
  '/trai-nghiem',
  '/trai-nghiem/adventure-gate',
  '/gia-ve',
  '/su-kien',
  '/b2b',
  '/lien-he',
  '/tuyen-dung',
  '/admin',
]

const server = await createServer({
  appType: 'spa',
  server: {
    host: '127.0.0.1',
    port: 0,
  },
})

try {
  await server.listen()
  const address = server.httpServer?.address()

  if (!address || typeof address === 'string') {
    throw new Error('Could not resolve Vite dev server address.')
  }

  const baseUrl = `http://127.0.0.1:${address.port}`

  for (const route of routes) {
    const response = await fetch(`${baseUrl}${route}`)
    const html = await response.text()
    const ok = response.status === 200 && html.includes('id="root"')

    console.log(`${route} ${response.status} ${ok ? 'root-ok' : 'root-missing'}`)

    if (!ok) {
      throw new Error(`Route smoke failed: ${route}`)
    }
  }
} finally {
  await server.close()
}
