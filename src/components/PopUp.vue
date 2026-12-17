<template>
  <div>
    <!-- Product Quick-View Modal -->
    <div v-if="selectedProduct" class="ram-modal-backdrop" @click.self="closeProduct">
      <div class="ram-modal" role="dialog" aria-modal="true">
        <button type="button" class="ram-modal-close" aria-label="Chiudi" @click="closeProduct">&times;</button>
        <div class="ram-modal-grid">
          <div class="ram-modal-media">
            <img :src="selectedProduct.image" :alt="selectedProduct.name" />
            <span v-if="selectedProduct.badge" class="ram-badge">{{ selectedProduct.badge }}</span>
          </div>
          <div class="ram-modal-body">
            <div class="ram-card-meta">
              <span class="ram-sku">{{ selectedProduct.sku }}</span>
              <span class="ram-brand-pill">{{ selectedProduct.brand }}</span>
              <span class="ram-muted">{{ selectedProduct.category }}</span>
            </div>
            <h2>{{ selectedProduct.name }}</h2>
            <p class="ram-modal-desc">{{ selectedProduct.description }}</p>

            <div class="ram-specs-box">
              <h4>Specifiche Tecniche</h4>
              <div v-for="(val, key) in selectedProduct.specs" :key="key" class="ram-spec-row">
                <span>{{ key }}</span>
                <strong>{{ val }}</strong>
              </div>
            </div>

            <div class="ram-compat-section">
              <h4>Veicoli Compatibili</h4>
              <div class="ram-compat-row">
                <span v-for="car in selectedProduct.compatibility" :key="car" class="ram-compat-chip">
                  {{ car }}
                </span>
              </div>
            </div>

            <div class="ram-modal-footer">
              <div class="ram-price-block">
                <strong class="ram-price">&euro; {{ formatPrice(selectedProduct.price) }}</strong>
                <small>+ IVA &middot; {{ selectedProduct.stock }} disponibili</small>
              </div>
              <button type="button" class="ram-btn ram-btn-primary" @click="addAndClose(selectedProduct)">
                + Aggiungi al Carrello
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Order Confirmation Receipt Modal -->
    <div v-if="lastOrder" class="ram-modal-backdrop" @click.self="closeReceipt">
      <div class="ram-modal ram-modal-sm" role="dialog" aria-modal="true">
        <button type="button" class="ram-modal-close" aria-label="Chiudi" @click="closeReceipt">&times;</button>
        <div class="ram-receipt-head">
          <div class="ram-receipt-check">&#10004;</div>
          <p class="ram-eyebrow">ORDINE CONFERMATO</p>
          <h2>Grazie, {{ lastOrder.customer.fullName }}!</h2>
          <p class="ram-muted">
            Codice ordine <code>{{ lastOrder.id }}</code> registrato con successo.
          </p>
        </div>

        <div class="ram-summary-lines">
          <div class="ram-summary-row">
            <span>Articoli</span>
            <strong>{{ lastOrder.items.length }} righe</strong>
          </div>
          <div class="ram-summary-row">
            <span>Indirizzo</span>
            <strong>{{ lastOrder.customer.address }}</strong>
          </div>
          <div class="ram-summary-row">
            <span>IVA (22%)</span>
            <strong>&euro; {{ formatPrice(lastOrder.vat) }}</strong>
          </div>
          <div class="ram-summary-row total">
            <span>Totale Pagato</span>
            <strong>&euro; {{ formatPrice(lastOrder.total) }}</strong>
          </div>
        </div>

        <div class="ram-header-actions" style="justify-content: flex-end; margin-top: 18px;">
          <button type="button" class="ram-btn ram-btn-secondary" @click="viewOrders">
            Vai allo Storico Ordini
          </button>
          <button type="button" class="ram-btn ram-btn-primary" @click="closeReceipt">
            Torna al Catalogo
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'PopUp',
  computed: {
    ...mapState(['selectedProduct']),
    ...mapState('cart', ['lastOrder'])
  },
  methods: {
    closeProduct() {
      this.$store.commit('SET_SELECTED_PRODUCT', null)
    },
    addAndClose(product) {
      this.$store.dispatch('cart/addItem', product)
      this.closeProduct()
    },
    closeReceipt() {
      this.$store.commit('cart/CLEAR_LAST_ORDER')
      this.$store.commit('SET_ACTIVE_VIEW', 'catalog')
    },
    viewOrders() {
      this.$store.commit('cart/CLEAR_LAST_ORDER')
      this.$store.commit('SET_ACTIVE_VIEW', 'orders')
    },
    formatPrice(val) {
      return Number(val || 0).toFixed(2).replace('.', ',')
    }
  }
}
</script>
