<template>
  <section class="ram-panel">
    <div class="ram-section-header">
      <div>
        <p class="ram-eyebrow">RIEPILOGO CARRELLO &amp; FATTURAZIONE</p>
        <h1>Il Tuo Carrello ({{ itemCount }} articoli)</h1>
      </div>
      <div class="ram-header-actions">
        <button type="button" class="ram-btn ram-btn-secondary" @click="goTo('catalog')">
          Continua Acquisti
        </button>
        <button
          v-if="items.length > 0"
          type="button"
          class="ram-btn ram-btn-danger"
          @click="confirmClearCart"
        >
          Svuota Carrello
        </button>
      </div>
    </div>

    <!-- Empty Cart -->
    <div v-if="items.length === 0" class="ram-empty">
      <div class="ram-empty-icon">&#128722;</div>
      <h3>Il carrello e vuoto</h3>
      <p>Aggiungi batterie, lubrificanti o kit tagliando dal catalogo o dalla matrice ordine rapido.</p>
      <div class="ram-header-actions" style="justify-content: center; margin-top: 14px;">
        <button type="button" class="ram-btn ram-btn-primary" @click="goTo('catalog')">
          Apri Catalogo
        </button>
        <button type="button" class="ram-btn ram-btn-secondary" @click="goTo('quick-order')">
          Ordine Rapido B2B
        </button>
      </div>
    </div>

    <!-- Populated Cart Grid -->
    <div v-else class="ram-cart-layout">
      <div class="ram-cart-left">
        <!-- Free Shipping Progress Banner -->
        <div class="ram-shipping-box">
          <div class="ram-shipping-text">
            <span v-if="freeShippingRemaining > 0">
              Aggiungi <strong>&euro; {{ formatPrice(freeShippingRemaining) }}</strong> per ottenere la
              <strong>Spedizione Express Gratuita</strong>
            </span>
            <span v-else class="ram-stock-ok">
              &#10004; Hai sbloccato la <strong>Spedizione Express Gratuita</strong>!
            </span>
            <span>{{ freeShippingProgress }}%</span>
          </div>
          <div class="ram-progress-track">
            <div class="ram-progress-fill" :style="{ width: freeShippingProgress + '%' }"></div>
          </div>
        </div>

        <!-- Cart Line Items -->
        <div class="ram-cart-items">
          <article v-for="item in items" :key="item.id" class="ram-cart-row">
            <img :src="item.image" :alt="item.name" class="ram-cart-thumb" />
            <div class="ram-cart-info">
              <div class="ram-card-meta">
                <span class="ram-sku">{{ item.sku }}</span>
                <span class="ram-brand-pill">{{ item.brand }}</span>
              </div>
              <h4>{{ item.name }}</h4>
              <small class="ram-muted">&euro; {{ formatPrice(item.price) }} cad. (+ IVA)</small>
            </div>

            <div class="ram-stepper">
              <button type="button" @click="updateQty(item.id, -1)">&minus;</button>
              <span>{{ item.quantity }}</span>
              <button type="button" @click="updateQty(item.id, 1)">+</button>
            </div>

            <div class="ram-cart-line-total">
              <strong>&euro; {{ formatPrice(item.price * item.quantity) }}</strong>
              <button type="button" class="ram-remove-link" @click="removeItem(item.id)">
                Rimuovi
              </button>
            </div>
          </article>
        </div>
      </div>

      <!-- Summary & Checkout Column -->
      <aside class="ram-checkout-card">
        <h3>Riepilogo Fiscale</h3>

        <form class="ram-promo-form" @submit.prevent="handleApplyPromo">
          <input
            v-model="promoInput"
            type="text"
            placeholder="Codice promo (RAM10, OFFICINA15)"
          />
          <button type="submit" class="ram-btn ram-btn-secondary">Applica</button>
        </form>
        <p v-if="promoFeedback" class="ram-promo-msg" :class="{ ok: promoFeedbackOk }">
          {{ promoFeedback }}
        </p>

        <div class="ram-summary-lines">
          <div class="ram-summary-row">
            <span>Imponibile Merce</span>
            <strong>&euro; {{ formatPrice(subtotal) }}</strong>
          </div>
          <div v-if="discountAmount > 0" class="ram-summary-row discount">
            <span>Sconto ({{ promoCode.code }})</span>
            <strong>&minus; &euro; {{ formatPrice(discountAmount) }}</strong>
          </div>
          <div class="ram-summary-row">
            <span>Spedizione Express 24/48h</span>
            <strong>{{ shippingFee === 0 ? 'GRATIS' : `€ ${formatPrice(shippingFee)}` }}</strong>
          </div>
          <div class="ram-summary-row">
            <span>IVA (22%)</span>
            <strong>&euro; {{ formatPrice(vatAmount) }}</strong>
          </div>
          <div class="ram-summary-row total">
            <span>Totale Ordine</span>
            <strong>&euro; {{ formatPrice(grandTotal) }}</strong>
          </div>
        </div>

        <form class="ram-checkout-form" @submit.prevent="placeOrder">
          <h4>Dati Spedizione / Fattura</h4>
          <input v-model.trim="customer.fullName" type="text" placeholder="Nome e Cognome *" required />
          <input v-model.trim="customer.company" type="text" placeholder="Ragione Sociale / Officina (opzionale)" />
          <input v-model.trim="customer.email" type="email" placeholder="Email conferma ordine *" required />
          <input v-model.trim="customer.address" type="text" placeholder="Indirizzo di consegna completo *" required />
          <button type="submit" class="ram-btn ram-btn-primary ram-btn-block">
            Conferma Ordine &middot; &euro; {{ formatPrice(grandTotal) }}
          </button>
        </form>
      </aside>
    </div>
  </section>
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import Swal from 'sweetalert2'

export default {
  name: 'ShoppingCart',
  data() {
    return {
      promoInput: '',
      promoFeedback: '',
      promoFeedbackOk: false,
      customer: {
        fullName: '',
        company: '',
        email: '',
        address: ''
      }
    }
  },
  computed: {
    ...mapState('cart', ['items', 'promoCode']),
    ...mapGetters('cart', [
      'itemCount',
      'subtotal',
      'discountAmount',
      'shippingFee',
      'freeShippingRemaining',
      'freeShippingProgress',
      'vatAmount',
      'grandTotal'
    ])
  },
  methods: {
    goTo(view) {
      this.$store.commit('SET_ACTIVE_VIEW', view)
    },
    updateQty(productId, delta) {
      this.$store.commit('cart/UPDATE_QUANTITY', { productId, delta })
    },
    removeItem(productId) {
      this.$store.commit('cart/REMOVE_ITEM', productId)
      this.$store.dispatch('notify', 'Articolo rimosso dal carrello.')
    },
    async confirmClearCart() {
      const res = await Swal.fire({
        title: 'Svuotare il carrello?',
        text: 'Tutti gli articoli selezionati verranno rimossi.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Si, svuota',
        cancelButtonText: 'Annulla',
        background: '#111827',
        color: '#f8fafc'
      })
      if (res.isConfirmed) {
        this.$store.commit('cart/CLEAR_CART')
      }
    },
    async handleApplyPromo() {
      const res = await this.$store.dispatch('cart/applyPromoCode', this.promoInput)
      this.promoFeedback = res.message
      this.promoFeedbackOk = res.ok
    },
    async placeOrder() {
      const order = await this.$store.dispatch('cart/submitOrder', this.customer)
      if (order) {
        this.customer = { fullName: '', company: '', email: '', address: '' }
        this.promoInput = ''
        this.promoFeedback = ''
      }
    },
    formatPrice(val) {
      return Number(val || 0).toFixed(2).replace('.', ',')
    }
  }
}
</script>
