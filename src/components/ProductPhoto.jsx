import { useState } from 'react'

export default function ProductPhoto({ product }) {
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