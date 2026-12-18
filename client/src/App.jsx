import { useCallback, useEffect, useState } from 'react'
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

const API_BASE_URL = import.meta.env.VITE_API_URL || ''

async function requestApi(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  })

  let data
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    throw new Error(data?.message || `Request failed (${response.status})`)
  }

  return data
}

function useOrganisationServices(organisationId) {
  const [serviceResult, setServiceResult] = useState({
    organisationId: '',
    services: [],
    error: '',
  })

  useEffect(() => {
    if (!organisationId) {
      return undefined
    }

    const controller = new AbortController()
    requestApi(`/api/services/${organisationId}`, {
      signal: controller.signal,
    })
      .then((serviceList) => {
        setServiceResult({
          organisationId,
          services: serviceList,
          error: '',
        })
      })
      .catch((requestError) => {
        if (!controller.signal.aborted) {
          setServiceResult({
            organisationId,
            services: [],
            error: requestError.message,
          })
        }
      })

    return () => controller.abort()
  }, [organisationId])

  const hasResult = serviceResult.organisationId === organisationId
  return {
    serviceList: hasResult ? serviceResult.services : [],
    loading: Boolean(organisationId) && !hasResult,
    error: hasResult ? serviceResult.error : '',
  }
}

function Header({ activeView, onNavigate }) {
  return (
    <header className="site-header">
      <a
        className="brand"
        href="#home"
        aria-label="QueueLess home"
        onClick={() => onNavigate('home')}
      >
        <span className="brand-mark" aria-hidden="true">
          Q
        </span>
        <span>QueueLess</span>
      </a>

      <nav className="main-navigation" aria-label="Main navigation">
        <a
          className={`navigation-link${activeView === 'home' ? ' navigation-link-active' : ''}`}
          href="#home"
          aria-current={activeView === 'home' ? 'page' : undefined}
          onClick={() => onNavigate('home')}
        >
          Home
        </a>
        <a
          className={`navigation-link${activeView === 'customer' ? ' navigation-link-active' : ''}`}
          href="#portal-area"
          aria-current={activeView === 'customer' ? 'page' : undefined}
          onClick={() => onNavigate('customer')}
        >
          Track Token
        </a>
        <a
          className={`navigation-link navigation-link-staff${activeView === 'staff' ? ' navigation-link-active' : ''}`}
          href="#portal-area"
          aria-current={activeView === 'staff' ? 'page' : undefined}
          onClick={() => onNavigate('staff')}
        >
          Staff Dashboard
        </a>
      </nav>
    </header>
  )
}

function Hero({ onOpenCustomer }) {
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
          <a
            className="button button-secondary"
            href="#portal-area"
            onClick={onOpenCustomer}
          >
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

function ServiceCategories({ onOpenCustomer }) {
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
            <a
              className="service-card-link"
              href="#portal-area"
              onClick={onOpenCustomer}
            >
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

function CustomerPortal({
  organisations,
  organisationsLoading,
  organisationsError,
}) {
  const [customerName, setCustomerName] = useState('')
  const [organisationId, setOrganisationId] = useState('')
  const [serviceId, setServiceId] = useState('')
  const [creatingToken, setCreatingToken] = useState(false)
  const [createError, setCreateError] = useState('')
  const [createdToken, setCreatedToken] = useState(null)
  const [trackingId, setTrackingId] = useState('')
  const [tracking, setTracking] = useState(false)
  const [trackingError, setTrackingError] = useState('')
  const [trackingResult, setTrackingResult] = useState(null)
  const {
    serviceList,
    loading: servicesLoading,
    error: servicesError,
  } = useOrganisationServices(organisationId)

  async function trackToken(tokenId) {
    const idToTrack = tokenId.trim()
    if (!idToTrack) {
      setTrackingError('Enter your token ID to check its position.')
      setTrackingResult(null)
      return
    }

    setTracking(true)
    setTrackingError('')
    setTrackingResult(null)
    try {
      const position = await requestApi(
        `/api/tokens/${encodeURIComponent(idToTrack)}/position`,
      )
      setTrackingResult(position)
    } catch (error) {
      setTrackingError(error.message)
    } finally {
      setTracking(false)
    }
  }

  async function handleCreateToken(event) {
    event.preventDefault()
    setCreateError('')
    setCreatedToken(null)
    setTrackingResult(null)

    if (!customerName.trim() || !organisationId || !serviceId) {
      setCreateError('Enter your name and choose an organisation and service.')
      return
    }

    setCreatingToken(true)
    try {
      const token = await requestApi('/api/tokens', {
        method: 'POST',
        body: JSON.stringify({
          customerName: customerName.trim(),
          organisation: organisationId,
          service: serviceId,
        }),
      })
      setCreatedToken(token)
      setTrackingId(token._id || '')
      if (token._id) {
        await trackToken(token._id)
      }
    } catch (error) {
      setCreateError(error.message)
    } finally {
      setCreatingToken(false)
    }
  }

  return (
    <section className="portal-section" aria-labelledby="customer-title">
      <div className="portal-heading">
        <p className="eyebrow">Customer portal</p>
        <h2 id="customer-title">Join a queue, on your time.</h2>
        <p>Choose where you are going and we’ll save your place in line.</p>
      </div>

      <div className="portal-grid">
        <form className="portal-card" onSubmit={handleCreateToken}>
          <h3>Get a token</h3>
          <p className="portal-card-description">
            Tell us a little about your visit to join the right queue.
          </p>

          <label className="form-field">
            <span>Your name</span>
            <input
              autoComplete="name"
              maxLength={80}
              onChange={(event) => setCustomerName(event.target.value)}
              placeholder="Enter your name"
              required
              value={customerName}
            />
          </label>

          <label className="form-field">
            <span>Organisation</span>
            <select
              onChange={(event) => {
                setOrganisationId(event.target.value)
                setServiceId('')
              }}
              required
              value={organisationId}
            >
              <option value="">
                {organisationsLoading ? 'Loading organisations…' : 'Choose an organisation'}
              </option>
              {organisations.map((organisation) => (
                <option key={organisation._id} value={organisation._id}>
                  {organisation.name}
                </option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span>Service</span>
            <select
              disabled={!organisationId || servicesLoading}
              onChange={(event) => setServiceId(event.target.value)}
              required
              value={serviceId}
            >
              <option value="">
                {servicesLoading ? 'Loading services…' : 'Choose a service'}
              </option>
              {serviceList.map((service) => (
                <option key={service._id} value={service._id}>
                  {service.name}
                </option>
              ))}
            </select>
          </label>

          {organisationsError && (
            <p className="form-error" role="alert">
              {organisationsError}
            </p>
          )}
          {servicesError && (
            <p className="form-error" role="alert">
              {servicesError}
            </p>
          )}
          {createError && (
            <p className="form-error" role="alert">
              {createError}
            </p>
          )}

          <button
            className="portal-button"
            disabled={
              creatingToken ||
              organisationsLoading ||
              servicesLoading ||
              !organisationId ||
              !serviceId
            }
            type="submit"
          >
            {creatingToken ? 'Joining queue…' : 'Get my token'}
          </button>
        </form>

        <div className="portal-card tracking-card">
          <h3>Track your place</h3>
          <p className="portal-card-description">
            Enter your token ID to see the latest queue position.
          </p>
          <form
            className="tracking-form"
            onSubmit={(event) => {
              event.preventDefault()
              trackToken(trackingId)
            }}
          >
            <label className="form-field">
              <span>Token ID</span>
              <input
                autoComplete="off"
                onChange={(event) => setTrackingId(event.target.value)}
                placeholder="Paste your token ID"
                required
                value={trackingId}
              />
            </label>
            <button className="portal-button button-outline" disabled={tracking}>
              {tracking ? 'Checking…' : 'Track token'}
            </button>
          </form>

          {createdToken && (
            <div className="token-confirmation" role="status">
              <span>Your token</span>
              <strong>{createdToken.tokenNumber}</strong>
              <span>Status: {createdToken.status}</span>
              <small>Keep this token ID to check your place later.</small>
              <code>{createdToken._id}</code>
            </div>
          )}

          {trackingError && (
            <p className="form-error" role="alert">
              {trackingError}
            </p>
          )}

          {trackingResult && (
            <div className="position-result" aria-live="polite">
              <div className="position-token">
                <span>Your token</span>
                <strong>{trackingResult.tokenNumber}</strong>
                <span className="status-pill">{trackingResult.status}</span>
              </div>
              <dl className="position-details">
                <div>
                  <dt>Now serving</dt>
                  <dd>{trackingResult.currentToken || 'Not serving anyone'}</dd>
                </div>
                <div>
                  <dt>People ahead</dt>
                  <dd>{trackingResult.peopleAhead}</dd>
                </div>
                <div>
                  <dt>Estimated wait</dt>
                  <dd>{trackingResult.estimatedWaitMinutes} min</dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function QueueList({ title, tokens, emptyMessage, action, actionLabel, busy }) {
  return (
    <section className="queue-column" aria-label={title}>
      <div className="queue-column-heading">
        <h3>{title}</h3>
        <span className="queue-count">{tokens.length}</span>
      </div>
      {tokens.length === 0 ? (
        <p className="queue-empty">{emptyMessage}</p>
      ) : (
        <ul className="queue-list">
          {tokens.map((token) => (
            <li className="queue-item" key={token._id}>
              <div>
                <strong>{token.tokenNumber}</strong>
                <span>{token.customerName}</span>
              </div>
              {action && (
                <div className="queue-actions">
                  <button
                    className="queue-action queue-action-complete"
                    disabled={busy}
                    onClick={() => action(token._id, 'complete')}
                    type="button"
                  >
                    Complete
                  </button>
                  <button
                    className="queue-action queue-action-skip"
                    disabled={busy}
                    onClick={() => action(token._id, 'skip')}
                    type="button"
                  >
                    Skip
                  </button>
                </div>
              )}
              {actionLabel && <span className="status-pill">{actionLabel}</span>}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function StaffDashboard({
  organisations,
  organisationsLoading,
  organisationsError,
}) {
  const [organisationId, setOrganisationId] = useState('')
  const [serviceId, setServiceId] = useState('')
  const [queueResult, setQueueResult] = useState({
    serviceId: '',
    tokens: [],
    error: '',
  })
  const [actionError, setActionError] = useState('')
  const [actionBusy, setActionBusy] = useState(false)
  const {
    serviceList,
    loading: servicesLoading,
    error: servicesError,
  } = useOrganisationServices(organisationId)

  const refreshQueue = useCallback(async () => {
    if (!serviceId) {
      return
    }

    try {
      const tokens = await requestApi(`/api/tokens/${serviceId}`)
      setQueueResult({ serviceId, tokens, error: '' })
    } catch (error) {
      setQueueResult({ serviceId, tokens: [], error: error.message })
    }
  }, [serviceId])

  useEffect(() => {
    if (!serviceId) return undefined

    const controller = new AbortController()
    requestApi(`/api/tokens/${serviceId}`, { signal: controller.signal })
      .then((tokens) => {
        setQueueResult({ serviceId, tokens, error: '' })
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setQueueResult({ serviceId, tokens: [], error: error.message })
        }
      })

    return () => controller.abort()
  }, [serviceId])

  async function callNext() {
    if (!serviceId) return

    setActionBusy(true)
    setActionError('')
    try {
      await requestApi(`/api/tokens/next/${serviceId}`, { method: 'POST' })
      await refreshQueue()
    } catch (error) {
      setActionError(error.message)
    } finally {
      setActionBusy(false)
    }
  }

  async function updateToken(tokenId, action) {
    setActionBusy(true)
    setActionError('')
    try {
      await requestApi(`/api/tokens/${tokenId}/${action}`, { method: 'PATCH' })
      await refreshQueue()
    } catch (error) {
      setActionError(error.message)
    } finally {
      setActionBusy(false)
    }
  }

  const hasQueueResult = queueResult.serviceId === serviceId
  const queue = hasQueueResult ? queueResult.tokens : []
  const queueLoading = Boolean(serviceId) && !hasQueueResult
  const queueError = hasQueueResult ? queueResult.error : ''
  const servingTokens = queue.filter((token) => token.status === 'Serving')
  const waitingTokens = queue.filter((token) => token.status === 'Waiting')

  return (
    <section className="portal-section staff-section" aria-labelledby="staff-title">
      <div className="portal-heading">
        <p className="eyebrow">Staff dashboard</p>
        <h2 id="staff-title">Keep the queue moving.</h2>
        <p>Choose an organisation and service to manage its active queue.</p>
      </div>

      <p className="staff-notice" role="note">
        Staff controls are not protected by authentication yet.
      </p>

      <div className="staff-controls portal-card">
        <label className="form-field">
          <span>Organisation</span>
          <select
            onChange={(event) => {
              setOrganisationId(event.target.value)
              setServiceId('')
            }}
            value={organisationId}
          >
            <option value="">
              {organisationsLoading ? 'Loading organisations…' : 'Choose an organisation'}
            </option>
            {organisations.map((organisation) => (
              <option key={organisation._id} value={organisation._id}>
                {organisation.name}
              </option>
            ))}
          </select>
        </label>
        <label className="form-field">
          <span>Service</span>
          <select
            disabled={!organisationId || servicesLoading}
            onChange={(event) => setServiceId(event.target.value)}
            value={serviceId}
          >
            <option value="">
              {servicesLoading ? 'Loading services…' : 'Choose a service'}
            </option>
            {serviceList.map((service) => (
              <option key={service._id} value={service._id}>
                {service.name}
              </option>
            ))}
          </select>
        </label>
        <button
          className="portal-button call-next-button"
          disabled={
            !serviceId ||
            queueLoading ||
            actionBusy ||
            waitingTokens.length === 0 ||
            servingTokens.length > 0
          }
          onClick={callNext}
          type="button"
        >
          {actionBusy ? 'Updating queue…' : 'Call next'}
        </button>
      </div>

      {organisationsError && (
        <p className="form-error" role="alert">
          {organisationsError}
        </p>
      )}
      {servicesError && (
        <p className="form-error" role="alert">
          {servicesError}
        </p>
      )}
      {queueError && (
        <p className="form-error" role="alert">
          {queueError}
        </p>
      )}
      {actionError && (
        <p className="form-error" role="alert">
          {actionError}
        </p>
      )}
      {queueLoading && (
        <p className="loading-message" role="status">
          Loading queue…
        </p>
      )}

      <div className="queue-board">
        <QueueList
          action={(tokenId, action) => updateToken(tokenId, action)}
          busy={actionBusy}
          emptyMessage="No token is being served right now."
          title="Now serving"
          tokens={servingTokens}
        />
        <QueueList
          actionLabel="Waiting"
          busy={actionBusy}
          emptyMessage="There are no waiting tokens."
          title="Waiting"
          tokens={waitingTokens}
        />
      </div>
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
  const [activeView, setActiveView] = useState('home')
  const [organisations, setOrganisations] = useState([])
  const [organisationsLoading, setOrganisationsLoading] = useState(true)
  const [organisationsError, setOrganisationsError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    requestApi('/api/organisations', { signal: controller.signal })
      .then(setOrganisations)
      .catch((error) => {
        if (!controller.signal.aborted) {
          setOrganisationsError(error.message)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setOrganisationsLoading(false)
        }
      })

    return () => controller.abort()
  }, [])

  function navigateTo(view) {
    setActiveView(view)
  }

  function openCustomerPortal() {
    setActiveView('customer')
  }

  return (
    <div className="page-shell">
      <Header activeView={activeView} onNavigate={navigateTo} />
      <main>
        <Hero onOpenCustomer={openCustomerPortal} />
        <ServiceCategories onOpenCustomer={openCustomerPortal} />
        <div className="portal-area" id="portal-area">
          {activeView === 'customer' && (
            <CustomerPortal
              organisations={organisations}
              organisationsError={organisationsError}
              organisationsLoading={organisationsLoading}
            />
          )}
          {activeView === 'staff' && (
            <StaffDashboard
              organisations={organisations}
              organisationsError={organisationsError}
              organisationsLoading={organisationsLoading}
            />
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App
