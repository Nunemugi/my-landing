import { useState } from 'react'
import content from '../content.js'

const naverMapHosts = new Set([
  'map.naver.com',
  'naver.me',
  'place.naver.com',
  'm.place.naver.com',
])

function isNaverMapLink(value) {
  try {
    const url = new URL(value.trim())
    return url.protocol === 'https:' && naverMapHosts.has(url.hostname)
  } catch {
    return false
  }
}

function RestaurantChecker() {
  const [link, setLink] = useState('')
  const [error, setError] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const copy = content.restaurantChecker

  function handleSubmit(event) {
    event.preventDefault()

    if (!isNaverMapLink(link)) {
      setError(true)
      setShowResult(false)
      return
    }

    setError(false)
    setShowResult(true)
  }

  return (
    <section className="restaurant-checker-section section-pad" id={copy.id}>
      <div className="page-width">
        <div className="checker-intro">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2>{copy.title}</h2>
          <p className="section-description">{copy.description}</p>
        </div>

        <div className="checker-panel">
          <form className="checker-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="restaurant-link">{copy.inputLabel}</label>
            <div className="checker-form-row">
              <input
                id="restaurant-link"
                type="url"
                inputMode="url"
                placeholder={copy.placeholder}
                value={link}
                onChange={(event) => {
                  setLink(event.target.value)
                  setError(false)
                  setShowResult(false)
                }}
                aria-invalid={error}
                aria-describedby={error ? 'restaurant-link-error' : undefined}
              />
              <button className="button button-primary checker-submit" type="submit">
                {copy.action}
              </button>
            </div>
            {error && (
              <p className="checker-error" id="restaurant-link-error" role="alert">
                {copy.error}
              </p>
            )}
          </form>

          {showResult && (
            <div className="checker-result" aria-live="polite">
              <div className="checker-result-overview">
                <div className="checker-map-placeholder" role="img" aria-label={copy.mapLabel}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <span>{copy.mapPlaceholder}</span>
                </div>
                <div className="checker-result-summary">
                  <div className="checker-result-heading">
                    <div>
                      <p className="eyebrow">{copy.resultEyebrow}</p>
                      <h3>{copy.resultTitle}</h3>
                    </div>
                    <div className="overall-score">
                      <strong>{copy.overallScore}</strong>
                      <span>{copy.scoreUnit}</span>
                    </div>
                  </div>
                  <p className="checker-notice">{copy.notice}</p>
                </div>
              </div>
              <div className="checker-criteria">
                {copy.criteria.map((criterion) => (
                  <article className="checker-criterion" key={criterion.number}>
                    <div className="checker-criterion-heading">
                      <h4>{criterion.title}</h4>
                      <strong>{criterion.score}<span>{copy.scoreUnit}</span></strong>
                    </div>
                    <div className="score-track" aria-hidden="true">
                      <span style={{ width: `${criterion.score}%` }} />
                    </div>
                    <p>{criterion.comment}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default RestaurantChecker
