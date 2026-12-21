import test from 'node:test'
import assert from 'node:assert/strict'
import cartModule from '../src/store/modules/cart.js'

function createCartHarness() {
  const storage = new Map()
  globalThis.localStorage = {
    getItem: (k) => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: (k) => storage.delete(k)
  }

  const state = cartModule.state()
  const getters = {}
  for (const key of Object.keys(cartModule.getters)) {
    Object.defineProperty(getters, key, {
      enumerable: true,
      get: () => cartModule.getters[key](state, getters)
    })
  }
  const commit = (name, payload) => cartModule.mutations[name](state, payload)
  const dispatch = () => {}

  return {
    state,
    getters,
    commit,
    callAction: (name, payload) =>
      cartModule.actions[name]({ state, getters, commit, dispatch }, payload)
  }
}

const sampleBattery = {
  id: 'RAM-BAT-001',
  sku: 'BAT-AGM-70AH',
  name: 'Batteria Start&Stop AGM 70Ah 760A',
  category: 'Batterie',
  brand: 'Jeep',
  price: 100.0,
  image: 'battery.jpg',
  stock: 5
}

const sampleOil = {
  id: 'RAM-LUB-001',
  sku: 'OIL-5W30-C3-5L',
  name: 'Olio Motore 5W-30 (5L)',
  category: 'Lubrificanti',
  brand: 'Peugeot',
  price: 60.0,
  image: 'oil.jpg',
  stock: 10
}

test('cart calculates subtotal, shipping fee, 22% VAT, and grand total below free-shipping threshold', () => {
  const { getters, commit } = createCartHarness()
  commit('ADD_ITEM', sampleBattery)

  assert.equal(getters.itemCount, 1)
  assert.equal(getters.subtotal, 100.0)
  assert.equal(getters.shippingFee, 9.9)
  assert.equal(getters.freeShippingRemaining, 50.0)
  assert.equal(getters.vatAmount, 24.18)
  assert.equal(getters.grandTotal, 134.08)
})

test('cart unlocks free shipping at or above 150 EUR threshold', () => {
  const { getters, commit } = createCartHarness()
  commit('ADD_ITEM', sampleBattery)
  commit('ADD_ITEM', sampleOil)

  assert.equal(getters.subtotal, 160.0)
  assert.equal(getters.shippingFee, 0)
  assert.equal(getters.freeShippingProgress, 100)
  assert.equal(getters.vatAmount, 35.2)
  assert.equal(getters.grandTotal, 195.2)
})

test('promo codes RAM10, FREESHIP, and invalid codes behave as expected', () => {
  const { getters, commit, callAction } = createCartHarness()
  commit('ADD_ITEM', sampleBattery)

  const invalid = callAction('applyPromoCode', 'NOTREAL')
  assert.equal(invalid.ok, false)
  assert.equal(getters.discountAmount, 0)

  const ram10 = callAction('applyPromoCode', 'ram10')
  assert.equal(ram10.ok, true)
  assert.equal(getters.discountAmount, 10.0)
  assert.equal(getters.taxableAmount, 90.0)
  assert.equal(getters.shippingFee, 9.9)

  const freeship = callAction('applyPromoCode', 'FREESHIP')
  assert.equal(freeship.ok, true)
  assert.equal(getters.discountAmount, 0)
  assert.equal(getters.shippingFee, 0)
})

test('quantity clamping respects stock limits and submitOrder records and clears cart', () => {
  const { state, getters, commit, callAction } = createCartHarness()
  commit('SET_QUANTITY', { product: sampleBattery, quantity: 99 })
  assert.equal(getters.quantityById(sampleBattery.id), sampleBattery.stock)

  const order = callAction('submitOrder', { name: 'Mario Rossi', email: 'mario@example.com' })
  assert.ok(order)
  assert.equal(order.items.length, 1)
  assert.equal(order.subtotal, 500.0)
  assert.equal(state.items.length, 0)
  assert.equal(state.orders.length, 1)
  assert.equal(state.lastOrder.id, order.id)
})
