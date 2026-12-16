<template>
  <section class="ram-catalog">
    <!-- Hero Promo Strip -->
    <div class="ram-hero">
      <div class="ram-hero-copy">
        <p class="ram-eyebrow">DISTRIBUZIONE RICAMBI OEM &amp; AFTERMARKET</p>
        <h1>Catalogo Ricambi Auto <span>ad Alta Disponibilita</span></h1>
        <p class="ram-hero-sub">
          Batterie AGM/EFB, lubrificanti Low-SAPS, impianti frenanti LPR Samko e kit tagliando completi con stato centralizzato <strong>Vuex 4</strong>.
        </p>
      </div>
      <div class="ram-hero-stats">
        <div class="ram-stat-card">
          <strong>{{ totalCatalogCount }}</strong>
          <span>Codici Pronti</span>
        </div>
        <div class="ram-stat-card">
          <strong>24/48h</strong>
          <span>Consegna Express</span>
        </div>
        <div class="ram-stat-card">
          <strong>-15%</strong>
          <span>Codice OFFICINA15</span>
        </div>
      </div>
    </div>

    <!-- Active Filter Bar & Sort Controls -->
    <div class="ram-toolbar">
      <div class="ram-toolbar-left">
        <span class="ram-result-count">
          <strong>{{ filteredProducts.length }}</strong> risultati
        </span>
        <span v-if="selectedCategory !== 'Tutte'" class="ram-filter-tag">
          Categoria: {{ selectedCategory }}
          <button type="button" @click="clearCategory">&times;</button>
        </span>
        <span v-if="selectedBrand !== 'Tutti'" class="ram-filter-tag">
          Marca: {{ selectedBrand }}
          <button type="button" @click="clearBrand">&times;</button>
        </span>
        <span v-if="onlyWishlist" class="ram-filter-tag">
          Solo Preferiti
          <button type="button" @click="toggleWishlistOnly">&times;</button>
        </span>
        <button v-if="hasActiveFilters" type="button" class="ram-link-btn" @click="resetFilters">
          Azzera filtri
        </button>
      </div>

      <div class="ram-toolbar-right">
        <label class="ram-sort-label">
          <span>Ordina:</span>
          <select :value="sortBy" @change="onSort($event.target.value)">
            <option value="featured">In Evidenza</option>
            <option value="price-asc">Prezzo: Crescente</option>
            <option value="price-desc">Prezzo: Decrescente</option>
            <option value="rating">Valutazione Migliore</option>
          </select>
        </label>
        <button type="button" class="ram-btn ram-btn-secondary" @click="goQuickOrder">
          Vista Tabella B2B
        </button>
      </div>
    </div>

    <!-- Empty Results State -->
    <div v-if="filteredProducts.length === 0" class="ram-empty">
      <div class="ram-empty-icon">&#128295;</div>
      <h3>Nessun ricambio trovato</h3>
      <p>Prova a cambiare marca, categoria o codice OEM di ricerca.</p>
      <button type="button" class="ram-btn ram-btn-primary" @click="resetFilters">
        Mostra tutto il catalogo
      </button>
    </div>

    <!-- Responsive Product Grid -->
    <div v-else class="ram-product-grid">
      <article v-for="product in filteredProducts" :key="product.id" class="ram-card">
        <div class="ram-card-media" @click="openDetails(product)">
          <img :src="product.image" :alt="product.name" loading="lazy" />
          <span v-if="product.badge" class="ram-badge">{{ product.badge }}</span>
          <button
            type="button"
            class="ram-wish-btn"
            :class="{ active: isWishlisted(product.id) }"
            :aria-label="`Salva ${product.name} nei preferiti`"
            @click.stop="toggleWishlist(product.id)"
          >
            {{ isWishlisted(product.id) ? '&#9733;' : '&#9734;' }}
          </button>
        </div>

        <div class="ram-card-body">
          <div class="ram-card-meta">
            <span class="ram-sku">{{ product.sku }}</span>
            <span class="ram-brand-pill">{{ product.brand }}</span>
          </div>

          <h3 class="ram-card-title" @click="openDetails(product)">{{ product.name }}</h3>

          <div class="ram-compat-row">
            <span v-for="model in product.compatibility.slice(0, 2)" :key="model" class="ram-compat-chip">
              {{ model }}
            </span>
          </div>

          <div class="ram-rating-row">
            <span class="ram-stars">&#9733; {{ product.rating.toFixed(1) }}</span>
            <span class="ram-muted">({{ product.reviews }} recensioni)</span>
            <span class="ram-stock-ok">&#9679; {{ product.stock }} disp.</span>
          </div>

          <div class="ram-card-footer">
            <div class="ram-price-block">
              <span v-if="product.originalPrice > product.price" class="ram-old-price">
                &euro; {{ formatPrice(product.originalPrice) }}
              </span>
              <strong class="ram-price">&euro; {{ formatPrice(product.price) }}</strong>
              <small>+ IVA</small>
            </div>

            <div class="ram-card-cta">
              <button
                v-if="quantityById(product.id) === 0"
                type="button"
                class="ram-btn ram-btn-primary"
                @click="addToCart(product)"
              >
                + Aggiungi
              </button>
              <div v-else class="ram-stepper">
                <button type="button" @click="changeQty(product.id, -1)">&minus;</button>
                <span>{{ quantityById(product.id) }}</span>
                <button type="button" @click="changeQty(product.id, 1)">+</button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script>
import { mapState, mapGetters } from 'vuex'

export default {
  name: 'ProductsList',
  computed: {
    ...mapState('catalog', ['products', 'selectedCategory', 'selectedBrand', 'searchQuery', 'sortBy', 'onlyWishlist']),
    ...mapGetters('catalog', ['filteredProducts', 'isWishlisted']),
    ...mapGetters('cart', ['quantityById']),
    totalCatalogCount() {
      return this.products.length
    },
    hasActiveFilters() {
      return (
        this.selectedCategory !== 'Tutte' ||
        this.selectedBrand !== 'Tutti' ||
        this.onlyWishlist ||
        this.searchQuery.trim().length > 0
      )
    }
  },
  methods: {
    addToCart(product) {
      this.$store.dispatch('cart/addItem', product)
    },
    changeQty(productId, delta) {
      this.$store.commit('cart/UPDATE_QUANTITY', { productId, delta })
    },
    toggleWishlist(productId) {
      this.$store.commit('catalog/TOGGLE_WISHLIST', productId)
    },
    openDetails(product) {
      this.$store.commit('SET_SELECTED_PRODUCT', product)
    },
    onSort(val) {
      this.$store.commit('catalog/SET_SORT_BY', val)
    },
    clearCategory() {
      this.$store.commit('catalog/SET_CATEGORY', 'Tutte')
    },
    clearBrand() {
      this.$store.commit('catalog/SET_BRAND', this.selectedBrand)
    },
    toggleWishlistOnly() {
      this.$store.commit('catalog/TOGGLE_ONLY_WISHLIST')
    },
    resetFilters() {
      this.$store.commit('catalog/RESET_FILTERS')
    },
    goQuickOrder() {
      this.$store.commit('SET_ACTIVE_VIEW', 'quick-order')
    },
    formatPrice(val) {
      return Number(val || 0).toFixed(2).replace('.', ',')
    }
  }
}
</script>
