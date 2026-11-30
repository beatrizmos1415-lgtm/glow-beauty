export default function Hero() {
  function exploreProducts() {
    document.getElementById('catalogo')?.scrollIntoView({
      behavior: 'smooth'
    })
  }

  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <span className="eyebrow">
          A TUA BELEZA, A TUA IDENTIDADE
        </span>

        <h1>
          Realça a tua beleza.
          <br />
          <span>À tua maneira.</span>
        </h1>

        <p>
          Descobre produtos de maquilhagem que combinam
          contigo. A tua próxima escolha favorita começa aqui.
        </p>

        <button
          className="primary-button"
          onClick={exploreProducts}
        >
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