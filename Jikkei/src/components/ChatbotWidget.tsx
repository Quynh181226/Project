import { ChatCircleDots, PaperPlaneTilt, X } from '@phosphor-icons/react'
import { type FormEvent, useEffect, useState } from 'react'
import { askWebsiteChat, type WebsiteChatMessage } from '../lib/api'

const CHAT_STORAGE_KEY = 'foodcourt_website_chat_history'
const initialMessages: WebsiteChatMessage[] = [
  { role: 'model', content: 'Chào bạn! Mình là Trợ lý FoodCourt. Mình có thể hỗ trợ bạn tìm kiếm gian hàng, thực đơn, khuyến mãi hoặc quy trình đặt món.' },
]
const suggestions = ['Cách đặt món tại FoodCourt?', 'Gian hàng nào có món Phở?', 'Có combo gia đình nào ngon?']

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
      content: result.ok ? result.answer ?? 'Chatbot tạm thời không phản hồi được.' : result.message ?? 'Chatbot tạm thời không phản hồi được.',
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
          <div className="flex items-center justify-between border-b border-line px-4 py-3 bg-orange-600 text-white">
            <div>
              <h2 className="font-black text-white">Trợ lý FoodCourt</h2>
              <p className="text-xs font-semibold text-orange-100">Hỏi đáp & hỗ trợ chọn món</p>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} className="grid size-9 place-items-center rounded-lg text-white hover:bg-orange-700" aria-label="Đóng chatbot">
              <X size={19} weight="bold" />
            </button>
          </div>

          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`max-w-[88%] rounded-xl px-3 py-2 text-sm leading-6 ${
                  message.role === 'user' ? 'ml-auto bg-orange-600 text-white' : 'bg-paper text-ink border border-line'
                }`}
              >
                {message.content}
              </div>
            ))}
            {isSending && <p className="text-sm font-semibold text-muted">Đang trả lời...</p>}
          </div>

          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3 bg-paper">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  disabled={isSending}
                  onClick={() => void sendMessage(suggestion)}
                  className="rounded-lg border border-line bg-surface px-3 py-2 text-left text-xs font-bold text-orange-700 hover:border-orange-500 disabled:opacity-60"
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
              className="min-w-0 flex-1 rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-orange-500 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isSending || !input.trim()}
              className="grid size-10 shrink-0 place-items-center rounded-lg bg-orange-600 text-white disabled:cursor-not-allowed disabled:opacity-60 hover:bg-orange-700"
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
          className="grid size-14 place-items-center rounded-full bg-orange-600 text-white shadow-lg transition hover:bg-orange-700 active:translate-y-px"
          aria-label="Mở chatbot"
        >
          <ChatCircleDots size={28} weight="fill" />
        </button>
      )}
    </div>
  )
}
