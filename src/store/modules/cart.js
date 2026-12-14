const CART_STORAGE_KEY = 'ram_ricambi_cart_v2'
const ORDERS_STORAGE_KEY = 'ram_ricambi_orders_v2'

const PROMO_CODES = {
  RAM10: { code: 'RAM10', percent: 10, label: 'Sconto Benvenuto -10%' },
  OFFICINA15: { code: 'OFFICINA15', percent: 15, label: 'Convenzione Officine B2B -15%' },
  FREESHIP: { code: 'FREESHIP', percent: 0, freeShipping: true, label: 'Spedizione Express Gratuita' }
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    const parsed = raw ? JSON.parse(raw) : fallback
    return parsed || fallback
  } catch (e) {
    return fallback
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    // Ignore storage quota errors
  }
}

export default {
  namespaced: true,
  state: () => ({
    items: loadJson(CART_STORAGE_KEY, []), // [{ id, sku, name, category, brand, price, image, stock, quantity }]
    promoCode: null, // { code, percent, freeShipping?, label }
    orders: loadJson(ORDERS_STORAGE_KEY, []),
    lastOrder: null,
    freeShippingThreshold: 150,
    standardShippingFee: 9.9,
    vatRate: 0.22
  }),
  getters: {
    itemCount(state) {
      return state.items.reduce((sum, item) => sum + item.quantity, 0)
    },
    quantityById: (state) => (productId) => {
      const found = state.items.find((i) => i.id === productId)
      return found ? found.quantity : 0
    },
    subtotal(state) {
      return Number(
        state.items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
      )
    },
    discountAmount(state, getters) {
      if (!state.promoCode || !state.promoCode.percent) return 0
      return Number(((getters.subtotal * state.promoCode.percent) / 100).toFixed(2))
    },
    taxableAmount(state, getters) {
      return Number(Math.max(0, getters.subtotal - getters.discountAmount).toFixed(2))
    },
    shippingFee(state, getters) {
      if (state.items.length === 0) return 0
      if (state.promoCode && state.promoCode.freeShipping) return 0
      if (getters.taxableAmount >= state.freeShippingThreshold) return 0
      return state.standardShippingFee
    },
    freeShippingRemaining(state, getters) {
      return Number(Math.max(0, state.freeShippingThreshold - getters.taxableAmount).toFixed(2))
    },
    freeShippingProgress(state, getters) {
      if (state.freeShippingThreshold <= 0) return 100
      return Math.min(100, Math.round((getters.taxableAmount / state.freeShippingThreshold) * 100))
    },
    vatAmount(state, getters) {
      return Number(((getters.taxableAmount + getters.shippingFee) * state.vatRate).toFixed(2))
    },
    grandTotal(state, getters) {
      return Number((getters.taxableAmount + getters.shippingFee + getters.vatAmount).toFixed(2))
    }
  },
  mutations: {
    ADD_ITEM(state, product) {
      const existing = state.items.find((i) => i.id === product.id)
      if (existing) {
        if (existing.quantity < (product.stock || 99)) {
          existing.quantity += 1
        }
      } else {
        state.items.push({
          id: product.id,
          sku: product.sku,
          name: product.name,
          category: product.category,
          brand: product.brand,
          price: product.price,
          image: product.image,
          stock: product.stock || 99,
          quantity: 1
        })
      }
      saveJson(CART_STORAGE_KEY, state.items)
    },
    UPDATE_QUANTITY(state, { productId, delta }) {
      const idx = state.items.findIndex((i) => i.id === productId)
      if (idx === -1) return
      const nextQty = state.items[idx].quantity + delta
      if (nextQty <= 0) {
        state.items.splice(idx, 1)
      } else {
        state.items[idx].quantity = Math.min(nextQty, state.items[idx].stock || 99)
      }
      saveJson(CART_STORAGE_KEY, state.items)
    },
    SET_QUANTITY(state, { product, quantity }) {
      const qty = Math.max(0, Math.min(parseInt(quantity, 10) || 0, product.stock || 99))
      const idx = state.items.findIndex((i) => i.id === product.id)
      if (qty === 0) {
        if (idx !== -1) state.items.splice(idx, 1)
      } else if (idx !== -1) {
        state.items[idx].quantity = qty
      } else {
        state.items.push({
          id: product.id,
          sku: product.sku,
          name: product.name,
          category: product.category,
          brand: product.brand,
          price: product.price,
          image: product.image,
          stock: product.stock || 99,
          quantity: qty
        })
      }
      saveJson(CART_STORAGE_KEY, state.items)
    },
    REMOVE_ITEM(state, productId) {
      state.items = state.items.filter((i) => i.id !== productId)
      saveJson(CART_STORAGE_KEY, state.items)
    },
    CLEAR_CART(state) {
      state.items = []
      state.promoCode = null
      saveJson(CART_STORAGE_KEY, state.items)
    },
    SET_PROMO(state, promo) {
      state.promoCode = promo
    },
    RECORD_ORDER(state, order) {
      state.orders.unshift(order)
      state.lastOrder = order
      saveJson(ORDERS_STORAGE_KEY, state.orders)
    },
    CLEAR_LAST_ORDER(state) {
      state.lastOrder = null
    }
  },
  actions: {
    addItem({ commit, dispatch }, product) {
      commit('ADD_ITEM', product)
      dispatch('notify', `Aggiunto al carrello: ${product.name}`, { root: true })
    },
    applyPromoCode({ commit }, rawCode) {
      const code = (rawCode || '').trim().toUpperCase()
      if (!code) {
        commit('SET_PROMO', null)
        return { ok: false, message: 'Inserisci un codice promozionale.' }
      }
      const promo = PROMO_CODES[code]
      if (!promo) {
        return { ok: false, message: `Codice "${code}" non valido. Prova RAM10, OFFICINA15 o FREESHIP.` }
      }
      commit('SET_PROMO', promo)
      return { ok: true, message: `${promo.label} applicato!` }
    },
    submitOrder({ state, getters, commit }, customerInfo) {
      if (state.items.length === 0) return null
      const orderId = `RAM-${Date.now().toString().slice(-6)}`
      const order = {
        id: orderId,
        createdAt: new Date().toISOString(),
        customer: { ...customerInfo },
        items: state.items.map((i) => ({ ...i })),
        subtotal: getters.subtotal,
        discount: getters.discountAmount,
        promoCode: state.promoCode ? state.promoCode.code : null,
        shipping: getters.shippingFee,
        vat: getters.vatAmount,
        total: getters.grandTotal
      }
      commit('RECORD_ORDER', order)
      commit('CLEAR_CART')
      return order
    }
  }
}
