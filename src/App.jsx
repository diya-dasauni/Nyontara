import { useState } from 'react';

const steps = [
  {
    number: '01',
    icon: '✳',
    title: 'Share a concern',
    description: 'Provide a clear description and a general location. Only share details that are safe and appropriate to disclose.',
  },
  {
    number: '02',
    icon: '⌕',
    title: 'Review responsibly',
    description: 'In a future connected service, authorised human reviewers would assess reports before any follow-up.',
  },
  {
    number: '03',
    icon: '✓',
    title: 'Decide on next steps',
    description: 'Any response should be proportionate, verified, and handled by the appropriate people or services.',
  },
];

function App() {
  const [page, setPage] = useState('home');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');
  const [submittedReport, setSubmittedReport] = useState(null);

  const openReport = () => {
    setError('');
    setSubmittedReport(null);
    setPage('report');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    setPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!category || !description.trim() || !location.trim()) {
      setError('Please complete all three fields before continuing.');
      return;
    }

    setSubmittedReport({ category, description: description.trim(), location: location.trim() });
    setError('');
    setCategory('');
    setDescription('');
    setLocation('');
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <button className="brand" onClick={goHome} aria-label="Nyontara home">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span>nyontara<span className="brand-period">.</span></span>
        </button>
        <nav className="main-nav" aria-label="Main navigation">
          <button className={page === 'home' ? 'nav-link active' : 'nav-link'} onClick={goHome}>Home</button>
          <button className="nav-link" onClick={() => { goHome(); window.location.hash = 'how-it-works'; }}>How it works</button>
          <button className="nav-link" onClick={() => { goHome(); window.location.hash = 'our-approach'; }}>Our approach</button>
        </nav>
        <button className="header-cta" onClick={openReport}>Share a concern <span aria-hidden="true">↗</span></button>
      </header>

      {page === 'report' ? (
        <main className="report-page-wrap">
          <button className="back-link" onClick={goHome}>← Back to home</button>
          <div className="report-layout">
            <aside className="report-aside">
              <span className="eyebrow light">COMMUNITY REPORTING</span>
              <div className="aside-symbol" aria-hidden="true">✳</div>
              <h1>Your voice can help make a difference.</h1>
              <p>Share a community concern with care. Please avoid including names, phone numbers, or other identifying details unless they are essential and safe to share.</p>
              <div className="aside-note"><span>◈</span><div><strong>Privacy comes first</strong><small>Share only what is necessary.</small></div></div>
              <div className="aside-note"><span>◎</span><div><strong>People before automation</strong><small>Reports need responsible human review.</small></div></div>
            </aside>

            <section className="report-card" aria-labelledby="report-title">
              {submittedReport ? (
                <div className="confirmation">
                  <div className="confirmation-icon">✓</div>
                  <span className="eyebrow">DEMO CONFIRMATION</span>
                  <h2 id="report-title">Your example report is ready.</h2>
                  <p>This prototype has recorded your entry in the current page session only. It has <strong>not</strong> been sent to a server, NGO, reviewer, or emergency service.</p>
                  <div className="report-summary">
                    <div><span>Category</span><strong>{submittedReport.category}</strong></div>
                    <div><span>General location</span><strong>{submittedReport.location}</strong></div>
                    <div><span>Description</span><p>{submittedReport.description}</p></div>
                  </div>
                  <button className="primary-button full-button" onClick={() => setSubmittedReport(null)}>Create another demo report</button>
                  <button className="text-button" onClick={goHome}>Return to homepage</button>
                </div>
              ) : (
                <>
                  <span className="eyebrow">WE’RE LISTENING</span>
                  <h2 id="report-title">Share a concern</h2>
                  <p className="form-intro">A few clear details help explain what you’ve noticed.</p>
                  <form onSubmit={handleSubmit} noValidate>
                    <label htmlFor="category">What is the concern about?</label>
                    <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
                      <option value="">Choose a category</option>
                      <option>Community safety</option>
                      <option>Suspicious activity</option>
                      <option>Public hazard</option>
                      <option>Harassment or intimidation</option>
                      <option>Other</option>
                    </select>

                    <label htmlFor="description">What did you notice?</label>
                    <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe what happened in a factual, clear way…" rows={5} maxLength={1200} />
                    <div className="field-hint">Avoid assumptions. Describe only what you directly observed. {description.length}/1200</div>

                    <label htmlFor="location">General location</label>
                    <input id="location" type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="For example: near the community park" maxLength={160} />
                    <div className="field-hint">A broad area is enough. Do not enter a private home address.</div>

                    {error && <p className="form-error" role="alert">{error}</p>}
                    <button className="primary-button full-button" type="submit">Review demo submission <span aria-hidden="true">→</span></button>
                  </form>
                  <p className="form-disclaimer">This is a frontend demonstration. It does not transmit or store reports. If someone is in immediate danger, contact local emergency services directly rather than relying on this prototype.</p>
                </>
              )}
            </section>
          </div>
        </main>
      ) : (
        <main>
          <section className="hero" aria-labelledby="hero-title">
            <div className="hero-overlay" />
            <div className="hero-content">
              <span className="eyebrow hero-eyebrow"><span className="eyebrow-dot" /> RESPONSIBLE TECHNOLOGY. STRONGER COMMUNITIES.</span>
              <h1 id="hero-title">Safer communities begin with <em>being heard.</em></h1>
              <p>Nyontara is a concept for thoughtful community reporting — bringing privacy-conscious design, responsible technology, and human judgement together.</p>
              <div className="hero-actions">
                <button className="primary-button" onClick={openReport}>Share a concern <span aria-hidden="true">↗</span></button>
                <a className="secondary-link" href="#how-it-works">Discover our approach <span aria-hidden="true">↓</span></a>
              </div>
              <div className="hero-trust"><span>◈</span> Privacy-conscious by design <i /> <span>◎</span> Human oversight matters</div>
            </div>
            <div className="hero-caption"><span>01 / A COMMUNITY-FIRST CONCEPT</span><span>BUILT AROUND CARE & ACCOUNTABILITY</span></div>
          </section>

          <section className="intro-strip" id="our-approach">
            <span className="eyebrow">THE IDEA</span>
            <p>Technology can help organise information. <strong>People must remain responsible for decisions.</strong></p>
            <span className="intro-mark" aria-hidden="true">✳</span>
          </section>

          <section className="process-section section-pad" id="how-it-works">
            <div className="section-heading">
              <div><span className="eyebrow">A THOUGHTFUL PROCESS</span><h2>From concern to <em>considered action.</em></h2></div>
              <p>Clear steps. Careful review. No automated assumptions about people or situations.</p>
            </div>
            <div className="process-grid">
              {steps.map((step) => (
                <article className="process-card" key={step.number}>
                  <div className="process-card-top"><span>{step.number}</span><span className="process-icon" aria-hidden="true">{step.icon}</span></div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="principles-section">
            <div className="principles-copy">
              <span className="eyebrow light">OUR NON-NEGOTIABLES</span>
              <h2>Safety should never come at the cost of <em>dignity.</em></h2>
              <p>Nyontara is being shaped around principles that put people first — especially when information is uncertain or sensitive.</p>
            </div>
            <div className="principle-list">
              <div><span>01</span><section><h3>Privacy by default</h3><p>Collect only what a responsible process genuinely needs.</p></section></div>
              <div><span>02</span><section><h3>Human accountability</h3><p>Technology may assist organisation; people remain accountable for decisions.</p></section></div>
              <div><span>03</span><section><h3>Careful, fair review</h3><p>Unverified information should never be treated as proof or a verdict.</p></section></div>
            </div>
          </section>

          <section className="closing-cta">
            <span className="eyebrow">A BETTER WAY TO LISTEN</span>
            <h2>Small signals deserve <em>thoughtful attention.</em></h2>
            <p>Explore the reporting prototype and help shape a more responsible approach to community safety.</p>
            <button className="primary-button" onClick={openReport}>Try the reporting demo <span aria-hidden="true">↗</span></button>
          </section>
        </main>
      )}

      <footer className="site-footer">
        <button className="brand footer-brand" onClick={goHome}><span className="brand-mark" aria-hidden="true">N</span><span>nyontara<span className="brand-period">.</span></span></button>
        <p>A community-first concept built around care, privacy, and accountability.</p>
        <span className="footer-status"><i /> PROTOTYPE · IN DEVELOPMENT</span>
        <small>© {new Date().getFullYear()} Nyontara. A project in progress.</small>
      </footer>
    </div>
  );
}

export default App;
