"use client";

import { useState, type FormEvent } from "react";
import type { Degree, Kind, Match, Preference, SearchResult } from "@/lib/publications";

type CostFilter = "All" | "Free" | "Paid" | "Conditional" | "Not confirmed";
type PriceRange = "All" | "2-50" | "51-250" | "251-1000" | "1001+";
type SortOrder = "price" | "relevance";
type AreaFilter =
  | "All"
  | "Artificial Intelligence"
  | "Machine Learning"
  | "Computer Science"
  | "Human-Computer Interaction"
  | "Engineering"
  | "Medicine"
  | "Business"
  | "Education"
  | "Accessibility"
  | "Assistive Technology";
type AccessFilter = "All" | "Yes" | "No" | "Optional";
type SearchResponse = SearchResult & { error?: string };

const feeText = (match: Match) =>
  match.costType === "free" ? "FREE · $0 USD" :
  match.costType === "paid" && match.apc !== null ? `$${match.apc.toLocaleString("en-US")} ${match.currency} + applicable taxes` :
  match.costType === "conditional" ? match.costDescription :
  "Not confirmed";

const types: ("All" | Kind)[] = ["All", "Journal", "Conference", "Preprint", "Repository", "Publisher"];
const degrees: Degree[] = ["Bachelor's", "Master's", "MPhil", "PhD", "Postdoctoral", "Independent Researcher", "Other"];
const priceRanges: { value: PriceRange; label: string }[] = [
  { value: "All", label: "Any paid price" },
  { value: "2-50", label: "$2–$50" },
  { value: "51-250", label: "$51–$250" },
  { value: "251-1000", label: "$251–$1,000" },
  { value: "1001+", label: "$1,001 and above" },
];
const areas: AreaFilter[] = [
  "All",
  "Artificial Intelligence",
  "Machine Learning",
  "Computer Science",
  "Human-Computer Interaction",
  "Accessibility",
  "Assistive Technology",
  "Engineering",
  "Medicine",
  "Business",
  "Education",
];

function PublicationCard({ match }: { match: Match }) {
  const priceLabel = match.costType === "free" ? "FREE" :
    match.costType === "paid" ? "PAID" :
    match.costType === "conditional" ? "FREE IF ELIGIBLE" : "NOT CONFIRMED";
  return (
    <article className="result-card">
      <div className="result-top">
        <div>
          <span className="kind-badge">{match.type}</span>
          <h3 className="result-title">{match.name}</h3>
          <p className="result-meta">{match.fields.join(" · ")}</p>
        </div>
        <div className={`cost-card cost-${match.costType}`}>
          <span>Publication cost</span>
          <strong>{priceLabel}</strong>
          <b>{feeText(match)}</b>
        </div>
      </div>

      <p className="result-description">{match.description}</p>
      {match.reviewNote && (
        <p className="review-warning"><strong>Review carefully:</strong> {match.reviewNote}</p>
      )}
      <div className="result-stats">
        <div className="result-stat"><span>Research-area overlap</span><strong>{match.score}% · keyword categories</strong></div>
        <div className="result-stat"><span>Open access</span><strong>{match.openAccess}</strong></div>
        <div className="result-stat"><span>Peer review</span><strong>{match.peerReview}</strong></div>
        <div className="result-stat"><span>Indexing</span><strong>{match.indexing.length ? match.indexing.join(", ") : "Not confirmed"}</strong></div>
      </div>
      <div className="result-explanation">
        <strong>Why this may fit</strong>
        <ul className="match-reasons">{match.reasons.map((reason) => <li key={reason}>{reason}</li>)}</ul>
      </div>

      <div className="result-actions">
        <a className="button-primary official-button" href={match.officialUrl} target="_blank" rel="noopener noreferrer">
          Visit Official Website <span aria-hidden="true">↗</span>
        </a>
        {match.submissionUrl && (
          <a className="official-link" href={match.submissionUrl} target="_blank" rel="noopener noreferrer">Submission information ↗</a>
        )}
      </div>

      <details className="publication-details">
        <summary>View Details</summary>
        <div className="details-content">
          <dl className="detail-list">
            <div><dt>Publication type</dt><dd>{match.type}</dd></div>
            <div><dt>Listed cost</dt><dd>{match.costDescription}</dd></div>
            <div><dt>Open access</dt><dd>{match.openAccess}</dd></div>
            <div><dt>Peer review</dt><dd>{match.peerReview}</dd></div>
            <div><dt>Indexing</dt><dd>{match.indexing.length ? match.indexing.join(", ") : "Not confirmed from the sources below"}</dd></div>
            <div><dt>Last checked</dt><dd>{match.lastVerified}</dd></div>
            {match.reviewNote && <div><dt>Review note</dt><dd>{match.reviewNote}</dd></div>}
          </dl>
          <p><strong>Fee source:</strong> <a href={match.feeSource} target="_blank" rel="noopener noreferrer">{match.feeSource}</a></p>
          <p><strong>Scope source:</strong> <a href={match.scopeSource} target="_blank" rel="noopener noreferrer">{match.scopeSource}</a></p>
          {match.type === "Preprint" && (
            <p className="data-note" role="note">A preprint repository is not a peer-reviewed journal. Check the target publisher’s preprint policy before submission.</p>
          )}
        </div>
      </details>
    </article>
  );
}

export default function Finder() {
  const [results, setResults] = useState<SearchResult | null>(null);
  const [preference, setPreference] = useState<Preference>("Both");
  const [costFilter, setCostFilter] = useState<CostFilter>("All");
  const [priceRange, setPriceRange] = useState<PriceRange>("All");
  const [sortOrder, setSortOrder] = useState<SortOrder>("price");
  const [typeFilter, setTypeFilter] = useState<"All" | Kind>("All");
  const [areaFilter, setAreaFilter] = useState<AreaFilter>("All");
  const [accessFilter, setAccessFilter] = useState<AccessFilter>("All");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    setResults(null);
    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          department: form.get("department"),
          topic: form.get("topic"),
          preference: form.get("preference"),
          degree: form.get("degree"),
        }),
      });
      const payload = (await response.json()) as SearchResponse;
      if (!response.ok) throw new Error(payload.error || "Search could not be completed.");
      if (!Array.isArray(payload.results) || !Array.isArray(payload.areas))
        throw new Error("The search returned an unexpected response.");
      setResults(payload);
      setCostFilter("All");
      setPriceRange("All");
      setSortOrder("price");
      setTypeFilter("All");
      setAreaFilter("All");
      setAccessFilter("All");
    } catch {
      setError("We could not search the directory. Please check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  const allResults = results?.results ?? [];
  const filtered = allResults.filter((match) => {
    const costMatch = costFilter === "All" ||
      (costFilter === "Not confirmed" ? match.costType === "unknown" : match.costType === costFilter.toLowerCase());
    const inPriceRange = match.costType !== "paid" || priceRange === "All" ||
      (priceRange === "2-50" && match.apc !== null && match.apc >= 2 && match.apc <= 50) ||
      (priceRange === "51-250" && match.apc !== null && match.apc > 50 && match.apc <= 250) ||
      (priceRange === "251-1000" && match.apc !== null && match.apc > 250 && match.apc <= 1000) ||
      (priceRange === "1001+" && match.apc !== null && match.apc > 1000);
    return costMatch && inPriceRange &&
    (typeFilter === "All" || match.type === typeFilter) &&
    (areaFilter === "All" || match.matchTerms.includes(areaFilter.toLowerCase())) &&
    (accessFilter === "All" || match.openAccess === accessFilter);
  });
  const sortByPrice = (a: Match, b: Match) =>
    (a.apc ?? Number.POSITIVE_INFINITY) - (b.apc ?? Number.POSITIVE_INFINITY) || b.score - a.score;
  const sortedResults = [...filtered].sort(sortOrder === "price"
    ? sortByPrice
    : (a, b) => b.score - a.score || sortByPrice(a, b));
  const freeResults = sortedResults.filter((match) => match.costType === "free");
  const paidResults = sortedResults.filter((match) => match.costType === "paid");
  const conditionalResults = sortedResults.filter((match) => match.costType === "conditional");
  const unknownResults = sortedResults.filter((match) => match.costType === "unknown");

  return (
    <>
      <section className="hero" id="find">
        <div className="hero-inner">
          <div className="hero-copy-block">
            <span className="eyebrow"><span className="eyebrow-dot" /> Research publication discovery</span>
            <h1>Find the right place to publish <em>your research.</em></h1>
            <p className="hero-copy">
              Enter your department and research topic. Explore relevant publication websites
              and compare clearly sourced free and paid options.
            </p>
            <p className="hero-note">No account needed. Check each official source before submitting.</p>
          </div>

          <div className="hero-search">
            <div className="search-card-heading">
              <span className="step-number">START YOUR SEARCH</span>
              <span className="search-mark" aria-hidden="true">⌕</span>
            </div>
            <form className="finder-form" onSubmit={submit}>
              <div className="field">
                <label htmlFor="department">Department</label>
                <input
                  id="department"
                  name="department"
                  list="departments"
                  required
                  minLength={2}
                  maxLength={120}
                  placeholder="e.g. Information Technology"
                />
                <datalist id="departments">
                  <option value="Computer Science" />
                  <option value="Artificial Intelligence" />
                  <option value="Software Engineering" />
                  <option value="Electrical Engineering" />
                  <option value="Business Administration" />
                  <option value="Education" />
                  <option value="Biotechnology" />
                  <option value="Mechanical Engineering" />
                  <option value="Civil Engineering" />
                  <option value="Medicine" />
                  <option value="Social Sciences" />
                </datalist>
              </div>
              <div className="field">
                <label htmlFor="degree">Academic level</label>
                <select id="degree" name="degree" defaultValue="Master's" required>
                  {degrees.map((degree) => <option key={degree} value={degree}>{degree}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="research-topic">Research paper / thesis topic</label>
                <textarea
                  id="research-topic"
                  name="topic"
                  required
                  minLength={2}
                  maxLength={1000}
                  rows={3}
                  placeholder="Enter your research paper title, thesis topic, or research idea..."
                />
                <span className="field-hint">Include your title, keywords, or a short description.</span>
              </div>
              <fieldset className="preference-field">
                <legend>What type of publication are you looking for?</legend>
                <div className="preference-options">
                  {(["Free", "Paid", "Both"] as const).map((item) => (
                    <label className={preference === item ? "preference-option selected" : "preference-option"} key={item}>
                      <input
                        type="radio"
                        name="preference"
                        value={item}
                        checked={preference === item}
                        onChange={() => setPreference(item)}
                      />
                      <span>{item === "Both" ? "Both Free & Paid" : item}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <button className="button-primary search-submit" type="submit" disabled={busy}>
                {busy ? "Searching the publication directory…" : "Find Publication Websites"}
                {!busy && <span aria-hidden="true">→</span>}
              </button>
            </form>
            <p className="search-card-note">Keyword-based matching · no external AI service is connected.</p>
          </div>
        </div>
      </section>

      {error && (
        <section className="section" role="alert">
          <div className="empty-state"><h2>Search didn’t finish</h2><p>{error}</p></div>
        </section>
      )}

      {results && (
        <section className="section results-container" aria-labelledby="results-heading" aria-busy={busy}>
          <div className="section-heading">
            <span className="eyebrow">Your search results</span>
            <h2 id="results-heading">Publication websites for your research</h2>
            <p>
              Related areas identified from your department and topic:{" "}
              {results.areas.length ? results.areas.join(" · ") : "No specific research area detected"}.
            </p>
            <p className="field-hint">Academic level: {results.degree}. Venue-specific degree eligibility has not been verified.</p>
          </div>

          <div className="results-summary">
            <strong>{filtered.length} {filtered.length === 1 ? "option" : "options"} found</strong>
            <span>{freeResults.length} free</span>
            <span>{paidResults.length} paid</span>
            {conditionalResults.length > 0 && <span>{conditionalResults.length} free if eligible</span>}
            {unknownResults.length > 0 && <span>{unknownResults.length} cost not confirmed</span>}
            <span>Source-linked directory · verification date shown per result</span>
          </div>

          <details className="filter-drawer">
            <summary>Filter publication options</summary>
            <div className="filter-grid">
              <label className="field">Cost
                <select value={costFilter} onChange={(event) => setCostFilter(event.target.value as CostFilter)}>
                  {(["All", "Free", "Paid", "Conditional", "Not confirmed"] as const).map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="field">Paid APC range
                <select value={priceRange} onChange={(event) => setPriceRange(event.target.value as PriceRange)}>
                  {priceRanges.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                </select>
              </label>
              <label className="field">Sort results
                <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value as SortOrder)}>
                  <option value="price">Lowest confirmed cost first</option>
                  <option value="relevance">Research-area match first</option>
                </select>
              </label>
              <label className="field">Publication type
                <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value as "All" | Kind)}>
                  {types.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="field">Research area
                <select value={areaFilter} onChange={(event) => setAreaFilter(event.target.value as AreaFilter)}>
                  {areas.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="field">Open access
                <select value={accessFilter} onChange={(event) => setAccessFilter(event.target.value as AccessFilter)}>
                  {(["All", "Yes", "No", "Optional"] as const).map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
            </div>
          </details>

          {allResults.length === 0 ? (
            <div className="empty-state">
              <h3>No sourced matches in this starter directory</h3>
              <p>Try a broader topic or department. We do not invent publication websites or prices when no sourced match is available.</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="empty-state"><h3>No options match these filters</h3><p>Reset one or more filters to see the other matching websites.</p></div>
          ) : (
            <div className="publication-groups">
              {(preference !== "Paid" && costFilter !== "Paid") && (
                <section className="publication-group" aria-labelledby="free-heading">
                  <div className="group-heading"><h3 id="free-heading">Free publication options</h3><span>{freeResults.length} found</span></div>
                  {freeResults.length ? <div className="result-list">{freeResults.map((match) => <PublicationCard key={match.id} match={match} />)}</div> : <p className="group-empty">No confirmed free matches for these filters.</p>}
                </section>
              )}
              {(preference !== "Free" && costFilter !== "Free") && (
                <section className="publication-group" aria-labelledby="paid-heading">
                  <div className="group-heading"><h3 id="paid-heading">Paid publication options</h3><span>{paidResults.length} found</span></div>
                  {paidResults.length ? <div className="result-list">{paidResults.map((match) => <PublicationCard key={match.id} match={match} />)}</div> : <p className="group-empty">No sourced paid matches for these filters.</p>}
                </section>
              )}
              {conditionalResults.length > 0 && costFilter !== "Free" && costFilter !== "Paid" && (
                <section className="publication-group" aria-labelledby="conditional-heading">
                  <div className="group-heading"><h3 id="conditional-heading">Free if eligible</h3><span>{conditionalResults.length} found</span></div>
                  <div className="result-list">{conditionalResults.map((match) => <PublicationCard key={match.id} match={match} />)}</div>
                </section>
              )}
              {unknownResults.length > 0 && (
                <section className="publication-group" aria-labelledby="unknown-heading">
                  <div className="group-heading"><h3 id="unknown-heading">Cost not confirmed</h3><span>{unknownResults.length} found</span></div>
                  <div className="result-list">{unknownResults.map((match) => <PublicationCard key={match.id} match={match} />)}</div>
                </section>
              )}
            </div>
          )}
          <p className="results-disclaimer">Area-overlap percentages show how many detected research categories match a listing’s mapped areas; they are not a suitability, quality, acceptance, or trust score. Confirm current fees, policies and submission details using each official source.</p>
        </section>
      )}
    </>
  );
}
