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
    <h2>Trusted by Hyderabad's leading developers.</h2>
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
    <div class="mat m-stone"><span class="m-num">01.</span><h3>Materiality &amp; Texture</h3><p>Rich, tactile materials — natural stone, brushed steel, fine wood veneers — chosen for how they age, not how they photograph.</p><div class="m-shape"></div></div>
    <div class="mat m-glass"><span class="m-num">02.</span><h3>Quiet Luxury Aesthetic</h3><p>An understated palette of warm neutrals, charcoals, and soft metallics. Refined over extravagant, always.</p><div class="m-shape"></div></div>
    <div class="mat m-metal"><span class="m-num">03.</span><h3>Smart Living Integration</h3><p>Lighting, temperature, security, and entertainment automated seamlessly — with minimal visible technology.</p><div class="m-shape"></div></div>
    <div class="mat m-light"><span class="m-num">04.</span><h3>Spatial Experience</h3><p>Flow between private and social zones, layered lighting, and acoustic comfort through thoughtful zoning.</p><div class="m-shape"></div></div>
    <div class="mat m-wood"><span class="m-num">05.</span><h3>Personalisation &amp; Eclecticism</h3><p>Global cues blended with culturally resonant elements — curated art, sculpture, and storytelling through interiors.</p><div class="m-shape"></div></div>
    <div class="mat m-fabric"><span class="m-num">06.</span><h3>Functional Luxury</h3><p>Custom furniture and built-ins — walk-in wardrobes, concealed storage, bespoke kitchen and bath design.</p><div class="m-shape"></div></div>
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
        <rect class="plan-zone" data-service="0" x="10" y="10" width="180" height="120" tabindex="0" role="button" aria-label="Design and space planning services"></rect>
        <text class="plan-label" x="30" y="80">Design &amp; Planning</text>

        <rect class="plan-zone" data-service="1" x="200" y="10" width="190" height="120" tabindex="0" role="button" aria-label="Lighting, landscape and finishes services"></rect>
        <text class="plan-label" x="220" y="80">Lighting &amp; Finishes</text>

        <rect class="plan-zone china" data-service="2" x="10" y="140" width="180" height="120" tabindex="0" role="button" aria-label="Italy and China Roadmap"></rect>
        <text class="plan-label" x="30" y="210">Italy &amp; China Roadmap</text>

        <rect class="plan-zone" data-service="3" x="200" y="140" width="190" height="120" tabindex="0" role="button" aria-label="Execution and delivery services"></rect>
        <text class="plan-label" x="220" y="210">Execution &amp; Delivery</text>

        <rect class="plan-zone" data-service="4" x="10" y="270" width="380" height="120" tabindex="0" role="button" aria-label="Furniture and design documentation services"></rect>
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
        <svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram of a design and delivery route connecting Hyderabad to Italy and China">
          <path class="route-line" d="M32 130 C 70 60, 120 30, 160 42 C 200 54, 235 72, 288 96"></path>
          <circle class="route-node" cx="32" cy="130" r="7"></circle>
          <circle class="route-dot" cx="32" cy="130" r="2.4"></circle>
          <circle class="route-node" cx="160" cy="42" r="7"></circle>
          <circle class="route-dot" cx="160" cy="42" r="2.4"></circle>
          <circle class="route-node" cx="288" cy="96" r="7"></circle>
          <circle class="route-dot" cx="288" cy="96" r="2.4"></circle>
          <text class="route-label" x="0" y="153">Hyderabad</text>
          <text class="route-label" x="136" y="26">Italy</text>
          <text class="route-label" x="252" y="120">China</text>
        </svg>
      </div>
      <div class="cv-label">Italy &amp; China Roadmap</div>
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
