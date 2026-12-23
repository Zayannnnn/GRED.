import Footer from '../index/components/Footer.jsx'
import '../../style.css'
import '../terms-of-service/terms-of-service.css'
import './provider-legal.css'

function PolicyBlock({ block }) {
  if (block.kind === 'subheading') return <h3>{block.text}</h3>
  if (block.kind === 'paragraph') return <p>{block.text}</p>

  const List = block.kind === 'ordered' ? 'ol' : 'ul'
  return <List>{block.items.map((item, index) => <li key={index}>{item}</li>)}</List>
}

export default function ProviderLegalPage({ title, highlight, policy, relatedHref, relatedLabel }) {
  return (
    <>
      <div className="policy-bg-wrapper" aria-hidden="true">
        <div className="policy-glow-blob blob-1" />
        <div className="policy-glow-blob blob-2" />
        <div className="policy-dots-grid" />
      </div>
      <header className="policy-header">
        <a className="policy-brand-link" href="/" aria-label="GRED home">
          <span className="policy-brand-text">GRED</span>
        </a>
        <a href="/" className="back-home-btn">Back to Home</a>
      </header>
      <main>
        <header className="policy-hero">
          <span className="policy-tag">Service Providers</span>
          <h1 className="policy-hero-title">{title} <span>{highlight}</span></h1>
          <a href={relatedHref}>{relatedLabel}</a>
        </header>
        <div className="policy-container provider-legal">
          <div className="policy-card">
            {policy.metadata.map(line => <p key={line}>{line}</p>)}
          </div>
          {policy.sections.map(section => (
            <section className="policy-card" key={section.heading}>
              <h2>{section.heading}</h2>
              {section.blocks.map((block, index) => <PolicyBlock key={index} block={block} />)}
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
