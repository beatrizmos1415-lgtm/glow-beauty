import { useState } from 'react'
import { formatPrice } from '../utils/formatPrice.js'

export default function AdminView({
  products,
  loading,
  onSaveProduct,
  onDeleteProduct
}) {
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    category: 'Rosto',
    price: '',
    stock: 0,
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
    stock: 0,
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
          stock:
  Number.isInteger(product.stock) && product.stock >= 0
    ? String(product.stock)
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

    const stock = Number(formData.stock)

if (
  String(formData.stock ?? '').trim() === '' ||
  !Number.isInteger(stock) ||
  stock < 0
) {
  setFormError('Introduz uma quantidade em stock válida.')
  return
}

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
  stock,
  currency: formData.currency,
  description: formData.description.trim() ||
    'Descrição não disponível.',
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
  <label htmlFor="product-stock">Quantidade em stock *</label>
  <input
    id="product-stock"
    name="stock"
    type="number"
    min="0"
    step="1"
    value={formData.stock ?? ''}
    onChange={handleFieldChange}
    required
    placeholder="0"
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
              <button
  type="submit"
  className="admin-primary-button"
  disabled={loading}
>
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

  <small>
    {formatPrice(product.price, product.currency)}
  </small>

  <small>
    Stock: {
      Number.isInteger(product.stock)
        ? `${product.stock} unidades`
        : 'Não indicado'
    }
  </small>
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