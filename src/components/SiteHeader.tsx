import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand ep-brand" href="/" aria-label="CCG home">
        <span className="ep-brand-word">CCG</span>
      </Link>
      <nav className="nav-links" aria-label="Primary navigation">
        <Link href="/#about">About</Link>
        <Link href="/#companies">Our Companies</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}
