<template>
  <section class="ram-panel">
    <div class="ram-section-header">
      <div>
        <p class="ram-eyebrow">MATRICE ORDINE RAPIDO OFFICINA (B2B)</p>
        <h1>Listino Rapido per Codice OEM</h1>
      </div>
      <div class="ram-header-actions">
        <button type="button" class="ram-btn ram-btn-secondary" @click="goTo('catalog')">
          Vista Griglia
        </button>
        <button
          type="button"
          class="ram-btn ram-btn-primary"
          :disabled="itemCount === 0"
          @click="goTo('cart')"
        >
          Vai al Carrello ({{ itemCount }}) &middot; &euro; {{ formatPrice(grandTotal) }}
        </button>
      </div>
    </div>

    <div class="ram-table-wrap">
      <table class="ram-table">
        <thead>
          <tr>
            <th>Codice SKU</th>
            <th>Prodotto &amp; Compatibilita</th>
            <th>Categoria</th>
            <th>Marca</th>
            <th>Disp.</th>
            <th class="num">Prezzo Unit.</th>
            <th class="center">Quantita</th>
            <th class="num">Subtotale</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in filteredProducts" :key="product.id" :class="{ selected: quantityById(product.id) > 0 }">
            <td><span class="ram-sku">{{ product.sku }}</span></td>
            <td>
              <button type="button" class="ram-table-link" @click="openDetails(product)">
                {{ product.name }}
              </button>
              <div class="ram-muted ram-xs">{{ product.compatibility.join(' · ') }}</div>
            </td>
            <td>{{ product.category }}</td>
            <td><span class="ram-brand-pill">{{ product.brand }}</span></td>
            <td><span class="ram-stock-ok">{{ product.stock }} pz</span></td>
            <td class="num"><strong>&euro; {{ formatPrice(product.price) }}</strong></td>
            <td class="center">
              <div class="ram-stepper ram-stepper-sm">
                <button
                  type="button"
                  :disabled="quantityById(product.id) === 0"
                  @click="setQty(product, quantityById(product.id) - 1)"
                >
                  &minus;
                </button>
                <input
                  type="number"
                  min="0"
                  :max="product.stock"
                  :value="quantityById(product.id)"
                  @change="setQty(product, $event.target.value)"
                />
                <button type="button" @click="setQty(product, quantityById(product.id) + 1)">+</button>
              </div>
            </td>
            <td class="num">
              <strong>&euro; {{ formatPrice(product.price * quantityById(product.id)) }}</strong>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'ProductsOrder',
  computed: {
    ...mapGetters('catalog', ['filteredProducts']),
    ...mapGetters('cart', ['quantityById', 'itemCount', 'grandTotal'])
  },
  methods: {
    setQty(product, quantity) {
      this.$store.commit('cart/SET_QUANTITY', { product, quantity })
    },
    openDetails(product) {
      this.$store.commit('SET_SELECTED_PRODUCT', product)
    },
    goTo(view) {
      this.$store.commit('SET_ACTIVE_VIEW', view)
    },
    formatPrice(val) {
      return Number(val || 0).toFixed(2).replace('.', ',')
    }
  }
}
</script>
