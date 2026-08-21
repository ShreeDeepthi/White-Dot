export const HOME_SECTIONS_HTML = `
<section id="hero">
  <div class="hero-pin">
    <div class="grain"></div>
    <div class="h-nav-scrim"></div>
    <div class="h-glow" id="heroGlow"></div>

    <div class="h-stage">
      <svg viewBox="0 0 1200 700" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a room assembling piece by piece: walls, floor, window, rug, sofa, table, lamp, art, and a plant.">
        <g id="hWall" class="h-el wall">
          <rect x="140" y="70" width="920" height="380"></rect>
          <line x1="140" y1="70" x2="60" y2="160"></line>
          <line x1="60" y1="160" x2="60" y2="480"></line>
          <line x1="140" y1="450" x2="60" y2="480"></line>
        </g>
        <g id="hFloor" class="h-el faint">
          <line x1="20" y1="450" x2="1180" y2="450"></line>
          <line x1="140" y1="520" x2="90" y2="640"></line>
          <line x1="380" y1="520" x2="360" y2="640"></line>
          <line x1="620" y1="520" x2="630" y2="640"></line>
          <line x1="860" y1="520" x2="900" y2="640"></line>
          <line x1="1060" y1="520" x2="1140" y2="640"></line>
        </g>
        <g id="hWindow" class="h-el">
          <rect x="780" y="130" width="220" height="260"></rect>
          <line x1="890" y1="130" x2="890" y2="390"></line>
          <line x1="780" y1="260" x2="1000" y2="260"></line>
        </g>
        <g id="hRug" class="h-el">
          <ellipse cx="480" cy="560" rx="320" ry="70"></ellipse>
          <ellipse cx="480" cy="560" rx="270" ry="55"></ellipse>
        </g>
        <g id="hSofa" class="h-el filled">
          <rect x="250" y="320" width="430" height="90" rx="24"></rect>
          <rect x="250" y="380" width="430" height="95" rx="20"></rect>
          <rect x="220" y="345" width="55" height="140" rx="18"></rect>
          <rect x="655" y="345" width="55" height="140" rx="18"></rect>
          <line x1="390" y1="385" x2="390" y2="470"></line>
          <line x1="520" y1="385" x2="520" y2="470"></line>
        </g>
        <g id="hTable" class="h-el">
          <ellipse cx="470" cy="575" rx="110" ry="26"></ellipse>
          <line x1="380" y1="590" x2="360" y2="640"></line>
          <line x1="560" y1="590" x2="580" y2="640"></line>
        </g>
        <g id="hLamp" class="h-el accent">
          <line x1="740" y1="225" x2="740" y2="470"></line>
          <path d="M700 165 L780 165 L764 220 L716 220 Z"></path>
        </g>
        <g id="hArt" class="h-el">
          <rect x="240" y="130" width="170" height="200"></rect>
          <path d="M262 300 L320 220 L354 262 L388 190"></path>
        </g>
        <g id="hPlant" class="h-el">
          <path d="M950 470 L925 570 L1005 570 L980 470 Z"></path>
          <path d="M962 470 C942 400 934 355 902 300"></path>
          <path d="M966 470 C966 380 970 330 970 260"></path>
          <path d="M970 470 C990 400 1004 360 1034 315"></path>
        </g>
      </svg>
    </div>

    <div class="h-video-layer" id="heroVideoLayer">
      <video id="heroVideo" autoplay muted loop playsinline poster="/assets/hero-desktop-poster.jpg">
        <source src="/assets/hero-desktop.mp4" type="video/mp4" media="(min-width: 861px)">
        <source src="/assets/hero-mobile.mp4" type="video/mp4">
      </video>
    </div>

    <div class="h-index" id="heroIndex">
      <div class="h-count">01 / 07</div>
      <div class="h-label" id="heroLabel">Arrival</div>
    </div>

    <div class="h-copy-scrim"></div>

    <div class="hero-copy">
      <p class="eyebrow" id="heroEyebrow">Boutique Interior &amp; Spatial Design — Hyderabad</p>
      <h1 id="heroHeadline">Designing spaces, <em>defining</em> lifestyles.</h1>
      <p class="hero-sub" id="heroSub">White Dot Design Company crafts refined, functional, and emotionally resonant interiors — 300+ projects across Hyderabad, with luxury delivery extending to Italy and China.</p>
    </div>

    <div class="scroll-cue" id="heroScrollCue"><span>Scroll to explore</span><div class="stick"></div></div>
  </div>
</section>

<section id="footprints">
  <div class="fp-head">
    <p class="eyebrow">Our Footprints</p>
    <h2>Trusted by leading developers.</h2>
  </div>
  <div class="fp-grid">
    <div class="fp-logo"><img src="/assets/logos/aparna.png" alt="Aparna — Lead the future" width="272" height="224"></div>
    <div class="fp-logo"><img src="/assets/logos/myhome.png" alt="My Home Group" width="274" height="152"></div>
    <div class="fp-logo"><img src="/assets/logos/jayabheri.png" alt="Jayabheri" width="287" height="85"></div>
    <div class="fp-logo"><img src="/assets/logos/theworld.png" alt="The World at Jubilee Hills" width="421" height="161"></div>
    <div class="fp-logo"><img src="/assets/logos/rajapushpa.png" alt="Rajapushpa Properties — Shaping Innovations" width="281" height="213"></div>
    <div class="fp-logo"><img src="/assets/logos/prestige.png" alt="Prestige Group — Add Prestige to your life" width="341" height="413"></div>
    <div class="fp-logo"><img src="/assets/logos/tamra.png" alt="Tamra Developers" width="327" height="304"></div>
    <div class="fp-logo"><img src="/assets/logos/lodha.png" alt="Lodha — Building a Better Life" width="477" height="134"></div>
  </div>
</section>

<section id="founder" class="room room-warm">
  <div class="f-grid">
    <div class="f-photo-wrap">
      <div class="f-photo"><img src="/assets/founder.jpg" alt="Nadella Prathyusha, Founder of White Dot Design Company" width="800" height="800"></div>
    </div>
    <div class="f-copy">
      <p class="eyebrow">Who Are We?</p>
      <h2>Designing spaces, defining stories.</h2>
      <p>At White Dot Design Company, we don't just build interiors — we craft experiences. Every line, texture, and layout is rooted in elegance, tailored to elevate the way our clients live, work, and feel.</p>
      <p>From iconic clubhouses to 300+ interior projects across Hyderabad, we've brought ideas to life for leading developers and homeowners alike. We've also had the privilege of delivering high-end luxury work in collaboration with partners in Italy and China — expanding our design narrative beyond borders.</p>
      <div class="f-name">
        <strong>Nadella Prathyusha</strong>
        Founder — Architect &amp; MBA, 10+ years of design practice
      </div>
      <p class="f-echo">Because good design isn't just seen. It's felt.</p>
    </div>
  </div>
</section>

<section id="about" class="room">
  <div class="a-grid">
    <div class="a-label">
      <p class="eyebrow">01 — The Studio</p>
      <span class="num">Boutique. Principal-led. Hyderabad-based.</span>
      <h2>We design the feeling of a room before we design the room itself.</h2>
    </div>
    <div class="a-copy">
      <p>White Dot is a boutique interior and spatial design studio, working on refined, functional, and emotionally resonant spaces — a quiet-luxury aesthetic rather than a maximalist one.</p>
      <blockquote class="a-pull">"Great design tells a story — one that balances beauty with purpose, luxury with comfort, and form with feeling."</blockquote>
      <p>We collaborate closely with every client to shape interiors that elevate daily life, with a standing commitment to detail, craft, and clarity — across residential, clubhouse, and curated lifestyle work.</p>
      <div class="stats">
        <div class="stat"><h3 data-count-to="300" data-count-suffix="+">300+</h3><span>Interior Projects</span><small>Across Hyderabad</small></div>
        <div class="stat"><h3 data-count-to="3" data-count-suffix="">3</h3><span>Country Footprint</span><small>Hyderabad, Italy &amp; China Roadmap</small></div>
        <div class="stat"><h3 data-count-to="10" data-count-suffix="+">10+</h3><span>Years of Practice</span><small>Founder's professional expertise</small></div>
      </div>
    </div>
  </div>
</section>

<section id="philosophy" class="room">
  <div class="head">
    <p class="eyebrow">02 — Design Concept</p>
    <h2>Six pillars, one discipline.</h2>
  </div>
  <div class="mat-field">
    <div class="mat m-stone"><span class="m-num">01.</span><h3>Materiality &amp; Texture</h3><p>Rich, tactile materials — natural stone, brushed steel, fine wood veneers — chosen for how they age, not how they photograph.</p><div class="m-shape"><img src="/assets/gallery/styles/modern-kitchen-sink-detail.jpg" alt="Marble and brass material detail" loading="lazy"></div></div>
    <div class="mat m-glass"><span class="m-num">02.</span><h3>Quiet Luxury Aesthetic</h3><p>An understated palette of warm neutrals, charcoals, and soft metallics. Refined over extravagant, always.</p><div class="m-shape"><img src="/assets/gallery/styles/luxury-bedroom.jpg" alt="Quiet luxury bedroom with navy and gold detailing" loading="lazy"></div></div>
    <div class="mat m-metal"><span class="m-num">03.</span><h3>Smart Living Integration</h3><p>Lighting, temperature, security, and entertainment automated seamlessly — with minimal visible technology.</p><div class="m-shape"><img src="/assets/gallery/styles/modern-kitchen-2.jpg" alt="Integrated ambient lighting and finishes in a modern kitchen" loading="lazy"></div></div>
    <div class="mat m-light"><span class="m-num">04.</span><h3>Spatial Experience</h3><p>Flow between private and social zones, layered lighting, and acoustic comfort through thoughtful zoning.</p><div class="m-shape"><img src="/assets/gallery/real-staircase-landing.jpg" alt="Layered lighting across a staircase landing" loading="lazy"></div></div>
    <div class="mat m-wood"><span class="m-num">05.</span><h3>Personalisation &amp; Eclecticism</h3><p>Global cues blended with culturally resonant elements — curated art, sculpture, and storytelling through interiors.</p><div class="m-shape"><img src="/assets/gallery/real-living-room-2.jpg" alt="Curated living room styling with personalised decor" loading="lazy"></div></div>
    <div class="mat m-fabric"><span class="m-num">06.</span><h3>Functional Luxury</h3><p>Custom furniture and built-ins — walk-in wardrobes, concealed storage, bespoke kitchen and bath design.</p><div class="m-shape"><img src="/assets/gallery/real-kitchen-pantry.jpg" alt="Bespoke concealed pantry storage" loading="lazy"></div></div>
  </div>
</section>

<section id="services" class="room room-stone">
  <div class="sv-grid">
    <div class="sv-copy">
      <p class="eyebrow">03 — Signature Services</p>
      <div class="sv-idx" id="svIdx">01 / 05</div>
      <h3 class="sv-title" id="svTitle">Design &amp; Space Planning</h3>
      <p class="sv-desc" id="svDesc">Full spatial reorganisation and interior design led personally by our founder — planning how a home is laid out, styled, and lived in.</p>
      <p class="sv-services" id="svServices">Architecture &amp; Interior Designing · Space Planning · Interior Styling</p>
    </div>
    <div class="sv-plan">
      <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interactive floor plan — hover or tap a zone to reveal a group of services.">
        <defs>
          <clipPath id="zoneClip0"><rect x="10" y="10" width="180" height="120"></rect></clipPath>
          <clipPath id="zoneClip1"><rect x="200" y="10" width="190" height="120"></rect></clipPath>
          <clipPath id="zoneClip2"><rect x="10" y="140" width="180" height="120"></rect></clipPath>
          <clipPath id="zoneClip3"><rect x="200" y="140" width="190" height="120"></rect></clipPath>
          <clipPath id="zoneClip4"><rect x="10" y="270" width="380" height="120"></rect></clipPath>
        </defs>

        <rect class="plan-zone" data-service="0" x="10" y="10" width="180" height="120" tabindex="0" role="button" aria-label="Design and space planning services"></rect>
        <image class="zone-photo" data-service="0" x="10" y="10" width="180" height="120" clip-path="url(#zoneClip0)" preserveAspectRatio="xMidYMid slice" href="/assets/gallery/real-living-room-1.jpg"></image>
        <rect class="zone-wash" data-service="0" x="10" y="10" width="180" height="120" clip-path="url(#zoneClip0)"></rect>
        <text class="plan-label" x="30" y="80">Design &amp; Planning</text>

        <rect class="plan-zone" data-service="1" x="200" y="10" width="190" height="120" tabindex="0" role="button" aria-label="Lighting, landscape and finishes services"></rect>
        <image class="zone-photo" data-service="1" x="200" y="10" width="190" height="120" clip-path="url(#zoneClip1)" preserveAspectRatio="xMidYMid slice" href="/assets/gallery/styles/dining-room.jpg"></image>
        <rect class="zone-wash" data-service="1" x="200" y="10" width="190" height="120" clip-path="url(#zoneClip1)"></rect>
        <text class="plan-label" x="220" y="80">Lighting &amp; Finishes</text>

        <rect class="plan-zone china" data-service="2" x="10" y="140" width="180" height="120" tabindex="0" role="button" aria-label="Italy and China Roadmap"></rect>
        <image class="zone-photo" data-service="2" x="10" y="140" width="180" height="120" clip-path="url(#zoneClip2)" preserveAspectRatio="xMidYMid slice" href="/assets/gallery/architecture/classical-villa-day.jpg"></image>
        <rect class="zone-wash" data-service="2" x="10" y="140" width="180" height="120" clip-path="url(#zoneClip2)"></rect>
        <text class="plan-label" x="30" y="210">Italy &amp; China Roadmap</text>

        <rect class="plan-zone" data-service="3" x="200" y="140" width="190" height="120" tabindex="0" role="button" aria-label="Execution and delivery services"></rect>
        <image class="zone-photo" data-service="3" x="200" y="140" width="190" height="120" clip-path="url(#zoneClip3)" preserveAspectRatio="xMidYMid slice" href="/assets/gallery/real-walk-in-wardrobe.jpg"></image>
        <rect class="zone-wash" data-service="3" x="200" y="140" width="190" height="120" clip-path="url(#zoneClip3)"></rect>
        <text class="plan-label" x="220" y="210">Execution &amp; Delivery</text>

        <rect class="plan-zone" data-service="4" x="10" y="270" width="380" height="120" tabindex="0" role="button" aria-label="Furniture and design documentation services"></rect>
        <image class="zone-photo" data-service="4" x="10" y="270" width="380" height="120" clip-path="url(#zoneClip4)" preserveAspectRatio="xMidYMid slice" href="/assets/gallery/styles/modern-living-1.jpg"></image>
        <rect class="zone-wash" data-service="4" x="10" y="270" width="380" height="120" clip-path="url(#zoneClip4)"></rect>
        <text class="plan-label" x="30" y="335">Furniture &amp; 3D/2D Design</text>
      </svg>
    </div>
  </div>
</section>

<section id="china" class="room">
  <div class="china-grid">
    <div>
      <p class="eyebrow">Signature Capability</p>
      <h2>The Italy &amp; China Roadmap.</h2>
      <p>A rare capability for a Hyderabad studio: White Dot delivers high-end luxury interiors in direct collaboration with partners in Italy and China — sourcing, fabrication, and installation coordinated across borders, without compromising our own detailing standards.</p>
      <p>It's how a number of our most ambitious residential and clubhouse commissions were made possible, expanding our design narrative beyond borders.</p>
      <div class="china-badges">
        <div class="c-badge"><span class="c-mark">—</span><p>Cross-border sourcing &amp; fabrication network</p></div>
        <div class="c-badge"><span class="c-mark">—</span><p>Direct developer &amp; client collaboration with Italy &amp; China</p></div>
        <div class="c-badge"><span class="c-mark">—</span><p>Luxury-grade finish standards, delivered end-to-end</p></div>
      </div>
    </div>
    <div class="china-visual">
      <div class="cv-route">
        <svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram of a design and delivery route connecting India to Italy and China">
          <path class="route-line" d="M32 130 C 70 60, 120 30, 160 42"></path>
          <path class="route-line" d="M32 130 C 110 152, 210 140, 288 96"></path>
          <circle class="route-node" cx="32" cy="130" r="7"></circle>
          <circle class="route-dot" cx="32" cy="130" r="2.4"></circle>
          <circle class="route-node" cx="160" cy="42" r="7"></circle>
          <circle class="route-dot" cx="160" cy="42" r="2.4"></circle>
          <circle class="route-node" cx="288" cy="96" r="7"></circle>
          <circle class="route-dot" cx="288" cy="96" r="2.4"></circle>

          <svg class="route-map route-map-india" x="6" y="136" width="28" height="28" viewBox="0 0 100 100"><title>India</title>
            <g transform="translate(-631.192 -335.766) scale(0.96330)"><path d="M695.82,368.99 L695.93,370.90 L696.91,370.58 L697.99,371.91 L699.83,372.57 L699.95,373.29 L702.18,374.37 L700.54,376.00 L699.61,378.88 L707.08,383.03 L708.64,383.50 L710.89,383.12 L712.35,383.73 L712.56,384.53 L713.98,385.39 L715.26,385.20 L715.67,385.90 L721.94,386.55 L722.14,381.82 L723.48,381.22 L724.25,381.93 L723.97,383.03 L724.37,383.67 L723.94,384.11 L725.09,385.24 L726.82,385.60 L728.45,385.01 L733.09,385.12 L733.32,383.75 L731.95,382.91 L732.06,382.28 L734.63,381.90 L736.61,379.52 L738.03,379.20 L740.45,377.34 L742.60,378.22 L744.42,376.91 L745.32,377.55 L744.70,378.59 L745.54,378.18 L745.95,379.09 L745.11,380.21 L747.34,380.35 L748.09,381.57 L746.78,382.82 L747.41,384.30 L746.37,383.63 L744.85,383.85 L741.87,385.92 L741.89,387.66 L740.34,389.89 L740.70,390.73 L739.07,394.32 L736.82,393.75 L736.93,396.58 L736.36,396.89 L736.33,399.31 L735.65,400.04 L735.12,399.61 L734.71,400.07 L733.78,394.91 L732.89,394.90 L732.02,397.05 L731.51,396.38 L731.17,396.67 L730.75,395.22 L731.31,393.66 L732.74,393.34 L733.73,391.24 L734.41,391.05 L733.23,390.35 L727.01,389.97 L726.56,387.12 L725.71,387.76 L724.72,386.51 L724.19,387.00 L722.90,386.03 L723.10,386.63 L722.10,388.13 L724.54,390.08 L723.15,390.29 L721.93,392.02 L723.90,393.10 L723.46,394.93 L723.90,396.21 L724.47,396.42 L724.82,401.04 L724.28,400.77 L723.96,401.25 L723.67,399.63 L723.51,401.02 L722.21,401.10 L722.42,399.58 L721.70,398.87 L722.31,399.63 L721.72,400.53 L718.67,402.29 L718.99,403.89 L718.36,405.05 L716.86,406.29 L714.15,406.70 L713.96,407.18 L714.69,407.09 L710.94,411.02 L706.04,414.52 L705.76,416.09 L703.03,416.74 L702.16,418.42 L701.23,418.02 L700.24,418.55 L699.57,420.40 L700.28,424.97 L699.86,424.31 L699.59,424.62 L700.38,425.32 L698.55,431.18 L698.99,431.51 L698.96,433.99 L697.49,434.17 L696.44,436.13 L696.66,436.79 L697.76,437.19 L694.99,437.43 L693.97,439.46 L692.45,440.33 L689.75,438.00 L689.16,435.12 L685.23,427.61 L683.65,422.07 L680.72,416.39 L679.42,410.00 L679.79,408.88 L679.22,408.71 L679.24,408.06 L679.74,408.13 L679.18,407.87 L678.84,406.49 L679.47,403.99 L678.69,401.62 L680.09,400.76 L678.49,400.92 L678.93,400.09 L678.43,400.08 L678.52,399.53 L679.24,399.30 L677.48,399.19 L677.74,399.74 L677.07,400.54 L677.68,401.42 L677.01,402.54 L674.23,403.79 L672.72,403.48 L668.46,399.13 L668.69,398.69 L669.32,399.15 L671.85,398.28 L672.73,396.72 L670.41,397.72 L669.21,397.45 L667.54,396.41 L666.91,395.25 L667.92,394.39 L666.40,395.17 L666.21,394.38 L667.78,394.05 L667.94,392.98 L670.81,393.44 L672.73,392.68 L673.37,393.21 L674.29,392.72 L673.18,388.81 L672.10,388.69 L671.64,388.06 L671.77,386.20 L669.97,385.47 L670.06,384.28 L672.49,381.43 L673.60,382.43 L676.61,381.63 L677.93,379.13 L679.51,378.24 L680.85,375.34 L682.05,374.83 L682.30,373.72 L684.36,371.77 L684.14,369.21 L686.30,367.90 L684.51,366.98 L684.45,366.11 L683.58,366.07 L682.59,364.67 L683.00,363.61 L682.51,362.89 L683.29,362.13 L682.31,361.70 L682.00,360.67 L682.47,359.74 L683.42,359.36 L687.38,360.25 L689.86,359.46 L693.24,356.86 L693.93,356.92 L694.60,359.74 L696.53,360.93 L695.85,361.91 L696.06,363.63 L697.00,364.73 L697.23,366.96 L696.39,367.43 L695.78,366.64 L694.91,366.81 L695.82,368.99 Z"></path></g>
          </svg>

          <svg class="route-map route-map-italy" x="140" y="2" width="28" height="28" viewBox="0 0 100 100"><title>Italy</title>
            <g transform="translate(-1044.216 -664.609) scale(2.14494)"><path d="M513.34,315.86 L512.44,316.91 L513.15,317.25 L512.75,318.02 L513.06,318.05 L513.02,318.72 L513.83,319.51 L513.40,319.62 L513.58,319.46 L513.14,318.89 L512.69,319.13 L511.96,318.89 L511.47,319.42 L509.79,320.10 L509.96,319.79 L509.34,320.19 L509.21,321.00 L510.04,322.09 L509.65,322.76 L509.36,322.62 L509.27,323.05 L509.69,325.01 L510.51,325.90 L512.96,327.54 L514.22,330.92 L515.70,332.61 L517.47,333.78 L520.26,333.92 L520.22,334.44 L519.56,334.95 L519.52,335.36 L522.90,337.03 L525.29,338.54 L526.71,340.13 L526.78,340.56 L526.38,341.59 L525.63,341.17 L525.04,339.92 L523.72,339.70 L523.11,339.10 L522.41,339.26 L521.68,340.44 L521.27,341.86 L521.48,342.25 L522.12,342.47 L522.93,343.19 L523.10,344.57 L522.89,344.85 L522.47,344.78 L521.53,345.28 L521.33,346.68 L520.59,347.25 L519.96,348.34 L519.03,348.35 L518.81,348.02 L518.80,347.51 L519.30,347.06 L519.53,346.42 L519.46,345.95 L519.72,345.60 L520.35,345.43 L520.39,344.78 L520.10,344.48 L519.87,343.29 L518.94,340.98 L517.82,340.69 L516.86,340.07 L516.85,339.22 L516.34,338.49 L515.14,338.75 L515.48,338.27 L515.05,337.96 L514.31,337.96 L513.44,336.39 L512.07,336.19 L511.63,336.36 L510.35,335.52 L508.79,333.76 L508.03,333.23 L507.56,332.45 L506.60,331.94 L506.06,331.96 L506.29,331.81 L506.24,331.51 L504.95,329.99 L504.41,329.87 L504.42,328.96 L503.86,327.77 L503.65,326.46 L503.10,325.81 L502.21,325.49 L500.97,324.64 L499.50,324.24 L498.90,324.54 L497.36,326.37 L495.93,326.79 L495.90,326.41 L496.44,325.56 L496.33,325.25 L495.44,325.35 L494.26,324.58 L494.10,323.89 L494.63,323.08 L494.52,322.65 L493.81,322.28 L493.52,321.70 L493.68,321.40 L494.10,321.43 L494.76,321.02 L494.97,320.38 L494.00,319.14 L494.00,318.72 L494.60,318.28 L494.91,318.46 L496.06,318.07 L496.94,318.19 L497.70,317.33 L497.62,316.88 L498.39,316.18 L498.58,316.23 L498.64,316.99 L499.15,317.53 L499.65,317.67 L499.54,317.99 L500.03,318.66 L500.29,318.48 L500.22,317.77 L500.86,316.82 L500.89,316.06 L501.36,316.03 L501.64,316.74 L502.80,316.52 L503.08,317.02 L503.33,317.02 L503.07,316.02 L503.21,315.55 L504.17,315.75 L504.23,314.47 L505.75,314.83 L506.46,314.02 L507.95,313.97 L509.05,313.58 L509.01,314.18 L509.67,315.13 L513.34,315.86 Z M501.93,337.70 L502.41,339.11 L501.96,339.96 L502.14,340.88 L501.73,343.96 L500.31,343.70 L500.06,344.69 L499.17,344.82 L498.52,343.82 L498.47,342.82 L498.88,341.52 L498.49,341.24 L498.67,339.87 L497.88,338.55 L497.97,337.58 L498.36,337.83 L498.95,337.81 L499.65,337.44 L500.79,336.30 L501.88,337.19 L501.70,337.51 L501.93,337.70 Z M518.61,347.35 L517.65,348.89 L517.27,350.05 L517.82,351.46 L517.32,352.21 L517.31,352.74 L515.60,352.35 L514.92,351.49 L513.63,351.17 L511.17,349.65 L510.37,349.56 L509.80,348.76 L510.11,347.94 L510.64,347.48 L511.11,348.00 L511.83,347.45 L512.20,347.45 L513.60,348.19 L515.61,347.96 L516.40,347.53 L517.33,347.58 L518.39,347.09 L518.78,347.17 L518.61,347.35 Z"></path></g>
          </svg>

          <svg class="route-map route-map-china" x="258" y="84" width="28" height="28" viewBox="0 0 100 100"><title>China</title>
            <g transform="translate(-325.575 -120.434) scale(0.48949)"><path d="M786.10,406.01 L786.45,407.01 L783.80,410.57 L782.26,411.24 L779.97,410.31 L779.86,408.04 L781.54,406.33 L786.10,406.01 Z M821.47,285.26 L827.53,287.54 L829.47,290.68 L832.98,300.31 L832.86,302.09 L834.12,303.09 L838.33,303.87 L841.29,306.12 L842.44,310.97 L846.69,310.94 L848.22,309.49 L851.79,308.19 L852.83,308.69 L853.08,310.94 L851.44,312.66 L850.58,316.96 L848.48,321.44 L844.94,320.66 L842.50,322.57 L843.27,328.28 L842.74,330.10 L840.94,330.77 L841.22,331.50 L839.46,329.74 L838.89,331.83 L836.72,333.38 L834.26,333.57 L834.55,335.81 L830.61,334.56 L828.49,337.61 L823.66,341.21 L819.65,342.39 L816.31,345.04 L814.95,345.52 L814.79,344.84 L816.40,344.17 L816.79,343.16 L815.24,342.59 L818.04,339.10 L816.83,337.35 L814.98,337.62 L813.03,340.09 L809.97,341.84 L808.81,343.90 L805.46,344.07 L805.10,346.62 L808.71,347.98 L809.19,350.95 L811.01,351.11 L813.79,348.72 L816.28,350.04 L819.17,350.24 L818.25,352.24 L817.11,351.79 L813.96,352.93 L813.47,354.68 L812.20,354.43 L812.48,355.18 L809.34,359.08 L812.43,361.03 L814.08,366.43 L816.89,369.22 L813.14,368.27 L811.79,368.82 L813.69,368.67 L816.96,372.16 L812.23,374.35 L815.22,374.15 L817.53,375.55 L815.91,376.79 L817.21,376.77 L817.07,377.91 L815.75,377.92 L816.21,380.59 L814.90,380.48 L813.78,381.49 L811.93,385.69 L810.53,385.34 L811.35,386.74 L809.27,387.40 L810.61,387.77 L810.63,389.67 L809.38,389.49 L809.68,390.16 L808.81,390.23 L807.91,392.04 L805.63,392.49 L806.23,393.19 L804.30,395.20 L803.01,395.02 L801.78,397.15 L794.88,398.46 L793.49,396.68 L793.58,399.33 L784.76,402.00 L784.04,403.17 L785.06,404.62 L783.96,405.21 L782.67,403.26 L783.42,401.57 L782.27,400.93 L781.03,401.69 L779.67,400.31 L778.69,401.34 L776.18,401.19 L774.25,400.07 L774.57,397.66 L771.94,397.22 L770.35,395.94 L766.61,398.38 L765.71,397.64 L763.92,398.65 L762.48,397.74 L761.52,398.86 L760.34,398.54 L760.39,402.53 L759.05,402.41 L758.58,400.74 L755.96,401.56 L755.31,399.92 L753.23,399.54 L754.16,397.10 L752.36,396.40 L752.28,393.57 L748.71,394.21 L748.76,391.57 L751.78,388.20 L752.01,385.61 L751.76,382.86 L750.77,382.93 L748.98,379.93 L748.03,380.82 L745.22,380.29 L745.95,379.09 L745.54,378.17 L744.70,378.58 L745.32,377.54 L744.42,376.91 L742.61,378.22 L740.45,377.34 L733.03,382.36 L727.43,380.53 L724.37,383.67 L723.61,381.23 L720.81,382.10 L717.98,381.19 L716.24,381.80 L705.15,374.07 L703.39,374.04 L702.53,375.01 L696.91,370.57 L695.93,370.90 L694.90,366.90 L697.23,366.96 L696.05,363.63 L696.43,360.77 L694.59,359.74 L693.92,356.92 L688.69,355.79 L687.74,352.88 L683.63,351.18 L685.71,350.30 L684.85,346.50 L681.88,345.65 L681.54,342.95 L682.55,340.78 L686.84,338.64 L687.28,339.82 L689.08,339.65 L690.73,337.18 L694.15,336.99 L695.88,335.18 L700.07,333.37 L699.87,331.02 L701.62,329.12 L700.41,325.51 L700.76,323.09 L699.05,322.42 L704.16,320.57 L706.49,321.46 L706.74,320.28 L705.91,319.59 L707.91,313.14 L712.84,314.60 L714.80,313.64 L715.39,308.46 L717.80,307.54 L718.74,305.15 L721.35,304.85 L721.81,307.43 L724.81,309.75 L728.36,311.11 L730.37,315.68 L729.34,319.87 L729.95,321.18 L737.35,322.18 L740.71,324.51 L742.50,324.80 L745.40,330.80 L759.74,331.49 L761.60,332.93 L765.96,334.46 L768.17,333.99 L768.17,334.81 L769.53,335.04 L774.55,332.44 L781.76,331.87 L784.74,330.60 L786.44,328.42 L789.04,327.00 L787.55,324.45 L788.94,321.70 L793.68,322.96 L796.41,320.41 L799.56,320.14 L802.03,316.80 L804.19,316.50 L804.49,315.59 L811.30,315.24 L810.86,313.28 L807.46,309.83 L805.41,309.81 L804.24,311.21 L802.58,310.30 L800.16,311.07 L799.11,309.21 L802.36,301.99 L805.70,303.33 L809.59,300.94 L809.32,299.45 L813.77,291.89 L813.51,289.73 L811.86,289.43 L811.93,288.71 L814.43,286.40 L821.47,285.26 Z"></path></g>
          </svg>
        </svg>
      </div>
      <div class="cv-label">India, Italy &amp; China Roadmap</div>
      <div class="cv-sub">Purchase, delivery &amp; installation coordinated across borders for our high-end luxury commissions.</div>
    </div>
  </div>
</section>

<section id="styles" class="room">
  <div class="p-head">
    <p class="eyebrow">04 — Design Styles</p>
    <h2>Signatures across every room.</h2>
  </div>

  <div class="style-block">
    <div class="style-block-head">
      <h3>Kids' Rooms</h3>
      <span class="style-idx">01</span>
    </div>
    <div class="style-grid">
      <div class="style-card"><img src="/assets/gallery/styles/kids-room-1.jpg" alt="Kids' room with jungle mural wallpaper and twin monogrammed beds" loading="lazy"></div>
      <div class="style-card"><img src="/assets/gallery/styles/kids-room-2.jpg" alt="Pastel pink princess-themed twin bedroom with starlit ceiling" loading="lazy"></div>
      <div class="style-card"><img src="/assets/gallery/styles/kids-room-3.jpg" alt="Pastel pink twin bedroom with arched drapery headboards" loading="lazy"></div>
    </div>
  </div>

  <div class="style-block">
    <div class="style-block-head">
      <h3>Modern Living Rooms</h3>
      <span class="style-idx">02</span>
    </div>
    <div class="style-grid">
      <div class="style-card"><img src="/assets/gallery/styles/modern-living-1.jpg" alt="Modern living room with circular ceiling feature and curved sofas" loading="lazy"></div>
      <div class="style-card"><img src="/assets/gallery/styles/modern-living-2.jpg" alt="Modern living room with marble TV wall and floral wallpaper accent" loading="lazy"></div>
      <div class="style-card"><img src="/assets/gallery/styles/modern-living-3.jpg" alt="Modern living room with cherry blossom mural and curved seating" loading="lazy"></div>
    </div>
  </div>

  <div class="style-block">
    <div class="style-block-head">
      <h3>India Modern Bedrooms</h3>
      <span class="style-idx">03</span>
    </div>
    <div class="style-grid">
      <div class="style-card"><img src="/assets/gallery/styles/modern-bedroom-2.jpg" alt="Warm walnut bedroom with gallery wall art and upholstered headboard" loading="lazy"></div>
      <div class="style-card"><img src="/assets/gallery/styles/modern-bedroom-vanity.jpg" alt="Built-in dressing nook with arched mirror and walnut cabinetry" loading="lazy"></div>
      <div class="style-card"><img src="/assets/gallery/styles/luxury-bedroom.jpg" alt="Luxury bedroom with navy and gold detailing and floral wall art" loading="lazy"></div>
    </div>
  </div>

  <div class="style-block">
    <div class="style-block-head">
      <h3>Kitchens &amp; Dining</h3>
      <span class="style-idx">04</span>
    </div>
    <div class="style-grid">
      <div class="style-card"><img src="/assets/gallery/styles/modern-kitchen-2.jpg" alt="Walnut and marble kitchen with fluted island and gold accents" loading="lazy"></div>
      <div class="style-card"><img src="/assets/gallery/styles/modern-kitchen-sink-detail.jpg" alt="Kitchen sink detail with brass faucet, marble backsplash and lit shelving" loading="lazy"></div>
      <div class="style-card"><img src="/assets/gallery/styles/dining-room.jpg" alt="Formal dining room with brass pendant lighting and display cabinetry" loading="lazy"></div>
    </div>
  </div>
</section>

<section id="architecture">
  <div class="p-head">
    <p class="eyebrow">05 — Architecture Projects</p>
    <h2>Elevations &amp; building design.</h2>
  </div>

  <div class="arch-proj">
    <div class="arch-media"><img src="/assets/gallery/architecture/contemporary-facade.jpg" alt="Contemporary residential facade with wood cladding, stone panels, and terraced greenery" width="1280" height="854"></div>
    <div class="arch-info">
      <p class="eyebrow">Elevation Study</p>
      <span class="arch-idx">01 / 02</span>
      <h3>Contemporary Villa — Facade</h3>
      <p class="arch-meta">Wood &amp; stone cladding · Terraced planters · Sculptural balcony forms</p>
    </div>
  </div>

  <div class="arch-proj rev">
    <div class="arch-media">
      <div class="arch-mosaic">
        <a class="arch-mosaic-item" href="/assets/gallery/architecture/classical-villa-day.jpg" target="_blank" rel="noopener"><img src="/assets/gallery/architecture/classical-villa-day.jpg" alt="Classical white villa front elevation with arched windows and iron gate"><span class="arch-mosaic-name">Front Elevation — Day</span></a>
        <a class="arch-mosaic-item" href="/assets/gallery/architecture/classical-villa-aerial-night.jpg" target="_blank" rel="noopener"><img src="/assets/gallery/architecture/classical-villa-aerial-night.jpg" alt="Aerial night view of classical villa with rooftop pool and lounge"><span class="arch-mosaic-name">Aerial View — Night</span></a>
        <a class="arch-mosaic-item" href="/assets/gallery/architecture/classical-villa-rooftop-night.jpg" target="_blank" rel="noopener"><img src="/assets/gallery/architecture/classical-villa-rooftop-night.jpg" alt="Rooftop terrace at night with pergola, seating, and outdoor screen"><span class="arch-mosaic-name">Rooftop Terrace — Night</span></a>
      </div>
    </div>
    <div class="arch-info">
      <p class="eyebrow">Elevation &amp; Rooftop Design</p>
      <span class="arch-idx">02 / 02</span>
      <h3>Classical Villa — Elevation &amp; Rooftop</h3>
      <p class="arch-meta">Arched stone facade · Wrought-iron gate &amp; balconies · Rooftop lounge, pool &amp; outdoor cinema</p>
    </div>
  </div>

  <div class="style-block">
    <div class="style-block-head">
      <h3>From Our Portfolio</h3>
    </div>
    <div class="style-grid">
      <figure class="style-card"><img src="/assets/gallery/real-living-room-1.jpg" alt="Living room with wood-beamed ceiling, sculptural stone feature wall, and three-piece leather sofa set" loading="lazy"><figcaption>Living Room — Beamed Ceiling</figcaption></figure>
      <figure class="style-card"><img src="/assets/gallery/real-living-room-2.jpg" alt="Living room side angle showing sheer drapery, ceiling AC unit, and marble flooring" loading="lazy"><figcaption>Living Room — Marble Flooring</figcaption></figure>
      <figure class="style-card"><img src="/assets/gallery/real-kitchen-wide.jpg" alt="Wide U-shaped kitchen with handleless cabinetry and granite countertops" loading="lazy"><figcaption>Kitchen — U-Shaped Layout</figcaption></figure>
      <figure class="style-card"><img src="/assets/gallery/real-kitchen-pantry.jpg" alt="Tall kitchen pantry unit with integrated microwave and oven" loading="lazy"><figcaption>Kitchen — Pantry Unit</figcaption></figure>
      <figure class="style-card"><img src="/assets/gallery/real-kitchen-fridge.jpg" alt="Kitchen corner with sink and smart French-door refrigerator" loading="lazy"><figcaption>Kitchen — Sink &amp; Fridge Corner</figcaption></figure>
      <figure class="style-card"><img src="/assets/gallery/real-staircase-landing.jpg" alt="Staircase landing with rose-gold glass railing, fluted wall panelling, and pendant lighting" loading="lazy"><figcaption>Staircase Landing</figcaption></figure>
      <figure class="style-card"><img src="/assets/gallery/real-walk-in-wardrobe.jpg" alt="Walk-in wardrobe with brass-trimmed glass-front cabinetry and built-in drawers" loading="lazy"><figcaption>Walk-In Wardrobe</figcaption></figure>
    </div>
  </div>
</section>

<section id="process" class="room room-warm">
  <div class="head">
    <p class="eyebrow">06 — Design Process</p>
    <h2>From first sketch to final key.</h2>
  </div>
  <div class="step"><span class="step-num">01</span><h3>Discovery</h3><p>We spend time understanding the space and how the family actually lives, before a single line is drawn.</p></div>
  <div class="step"><span class="step-num">02</span><h3>Concept &amp; Space Planning</h3><p>A spatial narrative and material palette, developed alongside detailed space planning for how each room will function.</p></div>
  <div class="step"><span class="step-num">03</span><h3>Design Development</h3><p>Detailed architecture, lighting, and 3D &amp; 2D drawings, refined room by room before anything is built.</p></div>
  <div class="step"><span class="step-num">04</span><h3>Procurement &amp; Turnkey Execution</h3><p>Purchase, delivery, installation, and project coordination — including Italy &amp; China Roadmap sourcing for select luxury commissions.</p></div>
  <div class="step"><span class="step-num">05</span><h3>Styling &amp; Reveal</h3><p>Furniture arrangement and final styling, walked through exactly as the space is meant to be lived in.</p></div>
</section>

<section id="why" class="room">
  <div class="grid">
    <div>
      <p class="eyebrow">07 — Why White Dot</p>
      <h2 style="margin-top:20px;">A studio built for people who notice the difference.</h2>
    </div>
    <div class="why-list">
      <div class="why-item"><span class="mark">—</span><p>Direct founder involvement on every commission, from first sketch to final styling.</p></div>
      <div class="why-item"><span class="mark">—</span><p>300+ interior projects delivered across Hyderabad for leading developers and homeowners.</p></div>
      <div class="why-item"><span class="mark">—</span><p>A rare cross-border capability — the Italy &amp; China Roadmap — for high-end luxury delivery.</p></div>
      <div class="why-item"><span class="mark">—</span><p>Turnkey delivery: design, procurement, and installation, handled end-to-end under one studio.</p></div>
    </div>
  </div>
</section>

<!--
  Testimonials section intentionally omitted from this build.
  The original template's quotes were invented placeholders (European clients, fictional projects)
  and have been removed rather than published. Add a real #testimonials section here once the
  client supplies genuine, permissioned client quotes — do not reintroduce placeholder text.
-->

<section id="contact" class="room">
  <div class="grid">
    <div>
      <p class="eyebrow">08 — Begin a Project</p>
      <h2 style="margin-top:20px;">Let's design something that's felt.</h2>
      <div class="c-details">
        <div><span class="c-label">Visit</span><span>White Dot Design Company, 3rd Floor, Myscape Weave, Myscape Rd, Financial District, Nanakramguda, Hyderabad, Telangana 500032</span></div>
        <div><span class="c-label">Call</span><a href="tel:+919704155404">+91 97041 55404</a></div>
        <div><span class="c-label">Email</span><a href="mailto:hello@whitedotdesigns.com">hello@whitedotdesigns.com</a></div>
      </div>
      <div class="map-embed">
        <iframe
          src="https://www.google.com/maps?q=Myscape+Weave+Myscape+Rd+Financial+District+Nanakramguda+Hyderabad+Telangana+500032&output=embed"
          title="Map showing White Dot Design Company's office in Financial District, Nanakramguda, Hyderabad"
         
          referrerpolicy="no-referrer-when-downgrade">
        </iframe>
      </div>
    </div>
    <form id="enquiryForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
      <!-- NOTE FOR CLIENT / DEV: replace YOUR_FORM_ID with a real Formspree (or EmailJS / serverless) endpoint before launch. -->
      <div class="field">
        <label for="cf-name">Name</label>
        <input type="text" id="cf-name" name="name" placeholder="Your full name" autocomplete="name" required>
      </div>
      <div class="field">
        <label for="cf-email">Email</label>
        <input type="email" id="cf-email" name="email" placeholder="you@email.com" autocomplete="email" required>
      </div>
      <div class="field">
        <label for="cf-project">Project</label>
        <textarea id="cf-project" name="project" rows="2" placeholder="Tell us about the space" required></textarea>
      </div>
      <button class="submit" type="submit"><span>Send Enquiry</span></button>
      <p class="form-status" id="formStatus" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>

<a id="instagram-float" href="https://www.instagram.com/whitedotdesign?igsh=MTU2a3R3aWUzY2JlZw==" target="_blank" rel="noopener" aria-label="Follow White Dot Design Company on Instagram">
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="#fff" stroke-width="1.8"/>
    <circle cx="12" cy="12" r="4.3" stroke="#fff" stroke-width="1.8"/>
    <circle cx="17.5" cy="6.5" r="1.15" fill="#fff"/>
  </svg>
</a>

<a id="whatsapp-float" href="https://wa.me/919704155404" target="_blank" rel="noopener" aria-label="Chat with White Dot Design Company on WhatsApp">
  <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M16 2.6C8.6 2.6 2.6 8.6 2.6 16c0 2.5.7 4.9 1.9 7L2.6 29.4l6.6-1.7c2 1.1 4.3 1.7 6.8 1.7 7.4 0 13.4-6 13.4-13.4S23.4 2.6 16 2.6z" fill="#fff"/>
    <path d="M16 4.6C9.7 4.6 4.6 9.7 4.6 16c0 2.3.7 4.4 1.8 6.2l-1.2 4.4 4.5-1.2c1.7 1 3.7 1.6 5.8 1.6 6.3 0 11.4-5.1 11.4-11.4S22.3 4.6 16 4.6z" fill="#1f9d55"/>
    <path d="M22.1 19.2c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1.1 2.8 1.2 3c.1.2 2.1 3.2 5 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.4z" fill="#fff"/>
  </svg>
</a>

`;
