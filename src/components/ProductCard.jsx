import ProductPhoto from './ProductPhoto.jsx'
import { formatPrice } from '../utils/formatPrice.js'

export default function ProductCard({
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

        <span className="product-category">
          {product.category}
        </span>
      </div>

      <div className="product-info">
        <span className="product-brand">{product.brand}</span>
        <h3>{product.name}</h3>

        <div className="product-bottom">
          <strong>
            {formatPrice(product.price, product.currency)}
          </strong>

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