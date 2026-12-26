import React from 'react';

function ProviderApp() {
  return (
    <>


  {/* Floating Glow Background Blobs */}
  <div className="provider-bg-wrapper">
    <div className="provider-glow-blob blob-1" aria-hidden="true"></div>
    <div className="provider-glow-blob blob-2" aria-hidden="true"></div>
    <div className="provider-dots-grid" aria-hidden="true"></div>
  </div>

  {/* Page Header Nav */}
  <header className="provider-header">
    <a className="provider-brand-link" href="/" aria-label="GRED home">
      <span className="provider-brand-text">GRED</span>
    </a>
    <a href="/" className="back-home-btn">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign: "middle"}}>
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
      </svg>
      Back to Home
    </a>
  </header>

  {/* Split Grid Container */}
  <main className="provider-main-container">

    {/* LEFT SIDE: Text and Trust Indicators */}
    <section className="provider-left-hero" aria-label="GRED partner advantages">
      <span className="provider-tag">Become a Service Partner</span>
      <h1 className="provider-hero-title">Become a <span>Service Partner</span></h1>
      <p className="provider-hero-desc">
        Join GRED’s trusted provider network and connect your company with customers across Kerala. Access endless local demand, organize bookings seamlessly, and scale your service revenue.
      </p>

      <h2 className="provider-download-heading">Download the Provider app now</h2>
      <div className="hero-app-badges provider-app-badges" aria-label="Download the GRED Provider app">
        <button type="button" className="app-badge app-store" disabled>
          <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.22.67-2.94 1.52-.63.73-1.18 1.87-1.03 2.97 1.12.09 2.27-.56 2.98-1.43Z"/>
          </svg>
          <div className="badge-text">
            <span>Coming Soon</span>
            <strong>App Store</strong>
          </div>
        </button>
        <a href="https://play.google.com/store/apps/details?id=com.gredapp.provider" target="_blank" rel="noopener noreferrer" className="app-badge google-play" aria-label="Get it on Google Play">
          <svg viewBox="0 0 512 512" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/>
          </svg>
          <div className="badge-text">
            <span>GET IT ON</span>
            <strong>Google Play</strong>
          </div>
        </a>
      </div>

      {/* Trust Badges List */}
      <div className="provider-trust-grid">
        <div className="provider-trust-card">
          <div className="provider-trust-icon" aria-hidden="true">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
            </svg>
          </div>
          <div className="provider-trust-text">
            <h3 className="provider-trust-heading">100% Pre-Verified Jobs</h3>
            <p className="provider-trust-desc">All user requests are pre-screened with confirmed addresses and details before dispatch.</p>
          </div>
        </div>

        <div className="provider-trust-card">
          <div className="provider-trust-icon" aria-hidden="true">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <div className="provider-trust-text">
            <h3 className="provider-trust-heading">Direct & Secure Payouts</h3>
            <p className="provider-trust-desc">Receive direct payments from clients after completing services for them</p>
          </div>
        </div>

        <div className="provider-trust-card">
          <div className="provider-trust-icon" aria-hidden="true">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <div className="provider-trust-text">
            <h3 className="provider-trust-heading">Flexible Operational Hours</h3>
            <p className="provider-trust-desc">You hold the wheel. Choose exactly when your crews are active and take jobs on your schedule.</p>
          </div>
        </div>
      </div>

      {/* Vector SVG Service Partner Illustration */}
      <svg className="provider-illustration" viewBox="0 0 500 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="illamber" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#FFB200" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
          <linearGradient id="illgray" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>
        </defs>
        {/* Isometric Base Grid */}
        <path d="M50 250 L250 150 L450 250 L250 350 Z" fill="rgba(247,166,0,0.04)" stroke="rgba(247,166,0,0.15)" strokeWidth="2" />
        <path d="M100 225 L250 150 L400 225" stroke="rgba(247,166,0,0.1)" strokeWidth="1" />
        <path d="M100 275 L250 350 L400 275" stroke="rgba(247,166,0,0.1)" strokeWidth="1" />

        {/* Smart Hub Nodes */}
        <circle cx="250" cy="150" r="10" fill="url(#illamber)" />
        <circle cx="250" cy="150" r="22" stroke="#FFB200" strokeWidth="2" opacity="0.4" strokeDasharray="4 4" />
        <circle cx="250" cy="350" r="8" fill="url(#illamber)" />
        <circle cx="50" cy="250" r="6" fill="#ea580c" />
        <circle cx="450" cy="250" r="6" fill="#ea580c" />

        {/* Routing Vectors (Active path lines) */}
        <path d="M50 250 L250 150 M450 250 L250 150 M250 350 L250 150" stroke="url(#illamber)" strokeWidth="3" strokeLinecap="round" />

        {/* Floating Isometric Application Dashboard */}
        <g transform="translate(140, 170)">
          {/* Glass Card Behind */}
          <path d="M10 50 L110 0 L210 50 L110 100 Z" fill="rgba(255,255,255,0.82)" stroke="rgba(255,255,255,0.9)" strokeWidth="2" />
          <path d="M10 55 L110 5 L210 55 L110 105 Z" fill="rgba(247,166,0,0.06)" />

          {/* Micro UI details */}
          <path d="M40 45 L110 10 M110 10 L180 45" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
          <path d="M50 65 L110 35 M110 35 L170 65" stroke="url(#illamber)" strokeWidth="4" strokeLinecap="round" />

          {/* Floating Smart Service Tokens */}
          <circle cx="110" cy="10" r="12" fill="#10b981" />
          <path d="M105 10 L108 13 L115 6" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          {/* Animated Scooter Spark */}
          <circle cx="80" cy="40" r="5" fill="#FFB200" />
          <circle cx="140" cy="50" r="5" fill="#ea580c" />
        </g>
      </svg>
    </section>

  </main>

  {/* Footer */}
  <footer className="provider-footer">
    <p>&copy; 2026 GRED. All rights reserved. Made in Kerala for a smarter future.</p>
  </footer>

    </>
  );
}

export default ProviderApp;
