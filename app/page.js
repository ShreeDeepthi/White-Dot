import Script from "next/script";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { HOME_SECTIONS_HTML } from "./_legacy/homeSections";

export default function HomePage() {
  return (
    <>
      <div id="preloader">
        <div className="logo">White Dot</div>
        <div className="sub">Design Company</div>
        <div className="line"></div>
      </div>

      <SiteHeader homeHref="" />

      <div dangerouslySetInnerHTML={{ __html: HOME_SECTIONS_HTML }} />

      <SiteFooter homeHref="" />

      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"
        strategy="afterInteractive"
      />
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"
        strategy="afterInteractive"
      />
      <Script
        src="https://unpkg.com/@studio-freight/lenis@1.0.42/dist/lenis.min.js"
        strategy="afterInteractive"
      />
      <Script src="/js/hero-video.js" strategy="afterInteractive" />
      <Script src="/js/site-animations.js" strategy="afterInteractive" />
    </>
  );
}
