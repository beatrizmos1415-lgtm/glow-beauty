export default function Header({ favoriteCount, activeView, onNavigate }) {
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