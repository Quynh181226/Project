import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type CartItem = {
  id: string
  itemType: 'dish' | 'menu_set'
  name: string
  price: number
  foodStallId?: string
  foodStallName?: string
  quantity: number
  note?: string
  imageUrl?: string
}

type CartState = {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void
  removeItem: (id: string, itemType: 'dish' | 'menu_set') => void
  updateQuantity: (id: string, itemType: 'dish' | 'menu_set', quantity: number) => void
  updateNote: (id: string, itemType: 'dish' | 'menu_set', note: string) => void
  clearCart: () => void
  getTotalAmount: () => number
  getTotalItems: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (newItem) => {
        set((state) => {
          const existingIndex = state.items.findIndex(
            (i) => i.id === newItem.id && i.itemType === newItem.itemType
          )
          if (existingIndex > -1) {
            const updated = [...state.items]
            const qty = newItem.quantity || 1
            updated[existingIndex] = {
              ...updated[existingIndex],
              quantity: updated[existingIndex].quantity + qty,
              note: newItem.note || updated[existingIndex].note,
            }
            return { items: updated }
          }
          return {
            items: [
              ...state.items,
              {
                ...newItem,
                quantity: newItem.quantity || 1,
              },
            ],
          }
        })
      },
      removeItem: (id, itemType) => {
        set((state) => ({
          items: state.items.filter((i) => !(i.id === id && i.itemType === itemType)),
        }))
      },
      updateQuantity: (id, itemType, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id, itemType)
          return
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id && i.itemType === itemType ? { ...i, quantity } : i
          ),
        }))
      },
      updateNote: (id, itemType, note) => {
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id && i.itemType === itemType ? { ...i, note } : i
          ),
        }))
      },
      clearCart: () => set({ items: [] }),
      getTotalAmount: () => {
        return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)
      },
      getTotalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0)
      },
    }),
    {
      name: 'foodcourt_cart_storage',
    }
  )
)
