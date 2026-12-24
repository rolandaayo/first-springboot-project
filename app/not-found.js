import Link from "next/link";

export const metadata = {
  title: "Page not found | Galade Technologies",
};

export default function NotFound() {
  return (
    <main className="simple-page">

      <nav className="nav shell">
        <Link className="brand" href="/"><span className="brand-mark">G</span><span>GALADE<br /><small>TECHNOLOGIES</small></span></Link>
        <div className="nav-links"><Link href="/">Home</Link><Link href="/products">Products</Link><Link href="/solar-calculator">Solar calculator</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></div>
        <Link className="nav-cta" href="/contact">Request an estimate <span>↗</span></Link>
      </nav>

      <section className="simple-hero shell">
        <p className="eyebrow">Error 404</p>
        <h1>This page is<br /><em>off the grid.</em></h1>
        <p>The page you are looking for doesn’t exist or may have moved. Head back home, or let us help you plan your next solar installation.</p>
        <div className="hero-actions">
          <Link className="button button-dark" href="/">Back to home <span>↗</span></Link>
          <Link className="text-link" href="/contact">Talk to an installation advisor <span>→</span></Link>
        </div>
      </section>

      <footer className="footer shell">
        <Link className="brand" href="/"><span className="brand-mark">G</span><span>GALADE<br /><small>TECHNOLOGIES</small></span></Link>
        <p>© 2025 Galade Technologies</p>
      </footer>
    </main>
  );
}
