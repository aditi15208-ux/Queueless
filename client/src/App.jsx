import './App.css'

const services = [
  {
    number: '01',
    name: 'College',
    description: 'Make campus services easier to navigate.',
  },
  {
    number: '02',
    name: 'Clinics',
    description: 'Spend less time waiting for your appointment.',
  },
  {
    number: '03',
    name: 'Banks',
    description: 'Plan your visit and keep your day moving.',
  },
  {
    number: '04',
    name: 'Salons',
    description: 'Arrive at the right time for your appointment.',
  },
]

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="QueueLess home">
        <span className="brand-mark" aria-hidden="true">
          Q
        </span>
        <span>QueueLess</span>
      </a>

      <nav className="main-navigation" aria-label="Main navigation">
        <a className="navigation-link navigation-link-active" href="#home">
          Home
        </a>
        <a className="navigation-link" href="#track-token">
          Track Token
        </a>
        <a className="navigation-link navigation-link-staff" href="#staff-login">
          Staff Login
        </a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">A better way to wait</p>
        <h1 id="hero-title">
          Your time is
          <br />
          <span>worth more</span> than a queue.
        </h1>
        <p className="hero-description">
          Join a queue from wherever you are. QueueLess keeps you in the loop
          and helps you arrive when it is your turn.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#services">
            Explore services
            <span aria-hidden="true">→</span>
          </a>
          <a className="button button-secondary" href="#track-token">
            Track a token
          </a>
        </div>
      </div>

      <div className="hero-note" aria-label="QueueLess service promise">
        <span className="hero-note-indicator" aria-hidden="true" />
        <p>
          Less waiting.
          <br />
          More living.
        </p>
      </div>
    </section>
  )
}

function ServiceCategories() {
  return (
    <section
      className="services-section"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">One simple platform</p>
          <h2 id="services-title">Where will you go today?</h2>
        </div>
        <p className="section-description">
          Choose a service and make your next visit a little easier.
        </p>
      </div>

      <ul className="service-grid">
        {services.map((service) => (
          <li className="service-card" key={service.name}>
            <a className="service-card-link" href="#track-token">
              <span className="service-number" aria-hidden="true">
                {service.number}
              </span>
              <span className="service-card-content">
                <span className="service-name">{service.name}</span>
                <span className="service-description">
                  {service.description}
                </span>
              </span>
              <span className="service-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand footer-brand" href="#home" aria-label="QueueLess home">
        <span className="brand-mark" aria-hidden="true">
          Q
        </span>
        <span>QueueLess</span>
      </a>
      <p>Make time for what matters.</p>
      <a className="footer-link" href="#home">
        Back to top <span aria-hidden="true">↑</span>
      </a>
    </footer>
  )
}

function App() {
  return (
    <div className="page-shell">
      <Header />
      <main>
        <Hero />
        <ServiceCategories />
      </main>
      <Footer />
    </div>
  )
}

export default App
