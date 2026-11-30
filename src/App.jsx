import { useEffect, useState } from 'react'
import './App.css'
import './admin.css'
import Hero from './components/Hero.jsx'
import Header from './components/Header.jsx'
import CategoryFilters from './components/CategoryFilters.jsx'
import ProductCard from './components/ProductCard.jsx'
import AdminView from './components/AdminView.jsx'

const API_URL = 'https://makeup-api.herokuapp.com/api/v1/products.json'
const STORAGE_KEY = 'glow-beauty-products'

// Recupera os produtos guardados no navegador, se existirem.
function readStoredProducts() {
  try {
    const storedProducts = localStorage.getItem(STORAGE_KEY)

    if (storedProducts === null) return null

    const parsedProducts = JSON.parse(storedProducts)

    if (!Array.isArray(parsedProducts)) return null

    return parsedProducts.map((product) => ({
      ...product,
      stock:
        Number.isInteger(product.stock) && product.stock >= 0
          ? product.stock
          : Number.isFinite(product.price) && product.price > 0
            ? null
            : 0
    }))
  } catch {
    return null
  }
}

const API_PRODUCT_TYPES = [
  'blush',
  'foundation',
  'lipstick',
  'mascara',
  'eyeshadow'
]

const categoryMap = {
  blush: 'Rosto',
  bronzer: 'Rosto',
  foundation: 'Rosto',
  concealer: 'Rosto',
  highlighter: 'Rosto',
  mascara: 'Olhos',
  eyeshadow: 'Olhos',
  eyeliner: 'Olhos',
  eyebrow: 'Olhos',
  lipstick: 'Lábios'
}

// Converte os dados recebidos da API para o formato da aplicação.
function normalizeProduct(item, index) {
  const type = (item.product_type || item.category || '').toLowerCase()

  const imageCandidates = [
    item.api_featured_image?.startsWith('//')
      ? `https:${item.api_featured_image}`
      : item.api_featured_image,
    item.image_link?.startsWith('//')
      ? `https:${item.image_link}`
      : item.image_link
  ].filter((url, position, array) =>
    Boolean(url) && array.indexOf(url) === position
  )

  const description = (item.description || 'Descrição não disponível.')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  return {
    id: item.id ?? `api-${index}`,
    name: item.name || 'Produto sem nome',
    brand: item.brand || 'Marca não indicada',
    category: categoryMap[type] || 'Outros',
    price: item.price === null ||
  item.price === undefined ||
  String(item.price).trim() === ''
    ? null
    : Number(String(item.price).replace(',', '.')),
    currency: String(item.currency || 'USD').trim().toUpperCase(),
    description,
    images: imageCandidates,
    productLink: item.product_link || ''
  }
}

// Componente principal da aplicação.
function App() {
  const [storedProducts] = useState(() => readStoredProducts())
  const [products, setProducts] = useState(storedProducts ?? [])
  const [loading, setLoading] = useState(storedProducts === null)
  const [error, setError] = useState('')
  const [hasLocalChanges, setHasLocalChanges] = useState(false)

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [favorites, setFavorites] = useState([])
  const [expandedProduct, setExpandedProduct] = useState(null)

  const [activeView, setActiveView] = useState('store')

  const [pendingSection, setPendingSection] = useState(null)
  // Faz a navegação entre a loja e a gestão de produtos.
  function navigateTo(view, section = '') {
    setActiveView(view)
    setPendingSection(section)

    if (view === 'admin') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  useEffect(() => {
  if (activeView === 'store' && pendingSection) {
    document.getElementById(pendingSection)?.scrollIntoView({
      behavior: 'smooth'
    })
  }
}, [activeView, pendingSection])

  // Integração com a API externa: só é necessária quando ainda não há dados guardados.
  useEffect(() => {
    if (storedProducts !== null) return

    let isActive = true

    async function loadProducts() {
      setLoading(true)
      setError('')

      try {
        const responses = await Promise.all(
          API_PRODUCT_TYPES.map((type) =>
            fetch(`${API_URL}?product_type=${type}`)
          )
        )

        const failedResponse = responses.find(
          (response) => !response.ok
        )

        if (failedResponse) {
          throw new Error(`Erro HTTP ${failedResponse.status}`)
        }

        const productLists = await Promise.all(
          responses.map((response) => response.json())
        )

        const apiProducts = productLists
          .flat()
          .map((item, index) => normalizeProduct(item, index))

        if (apiProducts.length === 0) {
          throw new Error('A API não devolveu produtos.')
        }

        if (isActive) {
          setProducts(apiProducts)
        }
      } catch (err) {
        if (isActive) {
          setError(
            'Não foi possível carregar os produtos. Verifica a ligação à internet. ' +
            err.message
          )
        }
      } finally {
        if (isActive) {
          setLoading(false)
        }
      }
    }

    loadProducts()

    return () => {
      isActive = false
    }
  }, [storedProducts])

  // Guarda o catálogo no navegador sempre que os produtos são alterados.
useEffect(() => {
  if (loading || (error && !hasLocalChanges)) return

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
  } catch (storageError) {
    console.error(
      'Não foi possível guardar os produtos no navegador.',
      storageError
    )
  }
}, [products, loading, error, hasLocalChanges])

// Pesquisa e filtragem do catálogo.
const filteredProducts = products.filter((product) => {
  const matchesSearch =
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase())

  const matchesCategory =
    selectedCategory === 'Todos' ||
    product.category === selectedCategory

  return matchesSearch && matchesCategory
})

  // Cria um produto novo ou atualiza um produto existente no estado.
 function saveProduct(product, editingProductId) {
  setHasLocalChanges(true)

  setProducts((currentProducts) => {
    if (editingProductId !== null) {
      return currentProducts.map((currentProduct) =>
        currentProduct.id === editingProductId
          ? product
          : currentProduct
      )
    }

    return [product, ...currentProducts]
  })
}

  // Remove um produto do estado da aplicação.
  function deleteProduct(productId) {
    const confirmed = window.confirm(
      'Tens a certeza de que pretendes eliminar este produto?'
    )

    if (!confirmed) return
    setHasLocalChanges(true)

    setProducts((currentProducts) =>
      currentProducts.filter((product) => product.id !== productId)
    )

    setFavorites((currentFavorites) =>
      currentFavorites.filter((id) => id !== productId)
    )

    if (expandedProduct === productId) {
      setExpandedProduct(null)
    }
  }

  // Adiciona ou remove um produto dos favoritos.
  function toggleFavorite(productId) {
    setFavorites((currentFavorites) =>
      currentFavorites.includes(productId)
        ? currentFavorites.filter((id) => id !== productId)
        : [...currentFavorites, productId]
    )
  }

  return (
    <div className="app">
      <div className="announcement">
        ✦ BEM-VINDA À GLOW BEAUTY — DESCOBRE A TUA BELEZA ✦
      </div>

      <Header
        favoriteCount={favorites.length}
        activeView={activeView}
        onNavigate={navigateTo}
      />

      {activeView === 'store' ? (
        <main>
          <Hero />

          <section className="catalog-section" id="catalogo">
            <div className="section-heading">
              <span className="eyebrow">A NOSSA SELEÇÃO</span>
              <h2>Os teus novos favoritos</h2>
              <p>Descobre produtos de maquilhagem de várias marcas.</p>
            </div>

            <div className="catalog-tools">
              <input
                type="search"
                placeholder="Pesquisar maquilhagem..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />

              <CategoryFilters
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </div>

            {loading ? (
              <div className="empty-state">
                <h3>A carregar produtos...</h3>
                <p>Estamos a consultar o catálogo de maquilhagem.</p>
              </div>
              ) : error && products.length === 0 ? (
              <div className="empty-state">
                <h3>Não foi possível carregar os produtos.</h3>
                <p>{error}</p>
                <button
                  className="primary-button"
                  onClick={() => window.location.reload()}
                >
                  Tentar novamente
                </button>
              </div>
            ) : filteredProducts.length > 0 ? (
              <>
                <div className="results-count">
                  {filteredProducts.length} produtos encontrados
                </div>

                <div className="product-grid">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isFavorite={favorites.includes(product.id)}
                      onToggleFavorite={toggleFavorite}
                      isExpanded={expandedProduct === product.id}
                      onToggleDetails={() =>
                        setExpandedProduct(
                          expandedProduct === product.id
                            ? null
                            : product.id
                        )
                      }
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="empty-state">
                <h3>Não encontrámos produtos.</h3>
                <p>Experimenta outra pesquisa ou categoria.</p>
              </div>
            )}
          </section>

          <section className="about-section" id="sobre">
            <span className="eyebrow">GLOW BEAUTY</span>
            <h2>A beleza começa em ti.</h2>
            <p>
              Acreditamos que a maquilhagem é uma forma de expressão.
              Descobre, experimenta e encontra o teu próprio brilho.
            </p>
          </section>
        </main>
      ) : (
        <main>
          <AdminView
            products={products}
            loading={loading}
            onSaveProduct={saveProduct}
            onDeleteProduct={deleteProduct}
          />
        </main>
      )}

      <footer className="site-footer">
        <strong>GLOW BEAUTY</strong>
        <p>BEAUTY IS YOURS © 2026</p>
      </footer>
    </div>
  )
}

export default App
