import type { Metadata } from "next";
import { guides } from "@/lib/guides";
import Finder from "@/components/Finder";

export const metadata: Metadata = {
  title: "Find where to publish your research",
  description:
    "Enter your department and research topic to explore source-linked free and paid research publication websites.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="/" aria-label="PaperVenue home">
          <span className="brand-mark" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M4 7h6v6H4zM14 4h6v6h-6zM14 14h6v6h-6zM4 17h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M10 10l4-3M10 13l4 4" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </span>
          <span className="brand-name">Paper<span>Venue</span></span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#guides">Research guides</a>
          <a className="nav-cta" href="#find">Find websites <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main>
        <Finder />

        <section className="trust-strip" aria-label="How PaperVenue helps">
          <div className="trust-inner">
            <div className="trust-item"><span className="trust-icon" aria-hidden="true">⌕</span><div><strong>Topic-aware matching</strong><span>Related areas from your research</span></div></div>
            <div className="trust-item"><span className="trust-icon" aria-hidden="true">$</span><div><strong>Clear cost labels</strong><span>Free, paid, or not confirmed</span></div></div>
            <div className="trust-item"><span className="trust-icon" aria-hidden="true">↗</span><div><strong>Official sources</strong><span>Check the evidence yourself</span></div></div>
            <div className="trust-item"><span className="trust-icon" aria-hidden="true">✓</span><div><strong>No account needed</strong><span>Start searching right away</span></div></div>
          </div>
        </section>

        <section className="section" id="how-it-works">
          <div className="section-heading">
            <span className="eyebrow">Simple by design</span>
            <h2>From your research idea to publication options.</h2>
            <p>Describe your work and see relevant websites with their publication type, fee information and source links.</p>
          </div>
          <div className="how-grid">
            <article className="how-card"><span className="step-number">01 / ENTER</span><h3>Add your department</h3><p>Choose a common department or enter your own.</p></article>
            <article className="how-card"><span className="step-number">02 / DESCRIBE</span><h3>Share your topic</h3><p>Use a title, thesis topic, keywords or short research description.</p></article>
            <article className="how-card"><span className="step-number">03 / CHOOSE</span><h3>Pick free, paid or both</h3><p>Compare costs only where the official source provides them.</p></article>
            <article className="how-card"><span className="step-number">04 / VERIFY</span><h3>Check official details</h3><p>Follow source links for current policies before submitting.</p></article>
          </div>
        </section>

        <section className="section" aria-labelledby="trust-heading">
          <div className="principles">
            <div>
              <span className="eyebrow">Accuracy over guesswork</span>
              <h2 id="trust-heading">Clear evidence. No invented fees.</h2>
              <p>We distinguish preprint repositories from peer-reviewed journals and link important cost and scope claims to their sources.</p>
            </div>
            <div className="principle-list">
              <div className="principle"><span aria-hidden="true">✓</span><span>An unknown fee is never presented as free.</span></div>
              <div className="principle"><span aria-hidden="true">✓</span><span>Preprint repositories are not described as journals.</span></div>
              <div className="principle"><span aria-hidden="true">✓</span><span>Indexing is labeled “Not confirmed” unless sourced.</span></div>
              <div className="principle"><span aria-hidden="true">✓</span><span>Relevance is a keyword estimate, not a trust guarantee.</span></div>
            </div>
          </div>
        </section>

        <section className="guides-section" id="guides">
          <div className="section">
            <div className="section-heading">
              <span className="eyebrow">Researcher’s reading room</span>
              <h2>Know what to check before you submit.</h2>
              <p>Short, practical guides to publication costs, review and venue selection.</p>
            </div>
            <div className="guide-grid">
              {guides.map((guide) => (
                <a className="guide-card" href={`/guides/${guide.slug}`} key={guide.slug}>
                  <span>Publication guide</span>
                  <h3>{guide.title}</h3>
                  <p>{guide.description}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <p className="footer-copy">PaperVenue offers discovery support, not publishing or acceptance guarantees. Fees, peer review and submission requirements are controlled by each publisher or repository. Always confirm current information on the linked official sources before submitting.</p>
          <span className="footer-mark">PaperVenue</span>
        </div>
      </footer>
    </>
  );
}
