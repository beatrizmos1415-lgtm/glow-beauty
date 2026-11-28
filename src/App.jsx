import { useEffect, useState } from 'react'
import './App.css'
import './admin.css'

const API_URL = 'https://makeup-api.herokuapp.com/api/v1/products.json'
const STORAGE_KEY = 'glow-beauty-products'

// Recupera os produtos guardados no navegador, se existirem.
function readStoredProducts() {
  try {
    const storedProducts = localStorage.getItem(STORAGE_KEY)

    if (storedProducts === null) return null

    const parsedProducts = JSON.parse(storedProducts)
    return Array.isArray(parsedProducts) ? parsedProducts : null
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

const categories = ['Todos', 'Rosto', 'Olhos', 'Lábios']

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
    price: Number(item.price),
    currency: item.currency || 'USD',
    description,
    images: imageCandidates,
    productLink: item.product_link || ''
  }
}

// Formata o preço utilizando a moeda indicada no registo.
function formatPrice(price, currency) {
  if (!Number.isFinite(price) || price <= 0) {
    return 'Preço indisponível'
  }

  try {
    return new Intl.NumberFormat('pt-PT', {
      style: 'currency',
      currency: currency || 'USD'
    }).format(price)
  } catch {
    return `${price.toFixed(2)} ${currency || ''}`
  }
}

// Apresenta a primeira imagem disponível do produto.
function ProductPhoto({ product }) {
  const [sourceIndex, setSourceIndex] = useState(0)

  const sources = product.images || []
  const currentSource = sources[sourceIndex]

  if (!currentSource) {
    return (
      <div className="product-photo-placeholder">
        <span>Imagem não disponível</span>
      </div>
    )
  }

  return (
    <img
      src={currentSource}
      alt={product.name}
      loading="lazy"
      onError={() => {
        setSourceIndex((current) => current + 1)
      }}
    />
  )
}

// Cabeçalho e navegação entre as duas vistas da aplicação.
function Header({ favoriteCount, activeView, onNavigate }) {
  return (
    <header className="site-header">
      <a
        href="#inicio"
        className="logo"
        onClick={(event) => {
          event.preventDefault()
          onNavigate('store', 'inicio')
        }}
      >
        GLOW<span>BEAUTY</span>
        <small>BEAUTY IS YOURS</small>
      </a>

      <nav className="main-nav">
        <button
          type="button"
          className={`nav-item ${activeView === 'store' ? 'active' : ''}`}
          onClick={() => onNavigate('store', 'inicio')}
        >
          Início
        </button>

        <button
          type="button"
          className="nav-item"
          onClick={() => onNavigate('store', 'catalogo')}
        >
          Produtos
        </button>

        <button
          type="button"
          className="nav-item"
          onClick={() => onNavigate('store', 'sobre')}
        >
          Sobre nós
        </button>

        <button
          type="button"
          className={`nav-item ${activeView === 'admin' ? 'active' : ''}`}
          onClick={() => onNavigate('admin')}
        >
          Gestão de produtos
        </button>
      </nav>

      <div className="header-favorites">
        ♡ <span>{favoriteCount}</span>
      </div>
    </header>
  )
}

// Banner principal da loja.
function Hero() {
  function exploreProducts() {
    document.getElementById('catalogo')?.scrollIntoView({
      behavior: 'smooth'
    })
  }

  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <span className="eyebrow">A TUA BELEZA, A TUA IDENTIDADE</span>

        <h1>
          Realça a tua beleza.
          <br />
          <span>À tua maneira.</span>
        </h1>

        <p>
          Descobre produtos de maquilhagem que combinam
          contigo. A tua próxima escolha favorita começa aqui.
        </p>

        <button className="primary-button" onClick={exploreProducts}>
          Descobrir coleção →
        </button>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1000"
          alt="Produtos de maquilhagem"
        />
        <div className="hero-image-label">
          <span>GLOW BEAUTY</span>
          <small>Feel beautiful. Be yourself.</small>
        </div>
      </div>
    </section>
  )
}

// Filtros de categorias do catálogo.
function CategoryFilters({ selectedCategory, onSelectCategory }) {
  return (
    <div className="category-filters">
      {categories.map((category) => (
        <button
          key={category}
          className={
            selectedCategory === category ? 'category active' : 'category'
          }
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

// Cartão individual de produto.
function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  isExpanded,
  onToggleDetails
}) {
  return (
    <article className="product-card">
      <div className="product-image">
        <ProductPhoto product={product} />

        <button
          className="favorite-button"
          onClick={() => onToggleFavorite(product.id)}
          aria-label="Adicionar ou remover dos favoritos"
        >
          {isFavorite ? '♥' : '♡'}
        </button>

        <span className="product-category">{product.category}</span>
      </div>

      <div className="product-info">
        <span className="product-brand">{product.brand}</span>
        <h3>{product.name}</h3>

        <div className="product-bottom">
          <strong>{formatPrice(product.price, product.currency)}</strong>

          <button
            className="details-button"
            onClick={onToggleDetails}
          >
            {isExpanded ? 'Fechar' : 'Ver detalhes'}
          </button>
        </div>

        {isExpanded && (
          <div className="product-description">
            <p>{product.description}</p>

            {product.productLink && (
              <a
                href={product.productLink}
                target="_blank"
                rel="noreferrer"
              >
                Consultar produto na loja original →
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

// Segunda vista: formulário controlado e lista de registos para CRUD.
function AdminView({ products, loading, onSaveProduct, onDeleteProduct }) {
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    category: 'Rosto',
    price: '',
    currency: 'EUR',
    description: '',
    imageUrl: ''
  })

  const [editingProductId, setEditingProductId] = useState(null)
  const [formError, setFormError] = useState('')
  const [listSearch, setListSearch] = useState('')

  function handleFieldChange(event) {
    const { name, value } = event.target

    setFormData((current) => ({
      ...current,
      [name]: value
    }))
  }

  function resetForm() {
    setFormData({
      name: '',
      brand: '',
      category: 'Rosto',
      price: '',
      currency: 'EUR',
      description: '',
      imageUrl: ''
    })
    setEditingProductId(null)
    setFormError('')
  }

  function handleEdit(product) {
    setFormData({
      name: product.name || '',
      brand: product.brand || '',
      category: ['Rosto', 'Olhos', 'Lábios'].includes(product.category)
        ? product.category
        : 'Rosto',
      price:
        Number.isFinite(product.price) && product.price > 0
          ? String(product.price)
          : '',
      currency: product.currency || 'EUR',
      description: product.description || '',
      imageUrl: product.images?.[0] || ''
    })

    setEditingProductId(product.id)
    setFormError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleSubmit(event) {
    event.preventDefault()
    setFormError('')

    const name = formData.name.trim()
    const brand = formData.brand.trim()
    const price = Number(formData.price)

    if (!name || !brand || !formData.category) {
      setFormError('Preenche o nome, a marca e a categoria do produto.')
      return
    }

    if (
      formData.price.trim() === '' ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      setFormError('Introduz um preço válido superior a zero.')
      return
    }

    let imageUrl = ''

    if (formData.imageUrl.trim()) {
      try {
        const parsedUrl = new URL(formData.imageUrl.trim())

        if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
          throw new Error('Endereço inválido')
        }

        imageUrl = parsedUrl.href
      } catch {
        setFormError('O endereço da imagem deve ser um URL HTTP ou HTTPS válido.')
        return
      }
    }

    const product = {
      id: editingProductId ?? `manual-${Date.now()}`,
      name,
      brand,
      category: formData.category,
      price,
      currency: formData.currency,
      description: formData.description.trim() || 'Descrição não disponível.',
      images: imageUrl ? [imageUrl] : [],
      productLink: ''
    }

    onSaveProduct(product, editingProductId)
    resetForm()
  }

  const visibleProducts = products.filter((product) => {
    const term = listSearch.trim().toLowerCase()

    return (
      product.name.toLowerCase().includes(term) ||
      product.brand.toLowerCase().includes(term)
    )
  })

  return (
    <section className="admin-page">
      <div className="admin-heading">
        <span className="eyebrow">GLOW BEAUTY</span>
        <h1>Gestão de produtos</h1>
        <p>Cria, consulta, edita e remove produtos do catálogo.</p>
      </div>

      <div className="admin-layout">
        <section className="admin-panel">
          <h2>{editingProductId ? 'Editar produto' : 'Adicionar produto'}</h2>
          <p className="admin-panel-description">
            Preenche os campos para registar um produto no catálogo.
          </p>

          <form className="admin-form" onSubmit={handleSubmit}>
            <label htmlFor="product-name">Nome do produto *</label>
            <input
              id="product-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleFieldChange}
              required
              maxLength={100}
              placeholder="Ex.: Batom hidratante"
            />

            <label htmlFor="product-brand">Marca *</label>
            <input
              id="product-brand"
              name="brand"
              type="text"
              value={formData.brand}
              onChange={handleFieldChange}
              required
              maxLength={60}
              placeholder="Ex.: Maybelline"
            />

            <label htmlFor="product-category">Categoria *</label>
            <select
              id="product-category"
              name="category"
              value={formData.category}
              onChange={handleFieldChange}
              required
            >
              <option value="Rosto">Rosto</option>
              <option value="Olhos">Olhos</option>
              <option value="Lábios">Lábios</option>
            </select>

            <div className="admin-form-row">
              <div>
                <label htmlFor="product-price">Preço *</label>
                <input
                  id="product-price"
                  name="price"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={formData.price}
                  onChange={handleFieldChange}
                  required
                  placeholder="0,00"
                />
              </div>

              <div>
                <label htmlFor="product-currency">Moeda</label>
                <select
                  id="product-currency"
                  name="currency"
                  value={formData.currency}
                  onChange={handleFieldChange}
                >
                  <option value="EUR">EUR (€)</option>
                  <option value="USD">USD ($)</option>
                </select>
              </div>
            </div>

            <label htmlFor="product-description">Descrição</label>
            <textarea
              id="product-description"
              name="description"
              value={formData.description}
              onChange={handleFieldChange}
              rows="4"
              maxLength={500}
              placeholder="Descrição do produto"
            />

            <label htmlFor="product-image">Imagem (URL, opcional)</label>
            <input
              id="product-image"
              name="imageUrl"
              type="url"
              value={formData.imageUrl}
              onChange={handleFieldChange}
              placeholder="https://..."
            />

            {formError && (
              <p className="admin-form-error" role="alert">
                {formError}
              </p>
            )}

            <div className="admin-form-actions">
              <button type="submit" className="admin-primary-button">
                {editingProductId ? 'Guardar alterações' : 'Adicionar produto'}
              </button>

              {editingProductId && (
                <button
                  type="button"
                  className="admin-secondary-button"
                  onClick={resetForm}
                >
                  Cancelar edição
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="admin-panel">
          <div className="admin-list-heading">
            <div>
              <h2>Produtos registados</h2>
              <p className="admin-panel-description">
                {products.length} produtos no estado atual da aplicação.
              </p>
            </div>
          </div>

          <input
            className="admin-search"
            type="search"
            value={listSearch}
            onChange={(event) => setListSearch(event.target.value)}
            placeholder="Pesquisar por nome ou marca..."
            aria-label="Pesquisar produtos na gestão"
          />

          <div className="admin-product-list">
            {loading && products.length === 0 ? (
              <p className="admin-empty">A carregar produtos...</p>
            ) : visibleProducts.length === 0 ? (
              <p className="admin-empty">Não existem produtos para apresentar.</p>
            ) : (
              visibleProducts.map((product) => (
                <article className="admin-product-row" key={product.id}>
                  <div className="admin-product-data">
                    <strong>{product.name}</strong>
                    <span>
                      {product.brand} · {product.category}
                    </span>
                    <small>{formatPrice(product.price, product.currency)}</small>
                  </div>

                  <div className="admin-row-actions">
                    <button
                      type="button"
                      className="admin-secondary-button"
                      onClick={() => handleEdit(product)}
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      className="admin-delete-button"
                      onClick={() => onDeleteProduct(product.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </section>
  )
}

// Componente principal da aplicação.
function App() {
  const [storedProducts] = useState(() => readStoredProducts())
  const [products, setProducts] = useState(storedProducts ?? [])
  const [loading, setLoading] = useState(storedProducts === null)
  const [error, setError] = useState('')

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [favorites, setFavorites] = useState([])
  const [expandedProduct, setExpandedProduct] = useState(null)

  const [activeView, setActiveView] = useState('store')
  const [pendingSection, setPendingSection] = useState('')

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
      setPendingSection('')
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
    if (loading || error) return

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
    } catch (storageError) {
      console.error('Não foi possível guardar os produtos no navegador.', storageError)
    }
  }, [products, loading, error])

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
            ) : error ? (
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
