<template>
  <div class="ram-app">
    <!-- Sticky Top Header -->
    <header class="ram-header">
      <div class="ram-header-inner">
        <div class="ram-brand" @click="navigate('catalog')">
          <span class="ram-logo-mark">RAM</span>
          <div>
            <strong>RAM Ricambi Pro</strong>
            <small>Automotive B2B &amp; B2C · Vuex 4 Store</small>
          </div>
        </div>

        <div class="ram-search-wrap">
          <span class="ram-search-icon" aria-hidden="true">&#128269;</span>
          <input
            type="search"
            class="ram-search-input"
            :value="searchQuery"
            placeholder="Cerca per ricambio, codice OEM, marca o modello auto (es. AGM, 5W-30, Jeep)..."
            @input="onSearch($event.target.value)"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="ram-clear-btn"
            aria-label="Cancella ricerca"
            @click="onSearch('')"
          >
            &times;
          </button>
        </div>

        <nav class="ram-top-nav">
          <button
            type="button"
            class="ram-nav-btn"
            :class="{ active: activeView === 'catalog' }"
            @click="navigate('catalog')"
          >
            Catalogo
          </button>
          <button
            type="button"
            class="ram-nav-btn"
            :class="{ active: activeView === 'quick-order' }"
            @click="navigate('quick-order')"
          >
            Ordine Rapido
          </button>
          <button
            type="button"
            class="ram-nav-btn"
            :class="{ active: activeView === 'orders' }"
            @click="navigate('orders')"
          >
            Ordini <span v-if="ordersCount" class="ram-pill">{{ ordersCount }}</span>
          </button>
          <button
            type="button"
            class="ram-cart-cta"
            :class="{ active: activeView === 'cart' }"
            @click="navigate('cart')"
          >
            <span>Carrello</span>
            <span class="ram-cart-badge">{{ itemCount }}</span>
            <strong class="ram-cart-total">&euro; {{ formatPrice(grandTotal) }}</strong>
          </button>
        </nav>
      </div>
    </header>

    <!-- Main Layout -->
    <div class="ram-shell">
      <!-- Category & Brand Sidebar (visible on catalog view) -->
      <aside v-if="activeView === 'catalog'" class="ram-sidebar" :class="{ collapsed: sidebarCollapsed }">
        <div class="ram-sidebar-head">
          <span>Categorie &amp; Filtri</span>
          <button
            type="button"
            class="ram-icon-btn"
            :title="sidebarCollapsed ? 'Espandi filtri' : 'Comprimi filtri'"
            @click="sidebarCollapsed = !sidebarCollapsed"
          >
            {{ sidebarCollapsed ? '&raquo;' : '&laquo;' }}
          </button>
        </div>

        <template v-if="!sidebarCollapsed">
          <div class="ram-side-group">
            <p class="ram-side-label">CATEGORIE RICAMBI</p>
            <button
              v-for="cat in categories"
              :key="cat.name"
              type="button"
              class="ram-cat-btn"
              :class="{ active: selectedCategory === cat.name }"
              @click="selectCategory(cat.name)"
            >
              <span>{{ cat.name }}</span>
              <span class="ram-cat-count">{{ cat.count }}</span>
            </button>
          </div>

          <div class="ram-side-group">
            <p class="ram-side-label">PREFERITI</p>
            <button
              type="button"
              class="ram-cat-btn"
              :class="{ active: onlyWishlist }"
              @click="toggleOnlyWishlist"
            >
              <span>&#9733; Solo Preferiti</span>
              <span class="ram-cat-count">{{ wishlistCount }}</span>
            </button>
          </div>

          <div class="ram-side-group">
            <p class="ram-side-label">MARCHI TRATTATI</p>
            <div class="ram-brand-grid">
              <button
                v-for="brand in brands"
                :key="brand.name"
                type="button"
                class="ram-brand-tile"
                :class="{ active: selectedBrand === brand.name }"
                :title="`Filtra per ${brand.name}`"
                @click="selectBrand(brand.name)"
              >
                <img :src="brand.logo" :alt="brand.name" />
                <span>{{ brand.name }}</span>
              </button>
            </div>
          </div>

          <div class="ram-promo-box">
            <span class="ram-promo-tag">PROMO B2B</span>
            <p>Usa <code>OFFICINA15</code> nel carrello per il <strong>15% di sconto</strong> officine, oppure <code>RAM10</code> (-10%).</p>
            <small>Spedizione Express gratuita oltre &euro; 150,00.</small>
          </div>
        </template>
      </aside>

      <!-- Active View -->
      <main class="ram-main">
        <ProductsList v-if="activeView === 'catalog'" />
        <ProductsOrder v-else-if="activeView === 'quick-order'" />
        <ShoppingCart v-else-if="activeView === 'cart'" />

        <!-- Orders History View -->
        <section v-else-if="activeView === 'orders'" class="ram-panel">
          <div class="ram-section-header">
            <div>
              <p class="ram-eyebrow">ARCHIVIO ORDINI LOCALE</p>
              <h1>Storico Ordini</h1>
            </div>
            <button type="button" class="ram-btn ram-btn-primary" @click="navigate('catalog')">
              Torna al Catalogo
            </button>
          </div>

          <div v-if="orders.length === 0" class="ram-empty">
            <div class="ram-empty-icon">&#128230;</div>
            <h3>Nessun ordine effettuato</h3>
            <p>Gli ordini completati dal carrello vengono registrati qui con riepilogo IVA e codici SKU.</p>
            <button type="button" class="ram-btn ram-btn-primary" @click="navigate('catalog')">
              Esplora il Catalogo
            </button>
          </div>

          <div v-else class="ram-orders-list">
            <article v-for="order in orders" :key="order.id" class="ram-order-card">
              <div class="ram-order-head">
                <div>
                  <span class="ram-sku">{{ order.id }}</span>
                  <strong>{{ order.customer.company || order.customer.fullName }}</strong>
                  <small class="ram-muted"> &middot; {{ formatDate(order.createdAt) }}</small>
                </div>
                <div class="ram-order-total">
                  <span>Totale IVA incl.</span>
                  <strong>&euro; {{ formatPrice(order.total) }}</strong>
                </div>
              </div>
              <div class="ram-order-items">
                <span v-for="item in order.items" :key="item.id" class="ram-order-chip">
                  {{ item.quantity }}&times; {{ item.name }} (<code>{{ item.sku }}</code>)
                </span>
              </div>
            </article>
          </div>
        </section>
      </main>
    </div>

    <!-- Product Quick-View & Order Receipt Modal -->
    <PopUp />

    <!-- Global Toast -->
    <div class="ram-toast" :class="{ visible: toastVisible }" role="status" aria-live="polite">
      {{ toastMessage }}
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import ProductsList from './components/ProductsList.vue'
import ProductsOrder from './components/ProductsOrder.vue'
import ShoppingCart from './components/ShoppingCart.vue'
import PopUp from './components/PopUp.vue'

export default {
  name: 'App',
  components: {
    ProductsList,
    ProductsOrder,
    ShoppingCart,
    PopUp
  },
  data() {
    return {
      sidebarCollapsed: false
    }
  },
  computed: {
    ...mapState(['activeView', 'toastMessage', 'toastVisible']),
    ...mapState('catalog', ['brands', 'selectedCategory', 'selectedBrand', 'searchQuery', 'onlyWishlist']),
    ...mapState('cart', ['orders']),
    ...mapGetters('catalog', ['categories', 'wishlistCount']),
    ...mapGetters('cart', ['itemCount', 'grandTotal']),
    ordersCount() {
      return this.orders.length
    }
  },
  methods: {
    navigate(view) {
      this.$store.commit('SET_ACTIVE_VIEW', view)
    },
    onSearch(value) {
      this.$store.commit('catalog/SET_SEARCH_QUERY', value)
      if (this.activeView !== 'catalog' && this.activeView !== 'quick-order') {
        this.$store.commit('SET_ACTIVE_VIEW', 'catalog')
      }
    },
    selectCategory(cat) {
      this.$store.commit('catalog/SET_CATEGORY', cat)
    },
    selectBrand(brand) {
      this.$store.commit('catalog/SET_BRAND', brand)
    },
    toggleOnlyWishlist() {
      this.$store.commit('catalog/TOGGLE_ONLY_WISHLIST')
    },
    formatPrice(val) {
      return Number(val || 0).toFixed(2).replace('.', ',')
    },
    formatDate(iso) {
      try {
        return new Date(iso).toLocaleString('it-IT', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      } catch (e) {
        return iso
      }
    }
  }
}
</script>
