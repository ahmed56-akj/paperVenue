import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { guides } from "@/lib/guides";

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => { const { slug } = await params; return guides.find((g) => g.slug === slug); };

export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

export async function generateMetadata(props: Props): Promise<Metadata> {
  const g = await find(props);
  return g ? { title: g.title, description: g.description, alternates: { canonical: `/guides/${g.slug}` } } : {};
}

export default async function Guide(props: Props) {
  const g = await find(props);
  if (!g) notFound();
  return (
    <>
      <main className="guide-page">
        <a className="back-link" href="/">← PaperVenue publication finder</a>
        <span className="eyebrow" style={{ display: "flex", marginTop: 38 }}>Researcher’s reading room</span>
        <h1>{g.title}</h1>
        <p className="guide-description">{g.description}</p>
        <div className="guide-body">{g.body.map((p) => <p key={p}>{p}</p>)}</div>
        <aside className="guide-tip">
          Publication policies and costs can change. Confirm current details directly with the official publisher or venue before submitting.
        </aside>
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <p className="footer-copy">PaperVenue supports discovery and information assistance. The publisher or venue controls fees, review, indexing and acceptance decisions.</p>
          <span className="footer-mark">PaperVenue</span>
        </div>
      </footer>
    </>
  );
}
