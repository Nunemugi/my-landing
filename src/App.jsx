import content from './content.js'
import RestaurantChecker from './components/RestaurantChecker.jsx'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function HeroPreview({ visual }) {
  return (
    <div className="preview-wrap" aria-label={visual.label}>
      <div className="preview-glow" aria-hidden="true" />
      <div className="preview-card">
        <div className="preview-topline">
          <span className="preview-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>{visual.label}</span>
          <span className="preview-dot" aria-hidden="true" />
        </div>

        <div className="place-heading">
          <div className="place-avatar" aria-hidden="true">{visual.monogram}</div>
          <div>
            <h2>{visual.place}</h2>
            <p>{visual.category}</p>
          </div>
          <span className="place-star" aria-hidden="true">★</span>
        </div>

        <div className="preview-stats">
          <div className="preview-stat">
            <strong><span>★</span> {visual.rating}</strong>
            <span>{visual.ratingCaption}</span>
          </div>
          <div className="preview-stat">
            <strong>{visual.reviewCount}</strong>
            <span>{visual.reviewCaption}</span>
          </div>
        </div>

        <div className="signal-box">
          <div className="signal-heading">
            <span className="signal-check" aria-hidden="true">✓</span>
            <span>{visual.notice}</span>
          </div>
          {visual.signals.map((signal) => (
            <div className="signal-row" key={signal.label}>
              <span>{signal.label}</span>
              <span className={`signal-value signal-${signal.kind}`}>
                {signal.value}
              </span>
            </div>
          ))}
        </div>

        <div className="timeline-preview">
          <div className="timeline-heading">
            <span>{visual.timelineLabel}</span>
            <span aria-hidden="true">↗</span>
          </div>
          <div className="mini-chart" aria-hidden="true">
            {visual.timeline.map((height, index) => (
              <span key={`${height}-${index}`} style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
      </div>
      <div className="floating-note" aria-hidden="true">
        <span className="floating-check">✓</span>
        <span>{visual.signals[0].value}</span>
      </div>
    </div>
  )
}

function App() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label={content.brand}>
            <span className="brand-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>{content.brand}</span>
          </a>
          <nav className="main-nav" aria-label={content.header.navLabel}>
            {content.header.links.map((link) => (
              <a href={link.href} key={link.href}>{link.label}</a>
            ))}
          </nav>
          <a className="header-action" href="#judgment">
            {content.header.action}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-inner page-width">
            <div className="hero-copy">
              <p className="hero-eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                {content.hero.eyebrow}
              </p>
              <h1>{content.hero.title}</h1>
              <p className="hero-description">{content.hero.description}</p>
              <a className="button button-primary" href="#waitlist">
                {content.hero.action}
                <span aria-hidden="true">→</span>
              </a>
              <div className="hero-footnote">
                <span className="footnote-line" aria-hidden="true" />
                <span>{content.footer.note}</span>
              </div>
            </div>
            <HeroPreview visual={content.hero.visual} />
          </div>
          <div className="hero-bottom" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </section>

        <section className="judgment-section section-pad" id={content.judgment.id}>
          <div className="page-width">
            <SectionHeading
              eyebrow={content.judgment.eyebrow}
              title={content.judgment.title}
              description={content.judgment.description}
              centered
            />
            <div className="judgment-grid">
              {content.judgment.cards.map((card) => (
                <article className="judgment-card" key={card.number}>
                  <div className="judgment-card-top">
                    <span className="card-number">{card.number}</span>
                    <span className="judgment-mark" aria-hidden="true">{card.mark}</span>
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="criteria-section section-pad" id={content.criteria.id}>
          <div className="page-width">
            <SectionHeading
              eyebrow={content.criteria.eyebrow}
              title={content.criteria.title}
              description={content.criteria.description}
              centered
            />
            <div className="criteria-grid">
              {content.criteria.cards.map((card) => (
                <article className="criteria-card" key={card.number}>
                  <span className="criteria-icon" aria-hidden="true">{card.icon}</span>
                  <span className="card-number">{card.number}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="steps-section section-pad" id={content.steps.id}>
          <div className="page-width steps-layout">
            <SectionHeading
              eyebrow={content.steps.eyebrow}
              title={content.steps.title}
            />
            <div className="steps-list">
              {content.steps.steps.map((step, index) => (
                <article className="step-item" key={step.number}>
                  <span className="step-number">{step.number}</span>
                  <div className="step-copy">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                  {index < content.steps.steps.length - 1 && (
                    <span className="step-connector" aria-hidden="true" />
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id={content.faq.id}>
          <div className="page-width">
            <SectionHeading
              eyebrow={content.faq.eyebrow}
              title={content.faq.title}
              centered
            />
            <div className="faq-list">
              {content.faq.items.map((item) => (
                <details className="faq-item" key={item.number}>
                  <summary>
                    <span className="faq-number">{item.number}</span>
                    <span className="faq-question">{item.question}</span>
                  </summary>
                  <p className="faq-answer">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="results-section section-pad" id={content.results.id}>
          <div className="page-width">
            <SectionHeading
              eyebrow={content.results.eyebrow}
              title={content.results.title}
              description={content.results.description}
              centered
            />
            <div className="results-grid">
              {content.results.cards.map((card) => (
                <article className={`result-card result-${card.visual}`} key={card.number}>
                  <div className="result-visual" aria-hidden="true">
                    {card.visual === 'rating' && (
                      <div className="rating-visual">
                        <span className="rating-stars">★★★★★</span>
                        <strong>{card.visualValue}</strong>
                        <span className="rating-bar"><i /></span>
                      </div>
                    )}
                    {card.visual === 'quote' && (
                      <div className="quote-visual">
                        <span>“</span>
                        <i />
                        <i />
                        <i />
                      </div>
                    )}
                    {card.visual === 'timeline' && (
                      <svg
                        className="result-timeline"
                        viewBox="0 0 140 68"
                        preserveAspectRatio="none"
                      >
                        <line className="timeline-axis" x1="0" y1="66.5" x2="140" y2="66.5" />
                        {card.timeline.map((height, index) => (
                          <rect
                            key={`${height}-${index}`}
                            className="timeline-bar"
                            x={index * 20 + 4}
                            y={65 - height * 0.58}
                            width="12"
                            height={height * 0.58}
                            rx="3"
                          />
                        ))}
                      </svg>
                    )}
                    {card.visual === 'words' && (
                      <div className="word-visual">
                        {card.visualLabels.map((label) => <span key={label}>{label}</span>)}
                      </div>
                    )}
                  </div>
                  <span className="card-number">{card.number}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta-section" id={content.finalCta.id}>
          <div className="cta-decoration cta-decoration-one" aria-hidden="true" />
          <div className="cta-decoration cta-decoration-two" aria-hidden="true" />
          <div className="final-cta-content">
            <span className="cta-spark" aria-hidden="true">✳</span>
            <h2>{content.finalCta.title}</h2>
            <p>{content.finalCta.description}</p>
            <a className="button button-light" href={content.finalCta.href}>
              {content.finalCta.action}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <RestaurantChecker />
        <Waitlist />
      </main>

      <footer className="site-footer">
        <div className="footer-inner page-width">
          <a className="brand footer-brand" href="#home">
            <span className="brand-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>{content.brand}</span>
          </a>
          <p>{content.footer.copyright}</p>
        </div>
      </footer>
    </>
  )
}

export default App
