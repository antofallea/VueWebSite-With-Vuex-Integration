import { createStore } from 'vuex'
import catalog from './modules/catalog'
import cart from './modules/cart'

const store = createStore({
  state: () => ({
    activeView: 'catalog', // 'catalog' | 'quick-order' | 'cart' | 'orders'
    selectedProduct: null,
    toastMessage: '',
    toastVisible: false
  }),
  mutations: {
    SET_ACTIVE_VIEW(state, view) {
      state.activeView = view
    },
    SET_SELECTED_PRODUCT(state, product) {
      state.selectedProduct = product
    },
    SHOW_TOAST(state, message) {
      state.toastMessage = message
      state.toastVisible = true
    },
    HIDE_TOAST(state) {
      state.toastVisible = false
    }
  },
  actions: {
    notify({ commit }, message) {
      commit('SHOW_TOAST', message)
      clearTimeout(window.__ramToastTimer)
      window.__ramToastTimer = setTimeout(() => {
        commit('HIDE_TOAST')
      }, 2800)
    }
  },
  modules: {
    catalog,
    cart
  }
})

export default store
