/* ---------- data used by pages ---------- */
const SERVICES_LONG = [
  ['ring', 'Wedding Planning', 'Full-service wedding design and coordination. Ceremony styling, reception décor, vendor management and day-of execution.'],
  ['cake', 'Birthday Celebrations', 'Milestone birthdays, surprise parties and themed celebrations with custom décor, entertainment and seamless hosting.'],
  ['brief', 'Corporate Events', 'Product launches, galas, conferences, team offsites and executive dinners delivered with polish and precision.'],
  ['heart', 'Anniversaries & Private Parties', 'Intimate dinners, surprise celebrations and exclusive private gatherings tailored to your story.'],
  ['cap', 'Graduation Parties', 'Celebrate academic achievements with stylish setups, photo moments and memorable experiences.'],
  ['sun', 'Outdoor Events & Venue Styling', 'Tented receptions, garden parties, destination events and complete venue transformations.'],
  ['flower', 'Decoration & Florals', 'Luxury tablescapes, floral design, lighting, balloon installations and custom creative elements.'],
  ['clip', 'Full Event Coordination', 'Day-of coordination, timeline management, vendor liaison and on-site problem solving so you can simply enjoy.']
];
const HOME_SERVICES = [
  ['arch', 'Wedding Planning', 'From intimate ceremonies to grand celebrations. Full-service planning, décor, coordination and styling.'],
  ['birthday', 'Birthday Celebrations', 'Milestone birthdays, surprise parties and themed celebrations crafted with creativity and flair.'],
  ['restaurant', 'Corporate Events', 'Product launches, galas, team offsites and executive dinners with impeccable attention to detail.'],
  ['tent', 'Outdoor & Private Parties', 'Garden parties, tented receptions, anniversaries and exclusive private gatherings.'],
  ['rose', 'Decoration & Venue Styling', 'Transform any space with luxury florals, lighting, tablescapes and custom installations.'],
  ['gold', 'Event Coordination', 'Day-of coordination, vendor management and seamless execution so you can enjoy every moment.']
];
const GALLERY = [
  ['arch', 'Garden wedding arch', 'Weddings', 'wide'], ['birthday', 'Black and red birthday wall', 'Birthdays', 'tall'], ['rose', 'Rose-gold décor', 'Décor', ''],
  ['gold', 'Gold balloon styling', 'Birthdays', 'tall'], ['tent', 'Tented reception', 'Weddings', ''], ['restaurant', 'Private dining', 'Dining', 'wide'],
  ['nile', 'Premium beer', 'Drinks', ''], ['carling', 'Carling Black Label', 'Drinks', '']
];
const FAQS = [
  ['How do I book an event?', 'Open Book Event, tell us your date, guest count, event type and vision, then send it. We reply within 24 hours to arrange a consultation.'],
  ['How much will my event cost?', 'Every event is different, so we prepare a tailored quote after speaking with you. Choose a package as a starting point, or tell us what you have in mind and we will shape it around you.'],
  ['Which events do you plan?', 'Weddings, birthdays, corporate events, anniversaries, graduation parties, surprise celebrations, private parties and outdoor events — plus décor, venue styling and full coordination.'],
  ['Can a package be customised?', 'Yes. Every package is a starting point and can be tailored. For a fully bespoke experience choose the Luxury Bespoke package.'],
  ['How does the drinks store work?', 'Browse the catalogue, add drinks to your order list and send us the request. We confirm availability and arrange delivery or pickup with you.'],
  ['Can you supply drinks for my event?', 'Yes — tick “Premium drinks” when you book, or add drinks to your order list and send it with your event details.'],
  ['How do I get a fast reply?', 'WhatsApp is the quickest way to reach us. You can also use the contact form or email.'],
  ['Where do my request details go?', 'They are sent to our team and saved on your device under My requests. We use them only to respond to you.']
];
const PLAN = [
  ['6 months or more', 'Vision and foundations', ['Write down your vision and the feeling you want guests to have', 'Estimate your guest count', 'Choose your preferred date (and a backup)', 'Decide your overall budget privately', 'Book your event planner and start the consultation']],
  ['3 to 5 months', 'Shape the event', ['Confirm your venue', 'Choose a theme and colour palette', 'Plan décor, florals and lighting', 'Draft the guest list', 'Send save-the-dates or invitations', 'Book key vendors such as photography and music']],
  ['1 to 2 months', 'Lock in the details', ['Track RSVPs', 'Finalise menu and drinks', 'Plan the seating and the programme', 'Do a final décor and layout walkthrough', 'Confirm every vendor in writing']],
  ['Final week', 'Make it effortless', ['Confirm final headcount', 'Prepare the day-of timeline', 'Arrange transport and venue access', 'Pack an emergency kit (pins, tape, chargers)', 'Confirm drinks delivery or pickup']],
  ['Event day', 'Enjoy it', ['Arrive early for set-up and a final check', 'Brief the team and vendors', 'Delegate problems — then relax and celebrate']]
];
const ROUTE_TITLES = {
  home: 'MomaJayEmpire | Premium Event Planning & Drinks', services: 'Services | MomaJayEmpire', packages: 'Event Packages | MomaJayEmpire', drinks: 'Drinks Store | MomaJayEmpire',
  gallery: 'Gallery | MomaJayEmpire', planner: 'Event Planning Checklist | MomaJayEmpire', about: 'About | MomaJayEmpire', faq: 'FAQ | MomaJayEmpire', contact: 'Contact | MomaJayEmpire',
  booking: 'Book Your Event | MomaJayEmpire', cart: 'Your Order List | MomaJayEmpire', account: 'My Requests | MomaJayEmpire', privacy: 'Privacy | MomaJayEmpire'
};
const GEM = id => `<svg viewBox="0 0 200 180" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EAF0FF" stop-opacity=".85"/><stop offset="1" stop-color="#9FB4FF" stop-opacity=".18"/></linearGradient></defs>
<polygon points="50,10 150,10 195,65 100,170 5,65" fill="url(#${id})" stroke="rgba(234,217,176,.55)" stroke-width="1"/><polygon points="50,10 100,65 5,65" fill="rgba(255,255,255,.16)"/><polygon points="50,10 150,10 100,65" fill="rgba(255,255,255,.30)"/>
<polygon points="150,10 195,65 100,65" fill="rgba(255,255,255,.09)"/><polygon points="5,65 100,65 100,170" fill="rgba(159,180,255,.22)"/><polygon points="195,65 100,65 100,170" fill="rgba(6,7,12,.18)"/></svg>`;

/* ---------- components ---------- */
function pkgCard(p, i) {
  const li = p.includes.map(x => `<li>${esc(x)}</li>`).join('');
  const inner = `<article class="pkg crystal tilt">${p.popular ? '<span class="ribbon">Most popular</span>' : ''}
    <h3>${esc(p.name)}</h3><p class="from">Quote tailored to your event</p><p class="about">${esc(p.description)}</p><ul>${li}</ul>
    <a class="btn ${p.popular ? 'btn-gold' : 'btn-ghost'} btn-block" href="#booking" data-pkg="${esc(p.full)}">Request ${esc(p.name)}</a></article>`;
  return p.popular ? `<div class="pkg-edge" data-reveal style="--d:${i * 90}ms">${inner}</div>` : inner.replace('<article class="pkg crystal tilt">', `<article class="pkg crystal tilt" data-reveal style="--d:${i * 90}ms">`);
}
function productCard(p, i) {
  return `<article class="product crystal tilt" data-reveal style="--d:${(i % 4) * 90}ms">
    <div class="product-media" data-view="${esc(p.id)}" role="button" tabindex="0" aria-label="View ${esc(p.name)}">
      <img src="${img(p.image)}" alt="${esc(p.name)}" loading="lazy" decoding="async" style="object-position:${esc(p.imgPos || 'center')}">
      <div class="product-badges">${p.bestSeller ? '<span class="badge badge-gold">Best seller</span>' : ''}${p.newArrival ? '<span class="badge badge-rose">New</span>' : ''}</div>
      <span class="product-quick">Quick view</span></div>
    <div class="product-body"><p class="eyebrow-sm">${esc(p.category)}</p><h3>${esc(p.name)}</h3><p class="desc">${esc(p.description)}</p>
      <div class="btns"><button class="btn btn-ghost btn-block" data-add="${esc(p.id)}">Add to order list</button></div></div></article>`;
}
const head = (eyebrow, title, lead, cls = 'center') => `<div class="head ${cls}" data-reveal><p class="eyebrow${cls === 'center' ? '' : ' left'}">${eyebrow}</p><h1 class="h1">${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;
const marq = ['Wedding Planning', 'Birthday Celebrations', 'Corporate Events', 'Anniversaries', 'Graduation Parties', 'Surprise Celebrations', 'Private Parties', 'Outdoor Events', 'Decoration &amp; Venue Styling', 'Event Coordination', 'Premium Drinks'].map(s => `<span>${s}</span>`).join('');

/* ---------- pages ---------- */
function pHome() {
  const featured = CAT.products.filter(p => p.featured).slice(0, 4);
  return `
<section class="hero" id="home">
  <div class="hero-bg" data-parallax="0.1"><img src="${img('restaurant')}" alt=""></div>
  <canvas id="sparkles" aria-hidden="true"></canvas>
  <div class="gem gem-1" data-parallax="-0.06">${GEM('gA')}</div><div class="gem gem-2" data-parallax="0.08">${GEM('gB')}</div>
  <div class="container hero-inner">
    <p class="eyebrow">Welcome to Excellence</p>
    <h1 data-split>Crafting <span class="grad italic">Unforgettable</span><br>Moments</h1>
    <p class="lead">Premium event planning and an exclusive drinks collection. From intimate celebrations to grand affairs — we bring elegance, creativity and seamless execution.</p>
    <div class="row-btns"><a class="btn btn-gold btn-magnet" href="#booking">Book Your Event</a><a class="btn btn-ghost btn-magnet" href="#drinks">Explore Premium Drinks</a></div>
  </div>
  <div class="scroll-cue" aria-hidden="true"><span>Scroll</span><i></i></div>
</section>
<div class="marquee" aria-hidden="true"><div class="marquee-track">${marq}${marq}</div></div>

<section class="section"><div class="container"><div class="grid stats" data-stagger="100">
  <div class="stat crystal flat"><b data-count="10">10</b><span>Event services</span></div>
  <div class="stat crystal flat"><b data-count="4">4</b><span>Planning packages</span></div>
  <div class="stat crystal flat"><b data-count="8">8</b><span>Curated drinks</span></div>
  <div class="stat crystal flat"><b data-count="24" data-suffix="h">24h</b><span>Reply time</span></div></div></div></section>

<section class="section tint"><div class="container">
  <div class="head center" data-reveal><p class="eyebrow">What are you celebrating?</p><h2 class="h2">Start with your occasion</h2></div>
  <div class="type-tiles" data-stagger="100">
    <a class="tile" href="#booking" data-type="Wedding"><img src="${img('arch')}" alt="" loading="lazy"><span>Wedding</span></a>
    <a class="tile" href="#booking" data-type="Birthday"><img src="${img('birthday')}" alt="" loading="lazy"><span>Birthday</span></a>
    <a class="tile" href="#booking" data-type="Corporate Event"><img src="${img('restaurant')}" alt="" loading="lazy"><span>Corporate</span></a>
    <a class="tile" href="#booking" data-type="Outdoor Event"><img src="${img('tent')}" alt="" loading="lazy"><span>Outdoor</span></a></div></div></section>

<section class="section"><div class="container">
  <div class="head center" data-reveal><p class="eyebrow">What We Offer</p><h2 class="h2">Event Planning Services</h2></div>
  <div class="grid cards-3">${HOME_SERVICES.map(([im, t, d], i) => `<article class="svc crystal tilt" data-reveal style="--d:${(i % 3) * 100}ms"><div class="svc-media"><img src="${img(im)}" alt="${esc(t)}" loading="lazy" decoding="async"></div><div class="svc-body"><h3>${esc(t)}</h3><p>${esc(d)}</p></div></article>`).join('')}</div>
  <div class="center" style="margin-top:3rem" data-reveal><a class="btn btn-ghost" href="#services">View All Services</a></div></div></section>

<section class="section tint"><div class="container">
  <div class="head" data-reveal style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:1rem"><div style="display:grid;gap:.9rem"><p class="eyebrow left">Curated Selection</p><h2 class="h2">Popular Drinks &amp; Best Sellers</h2></div><a class="gold" href="#drinks" style="font-size:.78rem;letter-spacing:.2em;text-transform:uppercase">Visit full store →</a></div>
  <div class="grid products">${featured.map(productCard).join('')}</div></div></section>

<section class="section"><div class="container">
  <div class="head center" data-reveal><p class="eyebrow">Tailored Experiences</p><h2 class="h2">Event Packages</h2><p class="lead">Every package is a starting point. We shape the final plan and quote around your event.</p></div>
  <div class="grid packages four">${CAT.packages.map(pkgCard).join('')}</div></div></section>

<section class="section tint"><div class="container">
  <div class="head center" data-reveal><p class="eyebrow">How It Works</p><h2 class="h2">From first hello to final toast</h2></div>
  <div class="grid steps" data-reveal data-stagger="140">
    <div class="step crystal flat"><div class="num">1</div><h3>Tell us your vision</h3><p>Share your date, guest count and the feeling you want in our booking form.</p></div>
    <div class="step crystal flat"><div class="num">2</div><h3>We design it</h3><p>Décor, florals, lighting and styling shaped around your story.</p></div>
    <div class="step crystal flat"><div class="num">3</div><h3>We plan every detail</h3><p>Vendors, timelines and logistics handled by our coordination team.</p></div>
    <div class="step crystal flat"><div class="num">4</div><h3>You celebrate</h3><p>Relax and enjoy — with premium drinks to complete the night.</p></div></div></div></section>

<section class="section"><div class="container"><div class="grid two">
  <div><p class="eyebrow left" data-reveal>Inspiration</p><h2 class="h2" style="margin:.9rem 0 2rem" data-reveal>Recent Highlights</h2>
    <div class="stack" data-stagger="120">
      <div class="highlight crystal flat"><img src="${img('tent')}" alt="" loading="lazy"><div><h4>Garden Wedding at Clair de Lune</h4><p>An intimate outdoor celebration with cascading florals and candlelit tablescapes.</p></div></div>
      <div class="highlight crystal flat"><img src="${img('birthday')}" alt="" loading="lazy"><div><h4>Black &amp; Red 35th Birthday</h4><p>Dramatic balloon installations and neon accents for an unforgettable night.</p></div></div>
      <div class="highlight crystal flat"><img src="${img('restaurant')}" alt="" loading="lazy"><div><h4>Private Chef Dinner Experience</h4><p>Exclusive multi-course dining paired with premium wine selection.</p></div></div></div></div>
  <div><p class="eyebrow left" data-reveal>Client Love</p><h2 class="h2" style="margin:.9rem 0 2rem" data-reveal>Testimonials</h2>
    <div class="stack" style="gap:1.2rem" data-stagger="160">
      <blockquote class="quote crystal flat" style="margin:0"><span class="qmark">“</span><p>“MomaJayEmpire turned our vision into pure magic. Every detail was perfection — from the florals to the seamless flow of the evening.”</p><footer>— Amara &amp; Tunde, Wedding Clients</footer></blockquote>
      <blockquote class="quote crystal flat" style="margin:0"><span class="qmark">“</span><p>“The drinks selection and presentation elevated our corporate launch. Professional, creative and incredibly reliable.”</p><footer>— Chinedu O., Corporate Client</footer></blockquote></div></div></div></div></section>

<section class="section tint"><div class="container">
  <div class="head center" data-reveal><p class="eyebrow">Follow the Journey</p><h2 class="h2">Gallery &amp; Inspiration</h2></div>
  <div class="grid gallery">${GALLERY.map(([im, alt, , c], i) => `<figure class="g-item ${c}" data-reveal="zoom" style="--d:${(i % 4) * 80}ms"><img src="${img(im)}" alt="${esc(alt)}" data-lightbox="gal" loading="lazy" decoding="async"></figure>`).join('')}</div>
  <div class="center" style="margin-top:2.4rem" data-reveal><a class="btn btn-ghost" href="#gallery">Open the full gallery</a></div></div></section>

<section class="section cta"><div class="cta-bg" data-parallax="0.08"><img src="${img('tent')}" alt=""></div>
  <div class="container" data-reveal><h2 class="h1" style="margin-bottom:1.2rem">Ready to Create <span class="grad italic">Magic?</span></h2>
    <p class="lead">Whether you’re planning a once-in-a-lifetime event or stocking up on premium drinks — we’re here to make it extraordinary.</p>
    <div class="row-btns"><a class="btn btn-gold btn-magnet" href="#booking">Start Planning</a><a class="btn btn-ghost btn-magnet" href="${esc(waLink('Hello MomaJayEmpire, I would like to plan an event.'))}" target="_blank" rel="noopener">${waSvg} WhatsApp Us</a></div></div></section>`;
}

function pServices() {
  return `<div class="page"><div class="container mid">${head('What We Do', 'Event Planning Services', 'From concept to celebration, we handle every detail with creativity, professionalism and care.')}
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))">${SERVICES_LONG.map(([ic, t, d], i) => `<article class="svc-text crystal tilt pad" data-reveal style="--d:${(i % 2) * 100}ms">${icon(ic)}<h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join('')}</div>
  <div class="center" style="margin-top:3.5rem" data-reveal><a class="btn btn-gold btn-magnet" href="#booking">Start Your Booking</a></div></div></div>`;
}
function pPackages() {
  return `<div class="page"><div class="container">${head('Curated Experiences', 'Event Packages', 'Choose a starting point or request a fully custom quotation. Every package can be tailored.')}
  <div class="grid packages four">${CAT.packages.map(pkgCard).join('')}</div>
  <p class="center dim" style="margin-top:2.5rem;font-size:.9rem" data-reveal>Not sure which fits? <a class="gold" href="#contact">Talk to us</a> and we’ll recommend one.</p></div></div>`;
}
function pDrinks() {
  return `<div class="page"><div class="container">${head('Online Store', 'Premium Drinks Catalogue', 'Curated beers, wines, spirits and non-alcoholic options for every celebration. Add what you like and send us your order list.')}
  <div class="toolbar" data-reveal><div class="chips" id="chips"></div>
    <div style="display:flex;gap:.8rem;flex-wrap:wrap"><div class="field"><input type="search" id="q" placeholder="Search drinks…" aria-label="Search drinks"></div>
    <div class="field"><select id="sort" aria-label="Sort"><option value="featured">Featured</option><option value="new">New arrivals</option><option value="az">Name A–Z</option></select></div></div></div>
  <p class="dim" id="count" style="font-size:.8rem;margin-bottom:1.2rem"></p><div class="grid products" id="grid"></div>
  <div class="center" style="margin-top:3rem" data-reveal><p class="muted" style="margin-bottom:1.2rem">Planning an event? Add drinks to your booking too.</p><a class="btn btn-ghost" href="#booking" data-need="Premium drinks">Book an event with drinks</a></div></div></div>`;
}
function iDrinks(v) {
  const cats = ['all', 'Beer', 'Wine', 'Sparkling', 'Spirits', 'Non-Alcoholic'];
  let cat = 'all', q = '', sort = 'featured';
  const chips = $('#chips', v), grid = $('#grid', v);
  const drawChips = () => { chips.innerHTML = cats.map(c => `<button class="chip${c === cat ? ' on' : ''}" data-cat="${esc(c)}">${c === 'all' ? 'All' : esc(c)}</button>`).join(''); };
  const draw = () => {
    let l = CAT.products.filter(p => (cat === 'all' || p.category === cat) && (!q || (p.name + ' ' + p.category + ' ' + p.description).toLowerCase().includes(q)));
    if (sort === 'az') l.sort((a, b) => a.name.localeCompare(b.name)); else if (sort === 'new') l.sort((a, b) => (b.newArrival | 0) - (a.newArrival | 0));
    else l.sort((a, b) => (b.bestSeller | 0) - (a.bestSeller | 0));
    grid.innerHTML = l.length ? l.map(productCard).join('') : '<p class="empty">No drinks match your search.</p>';
    $('#count', v).textContent = l.length + (l.length === 1 ? ' drink' : ' drinks');
    FX.refresh(grid);
  };
  chips.addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (b) { cat = b.dataset.cat; drawChips(); draw(); } });
  $('#q', v).addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); draw(); });
  $('#sort', v).addEventListener('change', e => { sort = e.target.value; draw(); });
  drawChips(); draw();
}

function pGallery() {
  const cats = ['All', 'Weddings', 'Birthdays', 'Décor', 'Dining', 'Drinks'];
  return `<div class="page"><div class="container">${head('Portfolio', 'Gallery &amp; Inspiration', 'A glimpse of the celebrations, styling and drinks we love to create.')}
  <div class="toolbar" style="justify-content:center" data-reveal><div class="chips" id="gchips">${cats.map((c, i) => `<button class="chip${i ? '' : ' on'}" data-g="${c}">${c}</button>`).join('')}</div></div>
  <div class="grid gallery" id="ggrid"></div>
  <div class="center" style="margin-top:3rem" data-reveal><a class="btn btn-gold btn-magnet" href="#booking">Plan something like this</a></div></div></div>`;
}
function iGallery(v) {
  const grid = $('#ggrid', v);
  const draw = c => {
    grid.innerHTML = GALLERY.filter(g => c === 'All' || g[2] === c).map(([im, alt, , cl], i) => `<figure class="g-item ${cl}" data-reveal="zoom" style="--d:${(i % 4) * 70}ms"><img src="${img(im)}" alt="${esc(alt)}" data-lightbox="gal" loading="lazy" decoding="async"></figure>`).join('');
    FX.refresh(grid);
  };
  $('#gchips', v).addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; $$('#gchips .chip', v).forEach(x => x.classList.toggle('on', x === b)); draw(b.dataset.g); });
  draw('All');
}

function pAbout() {
  return `<div class="page"><div class="container mid">${head('Our Story', 'About MomaJayEmpire', 'Premium event planning and an exclusive drinks collection, brought together by one standard: elegance in every detail.')}
  <div class="grid two" style="align-items:center;margin-bottom:4rem"><div data-reveal="left"><h2 class="h2" style="margin-bottom:1.2rem">Two services, one standard</h2>
    <p class="muted" style="margin-bottom:1rem">MomaJayEmpire plans celebrations — weddings, birthdays, corporate events, anniversaries and private parties — and curates a premium drinks collection to complete them.</p>
    <p class="muted">From the first conversation to the final toast we bring creativity, calm coordination and a love for the finer details, so you can be present at your own celebration.</p>
    <div style="margin-top:1.8rem" class="row-btns" ><a class="btn btn-gold" href="#booking">Book your event</a><a class="btn btn-ghost" href="#contact">Say hello</a></div></div>
    <div class="crystal flat" data-reveal="right" style="aspect-ratio:4/5;overflow:hidden"><img src="${img('arch')}" alt="Garden wedding arch" style="width:100%;height:100%;object-fit:cover"></div></div>
  <div class="grid two" style="align-items:center;margin-bottom:4rem"><div class="crystal flat" data-reveal="left" style="aspect-ratio:3/4;overflow:hidden;max-width:26rem;width:100%;justify-self:center"><img src="${img('founder')}" alt="The founder of MomaJayEmpire" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center top"></div>
    <div data-reveal="right"><p class="eyebrow left">The Founder</p><h2 class="h2" style="margin:.9rem 0 1.2rem">Meet the face behind MomaJayEmpire</h2><p class="muted" style="margin-bottom:1rem">Every celebration we plan is guided by one belief: your day should feel effortless, beautiful and completely yours.</p><p class="muted">Reach the founder directly on WhatsApp or by email — we love hearing about your plans.</p><div class="row-btns" style="margin-top:1.6rem"><a class="btn btn-wa" href="${esc(waLink('Hello MomaJayEmpire'))}" target="_blank" rel="noopener">${waSvg} WhatsApp</a><a class="btn btn-ghost" href="mailto:${esc(CFG.email)}">Email</a></div></div></div>
  <div class="head center" data-reveal><p class="eyebrow">What guides us</p><h2 class="h2">Our values</h2></div>
  <div class="values" data-stagger="120">
    <div class="value crystal tilt">${icon('star')}<h3>Elegance</h3><p>Refined styling and thoughtful details that make a space feel unforgettable.</p></div>
    <div class="value crystal tilt">${icon('flower')}<h3>Creativity</h3><p>Ideas shaped around your story — never a template.</p></div>
    <div class="value crystal tilt">${icon('clip')}<h3>Seamless execution</h3><p>Clear timelines, coordinated vendors and calm problem-solving on the day.</p></div></div>
  <div class="center" style="margin-top:3.5rem" data-reveal><a class="btn btn-ghost" href="#planner">Try our free planning checklist</a></div></div></div>`;
}

function pFaq() {
  return `<div class="page"><div class="container narrow">${head('Good to know', 'Frequently Asked Questions', '')}
  <div class="acc">${FAQS.map(([q, a], i) => `<details class="crystal flat" data-reveal style="--d:${i * 50}ms"><summary>${esc(q)}</summary><p class="ans">${esc(a)}</p></details>`).join('')}</div>
  <div class="center" style="margin-top:3rem" data-reveal><p class="muted" style="margin-bottom:1.4rem">Still have a question?</p><a class="btn btn-gold" href="#contact">Contact us</a></div></div></div>`;
}

function pPrivacy() {
  return `<div class="page"><div class="container narrow legal">${head('Your data', 'Privacy', '')}
  <h2>What we collect</h2><p>When you send a booking, order request or message we receive the details you enter: your name, phone number, email, event or order information and any notes.</p>
  <h2>How we use it</h2><ul><li>To reply to you and plan your event or arrange your drinks.</li><li>We do not sell your information.</li></ul>
  <h2>On your device</h2><p>Requests you send are also saved in your browser (see <a class="gold" href="#account">My requests</a>) together with your planning checklist. You can remove them at any time.</p>
  <h2>Contact</h2><p>Questions about your data? Message us on WhatsApp or email ${esc(CFG.email)}.</p></div></div>`;
}

/* ---------- booking ---------- */
function pBooking() {
  const opt = a => a.map(x => `<option>${esc(x)}</option>`).join('');
  return `<div class="page fullpage"><div class="app-title" data-reveal><p class="eyebrow left">Event Booking</p><h1 class="h1">Plan Your Perfect Event</h1><p class="lead">Tell us about your celebration and we’ll craft an unforgettable experience. No payment is needed to send a request.</p></div>
  <div class="app-split"><div id="bk-wrap">
    <form id="bk-form" class="form crystal flat pad" novalidate data-reveal>
      <h2 class="h3 gold">About you</h2>
      <div class="two-col"><div class="field"><label for="b-name">Full name *</label><input id="b-name" name="name" required autocomplete="name" maxlength="100" placeholder="Your full name"></div>
        <div class="field"><label for="b-phone">Phone / WhatsApp *</label><input id="b-phone" name="phone" type="tel" required autocomplete="tel" maxlength="30" placeholder="+234 …"></div></div>
      <div class="two-col"><div class="field"><label for="b-email">Email *</label><input id="b-email" name="email" type="email" required autocomplete="email" maxlength="120" placeholder="you@example.com"></div>
        <div class="field"><label class="label">Best way to reach you</label><div class="pills"><label class="pill"><input type="radio" name="contactPref" value="WhatsApp" checked><span>WhatsApp</span></label><label class="pill"><input type="radio" name="contactPref" value="Phone call"><span>Phone call</span></label><label class="pill"><input type="radio" name="contactPref" value="Email"><span>Email</span></label></div></div></div>
      <h2 class="h3 gold" style="margin-top:.8rem">Your event</h2>
      <div class="two-col"><div class="field"><label for="b-type">Event type *</label><select id="b-type" name="eventType" required><option value="">Select event type</option>${opt(CAT.eventTypes)}</select></div>
        <div class="field"><label for="b-date">Preferred date *</label><input id="b-date" name="date" type="date" required></div></div>
      <div class="two-col"><div class="field"><label for="b-guests">Expected guests *</label><input id="b-guests" name="guests" type="number" min="1" max="10000" required placeholder="Number of guests"></div>
        <div class="field"><label for="b-venue">Venue</label><select id="b-venue" name="venue"><option value="">Select</option>${opt(CAT.venueOptions)}</select></div></div>
      <div class="field"><label for="b-loc">Location / venue name</label><input id="b-loc" name="location" maxlength="120" placeholder="City or venue name"></div>
      <div class="field"><label class="label">What do you need?</label><div class="pills" id="b-needs">${CAT.servicesNeeded.map(s => `<label class="pill"><input type="checkbox" name="services" value="${esc(s)}"><span>${esc(s)}</span></label>`).join('')}</div></div>
      <div class="two-col"><div class="field"><label for="b-pkg">Package preference</label><select id="b-pkg" name="package"><option value="">Not sure yet</option>${opt(CAT.packages.map(p => p.full))}</select></div>
        <div class="field"><label for="b-budget">Budget (optional)</label><input id="b-budget" name="budget" maxlength="60" placeholder="Your own range, in your currency"></div></div>
      <div class="field"><label for="b-req">Your vision &amp; special requirements</label><textarea id="b-req" name="requirements" rows="4" maxlength="2000" placeholder="Colour scheme, theme, must-haves, dietary needs…"></textarea></div>
      <label class="check"><input type="checkbox" name="consent" value="yes" required><span>I agree that MomaJayEmpire may contact me about this request. <a class="gold" href="#privacy">Privacy</a></span></label>
      <div id="b-err" class="alert alert-bad" hidden></div>
      <button class="btn btn-gold btn-block" type="submit">Send booking request</button>
      <p class="form-note">We reply within 24 hours.</p>
    </form></div>
    <aside class="side crystal flat pad" data-reveal="right"><h3>What happens next</h3>
      <ol class="num-list"><li><div><b>You send the request</b>Takes about two minutes.</div></li><li><div><b>We reach out</b>Within 24 hours by your preferred method.</div></li><li><div><b>Consultation &amp; quote</b>We shape the plan and a tailored quote around your event.</div></li><li><div><b>We make it happen</b>Design, coordination and a flawless day.</div></li></ol>
      <div style="margin:1.6rem 0;height:1px;background:var(--line)"></div><h3>Prefer to chat?</h3><p style="margin-bottom:1rem">Message us directly and we’ll take it from there.</p>
      <a class="btn btn-wa btn-block" href="${esc(waLink('Hello MomaJayEmpire, I would like to book an event.'))}" target="_blank" rel="noopener">${waSvg} WhatsApp us</a>
      <p style="margin-top:1.4rem"><a class="gold" href="#planner">Not ready yet? Use our planning checklist →</a></p></aside></div></div>`;
}
let prefill = null;
function applyPrefill(v = document) {
  if (!prefill) return; const f = $('#bk-form', v); if (!f) return;
  if (prefill.package) f.package.value = prefill.package;
  if (prefill.eventType) f.eventType.value = prefill.eventType;
  if (prefill.services) prefill.services.forEach(s => { const c = $$('input[name=services]', f).find(x => x.value === s); if (c) c.checked = true; });
  prefill = null;
}
function iBooking(v) {
  const f = $('#bk-form', v), today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  f.date.min = today.toISOString().slice(0, 10);
  const em = Store.get('email'); if (em) f.email.value = em;
  applyPrefill(v);
  f.addEventListener('input', e => e.target.classList.remove('invalid'));
  f.addEventListener('submit', async e => {
    e.preventDefault(); const err = $('#b-err', v); err.hidden = true;
    const bad = validate(f);
    if (bad) { bad.focus(); err.textContent = 'Please complete the highlighted fields.'; err.hidden = false; return; }
    const btn = $('button[type=submit]', f); btn.classList.add('loading');
    try {
      const d = trimAll(formData(f)); delete d.consent; d.services = [].concat(d.services || []); d.guests = parseInt(d.guests, 10);
      const rec = await send('booking', d);
      Store.set('email', d.email);
      $('#bk-wrap', v).innerHTML = successHTML(rec, 'Booking request received', 'Thank you! Your reference is');
      window.scrollTo({ top: 0, behavior: 'smooth' }); FX.burst(innerWidth / 2, innerHeight / 3);
    } catch (ex) { err.textContent = ex.message; err.hidden = false; btn.classList.remove('loading'); }
  });
}

/* ---------- order list ---------- */
function pCart() {
  return `<div class="page fullpage"><div class="app-title" data-reveal><p class="eyebrow left">Drinks Store</p><h1 class="h1">Your Order List</h1><p class="lead">Add the drinks you’d like, then send us your request. We’ll confirm availability and arrange delivery or pickup.</p></div>
  <div class="app-split" id="ol"><div id="ol-main" class="stack"></div><aside class="side crystal flat pad" id="ol-side"></aside></div></div>`;
}
function iCart(v) {
  const main = $('#ol-main', v), side = $('#ol-side', v), root = $('#ol', v);
  const draw = () => {
    const cart = cartGet();
    if (!cart.length) { root.style.gridTemplateColumns = '1fr'; side.hidden = true; main.innerHTML = '<div class="center crystal flat pad" style="padding:4rem 1rem"><p class="muted" style="margin-bottom:1.6rem">Your order list is empty.</p><a class="btn btn-gold" href="#drinks">Browse drinks</a></div>'; cartBadge(); return; }
    main.innerHTML = cart.map((it, i) => { const p = CAT.products.find(x => x.id === it.id); if (!p) return '';
      return `<div class="order-row crystal flat" data-i="${i}"><img src="${img(p.image)}" alt="" style="object-position:${esc(p.imgPos || 'center')}"><div><p class="cat">${esc(p.category)}</p><h3>${esc(p.name)}</h3><button class="linkbtn" data-rm>Remove</button></div>
      <div class="qty"><button data-d="-1" aria-label="Less">−</button><span>${it.qty}</span><button data-d="1" aria-label="More">+</button></div></div>`; }).join('');
    cartBadge();
  };
  main.addEventListener('click', async e => {
    const row = e.target.closest('.order-row'); if (!row) return; const i = +row.dataset.i, cart = cartGet();
    if (e.target.closest('[data-rm]')) { row.classList.add('removing'); await sleep(380); cart.splice(i, 1); Store.set('cart', cart); return draw(); }
    const b = e.target.closest('[data-d]'); if (!b) return;
    cart[i].qty = Math.min(99, cart[i].qty + Number(b.dataset.d)); if (cart[i].qty < 1) cart.splice(i, 1);
    Store.set('cart', cart); draw();
  });
  side.innerHTML = `<h3>Send your request</h3><form id="ol-form" class="form" novalidate>
    <div class="field"><label for="o-name">Full name *</label><input id="o-name" name="name" required autocomplete="name" maxlength="100"></div>
    <div class="field"><label for="o-phone">Phone / WhatsApp *</label><input id="o-phone" name="phone" type="tel" required autocomplete="tel" maxlength="30"></div>
    <div class="field"><label for="o-email">Email</label><input id="o-email" name="email" type="email" autocomplete="email" maxlength="120"></div>
    <div class="field"><label for="o-del">Delivery or pickup</label><select id="o-del" name="delivery"><option value="delivery">Home delivery</option><option value="pickup">Store pickup</option></select></div>
    <div class="field" id="o-addr-w"><label for="o-addr">Delivery address *</label><textarea id="o-addr" name="address" rows="2" maxlength="400" placeholder="Street, area, city"></textarea></div>
    <div class="field"><label for="o-need">Needed by (optional)</label><input id="o-need" name="needDate" type="date"></div>
    <div class="field"><label for="o-notes">Notes</label><textarea id="o-notes" name="notes" rows="2" maxlength="600" placeholder="Anything we should know?"></textarea></div>
    <div id="o-err" class="alert alert-bad" hidden></div>
    <button class="btn btn-gold btn-block" type="submit">Send order request</button>
    <p class="form-note">No payment is taken here — we confirm availability and details with you first.</p></form>`;
  const f = $('#ol-form', v), em = Store.get('email'); if (em) f.email.value = em;
  const addrToggle = () => { $('#o-addr-w', v).style.display = f.delivery.value === 'delivery' ? '' : 'none'; f.address.required = f.delivery.value === 'delivery'; };
  f.delivery.addEventListener('change', addrToggle); addrToggle();
  f.addEventListener('input', e => e.target.classList.remove('invalid'));
  f.addEventListener('submit', async e => {
    e.preventDefault(); const err = $('#o-err', v); err.hidden = true;
    const bad = validate(f); if (bad) { bad.focus(); err.textContent = 'Please complete the highlighted fields.'; err.hidden = false; return; }
    const btn = $('button[type=submit]', f); btn.classList.add('loading');
    try {
      const d = trimAll(formData(f));
      d.items = cartGet().map(i => ({ id: i.id, name: (CAT.products.find(p => p.id === i.id) || {}).name || i.id, qty: i.qty }));
      const rec = await send('order', d);
      if (d.email) Store.set('email', d.email);
      Store.set('cart', []); cartBadge();
      root.style.gridTemplateColumns = '1fr'; root.innerHTML = successHTML(rec, 'Order request received', 'Thank you! Your reference is');
      window.scrollTo({ top: 0, behavior: 'smooth' }); FX.burst(innerWidth / 2, innerHeight / 3, 90);
    } catch (ex) { err.textContent = ex.message; err.hidden = false; btn.classList.remove('loading'); }
  });
  draw();
}

/* ---------- my requests ---------- */
function pAccount() {
  return `<div class="page fullpage"><div class="app-title" data-reveal><p class="eyebrow left">My Account</p><h1 class="h1">My Requests</h1><p class="lead">Everything you’ve sent from this device. Tap WhatsApp on any request to send it (or send it again) to our team.</p></div>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));margin-bottom:2rem" data-stagger="90"><div class="stat-card crystal flat"><b id="s-b">0</b><span>Event bookings</span></div><div class="stat-card crystal flat"><b id="s-o">0</b><span>Drinks orders</span></div><div class="stat-card crystal flat"><b id="s-m">0</b><span>Messages</span></div></div>
  <div id="req-list"></div></div>`;
}
function iAccount(v) {
  const draw = () => {
    const list = Store.get('requests', []).slice().reverse();
    $('#s-b', v).textContent = list.filter(r => r.kind === 'booking').length; $('#s-o', v).textContent = list.filter(r => r.kind === 'order').length; $('#s-m', v).textContent = list.filter(r => r.kind === 'contact').length;
    $('#req-list', v).innerHTML = list.length ? `<div class="req-grid">${list.map(r => `
      <article class="req crystal flat"><div class="top"><span class="kind">${esc(kindName(r.kind))}</span><span class="status ${esc(r.status)}">${r.status === 'sent' ? 'Delivered' : 'Saved here'}</span></div>
        <h3>${esc(r.data.eventType || (r.kind === 'order' ? 'Drinks order' : r.data.topic || 'Message'))}</h3>
        <p>${esc(r.id)} • ${esc(fmtDate(r.createdAt))}</p><p>${esc(summaryLines(r).filter(l => !/^(Name|Phone|Email):/.test(l)).slice(0, 4).join(' • '))}</p>
        <div class="acts"><a class="btn btn-wa btn-sm" href="${esc(waLink(waText(r)))}" target="_blank" rel="noopener">${waSvg} WhatsApp</a><button class="linkbtn" data-del="${esc(r.id)}">Remove</button></div></article>`).join('')}</div>
      <div style="margin-top:2rem"><button class="linkbtn" id="clear-all">Remove all from this device</button></div>`
      : '<div class="center crystal flat pad" style="padding:4rem 1rem"><p class="muted" style="margin-bottom:1.6rem">Nothing here yet.</p><div class="row-btns"><a class="btn btn-gold" href="#booking">Book an event</a><a class="btn btn-ghost" href="#drinks">Browse drinks</a></div></div>';
  };
  v.addEventListener('click', e => {
    const d = e.target.closest('[data-del]');
    if (d) { Store.set('requests', Store.get('requests', []).filter(r => r.id !== d.dataset.del)); draw(); }
    if (e.target.closest('#clear-all') && confirm('Remove all saved requests from this device?')) { Store.set('requests', []); draw(); }
  });
  draw();
}

/* ---------- contact ---------- */
function pContact() {
  return `<div class="page fullpage"><div class="app-title" data-reveal><p class="eyebrow left">Say hello</p><h1 class="h1">Get in Touch</h1><p class="lead">We’d love to hear about your next celebration or drinks order.</p></div>
  <div class="app-split"><div id="ct-wrap"><form id="ct-form" class="form crystal flat pad" novalidate data-reveal>
    <div class="two-col"><div class="field"><label for="m-name">Your name *</label><input id="m-name" name="name" required autocomplete="name" maxlength="100"></div><div class="field"><label for="m-email">Email *</label><input id="m-email" name="email" type="email" required autocomplete="email" maxlength="120"></div></div>
    <div class="two-col"><div class="field"><label for="m-phone">Phone / WhatsApp</label><input id="m-phone" name="phone" type="tel" autocomplete="tel" maxlength="30"></div>
      <div class="field"><label for="m-topic">Topic</label><select id="m-topic" name="topic"><option>General Enquiry</option><option>Event Planning</option><option>Drinks Order</option><option>Partnership</option></select></div></div>
    <div class="field"><label for="m-msg">Message *</label><textarea id="m-msg" name="message" rows="6" required maxlength="3000"></textarea></div>
    <div id="m-err" class="alert alert-bad" hidden></div><button class="btn btn-gold btn-block" type="submit">Send message</button></form></div>
  <aside class="side" data-reveal="right"><div class="stack">
    <a class="crystal tilt pad" href="${esc(waLink('Hello MomaJayEmpire'))}" target="_blank" rel="noopener"><p class="eyebrow-sm">WhatsApp</p><p style="margin-top:.4rem;color:var(--cream);font-size:1.05rem">Chat with us — fastest reply</p></a>
    <a class="crystal tilt pad" href="tel:${esc(CFG.phone)}"><p class="eyebrow-sm">Phone</p><p style="margin-top:.4rem;color:var(--cream);font-size:1.05rem">${esc(CFG.phone)}</p></a>
    <a class="crystal tilt pad" href="mailto:${esc(CFG.email)}"><p class="eyebrow-sm">Email</p><p style="margin-top:.4rem;color:var(--cream);font-size:1.05rem">${esc(CFG.email)}</p></a>
    <a class="crystal tilt pad" href="https://instagram.com/${esc(CFG.instagram)}" target="_blank" rel="noopener"><p class="eyebrow-sm">Instagram</p><p style="margin-top:.4rem;color:var(--cream);font-size:1.05rem">@${esc(CFG.instagram)}</p></a>
    <p class="dim" style="font-size:.85rem">We typically respond within a few hours, and always within 24.</p></div></aside></div></div>`;
}
function iContact(v) {
  const f = $('#ct-form', v); f.addEventListener('input', e => e.target.classList.remove('invalid'));
  const em = Store.get('email'); if (em) f.email.value = em;
  f.addEventListener('submit', async e => {
    e.preventDefault(); const err = $('#m-err', v); err.hidden = true;
    const bad = validate(f); if (bad) { bad.focus(); err.textContent = 'Please complete the highlighted fields.'; err.hidden = false; return; }
    const btn = $('button[type=submit]', f); btn.classList.add('loading');
    try { const rec = await send('contact', trimAll(formData(f))); $('#ct-wrap', v).innerHTML = successHTML(rec, 'Message ready', 'Thank you! Your reference is'); FX.burst(innerWidth / 2, innerHeight / 3, 40); }
    catch (ex) { err.textContent = ex.message; err.hidden = false; btn.classList.remove('loading'); }
  });
}

/* ---------- planner ---------- */
let cdTimer = 0;
function pPlanner() {
  return `<div class="page fullpage"><div class="app-title" data-reveal><p class="eyebrow left">Free tool</p><h1 class="h1">Event Planning Checklist</h1><p class="lead">A calm, step-by-step guide from first idea to event day. Your progress is saved on this device.</p></div>
  <div class="planner-top"><div class="crystal flat pad ring" data-reveal><div class="wrap"><svg viewBox="0 0 120 120"><defs><linearGradient id="ringg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EAD9B0"/><stop offset="1" stop-color="#D4AF37"/></linearGradient></defs><circle class="bg" cx="60" cy="60" r="52"/><circle class="fg" id="ring-fg" cx="60" cy="60" r="52"/></svg><span class="pct" id="pct">0%</span></div><p class="muted" id="plan-sub">0 of 0 tasks done</p><button class="linkbtn" id="plan-reset">Reset checklist</button></div>
    <div class="crystal flat pad" data-reveal="right"><h2 class="h3 gold">Event countdown</h2><div class="field" style="margin-top:1rem;max-width:20rem"><label for="ev-date">Your event date</label><input id="ev-date" type="date"></div>
      <div class="cd" aria-live="off"><div><b id="cd-d">–</b><span>Days</span></div><div><b id="cd-h">–</b><span>Hours</span></div><div><b id="cd-m">–</b><span>Minutes</span></div><div><b id="cd-s">–</b><span>Seconds</span></div></div>
      <p class="muted" id="cd-note" style="margin-top:1rem;font-size:.9rem">Pick your date to start the countdown.</p></div></div>
  <div class="plan-grid" id="plan-grid"></div>
  <div class="center" style="margin-top:3rem" data-reveal><p class="muted" style="margin-bottom:1.2rem">Want us to handle the heavy lifting?</p><a class="btn btn-gold btn-magnet" href="#booking">Book your event</a></div></div>`;
}
function iPlanner(v) {
  const done = Store.get('plan', {}); let total = 0;
  PLAN.forEach(g => { total += g[2].length; });
  $('#plan-grid', v).innerHTML = PLAN.map((g, gi) => `<section class="plan-group crystal flat" data-reveal style="--d:${(gi % 2) * 90}ms"><h3>${esc(g[0])}</h3><p>${esc(g[1])}</p>${g[2].map((t, ti) => { const id = gi + '-' + ti; return `<label class="task"><input type="checkbox" data-t="${id}" ${done[id] ? 'checked' : ''}><i></i><span>${esc(t)}</span></label>`; }).join('')}</section>`).join('');
  const upd = () => {
    const n = Object.values(done).filter(Boolean).length, pct = Math.round(n / total * 100);
    $('#pct', v).textContent = pct + '%'; $('#plan-sub', v).textContent = n + ' of ' + total + ' tasks done';
    $('#ring-fg', v).style.strokeDashoffset = 327 * (1 - n / total);
  };
  $('#plan-grid', v).addEventListener('change', e => { const c = e.target.closest('[data-t]'); if (!c) return; done[c.dataset.t] = c.checked; Store.set('plan', done); upd(); if (Object.values(done).filter(Boolean).length === total) { FX.burst(innerWidth / 2, innerHeight / 2, 80); toast('Checklist complete — congratulations!'); } });
  $('#plan-reset', v).addEventListener('click', () => { if (confirm('Reset your checklist?')) { Store.del('plan'); iPlanner(v); } });
  setTimeout(upd, 300);
  const di = $('#ev-date', v), saved = Store.get('eventDate'); if (saved) di.value = saved;
  const tick = () => {
    if (!di.value) return; const t = new Date(di.value + 'T00:00:00').getTime() - Date.now(), note = $('#cd-note', v);
    if (t <= 0) { ['d', 'h', 'm', 's'].forEach(k => $('#cd-' + k, v).textContent = '0'); note.textContent = 'The day has arrived — enjoy every moment!'; return; }
    $('#cd-d', v).textContent = Math.floor(t / 864e5); $('#cd-h', v).textContent = Math.floor(t / 36e5) % 24; $('#cd-m', v).textContent = Math.floor(t / 6e4) % 60; $('#cd-s', v).textContent = Math.floor(t / 1e3) % 60;
    note.textContent = 'Until ' + new Date(di.value + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };
  di.addEventListener('change', () => { Store.set('eventDate', di.value); tick(); });
  clearInterval(cdTimer); cdTimer = setInterval(() => { if (!v.isConnected) return clearInterval(cdTimer); tick(); }, 1000); tick();
}

/* ---------- product quick view ---------- */
function openProduct(id) {
  const p = CAT.products.find(x => x.id === id); if (!p) return;
  const wrap = document.createElement('div'); wrap.className = 'modal';
  wrap.innerHTML = `<div class="modal-backdrop" data-close></div><div class="modal-card crystal" role="dialog" aria-modal="true" aria-label="${esc(p.name)}"><button class="modal-x" data-close aria-label="Close">×</button>
    <div class="pm-grid"><div class="pm-media"><img src="${img(p.image)}" alt="${esc(p.name)}" style="object-position:${esc(p.imgPos || 'center')}"></div>
    <div class="pm-info"><p class="eyebrow-sm">${esc(p.category)}</p><h3 class="h3">${esc(p.name)}</h3><p class="muted">${esc(p.description)}</p>
      <div class="pm-actions"><button class="btn btn-gold" id="pm-add">Add to order list</button><a class="btn btn-ghost" href="${esc(waLink('Hello MomaJayEmpire, I would like to ask about: ' + p.name))}" target="_blank" rel="noopener">Ask on WhatsApp</a></div></div></div></div>`;
  document.body.appendChild(wrap); document.documentElement.classList.add('modal-open');
  requestAnimationFrame(() => wrap.classList.add('open'));
  const close = () => { wrap.classList.remove('open'); document.documentElement.classList.remove('modal-open'); document.removeEventListener('keydown', onKey); setTimeout(() => wrap.remove(), 400); };
  const onKey = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  wrap.addEventListener('click', e => { if (e.target.closest('[data-close]')) return close(); if (e.target.closest('#pm-add')) { addToList(p.id, $('.pm-media img', wrap)); setTimeout(close, 250); } });
}

/* ---------- site chrome: header, footer, splash ---------- */
const NAV = [['home', 'Home'], ['services', 'Services'], ['packages', 'Packages'], ['drinks', 'Drinks Store'], ['gallery', 'Gallery'], ['planner', 'Planner'], ['contact', 'Contact']];
const MNAV = NAV.concat([['booking', 'Book Event'], ['about', 'About'], ['faq', 'FAQ'], ['account', 'My Requests']]);
const href = k => k === 'home' ? '#' : '#' + k;
function buildChrome() {
  const app = $('#app');
  app.insertAdjacentHTML('afterbegin', `
  <a class="skip" href="#view" data-skip>Skip to content</a><div id="progress" aria-hidden="true"></div>
  <header id="site-header" class="site-header"><div class="container nav">
    <a class="brand" href="#" aria-label="MomaJayEmpire – home">${crown}<span class="brand-text"><b>MomaJayEmpire</b><i>Event planner</i></span></a>
    <nav class="nav-links" aria-label="Main">${NAV.map(([k, t]) => `<a href="${href(k)}" data-nav="${k}">${t}</a>`).join('')}</nav>
    <div class="nav-actions"><a class="cart-btn" href="#cart" aria-label="Order list">${bagSvg}<span class="cart-count">0</span></a><a class="btn btn-gold btn-sm nav-cta" href="#booking">Book Event</a>
      <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span><span></span></button></div></div></header>
  <div class="mobile-menu" id="mobile-menu" aria-hidden="true"><nav>${MNAV.map(([k, t], i) => `<a href="${href(k)}" data-nav="${k}" style="--i:${i}">${t}</a>`).join('')}</nav><a class="btn btn-gold btn-block" href="#booking">Book your event</a></div>
  <main id="view" tabindex="-1"></main>
  <footer class="site-footer"><div class="container"><div class="foot-grid">
    <div class="foot-brand"><a class="brand" href="#">${crown}<span class="brand-text"><b>MomaJayEmpire</b><i>Event planner</i></span></a><p class="muted">Premium event planning and curated drinks for those who appreciate the finer details of celebration.</p>
      <div class="socials"><a href="https://instagram.com/${esc(CFG.instagram)}" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg></a><a href="${esc(waLink())}" target="_blank" rel="noopener" aria-label="WhatsApp">${waSvg}</a></div></div>
    <div><h4>Explore</h4><ul><li><a href="#services">Services</a></li><li><a href="#packages">Packages</a></li><li><a href="#drinks">Drinks Store</a></li><li><a href="#gallery">Gallery</a></li><li><a href="#planner">Planning Checklist</a></li></ul></div>
    <div><h4>Company</h4><ul><li><a href="#about">About</a></li><li><a href="#faq">FAQ</a></li><li><a href="#contact">Contact</a></li><li><a href="#account">My Requests</a></li><li><a href="#privacy">Privacy</a></li></ul></div>
    <div><h4>Let’s talk</h4><p class="muted" style="margin-bottom:1rem;font-size:.9rem">Planning something special? Message us — we reply fast.</p><a class="btn btn-wa btn-sm" href="${esc(waLink('Hello MomaJayEmpire'))}" target="_blank" rel="noopener">${waSvg} WhatsApp</a><p class="foot-note" style="margin-top:1rem">${esc(CFG.phone)}<br>${esc(CFG.email)}</p></div></div>
    <div class="foot-base"><p>© ${new Date().getFullYear()} MomaJayEmpire Event Planner. All rights reserved.</p><p>Designed for excellence • Built with passion</p></div></div></footer>
  <a class="wa-float" href="${esc(waLink('Hello MomaJayEmpire'))}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${waSvg}</a>
  <button class="back-top" id="back-top" aria-label="Back to top">↑</button>`);
  const burger = $('#burger'), menu = $('#mobile-menu'), root = document.documentElement;
  const setMenu = o => { root.classList.toggle('menu-open', o); burger.setAttribute('aria-expanded', o); menu.setAttribute('aria-hidden', !o); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); };
  burger.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  matchMedia('(min-width: 1025px)').addEventListener('change', e => e.matches && setMenu(false));
  $('#back-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function splash() {
  let seen = false; try { seen = sessionStorage.getItem('mje2_splash') === '1'; } catch { /* ignore */ }
  const root = document.documentElement;
  if (seen || location.hash.length > 1) { root.classList.add('site-ready'); return; }
  const logo = img('logo');
  const el = document.createElement('div'); el.id = 'splash'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'MomaJayEmpire');
  el.innerHTML = `<div class="splash-bg"></div><img class="splash-img" src="${logo}" alt="MomaJayEmpire Event Planner" decoding="async"><div class="splash-vignette"></div><div class="splash-shine"></div><div class="splash-foot"><div class="splash-bar"><i></i></div><button type="button" class="splash-skip">Tap to enter</button></div>`;
  el.style.setProperty('--logo', 'url("' + logo + '")');
  document.body.appendChild(el); root.classList.add('splash-lock');
  let done = false; const start = performance.now();
  const finish = () => {
    if (done) return; done = true; try { sessionStorage.setItem('mje2_splash', '1'); } catch { /* ignore */ }
    el.classList.add('out'); root.classList.remove('splash-lock'); root.classList.add('site-ready'); setTimeout(() => el.remove(), 1100);
  };
  const im = $('img', el), go = () => { el.classList.add('play'); setTimeout(finish, Math.max(2600, 3200 - (performance.now() - start))); };
  if (im.complete) go(); else { im.addEventListener('load', go, { once: true }); im.addEventListener('error', finish, { once: true }); }
  setTimeout(finish, 6000); el.addEventListener('click', finish);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' || e.key === 'Enter') finish(); }, { once: true });
}

/* ---------- router ---------- */
const ROUTES = {
  home: [pHome], services: [pServices], packages: [pPackages], drinks: [pDrinks, iDrinks], gallery: [pGallery, iGallery], planner: [pPlanner, iPlanner], about: [pAbout], faq: [pFaq],
  contact: [pContact, iContact], booking: [pBooking, iBooking], cart: [pCart, iCart], account: [pAccount, iAccount], privacy: [pPrivacy]
};
let current = null, navTok = 0;
async function route(first) {
  const name = (location.hash || '').replace(/^#/, '').split(/[?&]/)[0];
  const key = ROUTES[name] ? name : 'home';
  if (!first && key === current) { if (key === 'booking') applyPrefill(); return; }
  const tok = ++navTok, v = $('#view');
  if (!first) { v.classList.add('out'); await sleep(170); if (tok !== navTok) return; }
  clearInterval(cdTimer); window.scrollTo(0, 0);
  const [page, init] = ROUTES[key];
  v.innerHTML = page(); document.title = ROUTE_TITLES[key]; current = key;
  v.classList.remove('out', 'in-page'); void v.offsetWidth; v.classList.add('in-page');
  $$('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === key));
  if (init) init(v);
  FX.refresh(v);
  if (!first) v.focus({ preventScroll: true });
}

function boot() {
  document.documentElement.classList.add('js');
  buildChrome(); splash(); FX.boot(); route(true); cartBadge();
  window.addEventListener('hashchange', () => route());
  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) { addToList(add.dataset.add, add.closest('.product') && $('img', add.closest('.product'))); return; }
    const view = e.target.closest('[data-view]'); if (view) return openProduct(view.dataset.view);
    const pk = e.target.closest('[data-pkg]'), ty = e.target.closest('[data-type]'), nd = e.target.closest('[data-need]');
    if (pk) prefill = { package: pk.dataset.pkg }; else if (ty) prefill = { eventType: ty.dataset.type }; else if (nd) prefill = { services: [nd.dataset.need] };
    if (e.target.closest('[data-skip]')) { e.preventDefault(); $('#view').focus(); return; }
    const a = e.target.closest('a[href^="#"]');
    if (a) { const h = a.getAttribute('href').slice(1) || 'home'; if (h === current) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); if (current === 'booking') applyPrefill(); } }
  });
  document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-view]')) { e.preventDefault(); openProduct(e.target.dataset.view); } });
  window.addEventListener('pageshow', () => cartBadge());
  setTimeout(hasApi, 1500);
  if (CFG.whatsapp === '2340000000000') console.warn('[MomaJayEmpire] WhatsApp number is still the placeholder — edit MJE_CONFIG at the top of this file.');
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
