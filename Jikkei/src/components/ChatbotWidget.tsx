import { ChatCircleDots, PaperPlaneTilt, X } from '@phosphor-icons/react'
import { type FormEvent, useEffect, useState } from 'react'
import { askWebsiteChat, type WebsiteChatMessage } from '../lib/api'

const CHAT_STORAGE_KEY = 'jikkei_website_chat_history'
const initialMessages: WebsiteChatMessage[] = [
  { role: 'model', content: 'Chào bạn! Mình có thể giải đáp về trải nghiệm, giá vé, sự kiện, B2B và tuyển dụng tại Jikkei.' },
]
const suggestions = ['Giá vé vào cổng bao nhiêu?', 'Có hoạt động nào cho trẻ em?', 'Jikkei đang có sự kiện nào?']

function readStoredMessages() {
  const raw = localStorage.getItem(CHAT_STORAGE_KEY)

  if (!raw) {
    return initialMessages
  }

  try {
    const messages = JSON.parse(raw) as WebsiteChatMessage[]
    return Array.isArray(messages) && messages.length ? messages.slice(-12) : initialMessages
  } catch {
    localStorage.removeItem(CHAT_STORAGE_KEY)
    return initialMessages
  }
}

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<WebsiteChatMessage[]>(readStoredMessages)
  const [input, setInput] = useState('')
  const [isSending, setIsSending] = useState(false)

  useEffect(() => {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-12)))
  }, [messages])

  async function sendMessage(message: string) {
    const content = message.trim()

    if (!content || isSending) {
      return
    }

    const startsNewConversation = messages.length + 2 > 12
    const previousMessages = startsNewConversation ? [] : messages
    const userMessage: WebsiteChatMessage = { role: 'user', content }

    if (startsNewConversation) {
      localStorage.removeItem(CHAT_STORAGE_KEY)
      setMessages([...initialMessages, userMessage])
    } else {
      setMessages((items) => [...items, userMessage])
    }
    setInput('')
    setIsSending(true)

    const result = await askWebsiteChat(content, previousMessages)
    const responseMessage: WebsiteChatMessage = {
      role: 'model',
      content: result.ok ? result.answer ?? 'Chatbot tam thoi khong phan hoi duoc.' : result.message ?? 'Chatbot tam thoi khong phan hoi duoc.',
    }
    setMessages((items) => [...items, responseMessage])
    setIsSending(false)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void sendMessage(input)
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {isOpen ? (
        <section className="flex h-[min(620px,calc(100dvh-2.5rem))] w-[calc(100vw-2.5rem)] max-w-[380px] flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-xl">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <div>
              <h2 className="font-black text-ink">Trợ lý Jikkei</h2>
              <p className="text-xs font-semibold text-muted">Hỏi đáp thông tin trên website</p>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} className="grid size-9 place-items-center rounded-lg text-ink hover:bg-paper" aria-label="Đóng chatbot">
              <X size={19} weight="bold" />
            </button>
          </div>

          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`max-w-[88%] rounded-xl px-3 py-2 text-sm leading-6 ${
                  message.role === 'user' ? 'ml-auto bg-jikkei text-white' : 'bg-paper text-ink'
                }`}
              >
                {message.content}
              </div>
            ))}
            {isSending && <p className="text-sm font-semibold text-muted">Đang trả lời...</p>}
          </div>

          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  disabled={isSending}
                  onClick={() => void sendMessage(suggestion)}
                  className="rounded-lg border border-line px-3 py-2 text-left text-xs font-bold text-jikkei-deep hover:border-jikkei disabled:opacity-60"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-line p-3">
            <input
              value={input}
              disabled={isSending}
              onChange={(event) => setInput(event.target.value)}
              maxLength={500}
              placeholder="Nhập câu hỏi của bạn..."
              className="min-w-0 flex-1 rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-jikkei disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isSending || !input.trim()}
              className="grid size-10 shrink-0 place-items-center rounded-lg bg-jikkei text-white disabled:cursor-not-allowed disabled:opacity-60"
              aria-label="Gửi câu hỏi"
            >
              <PaperPlaneTilt size={18} weight="fill" />
            </button>
          </form>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="grid size-14 place-items-center rounded-full bg-jikkei text-white shadow-lg transition hover:bg-jikkei-deep active:translate-y-px"
          aria-label="Mở chatbot"
        >
          <ChatCircleDots size={28} weight="fill" />
        </button>
      )}
    </div>
  )
}
