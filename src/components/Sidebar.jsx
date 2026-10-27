import { NavLink } from 'react-router'

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span aria-hidden="true">🎨</span>
        <h2>ArtScope</h2>
      </div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `sidebar-link ${isActive ? 'active' : ''}`
          }
        >
          <span aria-hidden="true">📊</span>
          Dashboard
        </NavLink>

        <NavLink
          to="/#artworks"
          className="sidebar-link"
        >
          <span aria-hidden="true">🖼️</span>
          Artworks
        </NavLink>

        <NavLink
          to="/#about"
          className="sidebar-link"
        >
          <span aria-hidden="true">ℹ️</span>
          About
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <p>Explore art through data.</p>
        <small>CodePath Web102 · Project 6</small>
      </div>
    </aside>
  )
}

export default Sidebar
