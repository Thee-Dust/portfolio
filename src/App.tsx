import './App.css'
import { portfolio } from './data/portfolio'

function App() {
  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <main id="main-content" className="site__main">
        <section className="foundation" aria-labelledby="foundation-title">
          <div className="container">
            <p className="eyebrow">Portfolio foundation</p>
            <h1 id="foundation-title">{portfolio.identity.name}</h1>
            <p className="foundation__role">{portfolio.identity.role}</p>
            <p className="foundation__status">
              The design system is ready. Page sections will be added in the
              next milestones.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
