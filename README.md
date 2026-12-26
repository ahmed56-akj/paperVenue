# PaperVenue

PaperVenue is a focused research-publication website finder built with Next.js App Router, React and TypeScript.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Current capabilities

- Search by department and research-paper/thesis topic.
- Include academic level (Bachelor's, Master's, MPhil, PhD, postdoctoral, independent researcher or other) as search context.
- Choose free, paid or both publication-cost preferences.
- Explore results grouped by confirmed cost and unconfirmed fees, then filter by cost, paid price range, type, research area and open access.
- Sort results by lowest confirmed price or research-area overlap.
- Review source links, fee details, scope information and last-checked dates.
- Read publication-selection guides.
- Use responsive layouts and keyboard-visible focus styles.

The directory currently contains five real websites: arXiv, JMLR, TechRxiv, Zenodo and IEEE Access. TechRxiv is labeled free based on an official IEEE statement from 2020, with a warning to recheck current terms. Zenodo is labeled **Free if eligible** because its Terms of Use say deposits may be free of charge for users without ready access to an organised data centre. arXiv, JMLR and IEEE Access fees are linked to their official policy pages. All records show their sources and the date they were checked; indexing is not claimed. Any genuinely unknown costs remain separate from free and paid.

Search uses transparent keyword and research-area rules; it does not call an AI model. Its percentage is an area-overlap estimate, not an endorsement, acceptance prediction or trust score. Academic level is search context only because venue-specific degree eligibility is not verified. Preprint/research repositories are distinct from peer-reviewed journals; JMLR's scope is limited to machine-learning theory and methods, not ML applications to other domains.

## Before launch

This is a small source-linked starter directory, not a comprehensive live catalog. Add a recurring source-review process before relying on fee or scope data at scale. If an AI provider is added later, keep credentials server-side and cite sources for factual claims. Set `NEXT_PUBLIC_SITE_URL` to the production origin and verify the generated sitemap and metadata.

Publication fees, review policies, indexing and acceptance are determined by the respective venues. Users should confirm current details on official sources before submission.
"# paperVenue" 
