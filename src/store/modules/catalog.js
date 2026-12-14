import batteriaImg from '../../assets/batteria.jpg'
import lubrificanteImg from '../../assets/lubrificante.jpg'
import ivecoLogo from '../../assets/iveco.png'
import jeepLogo from '../../assets/Jeep.png'
import lanciaLogo from '../../assets/Lancia.png'
import peugeotLogo from '../../assets/peugeot.png'
import toyotaLogo from '../../assets/toyota.png'

const WISHLIST_STORAGE_KEY = 'ram_ricambi_wishlist_v2'

function loadWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch (e) {
    return []
  }
}

const PRODUCTS_SEED = [
  {
    id: 'RAM-BAT-001',
    sku: 'BAT-AGM-70AH',
    name: 'Batteria Start&Stop AGM 70Ah 760A',
    category: 'Batterie',
    brand: 'Jeep',
    price: 149.9,
    originalPrice: 179.0,
    stock: 24,
    rating: 4.9,
    reviews: 128,
    badge: 'BEST SELLER',
    image: batteriaImg,
    compatibility: ['Jeep Renegade', 'Jeep Compass', 'Fiat 500X', 'Alfa Romeo Giulia'],
    specs: {
      Tensione: '12V',
      Capacita: '70 Ah',
      Spunto: '760 A (EN)',
      Tecnologia: 'AGM Start&Stop',
      Garanzia: '24 Mesi'
    },
    description:
      'Batteria ad alte prestazioni AGM progettata per veicoli moderni con recupero energia in frenata e sistema Start&Stop intensivo.'
  },
  {
    id: 'RAM-BAT-002',
    sku: 'BAT-EFB-60AH',
    name: 'Batteria EFB Heavy Duty 60Ah 560A',
    category: 'Batterie',
    brand: 'Lancia',
    price: 98.5,
    originalPrice: 118.0,
    stock: 38,
    rating: 4.7,
    reviews: 84,
    badge: 'PROMO -17%',
    image: batteriaImg,
    compatibility: ['Lancia Ypsilon', 'Fiat Panda', 'Fiat Tipo', 'Alfa Romeo MiTo'],
    specs: {
      Tensione: '12V',
      Capacita: '60 Ah',
      Spunto: '560 A (EN)',
      Tecnologia: 'EFB Enhanced Flooded',
      Garanzia: '24 Mesi'
    },
    description:
      'Resistenza ai cicli urbani doppia rispetto alle batterie tradizionali, ideale per utilitarie e flotte cittadine.'
  },
  {
    id: 'RAM-BAT-003',
    sku: 'BAT-HD-100AH',
    name: 'Batteria Veicoli Commerciali 100Ah 850A',
    category: 'Batterie',
    brand: 'Iveco',
    price: 168.0,
    originalPrice: 195.0,
    stock: 14,
    rating: 4.8,
    reviews: 61,
    badge: 'PRO FLEET',
    image: batteriaImg,
    compatibility: ['Iveco Daily 35C', 'Iveco Daily 35S', 'Fiat Ducato 2.3 JTD'],
    specs: {
      Tensione: '12V',
      Capacita: '100 Ah',
      Spunto: '850 A (EN)',
      Tecnologia: 'Piombo-Calcio Anti-Vibrazione',
      Garanzia: '24 Mesi'
    },
    description:
      'Struttura rinforzata anti-vibrazione e spunto a freddo elevato per furgoni e mezzi commerciali da lavoro.'
  },
  {
    id: 'RAM-LUB-001',
    sku: 'OIL-5W30-C3-5L',
    name: 'Olio Motore 100% Sintetico 5W-30 ACEA C3 (5L)',
    category: 'Lubrificanti',
    brand: 'Peugeot',
    price: 54.9,
    originalPrice: 68.0,
    stock: 72,
    rating: 4.9,
    reviews: 215,
    badge: 'LOW SAPS',
    image: lubrificanteImg,
    compatibility: ['Peugeot 208 / 3008', 'Citroen C3', 'Fiat / Alfa / Lancia Multijet', 'VW TDI'],
    specs: {
      Viscosita: 'SAE 5W-30',
      Specifiche: 'ACEA C3 · API SP',
      Formato: 'Tanica 5 Litri',
      CompatibilitaDPF: 'Si (FAP / DPF)',
      Intervallo: 'Fino a 30.000 km'
    },
    description:
      'Formulazione Low-SAPS studiata per proteggere i filtri antiparticolato DPF/FAP e ridurre gli attriti alle alte temperature.'
  },
  {
    id: 'RAM-LUB-002',
    sku: 'OIL-0W20-HYB-4L',
    name: 'Olio Sintetico Hybrid Ultra-Low 0W-20 (4L)',
    category: 'Lubrificanti',
    brand: 'Toyota',
    price: 62.0,
    originalPrice: 74.0,
    stock: 41,
    rating: 4.9,
    reviews: 97,
    badge: 'HYBRID SPEC',
    image: lubrificanteImg,
    compatibility: ['Toyota Yaris Hybrid', 'Toyota Corolla', 'Toyota C-HR', 'Toyota RAV4'],
    specs: {
      Viscosita: 'SAE 0W-20',
      Specifiche: 'ILSAC GF-6A · API SP',
      Formato: 'Tanica 4 Litri',
      RisparmioCarburante: 'Fuel Economy +3.2%',
      Origine: 'Full Synthetic PAO'
    },
    description:
      'Lubrificazione istantanea negli avvii ripetuti dei motori ibridi con protezione anti-usura per catena di distribuzione.'
  },
  {
    id: 'RAM-LUB-003',
    sku: 'OIL-5W40-TD-5L',
    name: 'Olio Sintetico Turbo Diesel 5W-40 (5L)',
    category: 'Lubrificanti',
    brand: 'Iveco',
    price: 48.5,
    originalPrice: 59.0,
    stock: 56,
    rating: 4.6,
    reviews: 73,
    badge: 'OFFERTA',
    image: lubrificanteImg,
    compatibility: ['Iveco Daily', 'Fiat Ducato', 'Renault Master', 'Ford Transit'],
    specs: {
      Viscosita: 'SAE 5W-40',
      Specifiche: 'ACEA A3/B4 · MB 229.5',
      Formato: 'Tanica 5 Litri',
      ProtezioneTurbo: 'Alta Stabilita Termica',
      Uso: 'Diesel & Benzina Turbo'
    },
    description:
      'Olio ad elevata detergenza per motori turbo diesel sottoposti a carichi gravosi e lunghe percorrenze autostradali.'
  },
  {
    id: 'RAM-BRK-001',
    sku: 'LPR-PAD-05P1842',
    name: 'Kit Pastiglie Freno Anteriori LPR Samko Ceramic',
    category: 'LPR Samko Freni',
    brand: 'Lancia',
    price: 44.0,
    originalPrice: 56.0,
    stock: 33,
    rating: 4.8,
    reviews: 66,
    badge: 'ECE R90',
    image: batteriaImg,
    compatibility: ['Lancia Delta', 'Alfa Romeo Giulietta', 'Fiat Bravo', 'Fiat Tipo'],
    specs: {
      Posizione: 'Asse Anteriore',
      Mescola: 'Low-Dust Ceramic',
      Omologazione: 'ECE R90',
      SensoreUsura: 'Incluso',
      Produttore: 'LPR / Samko Italy'
    },
    description:
      'Frenata progressiva, silenziosa e priva di vibrazioni con piastrina anti-fischio integrata e bassissima emissione polveri.'
  },
  {
    id: 'RAM-BRK-002',
    sku: 'LPR-DSC-A1044V',
    name: 'Coppia Dischi Freno Autoventilati 305mm Coated',
    category: 'LPR Samko Freni',
    brand: 'Jeep',
    price: 92.0,
    originalPrice: 112.0,
    stock: 19,
    rating: 4.9,
    reviews: 52,
    badge: 'HIGH CARBON',
    image: batteriaImg,
    compatibility: ['Jeep Compass', 'Jeep Renegade', 'Fiat 500X'],
    specs: {
      Diametro: '305 mm',
      Tipo: 'Autoventilato High-Carbon',
      Trattamento: 'Verniciatura Anti-Corrosione',
      Confezione: '2 Dischi (Asse Completo)',
      Omologazione: 'ECE R90'
    },
    description:
      'Dischi ad alto tenore di carbonio con trattamento anticorrosione integrale per dissipazione termica superiore.'
  },
  {
    id: 'RAM-TAG-001',
    sku: 'KIT-SRV-PEU-15HDI',
    name: 'Kit Tagliando Completo 4 Filtri + Olio 5W-30',
    category: 'Kit Tagliando',
    brand: 'Peugeot',
    price: 109.0,
    originalPrice: 136.0,
    stock: 28,
    rating: 4.9,
    reviews: 141,
    badge: 'RISPARMIA 20%',
    image: lubrificanteImg,
    compatibility: ['Peugeot 208 1.5 BlueHDi', 'Peugeot 2008', 'Peugeot 308', 'Peugeot 3008'],
    specs: {
      Contenuto: 'Olio 5L + Filtri Olio, Aria, Gasolio, Abitacolo',
      FiltroAbitacolo: 'Carboni Attivi',
      Qualita: 'Primo Impianto OEM',
      Garanzia: 'Conforme Direttiva Monti',
      Spedizione: '24/48h Express'
    },
    description:
      'Tutto il necessario per il tagliando completo in un unico pacchetto certificato equivalente al primo impianto.'
  },
  {
    id: 'RAM-TAG-002',
    sku: 'KIT-SRV-TOY-HYB',
    name: 'Kit Tagliando Ibrido Filtri OEM + 0W-20 (4L)',
    category: 'Kit Tagliando',
    brand: 'Toyota',
    price: 96.5,
    originalPrice: 115.0,
    stock: 22,
    rating: 4.8,
    reviews: 88,
    badge: 'OEM SPEC',
    image: lubrificanteImg,
    compatibility: ['Toyota Yaris 1.5 Hybrid', 'Toyota C-HR 1.8 Hybrid', 'Toyota Corolla'],
    specs: {
      Contenuto: 'Olio 0W-20 4L + Filtro Olio + Filtro Aria + Abitacolo',
      Qualita: 'Specifiche Casa Madre',
      Intervallo: '15.000 km / 1 Anno',
      Spedizione: '24/48h Express'
    },
    description:
      'Kit manutenzione dedicato alle motorizzazioni Full Hybrid Toyota per mantenere consumi ed efficienza al top.'
  },
  {
    id: 'RAM-ADD-001',
    sku: 'EST-DPF-CLN-500',
    name: 'EST Additivo Pulitore FAP / DPF & Iniettori Diesel',
    category: 'Additivi & Fluidi',
    brand: 'Iveco',
    price: 24.9,
    originalPrice: 31.0,
    stock: 94,
    rating: 4.7,
    reviews: 112,
    badge: 'TOP OFFICINA',
    image: lubrificanteImg,
    compatibility: ['Tutti i Motori Diesel Euro 5 / Euro 6', 'Iveco', 'Fiat', 'Peugeot', 'Ford'],
    specs: {
      Formato: 'Flacone 500 ml',
      Trattamento: 'Fino a 70 Litri Gasolio',
      Azione: 'Abbassa temperatura rigenerazione DPF',
      Frequenza: 'Ogni 5.000 km'
    },
    description:
      'Additivo professionale EST che favorisce la rigenerazione del filtro antiparticolato anche nei percorsi urbani brevi.'
  },
  {
    id: 'RAM-ADD-002',
    sku: 'EST-DOT4-LV-1L',
    name: 'Fluido Freni Sintetico DOT 4 LV Class 6 (1L)',
    category: 'Additivi & Fluidi',
    brand: 'Peugeot',
    price: 16.5,
    originalPrice: 21.0,
    stock: 110,
    rating: 4.8,
    reviews: 47,
    badge: 'ABS / ESP',
    image: lubrificanteImg,
    compatibility: ['Impianti ABS / ESP / ADAS', 'Peugeot', 'Toyota', 'Jeep', 'Lancia'],
    specs: {
      Specifiche: 'FMVSS 116 DOT 4 · ISO 4925 Class 6',
      PuntoEbollizioneSecco: '268 °C',
      PuntoEbollizioneUmido: '172 °C',
      Formato: '1 Litro'
    },
    description:
      'Fluido freni a bassa viscosità progettato per garantire la massima rapidità di intervento di ABS, ESP e frenata automatica.'
  }
]

const BRANDS = [
  { name: 'Jeep', logo: jeepLogo },
  { name: 'Lancia', logo: lanciaLogo },
  { name: 'Iveco', logo: ivecoLogo },
  { name: 'Peugeot', logo: peugeotLogo },
  { name: 'Toyota', logo: toyotaLogo }
]

export default {
  namespaced: true,
  state: () => ({
    products: PRODUCTS_SEED,
    brands: BRANDS,
    selectedCategory: 'Tutte',
    selectedBrand: 'Tutti',
    searchQuery: '',
    sortBy: 'featured', // 'featured' | 'price-asc' | 'price-desc' | 'rating'
    onlyWishlist: false,
    wishlist: loadWishlist()
  }),
  getters: {
    categories(state) {
      const counts = state.products.reduce((acc, p) => {
        acc[p.category] = (acc[p.category] || 0) + 1
        return acc
      }, {})
      return [
        { name: 'Tutte', count: state.products.length },
        ...Object.keys(counts).map((name) => ({ name, count: counts[name] }))
      ]
    },
    filteredProducts(state) {
      let list = [...state.products]

      if (state.selectedCategory !== 'Tutte') {
        list = list.filter((p) => p.category === state.selectedCategory)
      }
      if (state.selectedBrand !== 'Tutti') {
        list = list.filter((p) => p.brand === state.selectedBrand)
      }
      if (state.onlyWishlist) {
        list = list.filter((p) => state.wishlist.includes(p.id))
      }
      if (state.searchQuery.trim()) {
        const q = state.searchQuery.trim().toLowerCase()
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.sku.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.compatibility.some((c) => c.toLowerCase().includes(q))
        )
      }

      if (state.sortBy === 'price-asc') {
        list.sort((a, b) => a.price - b.price)
      } else if (state.sortBy === 'price-desc') {
        list.sort((a, b) => b.price - a.price)
      } else if (state.sortBy === 'rating') {
        list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
      }
      return list
    },
    isWishlisted: (state) => (productId) => state.wishlist.includes(productId),
    wishlistCount: (state) => state.wishlist.length
  },
  mutations: {
    SET_CATEGORY(state, category) {
      state.selectedCategory = category
    },
    SET_BRAND(state, brand) {
      state.selectedBrand = state.selectedBrand === brand ? 'Tutti' : brand
    },
    SET_SEARCH_QUERY(state, query) {
      state.searchQuery = query
    },
    SET_SORT_BY(state, sortBy) {
      state.sortBy = sortBy
    },
    TOGGLE_ONLY_WISHLIST(state) {
      state.onlyWishlist = !state.onlyWishlist
    },
    RESET_FILTERS(state) {
      state.selectedCategory = 'Tutte'
      state.selectedBrand = 'Tutti'
      state.searchQuery = ''
      state.onlyWishlist = false
      state.sortBy = 'featured'
    },
    TOGGLE_WISHLIST(state, productId) {
      const idx = state.wishlist.indexOf(productId)
      if (idx >= 0) {
        state.wishlist.splice(idx, 1)
      } else {
        state.wishlist.push(productId)
      }
      try {
        localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(state.wishlist))
      } catch (e) {
        // Ignore storage quota errors
      }
    }
  }
}
