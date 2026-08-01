import Link from "next/link";

export default function SiteFooter({ homeHref = "" }) {
  return (
    <footer>
      <div className="f-intro">
        <div>
          <p className="eyebrow">Private Consultations</p>
          <h3 style={{ marginTop: "16px" }}>Available across Hyderabad, by appointment.</h3>
        </div>
      </div>
      <div className="f-top">
        <div className="f-brand">
          <div className="f-mark">
            <img src="/assets/logo.png" alt="White Dot Design Company monogram" width="44" height="44" />
          </div>
          <div className="f-wordmark">
            White Dot<span className="f-wordmark-sub">Design Company</span>
          </div>
          <p className="f-tag">
            Designing spaces, Defining lifestyles.
            <br />
            Hyderabad — with an Italy &amp; China Roadmap footprint.
          </p>
        </div>
        <div className="f-links">
          <div className="f-col">
            <h4>Studio</h4>
            <a href={`${homeHref}#founder`}>About</a>
            <a href={`${homeHref}#philosophy`}>Philosophy</a>
            <a href={`${homeHref}#services`}>Services</a>
            <a href={`${homeHref}#styles`}>Design Styles</a>
            <a href={`${homeHref}#architecture`}>Architecture</a>
          </div>
          <div className="f-col">
            <h4>Enquiries</h4>
            <a href="mailto:hello@whitedotdesigns.com">hello@whitedotdesigns.com</a>
            <a href="tel:+919704155404">+91 97041 55404</a>
          </div>
          <div className="f-col">
            <h4>Studio Address</h4>
            <p>3rd Floor, Myscape Weave, Myscape Rd, Financial District, Nanakramguda, Hyderabad, Telangana 500032</p>
          </div>
          <div className="f-col">
            <h4>Follow</h4>
            <a
              href="https://www.instagram.com/whitedotdesign?igsh=MTU2a3R3aWUzY2JlZw=="
              target="_blank"
              rel="noopener"
            >
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/in/prathyushanadella-9062a8190/?skipRedirect=true"
              target="_blank"
              rel="noopener"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      <div className="f-divider">
        <span></span>
        <i className="f-dot"></i>
        <span></span>
      </div>
      <div className="f-bottom">
        <span>© 2026 White Dot Design Company</span>
        <span>Privacy — Terms</span>
        <Link href="/admin/login" className="f-admin-link" aria-label="Admin sign in" title="Admin sign in">
          <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8.5L6.2 11.7L13 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </footer>
  );
}
