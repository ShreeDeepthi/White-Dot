import Link from "next/link";

const NAV_LINKS = [
  { href: "#founder", label: "Studio" },
  { href: "#philosophy", label: "Philosophy" },
  { href: "#services", label: "Services" },
  { href: "#china", label: "Italy & China Roadmap" },
  { href: "#styles", label: "Design Styles" },
  { href: "#architecture", label: "Architecture" },
  { href: "#contact", label: "Contact" },
];

/**
 * homeHref: "" when rendered on the home page (in-page anchors work as-is),
 * "/" when rendered on any other route (anchors first navigate home).
 *
 * forceOnLight: the header defaults to light (near-white) text, meant to sit over
 * the home page's dark hero — site-animations.js then switches it dynamically as
 * dark/light sections scroll underneath. Routes with no such sections (blog, etc.)
 * have a uniformly light background, so that script isn't loaded there and the
 * dynamic switch never happens — pass this to pin the header to its dark/on-light
 * treatment instead, so nav text stays visible.
 */
export default function SiteHeader({ homeHref = "", forceOnLight = false }) {
  return (
    <>
      <header className={forceOnLight ? "on-light" : undefined}>
        <div className="brand">
          <img src="/assets/logo.png" alt="" width="34" height="34" />
          <div className="wordmark">
            White Dot<span className="wordmark-sub">Design Company</span>
          </div>
        </div>
        <nav>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={`${homeHref}${link.href}`}>
              {link.label}
            </a>
          ))}
          <Link href="/blog">Blog</Link>
        </nav>
        <button className="menu-toggle" id="menuToggle" aria-label="Toggle menu" aria-expanded="false">
          <span className="bars">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </header>

      <div id="mobile-nav">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={`${homeHref}${link.href}`}>
            <span>{link.label}</span>
          </a>
        ))}
        <Link href="/blog">
          <span>Blog</span>
        </Link>
        <div className="m-foot">hello@whitedotdesigns.com — Hyderabad</div>
      </div>
    </>
  );
}
