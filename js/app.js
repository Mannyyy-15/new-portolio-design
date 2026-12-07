// === Script Block 1 ===
(() => { let t = null; try { t = localStorage.getItem('ms-theme'); } catch (_) {} document.documentElement.dataset.theme = t || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); })();

// === Script Block 2 ===
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ss = t => t * t * (3 - 2 * t);
  const range = (v, a, b) => clamp((v - a) / (b - a));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hoverable = matchMedia('(hover: hover)').matches;
  const CS = 'https://github.com/Mannyyy-15';
  const GH = 'https://github.com/Mannyyy-15';
  const IG = 'https://www.instagram.com/mannyyy.15_';
  const WA = 'https://wa.me/+917709705558';

  /* ---------- content: Manthan Sawant ---------- */
  const PLACES = {
    "nsut": {"c":"#C4553A","side":"right","tag":"Chapter 01 · 2023 – 2026 · Malad","t":"KVMIT","r":"Diploma in Computer Engineering · completed June 2026","h":"Where the engineering started.","st":["Diploma in Computer Engineering at <b>Kala Vidya Mandir Institute of Technology</b> in Malad, finished in June 2026, after school at St. Peter’s High School in Virar.","Plus a certification in web and software development from <b>Advantech</b>, and a lot of building things after class."],"n":[["2026","diploma, KVMIT"],["Advantech","web and software certification"]],"j":2},
    "eazydiner": {"c":"#EE5A2B","side":"left","tag":"Flagship project · CRM","t":"PieCraft CRM","r":"CRM and marketing operations platform","h":"A CRM for client work and marketing operations.","st":["At Thepiecraft Marketing I build and maintain <b>PieCraft CRM</b>: client relationship management and the workflows behind the agency’s marketing operations.","React-based frontend, TypeScript and API integrations, shipped as features the team uses every day."],"n":[["CRM","clients and pipelines"],["Ops","marketing workflows"]],"j":7,"cs":"piecraft","csL":"View case study"},
    "mmt": {"c":"#E4262C","side":"left","tag":"Chapter 02 · May 2024 – Dec 2025","t":"PsmCodes","r":"Co-founder and front-end developer","h":"Co-founded an agency and shipped 40+ client sites.","st":["At <b>PsmCodes</b> I co-ran delivery on <b>40+ client websites</b> for beauty, hospitality and events businesses, working directly with clients from brief to deploy.","HTML, CSS, JavaScript, Bootstrap, jQuery and SCSS, with a set of reusable SCSS components that kept every project consistent."],"n":[["40+","client websites"],["2024–25","co-founder"]],"j":4,"cs":"avirena","csL":"View case study"},
    "oyo": {"c":"#DC402A","side":"left","tag":"Chapter 04 · Feb 2026 → now","t":"Thepiecraft","r":"Full-stack developer","h":"Shopify stores, a CRM and apps for hospitality.","st":["At <b>Thepiecraft Marketing</b> I build headless and custom <b>Shopify</b> stores with Hydrogen and the Storefront API, maintain <b>PieCraft CRM</b>, and build web and mobile apps for hotel and restaurant clients.","I also work on internal tools and support marketplace operations on Amazon, Etsy and Walmart."],"n":[["Hydrogen","headless Shopify"],["Since","Feb 2026"]],"j":7,"cs":"shawarma","csL":"View case study"},
    "lucy": {"c":"#B0263A","side":"left","tag":"Off the clock · Bought at 19","t":"Lucy","r":"My dream bike, bought with my own money","h":"Nineteen, my own money, my dream bike.","st":["Meet <b>Lucy</b>. I bought her at 19 with money I earned myself, not a gift and not a loan.","She’s the reminder that the late nights of building things actually turn into something you can ride."],"n":[["19","when I bought her"],["100%","my own money"]]},
    "me": {"c":"#F2B705","side":"right","tag":"About me","t":"Hey, I’m Manthan","r":"19 · Full-stack developer · Mumbai","h":"Footballer, anime fan, full-stack developer.","st":[],"fun":[["Background","#D2553A",[["Mumbai, 2007","Grew up between Virar and Mumbai."],["KVMIT, Computer Engineering","Diploma from Kala Vidya Mandir Institute of Technology, Malad, completed June 2026. School at St. Peter’s, Virar (2023)."],["Advantech certified","Web and software development."]]],["Work","#2F7FD8",[["Thepiecraft Marketing","Full-stack developer since Feb 2026: Shopify, PieCraft CRM, hospitality apps."],["Before that","WordPress developer at Beyond The Click, WordPress/Shopify intern at Medkon, co-founder of PsmCodes (40+ client sites)."],["Stack","React, Next.js, TypeScript, Node.js, Express, Shopify Hydrogen, WordPress, Firebase, MySQL, MongoDB."]]],["Off the clock","#4F9E4A",[["Football","I’ve played since school, mostly on the turfs around Virar and Mumbai."],["Anime","Training arcs are my favourite episodes. Turns out they’re how code works too."],["Open to work","Freelance projects and full-time roles. Message me."]]]],"n":[["40+","client sites"],["4","roles since 2024"]],"j":9,"photos":[["mannyyy_04_jersey.webp","On the pitch"],["piecraft_crm.webp","PieCraft CRM"],["avirena_jewels.webp","Avirena Jewels"]],"links":true,"about":true}
  };

  const ICONS = {
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/><path d="M22 9v6"/>',
    fork: '<path d="M7 3v8"/><path d="M5 3v5a2 2 0 0 0 4 0V3"/><path d="M7 11v10"/><path d="M17 21V3c-2 1-3 4-3 7h3"/>',
    plane: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
    bed: '<path d="M3 18V6"/><path d="M3 14h18v4"/><path d="M21 14v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="1.6"/>',
    pin: '<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    ticket: '<path d="M3 7a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-3a2 2 0 0 0 0-4z"/><path d="M14 5v14" stroke-dasharray="2 2"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21a2 2 0 0 0 4 0"/>',
    heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',
    head: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
    check: '<path d="M5 12.5l4 4L19 7"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
    news: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M9 15l-3-3c1-4 5-9 12-9 0 7-5 11-9 12z"/><circle cx="15" cy="9" r="1.5"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    in: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
    bench: '<path d="M4 10h16M5 14h14M7 14v5M17 14v5M6 10V6h12v4"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14"/><path d="M15 6v14"/>'
  };
  const LI = 'https://github.com/Mannyyy-15';
  const STOPS = [
    {"id":"roots","when":"2007","place":"Mumbai · Virar","icon":"pin","c":"#9A6A3E","at":[400,1420],"lift":175,"name":"Roots","title":"Born in Mumbai, raised between city and coast.","txt":"Born in <b>2007</b> and grew up between <b>Virar and Mumbai</b>, with school days and evenings on the turf before websites took over the rest.","photos":[["project_workspace_ui.webp","Where it started"]],"pois":[[-170,-120,"check","Mumbai, 2007."]]},
    {"id":"virar","when":"2023","place":"Virar · Mumbai","icon":"cap","c":"#D2553A","at":[400,1420],"lift":175,"name":"Virar","title":"Football first, then code.","txt":"Grew up in Virar and finished school at St. Peter’s High School in 2023. Football took most evenings. The rest went to figuring out how websites work.","photos":[["mannyyy_04_jersey.webp","On the pitch"]],"pois":[[-170,-120,"check","Football since school."]]},
    {"id":"kvmit","when":"2023 – 2026","place":"Malad · Mumbai","icon":"bulb","c":"#7B5CD6","at":[960,960],"lift":150,"name":"KVMIT","title":"Computer Engineering at KVMIT.","txt":"Diploma in <b>Computer Engineering</b> at <b>Kala Vidya Mandir Institute of Technology</b> in Malad, completed in June 2026, after school at St. Peter’s in Virar.","photos":[["project_backend_dashboard.webp","Core systems & APIs"]],"pois":[[160,90,"pen","React, JavaScript, PHP and databases."]]},
    {"id":"advantech","when":"Alongside KVMIT","place":"Remote","icon":"check","c":"#C9A24B","at":[1520,1320],"lift":160,"name":"Advantech","title":"Certified in web & software development.","txt":"Added <b>Web Development</b> and <b>Software Development</b> certifications from <b>Advantech</b> alongside the diploma, then kept building to put them to use.","photos":[["project_web3d_showcase.webp","A build from that year"]],"pois":[[150,100,"check","Web & software development."]]},
    {"id":"psmcodes","when":"May 2024 – Dec 2025","place":"Mumbai","icon":"gear","c":"#F4511E","at":[1520,1320],"lift":165,"name":"PsmCodes","title":"Co-founded PsmCodes. 40+ client sites.","txt":"Co-founded <b>PsmCodes</b> and built <b>40+ client websites</b> for beauty, hospitality and events businesses, from the first call with the client to deployment.","stats":[["40+","client websites"],["20","months as co-founder"]],"photos":[["avirena_jewels.webp","Avirena Jewels"],["mumbai_bazar.webp","Mumbai Bazar"]],"pois":[[150,100,"ticket","Reusable SCSS components across every project."]]},
    {"id":"medkon","when":"Jun – Aug 2025","place":"Mumbai","icon":"pen","c":"#2E9E6B","at":[2360,1140],"lift":160,"name":"Medkon","title":"WordPress & Shopify intern.","txt":"Interned at <b>Medkon Creative Agency</b>, customising <b>WordPress</b> and <b>Shopify</b> themes to match client branding and improve storefront usability.","photos":[["project_workspace_ui.webp","Agency work"]],"pois":[[170,90,"book","WooCommerce catalogues and checkout flows."]]},
    {"id":"btc","when":"Oct – Dec 2025","place":"Mumbai","icon":"rocket","c":"#2F7FD8","at":[3400,1180],"lift":220,"name":"Beyond The Click","title":"WordPress developer for real estate.","txt":"Built responsive <b>WordPress</b> websites for real-estate clients at <b>Beyond The Click</b>, turning property listings and brand requirements into usable web experiences.","photos":[["project_web3d_showcase.webp","A client build"]],"pois":[[160,100,"book","Property listings, made usable."]]},
    {"id":"thepiecraft","when":"Feb 2026 → now","place":"Mumbai · Remote","icon":"card","c":"#DC402A","at":[2360,1140],"lift":210,"name":"Thepiecraft Marketing","title":"Full-stack at Thepiecraft Marketing.","txt":"Now a <b>full-stack developer at Thepiecraft Marketing</b>: headless <b>Shopify Hydrogen</b> stores, <b>PieCraft CRM</b>, the <b>Irani Shawarma POS</b>, and apps for hotels and restaurants.","stats":[["Hydrogen","Storefront API"],["CRM","and POS"]],"work":"piecraft","photos":[["piecraft_crm.webp","PieCraft CRM"],["irani_shawarma_pos.webp","Irani Shawarma POS"]],"pois":[[160,100,"key","Shopify, CRM and hospitality apps."]]},
    {"id":"commerce","when":"2026","place":"Shopify · Hydrogen","icon":"heart","c":"#B24C63","at":[3400,1180],"lift":200,"name":"Storefronts","title":"Headless stores, shipped.","txt":"Built headless <b>Shopify</b> storefronts with <b>Hydrogen</b> and the <b>Storefront API</b> for brands like <b>Avirena Jewels</b> and <b>Mumbai Bazar</b>, plus custom sites for <b>The PieCraft Rugs</b> and <b>Chaat Lounge</b>.","photos":[["avirena_jewels.webp","Avirena Jewels"],["mumbai_bazar.webp","Mumbai Bazar"]],"pois":[[160,100,"key","Hydrogen + Storefront API."]]},
    {"id":"transfer","when":"Now","place":"GitHub & WhatsApp","icon":"camera","c":"#E1306C","at":[3400,1180],"lift":150,"name":"What’s next","title":"Open to new projects and roles.","txt":"I’m taking on freelance builds and talking to teams hiring full-stack developers. If you have something in mind, message me.","share":true,"photos":[["project_workspace_ui.webp","Engineering workspace"]],"pois":[[-90,110,"in","GitHub @Mannyyy-15","https://github.com/Mannyyy-15","#181717"],[90,110,"ig","Instagram @mannyyy.15_","https://www.instagram.com/mannyyy.15_","#E1306C"]]}
  ];
  const CS_SOON = [];
  const WORK = [
    {"id":"piecraft","bg":"radial-gradient(120% 80% at 15% 0%, #FFC9A8 0%, transparent 55%), radial-gradient(90% 70% at 100% 100%, #E8402A 0%, transparent 60%), linear-gradient(165deg, #FF9A6B, #F25A38)","glow":"#FF7A4F","face":["mid","Clients, in one place.","CRM · React · TypeScript"],"name":"PieCraft CRM","co":"Thepiecraft · CRM","t":"#FFE3D6","c":"#EE5A2B","icon":"gear","cs":"https://github.com/Mannyyy-15","csLabel":"View on GitHub","status":"In use","pitch":"A CRM for client relationships and marketing operations, built and maintained inside Thepiecraft Marketing.","meta":[["Role","Full-stack developer"],["Stack","React, TypeScript, REST APIs"],["Focus","Clients and marketing workflows"]],"problem":"An agency running campaigns for many clients needs one place to see each client, what’s been promised, and where every piece of work stands.","did":["Build CRM features for managing clients and their pipelines","Turn the marketing team’s day-to-day workflows into tools inside the CRM","Integrate the APIs the team already relies on","Keep the codebase maintainable as features are added"],"res":[["One","view of each client"],["Daily","use by the team"]],"shots":["piecraft_crm.webp","project_backend_dashboard.webp"]},
    {"id":"shawarma","bg":"radial-gradient(110% 70% at 10% 0%, #FF9A8C 0%, transparent 55%), radial-gradient(90% 80% at 100% 100%, #8E0D14 0%, transparent 60%), linear-gradient(165deg, #F2453D, #C8161E)","glow":"#EF3B35","face":["mid","Bills for every branch.","POS · Franchise management"],"name":"Irani Shawarma POS","co":"Billing POS · Franchise","t":"#FFE2DE","c":"#D7262B","icon":"card","cs":"https://github.com/Mannyyy-15","csLabel":"View on GitHub","status":"Multi-location","pitch":"A billing and point-of-sale system with franchise management for a restaurant brand with several outlets.","meta":[["Role","Full-stack developer"],["Type","POS and billing"],["Scale","Multiple outlets"]],"problem":"A franchise needs fast billing at the counter and, for the owners, one picture of sales across every outlet.","did":["Built billing and order entry for the counter","Added franchise management for running several locations","Kept sales data consistent across outlets"],"res":[["Every","outlet on one system"],["Fast","billing at the counter"]],"shots":["irani_shawarma_pos.webp"]},
    {"id":"avirena","bg":"radial-gradient(110% 80% at 0% 0%, #FFA6D2 0%, transparent 55%), radial-gradient(100% 80% at 100% 100%, #1F4FE0 0%, transparent 60%), linear-gradient(150deg, #FF5FA8, #7B6BFF 55%, #3868FF)","glow":"#9A6BFF","face":["mid","Jewellery, headless.","Shopify Hydrogen · React"],"name":"Avirena Jewels","co":"Jewellery store · Hydrogen","t":"#F1E6FF","c":"#5B5CF0","icon":"heart","cs":"https://github.com/Mannyyy-15","csLabel":"View on GitHub","status":"Headless Shopify","pitch":"A custom headless Shopify store for a jewellery brand, built with React and Shopify Hydrogen.","meta":[["Role","Developer"],["Stack","Shopify Hydrogen, React, Storefront API"],["Focus","A store that fits the brand"]],"problem":"A jewellery brand wanted a store that looked and behaved like its own, not like every other Shopify theme.","did":["Built a custom storefront in React on Shopify Hydrogen","Connected products, collections and cart through the Storefront API","Shaped the shopping experience around the brand"],"res":[["Headless","Shopify Hydrogen"],["Custom","design, not a theme"]],"shots":["avirena_jewels.webp","project_web3d_showcase.webp"]},
    {"id":"mumbaibazar","bg":"radial-gradient(90% 60% at 0% 0%, #FFD24D 0%, transparent 55%), radial-gradient(90% 70% at 100% 100%, #EE4B73 0%, transparent 60%), linear-gradient(165deg, #3AA6E0, #1667A8)","glow":"#3AA6E0","face":["mid","Shopify, unbundled.","Shopify Hydrogen · React"],"name":"Mumbai Bazar","co":"eCommerce · Hydrogen","t":"#F4F4F2","c":"#1667A8","icon":"pin","cs":"https://github.com/Mannyyy-15","csLabel":"View on GitHub","status":"Headless Shopify","pitch":"A headless Shopify store built with React and Shopify Hydrogen, connected through the Storefront API.","meta":[["Role","Developer"],["Stack","Shopify Hydrogen, React, Storefront API"],["Platform","Shopify"]],"problem":"The store needed Shopify’s checkout and catalogue without being boxed in by a theme.","did":["Built the storefront in React with Shopify Hydrogen","Wired catalogue, search and cart to the Storefront API","Kept Shopify as the backend for orders and stock"],"res":[["Headless","Shopify Hydrogen"],["Storefront","API end to end"]],"shots":["mumbai_bazar.webp","project_workspace_ui.webp"]},
    {"id":"yatrisync","bg":"radial-gradient(120% 80% at 18% 0%, #FFE6B8 0%, transparent 55%), radial-gradient(90% 70% at 100% 100%, #FF8A5A 0%, transparent 60%), linear-gradient(165deg, #F6C46A, #F07A52)","glow":"#F2A93B","face":["mid","Ride together, stay together.","Convoy ? React ? Firebase"],"name":"YAARI (YatriSync)","co":"Personal project ? Group-ride app","t":"#FFF0D8","c":"#E07A2F","icon":"pin","cs":"https://yatrisync-web.vercel.app","csLabel":"See YAARI live","status":"Live web app","pitch":"A group-ride convoy app I built after real rides kept splitting up ? live location sharing, convoy alerts, and one-tap rejoin routing so nobody rides alone.","meta":[["Role","Founder, design & full-stack build"],["Stack","React 19, TypeScript, Leaflet, Firebase, Express, OSRM"],["Platform","Web app + Capacitor 8 Android APK"]],"problem":"On group rides, one wrong turn or a slow signal breaks the pack. Riders don't share a live position, there is no common route, and by the time someone calls, the gap is already big. The real problem wasn't \"no map\" ? it was no shared, real-time picture of the ride.","did":["Designed the ride-room flow: create a ride, join with a 6-character code, see the convoy on one live map","Built the React 19 + TypeScript + Leaflet UI for live convoy tracking and rider status","Implemented a 90-second convoy-separation forecast and 6 convoy signals/alerts, including road-hazard alerts","Used OSRM to generate a one-tap rejoin route back to the group and shipped the app as a Capacitor 8 Android APK with Firebase/Express sync"],"res":[["6-char","join code to ride together"],["90s","convoy-separation forecast"],["6","live convoy signals & alerts"]],"shots":["site-yatrisync.webp"]}
  ];
  const PROC = [
    [
      "Understand the brief",
      "Who uses it, and what breaks today.",
      "#FFD23F"
    ],
    [
      "Plan the data",
      "Schemas and API contracts first.",
      "#9FD3FF"
    ],
    [
      "Build in slices",
      "Small, working pieces, shipped early.",
      "#FFB4A0"
    ],
    [
      "Break it on purpose",
      "Slow networks, rush hours, edge cases.",
      "#D9CCFF"
    ],
    [
      "Measure",
      "Lighthouse and real phones, not guesses.",
      "#BDEBC0"
    ],
    [
      "Ship and support",
      "Deploy, watch the logs, fix fast.",
      "#FFD23F"
    ]
  ];
  const img = k => (String(k).includes('.') ? '/images/' + k : '/v2/s/' + k + '.webp');

  /* ---------- smooth scroll ---------- */
  const lenis = (!reduce && window.Lenis && innerWidth >= 860 && !matchMedia('(pointer: coarse)').matches) ? new Lenis({ lerp: .09, smoothWheel: true, wheelMultiplier: .9 }) : null;
  const Y = () => (lenis ? lenis.scroll : window.scrollY);
  const HW = {};
  const goTo = (y, dur = 0) => { for (const k in HW) delete HW[k]; return lenis ? lenis.scrollTo(y, dur ? { duration: dur, easing: t => 1 - Math.pow(1 - t, 4) } : { immediate: true, force: true }) : scrollTo({ top: y, behavior: dur && !reduce ? 'smooth' : 'auto' }); };
  // once a scroll scene has played, its long scroll track folds away: it never replays, and scrolling back is quick
  const DONE = {};
  // scroll-linked scenes only move forward: scrolling up leaves them as they are,
  // and once you scroll back above a scene it resets and plays again on the way down
  const held = (k, y, resetAt) => { if (y <= resetAt || HW[k] === undefined) HW[k] = y; else HW[k] = Math.max(HW[k], y); return HW[k]; };
  const top = el => el.getBoundingClientRect().top + window.scrollY;

  let vw = innerWidth, vh = innerHeight, mobile = vw < 860;
  // unlit words read a little brighter at night
  const DIMW = () => document.documentElement.dataset.theme === 'dark' ? .34 : .13;
  addEventListener('themechange', () => { lastQ = -1; llLit = -1; });

  /* =========================================================
     1 · THE VALLEY
     ========================================================= */
  const heroScrim = $('#heroScrim'), stage = $('#stage'), cam = $('#cam'), scene = $('#scene'), valley = $('#top');
  const layers = $$('.ly', scene).map(el => ({ el, d: +el.dataset.d || 0 }));
  const chips = document.createElement('div'), heroCopy = $('#heroCopy'), places = document.createElement('div'), cue = $('#cue'), hint = $('#hint'), sheet = $('#sheet');
  const shade = $('#shade'); const t0 = performance.now();
  let SW = 0, SH = 0, baseX = 0, baseY = 0, ax = .5, vTop = 0, vRange = 1, pV = 0;
  const cur = { x: 0, y: 0, s: 1 }, ptr = { x: 0, y: 0, sx: 0, sy: 0 };   // the painting starts exactly where it rests: no intro zoom that would glide once loading ends
  let focusId = null, rate = 2;
  const tour = { llLit: null, e: null, ev: 0, cam: null, rate: 1, lit: false, spot: null };   // the guided tour steers the valley through these
  // "scroll to fly in" appears 4s after the page opens (or at once, if loading took longer); it hides once you scroll and returns if you settle back at the top
  let cueT = 0;
  const cueArm = (wait = 1500) => { clearTimeout(cueT);
    cueT = setTimeout(() => { if (pV < .002 && !focusId && !document.hidden) cue.classList.add('idle'); }, wait); };
  ['scroll', 'wheel', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, () => cueArm(), { passive: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) cueArm(); });
  cueArm(Math.max(0, 4000 - performance.now()));

  /* the painting is a WebGL plate: a 4000px texture with mipmaps (a zoom stays sharp) and a hand-built depth map, so the pointer and the scroll move near things more than far ones */
  const AR = 2000 / 1126, PAR = [0, 0], FOC = [.52, .58];   // no mouse parallax: the painting stays put under the pointer
  const EXT_D = 'data:image/webp;base64,UklGRrYKAABXRUJQVlA4IKoKAABwZgCdASqAAdgAPpVAmUiztLYmLDZs8sASiWVulvU9/f/5wfXmwSr/27h2nwpGoJyfug0k7hWKKtux/09tvoBXPhK7s945fvqzTNfVQ+97wH//0f7ht/A//96XPg3/V48/hP/Ll0g2674I+IYv3Cthg558+YFZyXLZ7vAQjtS0Bx5y5o6xyubpi4p0fGcpBxHqQdGg87HGc231PnAvf6X0R/Wu46vd+w7Bbn2CBQMmwbhDxYbvGgbA7St7Snu3wxEYAsqsc2o76eDaR8n8uTXlXi1zzqdRrSq+bXH9EuU4K8tkdJNguZttaYtbHF8C//6WpofnfYQkuJamn/030HfrWMHZ6iONXYSoQkI2WcvpgKhdASk2aKCovHVSUIJYGutzj//++yE2gsAzRsnmkuKlqDEwsioeW1ZqOu+lcHwd6SPR3Q/SZFW6IbUJDbxAHkUv7ZL7nFG52M25mu/wY4WUMc4LlGXMQdBm464i0LUTb88W+DarFRcypTEGaXvLqXSHtzRM7JEUx32rsaSfWWP9zGPGKgIL8cTo0sAIhU9TcvPz96M+akOgd+SLCOKxUI8A2tpcLgfU4ug8/nvmEANOPq0LfBvlQvFitpxvQaR+sZGByoCOm1XmILhuG+A3zFU2LXBwwFs9UIGTUd8zpl0RV7C6J+f5gSCOq4x016fNMxysZ6VDelx+8fSRFa2NSFexkYpHBYXkRYEGbFjIY93nLy4dCj4A6Kfr7RJ6Rj79Y4BP/CwhQzf4xZcltg5DXg8nmiRI4y/798momwFkHtSVvBcANJXwF0D5djnsbtirDNbkxDjFFR6oFfTCWOH2jqUI/7u8ITncu4+jCt6HOwMM7Bp53fq4Ry3VUvQHBTqjd51pmHU7XXoCe1DJwSmKcZfugAk1sbUVlZ01besd+JMvxyWwuHv6oA9JdqjS8hOV3I5+zERSoo/33iRUDHOh/eHAFs6ndsNmP/PpZF/XWiUHHF7Z9JGRczfEBa2LI4Aez6q8cbXuLL1P+2kh34FVXE+luH5pncbmordgttpc2ull5JHSNVT5C+X2tjNP9FtgtxDou1s/5QMtY83L++dfWqqjC2nHFLt/fjbirAAA/tAo+znrR0F6ccW8etrvKTMGWvO+zAlxHbiqXCt1xfazcQMUP1eJz2JUN4MArG/kH7nPQIe016ZifesIhJOYzFTU+2asWdBQgDP+1+wxQ2Iv+BRr6MXRJZ4ljmS0DSl7D9cE8CqC2DzgrL4xfTfR8Ig/+j6K9OFR6fnaSoJ2uFBvxhgzLHL1WTnc6LjSyg6cb9pDzrnnpFzY898jZLuqOAkepJO0+P2xmH93E5XuzaJoQlG2Hpq7vANG09rLjnZW4J4M73tOVgAoqYL127u2VsZhnzbRYBmJdOFKXzgbr0hmRcGT0NHlMDBkOmAAYTMWECtkaR51UI0kKYEA8ygCXzgg6sX1t1pQgdUKLvA4gAu1tTkkJNqW+PY4nb8o+pgIhZ2J7Zr8ovLIL9tGa4fh1AW2yS9l5otCZuTz4x68qWWpLc+aoRvZCA/6uDyK+XzoS5xh90OIwDh6mneJolaX4zszcyCDqzWUYWfIOvUjZBHGlmkh/nnKrywhdamVqLS75tUeLzF9ZdyU+ssll3gHiEheNlN1EIdLY190vd/e94pc0nEWXLBgi4SFbrz3/cn2EFiEPQ4CR40R4fWbVM73dNOjYPllDIgeD76V5Lr6m7cimKlV1nC2sHvzfZ8MbPhvHbbDWeiVJFuFF2Mc24PxroZmgEvt5aOcu+STBp1r6Bj9R3AIKbPNMQcxwy+I4bYkQtmwYjLtDJJ125LekKOnE34kvFeERca728Hg9UIleuB4xYkAGJmKTl9S8KO/tXyGe2XWVvQJ5LAOiMGymvL/hwgDj7lsHcZX+qT6Dv9RF+pSTt/rtAFXwcUomoH12sSAX7vRcbsO+tVvcmnXD7PY35WCEMh3VJzg2NUPUSlpRv3K3VCn8VufsGFMs/OrC79GHbe1Jt3YL7U+VdL8AgqcbFcoBy9cxtOURDRkhhfog0F35IXlpRIlIq+qDWqiPpX8ZiV4+iC6PNF9GKvoRukYdEAv/7NEyjm2FpsLFcXSV2CQ7YxXXbAzX5ZMPYV7BGyxwu7MzKJ6JX9gQ4bZ9sTwR826p0jIeu1AcHv65CNh+0MCLMGu453XrVc1Y5ABKNFEn990kB/56Bg/bkk+en1/YV+bSbTZWDygggZ42yqpk5q6j7qkr7a2lcmx4xBOp8ZcuyrKhKhfLXraAyKulP3T2/3wwcnKtKzUjkhXfE6YGYW/TjWY6VSwGMg3OC3ghMNh43CKLtlvcFWG2oSJ99PNB9SoegPIuDbbqBK007klP9MKVzmYPQ8UzlRewoOmU/lREiIyYfRgRIT/OZ2K4kJJCjNF2wXBp+BTsfHW2pNJik1njOc5SsIqyRAt/gTywXdeSF/2J73Xyd5DJbJ+YUyhuclEZoEA1LvsUNn7LqWmKUE0+fgaQb7HT3NWtO5bf5aHWHjeoN+Sa2LQ1FGpvHlGRs4C272u45I5AXYWc+h5/PopffHtjeGxapwSPZ0gqI56VxQYEQvcKzNGdWxaJy9KeZWoMvROvgYJ49S6YK52uQfSPJDsLo8xE5D1iL15/qFFqlZZqvztghVpdfQ36yyjTi2/F9yE+dlfXMBulUItIXmE9NaYIr3z8xQAPWfjBDa0u8s+h1R71IpPINoUuiBSYjACxdgpVeeqUUwYOosi6GjFpmdsbe2DArK4XA7FMLZtwx3J7XmB7NZEprEZGiVCtQSLetQnN9k5JIEbFUW4GsQddhgufpAIaNWEHwtM4tZRwN0xsx1viIb2UcpO3uTEC8KB4B/xO687aSDzSWTfoy7XiDJuzuhRCVWBxQW6HlsAGCCPgIShHW0y+/dV42oJRYGyrsPB6jHBQwQsO24u4jYupZM8j8OPYy3uwhUnbZME7ndOyjwL4mEKSgLmxmb99n1U6TsbPFwou+J3tMG1R7k5M/eWmMIoWI6/407NtnTNFdydhnbJRtV7pzWxd8ymKvJbK4sylU19vYk+tsUfnO+xm9q0HbzOpWZRJkRA2nGmpfsAgYSr5/d+bQ4t9JUI3zC3NVwumikHqKWo7MOuhvwaHT8RC/ITSQx02Ahjf6KJP76Ix79Ze6y4Gm/Jpbsl5fTL34eHSage4NE6ooReTTyyXGvK00eJDbtITo2O0r/cgjGaWWBIWbgQ2EEiwk0j1NZQfPysFAaW7iVRNc9+gsrsYRKg5kjJ6MjcZXZQRC6NL38svxnqC3tBNhO1wXzzHNPvGlSIXhyDgKA8GMII7BkDRFRAxPhQbOqJeea1VGIKRAXq3uIWOR4x3xWTBrmi78Qjbs4e0iX7NrHMFAVGVut6lGbzjkOj1aCzdML9CCjrKFGsybxtJR2tj/SXIrzOWrtDCmqXuE5FBThOryNbvvsqAkvan1JUTqAK5kS2eFnRMlOYir4Cw2IF50anZKJTkIdSaULIfxXatLjA4qCzYKH2AHBLbxsSmsvw/Zgq7VQBx+UJLzsU+JJT8x97omm6vdDDigORPYHn0eix5blffCmfKFjKmXtsNEcnfq7FyfEJ5zydtb7qfaAO5b0XZQStVbP3V7+n4Xs53SQAAAA=', EXT_N = 'data:image/webp;base64,UklGRg4JAABXRUJQVlA4IAIJAABwSQCdASqAAdgAPpVEnEqztbIrpxRb+rASiWVu2TjwBjYSPkZMfFZI3Od8Lzrp0ieJ6/y7xC6b96kmi35zhoYAP//o/3ET+Af/zvAf/naD/+8vuEf62tz1Jy36uxpfohnOdfdy1dVViAZkUT1chDECMsQhAXiqA9+Qd1dsz+jThf7umkFTIkehsdJUI3MKFWFfo9YWMpU3MNDkuvXnIGxN6nHpFSxNK65xl64O8Ud0/Zht30jUaOgAbuk/cQMKHFmVscu/TlFLNz9iLQ9YuyxbUqtz0D/GYqL5qBi/AiTgbeWxrRwahwHD04TKyHgl8/pk+qPGCfH7PWrZcbEA1kko/wT2Z2bZLMhZ5oEX394uRzUon0EsyuPgShh1JYKmiVj5/8nfUFhuVEdrrLZoYAJd2b16CNCeHfvh4gdnDm/u/3F0BgJ9A7BIyzM6UIR29EM76iP8u68DLkZ+vjt3UhuuHvU64fIC2CBGtEd5skOTEfZyYpg5NBd7vFvW7KUN3E2ySGf8UShBvc5/GLblMOgSB487y60PxGi+67LABNmzDUQ3N5JUKVxwBftkJMLc9PO0HfiOc6KS85+5RrrOtsIBWQgEeubMxkDamA/MJ4oaxnys1ImbjkLpRkfCdjZ7c4Yh5dyCaR0XgSjyovbeELCP/rflB7CqemPS9dQmhqAyumkiZO7siMZPxQqhThhOATQSIIv/T/ioyBIhrRvULlHr20DO4wT74PJKihj7vNhWv+qepZ9e+wftYhO4EpzWlKkT1I1nBz++Y1p2QfmpKrF5EWyIAAD+8v0IovULunAqAmsWMnj5dbOls+SE2PyUgv4l1dHbr8usVymf5TxKH04viW9jjEnOllmWQwCw5IiiB+GJ3FffaT+Cv3ThLaDSzSlDplVosXX91kT6wj89ox9IMCN0vBAO1o0Pck1z4plm0zwCkRNA35e71jgroo3JDgBnIa8bxbZ+4jZlL8toxrtyi0vnHP6ojCgeFQt/af1GLfQR/Kylwn9Y+t+LDvLeH5vu84PLmroSXzX3oCRleSi8uFwAjazBIURlvmVIpQdwYiS9fkyibYSE8bhMXYq8nojpwrH4Qo6apaYLVRQUniBUyRacZfHtiX4XmXuDDlLhY0e1EkkPAtva3tB2PhjrpBkPHymtPDZwCQpc+xlQ/EcSOQ34l+cTaQbmnFDC87ohM1Q4mLqBWI/4FBmcWSNfIoPWseJ+23heAVufNjAOzCoIBGdBE0mb1cx82REvs5z+fUn6D0xxXR/JAmfanIqz1IO/+FbvZgv4n+d+m+IwlhTRt0H782tr0hKpENNCMfUagCFzILCSNxYcPVJqbnSBn72lPgPkqOfKZJtIds8Xpk8rhN3cCoK9wedTDHbAy0yhiRv2lD7/BLm/Z4DDp+Bxc7+eqb3gNkQQ3nqkiu3N9M47nYvvOT2Qg3C0uEEd2aEWa/X2hDXDvzMXXBgJ6taztVgN1h79v2ELK2eySqYzMTRrjmMiY9D2NJITR7X4jwyPiYUzT9471Q9vwPnJhjrn4VnNkzSREW66z5e6WGBbXj9ZgmwgGqifzUaCAoAqc3oh7WbUQwKssifSu0FSRe9HFBpX3QKVfAAgF+WFTLbPnl6Owf0KLTH625R8RmAV0qB8WA4JSzPl6rK6ub0r4XbTLXY6tfOmD1qsTKuS75V8rIqaPbC9JEut2L2592fezGQMgOQBlcbtphKGPbf2jqC1TxVtLD2EF4vt4bf5TrIJCyg5x5ZPBuqAaZLi+pAa7n4xe/2cfdtxPBl0Oekg3UI1x56jp2b8qldtBI24wfOokxruptJTlp7J9x2hDRdZ6q1LFvej0mBzgExhzG00TFxktnePEX9nZIoFkpZIxf8TNXXAmtEn9lIZmj7QS1RIS3B+fzWm3jQKtVEiJfgZ6ZHQgcquOExo8jUm4BZSYfiILYMtviKUSQHeFZdcM5W1qM146wbLQiH9BBGHULZzB7fEIslA2XPh+i1JWyfwpcift/THAwsjyKg12UJ/G/tK380jmhp/pyzH5RXJe63/Pox0jJaK15hCUIIOjcD4uTfow51SVhzuIUuFqh+KxkNufwgzQxz/SuScdLGHRNV52N2xgbRpmOb692LGxFFT1jIRqjmbmuGN/2trDHXClXybO/1+D8UOpvZcQLe04SXCv7IqrdJ+4V5xcpp+PXn3H9w4JBLNjl9sKoAOdFy0zG8C0LnGCkGL1Ks/c3lmt9Hn6jQ7rWmMPCpfPyyjDVNbMSFdb7mDYH0fPQMaVFNF+2fhvN0ynSCpoBU5YyRw4HmeD6R41x7QtjOcm6p4iTfnoTFkhwqF3v4ocRd5lw/+axNHTS51buAPX2R+0dd5TUZ+7Qxh5a23y3MLt8azXzVesAIzHDjWFUPWBYlDuZ0MIrdHL1ZaHgEHymSHj6d86gr5ZjNfRL/89fBCJdE0YXiik4BsHy5nu2M99WM7w6Hg2d6Woy07QBCQippZER8a/2f5UntNPC9kb9P5MVM7D599YUY8EKXyJNkdPXKYmTribYxmBjpkScy5pvQ2kxYS/+v17U7LnlRXzRz5f9qVrEguWCUB8ABC62FzNm26V1CtcnBoDJrvofmQ5AsFm3Xx8b4kuUpQbd02wpymhPciV5U8Hy/UpJ+dUU9w3SrGBmsS8SXr/sGTGKPKHNVbesSKQlksUXoQRhXxwVoFT+tGtZcKYmjqGsBjueK4sbiLjBV+znio1y4V2Z4oq3cFvzysbFODMj/5h0Cc6IB/OBNQWPt/uihkozkPVC48A8W9245Ovdn/UG+elF+yOtjbFxufeEk4Q1mOXoEY6i+HxMboFxgHmJpGHtZzri76ANnxSHkZJ5PwIKERO0sLZMsIjHMlLqeT4ZfX/jkUlmKYlLTwqrDCOUkTg1wm0n24yx6JJQYTKzevxH/tF+3TGIlJMlMc5pw6rN3AUSZhXcha6P5viuC3UYv7ucW8T745yJ0Sooc3BAbYM4YtQSeX+KIAJAGuKDWii7ywhUO/0VcGb9SPLmpwbsatWf8LyIq1IY3lkpGNzJxLLcBGNnF9JlPYFwE7fRGbVbbnDSdAAA==';
  const SPOT = { nsut: [.18, .36, .15, .16], oyo: [.84, .22, .16, .17], mmt: [.59, .50, .13, .17], eazydiner: [.87, .67, .13, .23], lucy: [.635, .74, .11, .14], me: [.23, .65, .10, .20] };
  const glc = $('#glPlate'); let lastDraw = [0, 0, 0], glKey = '', nightLoad = null, nightReady = false, nf = 0, gl = null, glU = null, glReady = false, fa = 0, hspot = SPOT.eazydiner;
  const gain = (e, d) => 1 + e * (.02 + d * .12);
  // the painting's texture upload is heavy, so it starts once the headline has finished arriving (the plain image shows until then)
  setTimeout(function initGL() {
    if (matchMedia('(max-width: 859px)').matches) { const up = () => { if (!gl && innerWidth >= 860) { removeEventListener('resize', up); initGL(); } }; addEventListener('resize', up); return; }
    let g; try { g = glc.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }); } catch (_) {}
    if (!g) return;
    const sh = (t, src) => { const o = g.createShader(t); g.shaderSource(o, src); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); return o; };
    try {
      const pr = g.createProgram();
      g.attachShader(pr, sh(g.VERTEX_SHADER, `#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }`));
      g.attachShader(pr, sh(g.FRAGMENT_SHADER, `#version 300 es
precision highp float;
uniform sampler2D uTex, uTexN, uDep, uExt, uExtN; uniform vec2 uRes, uSize, uOff; uniform vec3 uCam; uniform float uE, uDpr, uFocus, uNight, uDim; uniform vec4 uSpot;
out vec4 o;
const vec2 F = vec2(.52, .58);
float gn(float d) { return 1. + uE * (.02 + d * .12); }
void main() {
  vec2 css = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  vec2 uv = ((css - uCam.xy) / uCam.z) / uSize;
  float edge = min(min(uv.x, 1. - uv.x), min(uv.y, 1. - uv.y));
  vec2 off = uOff * smoothstep(0., .05, edge);
  vec2 c = uv;
  for (int i = 0; i < 3; i++) { float d = .45; c = F + (uv - off * (d - .45) - F) / gn(d); }
  // past the painting's edge the picture folds back on itself (a mirror), so the strip is real painting that matches the edge exactly
  vec2 oo = max(max(-c, c - 1.), 0.);
  vec2 mc = 1. - abs(1. - mod(c, 2.));
  float od = max(oo.x, oo.y), bias = clamp(od * 40., 0., 2.6);
  vec3 col = textureLod(uTex, mc, bias).rgb;
  if (uNight > .001) col = mix(col, textureLod(uTexN, mc, bias).rgb, uNight);
  col *= 1. - .35 * smoothstep(0., .1, od);
  float m = 1. - smoothstep(.58, 1., length((c - uSpot.xy) / uSpot.zw));
  float l = dot(col, vec3(.299, .587, .114));
  vec3 dim = mix(vec3(l), col, .55) * uDim, lit = mix(vec3(l), col, 1.12) * 1.06;
  col = mix(col, mix(dim, lit, m), uFocus);
  o = vec4(col, 1.);
}`));
      g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(pr));
      g.useProgram(pr);
      g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
      const a = g.getAttribLocation(pr, 'p'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
      glU = {}; ['uTex', 'uTexN', 'uDep', 'uExt', 'uExtN', 'uRes', 'uSize', 'uOff', 'uCam', 'uE', 'uDpr', 'uFocus', 'uNight', 'uSpot', 'uDim'].forEach(n => glU[n] = g.getUniformLocation(pr, n));
      const load = (src, unit, mips) => fetch(src).then(r => r.blob()).then(b => createImageBitmap(b, { imageOrientation: 'none', premultiplyAlpha: 'none' })).then(bm => {
        const t = g.createTexture(); g.activeTexture(g.TEXTURE0 + unit); g.bindTexture(g.TEXTURE_2D, t);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, bm);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
        if (mips) { g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
          const an = g.getExtension('EXT_texture_filter_anisotropic'); if (an) g.texParameterf(g.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, g.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT))); }
        else g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
        bm.close && bm.close();
      });
      g.uniform1i(glU.uTex, 0); g.uniform1i(glU.uDep, 1); g.uniform1i(glU.uTexN, 2); g.uniform1i(glU.uExt, 3); g.uniform1i(glU.uExtN, 4);
      gl = g;
      Promise.all([load('/images/hero-manthan-anime-day.jpg', 0, true), load('/v2/h/depth2.png', 1, false), load(EXT_D, 3, false), load(EXT_N, 4, false)]).then(() => {
        // draw first, show the canvas under the page's own copy, and only then hide that copy: nothing changes on screen at the hand-over
        glReady = true; sizeGL(); glKey = ''; drawGL(lastDraw[0], lastDraw[1], lastDraw[2], .016); glc.classList.add('on');
        requestAnimationFrame(() => requestAnimationFrame(() => scene.classList.add('gl')));
        // the night painting loads once it is wanted (or a few seconds after the day one)
        const wantN = () => { if (nightLoad) return; nightLoad = load('/images/hero-manthan-anime-night.jpg', 2, true).then(() => { nightReady = true; glc.classList.add('nt'); if (glReady && !mobile) { glKey = ''; drawGL(lastDraw[0], lastDraw[1], lastDraw[2], .016); } }).catch(() => {}); };
        if (document.documentElement.dataset.theme === 'dark') wantN(); else setTimeout(() => (window.requestIdleCallback || (f => f()))(wantN, { timeout: 4000 }), 8000); addEventListener('themechange', () => { wantN(); if (glReady && !mobile) { glKey = ''; drawGL(lastDraw[0], lastDraw[1], lastDraw[2], .016); } }); })
        .catch(() => { gl = null; });
    } catch (err) { console.warn('plate shader', err); gl = null; }
  }, 3300);
  function sizeGL() {
    const dpr = Math.max(1, Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(2.2e6 / (vw * vh)))), w = Math.round(vw * dpr), h = Math.round(vh * dpr);
    if (glc.width !== w || glc.height !== h) { glc.width = w; glc.height = h; gl.viewport(0, 0, w, h); glKey = ''; }
  }
  function drawGL(e, px, py, dt) {
    if (!gl || !glReady || mobile) return;
    const dpr = glc.width / vw;
    fa += ((focusId || tour.lit ? 1 : 0) - fa) * (reduce ? 1 : clamp(dt * (tour.lit ? 2.4 : 3.2)));
    const nt = nightReady && document.documentElement.dataset.theme === 'dark' ? 1 : 0;
    nf = reduce || document.startViewTransition ? nt : nf + (nt - nf) * clamp(dt * 3);
    lastDraw = [e, px, py];
    if (focusId && SPOT[focusId]) hspot = SPOT[focusId]; else if (tour.lit && tour.spot) hspot = tour.spot;
    const key = [cur.x, cur.y, cur.s, SW, px, py, e, fa, nf, glc.width, glc.height, hspot[0], hspot[1]].map(v => v.toFixed(3)).join();
    if (key === glKey) return; glKey = key;   // nothing moved: leave the last picture on screen
    gl.uniform2f(glU.uRes, glc.width, glc.height); gl.uniform1f(glU.uDpr, dpr);
    gl.uniform3f(glU.uCam, cur.x, cur.y, cur.s); gl.uniform2f(glU.uSize, SW, SH);
    gl.uniform2f(glU.uOff, -px * PAR[0] * (1 - fa), -py * PAR[1] * (1 - fa) * (SW / SH)); gl.uniform1f(glU.uE, e);
    gl.uniform1f(glU.uFocus, fa); gl.uniform1f(glU.uNight, nf); gl.uniform4f(glU.uSpot, hspot[0], hspot[1], hspot[2], hspot[3]); gl.uniform1f(glU.uDim, tour.lit ? .46 : .86);   // the tour's spotlight is a touch deeper, so the place she names really stands out
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  // short or narrow laptop windows: the headline block shrinks until it clears every place tag, so nothing ever sits on top of the words
  function fitCopy() {
    if (mobile || !heroCopy) { if (heroCopy) heroCopy.style.removeProperty('--hs'); return; }
    const tags = $$('.pin[data-id]', scene).filter(p => !p.classList.contains('rpin')).map(p => { const b = $('b', p), x = baseX + parseFloat(p.style.left) / 100 * SW, y = baseY + parseFloat(p.style.top) / 100 * SH; return { l: x - b.offsetWidth / 2 - 8, r: x + b.offsetWidth / 2 + 8, t: y - b.offsetHeight - 30, b: y }; });
    let hs = 1; heroCopy.style.setProperty('--hs', 1);
    for (let i = 0; i < 8 && hs > .55; i++) {
      const o = e => ({ l: heroCopy.offsetLeft + e.offsetLeft, t: heroCopy.offsetTop + e.offsetTop, r: heroCopy.offsetLeft + e.offsetLeft + e.offsetWidth, b: heroCopy.offsetTop + e.offsetTop + e.offsetHeight });
      const boxes = [$('.hey', heroCopy), ...$$('h1 .ln > span', heroCopy), $('.sub', heroCopy)].filter(e => e && e.offsetWidth).map(o);
      if (!tags.some(t => boxes.some(r => r.l < t.r && r.r > t.l && r.t < t.b && r.b > t.t))) break;
      hs = Math.max(.55, hs * .94); heroCopy.style.setProperty('--hs', hs.toFixed(3));
    }
  }
  function layoutValley() {
    // phones: the whole valley fits the width and sits above the places bar, so every place is in view
    // desktop shows the whole painting (nothing cropped); phones keep their own hero
    SW = mobile ? vw * 1.14 : Math.min(vw, vh * AR); SH = mobile ? SW * 944 / 1680 : SW / AR;
    cam.style.width = SW + 'px'; cam.style.height = SH + 'px';
    if (mobile) ax = clamp(ax, 0, 1);
    baseX = (vw - SW) * (mobile ? ax : .5); baseY = mobile ? vh - SH - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--navh')) || 92) * .55 : (vh - SH) * .5;
    if (gl) sizeGL();
    fitCopy();
    stage.classList.add('laid');   // pins are placed now: until this first layout they would paint in the corner and jump (layout shift)
    if (mobile && !cur.ok) cur.s = 1;
    vTop = top(valley); vRange = Math.max(1, valley.offsetHeight - vh);
    if (!cur.ok) { cur.x = baseX - (cur.s - 1) * SW * .5; cur.y = baseY - (cur.s - 1) * SH * .55; cur.ok = true; }
  }
  // a zoomed camera never shows past the painting; while the painting is smaller than the window it stays centred
  const fit = (v, size, lo) => size >= lo ? Math.min(0, Math.max(lo - size, v)) : (lo - size) / 2;
  const clampCam = o => { o.x = fit(o.x, o.s * SW, vw); o.y = fit(o.y, o.s * SH, vh); return o; };
  function focusCam(id) {
    const r = $(`.hot[data-id="${id}"]`, scene); const fx = (parseFloat(r.style.left) + parseFloat(r.style.width) / 2) / 100, fy = (parseFloat(r.style.top) + parseFloat(r.style.height) / 2) / 100;
    const s = mobile ? 1.9 : 1.32, P = PLACES[id];
    const sx = mobile ? vw * .5 : (P.side === 'left' ? vw * .68 : vw * .32), sy = mobile ? vh * .2 : vh * .52;
    if (mobile) return { x: clamp(sx - s * fx * SW, vw - s * SW, 0), y: sy - s * fy * SH, s };
    return clampCam({ x: sx - s * fx * SW, y: sy - s * fy * SH, s });
  }

  function fillSheet(id) {
    const P = PLACES[id], S = STOPS[P.j];
    sheet.style.setProperty('--c', P.c);
    $('#s-tag').textContent = P.tag; $('#s-t').textContent = P.t; $('#s-r').textContent = P.r; $('#s-l').textContent = P.h;
    $('#s-d').innerHTML = P.st.map(t => `<p>${t}</p>`).join(''); $('#s-d').hidden = !P.st.length;
    const fun = P.fun || [];
    $('#s-f').innerHTML = fun.length ? `<div class="sf-tabs" role="tablist">${fun.map(([t, c], k) => `<button type="button" role="tab" data-ft="${k}" style="--fc:${c}" aria-selected="${!k}">${t}</button>`).join('')}</div>`
      + fun.map(([, c, items], k) => `<ul class="sf-pane" data-fp="${k}" style="--fc:${c}"${k ? ' hidden' : ''}>${items.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ul>`).join('') : '';
    $('#s-f').hidden = !fun.length;
    $('#s-n').innerHTML = P.n.map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join('');
    const ph = P.photos || (S && S.photos) || [];
    $('#s-p').innerHTML = ph.length ? `<p>Gallery</p><div style="--n:${ph.length}">${ph.map(([src, cap], k) => `<button type="button" class="jc-ph" data-sg="${k}" aria-label="Open photo: ${cap}" style="--r:${[-3, 2, -1.5][k % 3]}deg"><span class="ph${src ? '' : ' empty'}">${src ? `<img src="${img(src)}" alt="" loading="lazy">` : `<svg viewBox="0 0 24 24">${ICONS.camera}</svg>`}</span><small>${cap}</small></button>`).join('')}</div>` : '';
    $('#s-p').hidden = !ph.length;
    $('#s-n').hidden = !P.n.length;
    const cta = P.links ? `<a class="s-link" href="${GH}" target="_blank" rel="noopener"><i style="background:#181717"><svg viewBox="0 0 24 24"><path fill="#fff" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.95c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.73.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg></i>GitHub</a><a class="s-link" href="${IG}" target="_blank" rel="noopener"><i style="background:linear-gradient(45deg,#F58529,#DD2A7B,#8134AF)"><svg viewBox="0 0 24 24">${ICONS.ig}</svg></i>Instagram</a><a class="s-link" href="mailto:manthansawant2007@gmail.com"><i style="background:#EA4335"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="#fff" stroke-width="2"/><path d="M3.5 6.5L12 13l8.5-6.5" fill="none" stroke="#fff" stroke-width="2"/></svg></i>Gmail</a>` : P.cs ? `<button type="button" class="btn btn-ink s-cta" data-case="${P.cs}">${P.csL} <span aria-hidden="true">→</span></button>` : P.mail ? `<a class="btn btn-ink s-cta" href="${P.mail}">${P.csL} <span aria-hidden="true">↗</span></a>` : '';
    $('#s-row').innerHTML = cta; $('#s-row').hidden = !cta;
  }

  function focus(id) {
    if (!PLACES[id] || pV > .04) { if (PLACES[id]) { goTo(vTop); setTimeout(() => focus(id), 900); } return; }
    if (focusId === id) return;
    stage.classList.add('still');
    focusId = id; rate = 3; moved = 0; focusAt = performance.now(); clearTimeout(leaveT); leaveT = 0; fillSheet(id);
    sheet.classList.toggle('left', PLACES[id].side === 'left'); sheet.classList.add('on');
    scene.classList.add('focusing');
    layers.forEach(L => { const on = L.el.dataset.id === id; L.el.classList.toggle('on', on); L.el.classList.toggle('lift', on); });
    $$('.pin, #places button').forEach(b => b.classList.toggle('on', b.dataset.id === id));
    heroCopy.style.opacity = 0; hint.style.opacity = 0; chips.style.opacity = 0;
  }
  function unfocus() {
    if (!focusId) return;
    stage.classList.remove('still');
    focusId = null; rate = 2.6; sheet.classList.remove('on'); scene.classList.remove('focusing');
    layers.forEach(L => L.el.classList.remove('on', 'lift'));
    $$('.pin, #places button').forEach(b => b.classList.remove('on'));
    heroCopy.style.opacity = ''; hint.style.opacity = ''; chips.style.opacity = '';
  }
  let hoverT = 0, leaveT = 0;
  $$('.hot, .pin:not(.rpin)', scene).forEach(el => {
    const pinFor = $(`.pin[data-id="${el.dataset.id}"]`, scene);
    el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') pinFor.classList.add('hov'); });
    el.addEventListener('pointerleave', () => pinFor.classList.remove('hov'));
    el.addEventListener('click', () => focus(el.dataset.id));
  });
  let moved = 0, lmx = null, lmy = null, focusAt = 0;
  stage.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    lmx = e.clientX; lmy = e.clientY;
  });
  places.id = 'places'; places.className = 'places'; places.setAttribute('aria-label', 'Places in the valley');
  places.innerHTML = Object.entries(PLACES).map(([id, P]) => `<button type="button" data-id="${id}" style="--c:${P.c}">${id === 'me' ? 'Me' : P.t.replace(/,.*/, '')}</button>`).join('');
  stage.appendChild(places);
  $$('#places button').forEach(b => b.addEventListener('click', () => focusId === b.dataset.id ? unfocus() : focus(b.dataset.id)));
  $('#s-x').addEventListener('click', unfocus);
  // the mouse wheel over an open card scrolls the card, and never the page behind it
  sheet.addEventListener('wheel', e => { const up = e.deltaY < 0, top = sheet.scrollTop <= 0, end = sheet.scrollTop + sheet.clientHeight >= sheet.scrollHeight - 1;
    if ((up && top) || (!up && end)) e.preventDefault(); }, { passive: false });
  sheet.addEventListener('click', e => { const ft = e.target.closest('[data-ft]'); if (ft) { const k = ft.dataset.ft; $$('[data-ft]', sheet).forEach(b => b.setAttribute('aria-selected', b === ft)); $$('[data-fp]', sheet).forEach(u => u.hidden = u.dataset.fp !== k); return; } const w = e.target.closest('[data-walk]'); if (w) { unfocus(); walkTo(+w.dataset.walk); return; } const g = e.target.closest('[data-sg]'); if (g && focusId) { const P = PLACES[focusId]; openLB(P.j, +g.dataset.sg, P.photos && { c: P.c, when: P.tag, place: 'off the clock', title: 'That’s me', photos: P.photos }); return; } const c = e.target.closest('[data-case]'); if (c) openCaseAt(c.dataset.case, c); });
  addEventListener('keydown', e => { if (e.key === 'Escape') unfocus(); });

  /* ---------- guided tour: the whole site, narrated ----------
     A commentator walks the visitor through every section, like a match broadcast.
     Narration is the browser's own voice for now. To use a recorded voice (ElevenLabs), export one file per line
     as /v2/tour/01.mp3, 02.mp3 ... in TOUR order and set TOUR_MP3_DIR = '/v2/tour/'. Each step then plays its file
     instead of the browser voice; captions, camera and spotlights stay exactly the same. */
  const TOUR_MP3_DIR = null;
  const secY = (sel, f = 0) => { const el = $(sel); if (!el) return null; return top(el) + f * Math.max(0, el.offsetHeight - vh); };
  const TOUR = [
    // kick-off: big cards in the middle while the camera comes down out of the sky
    { mid: 1, k: 'Kick-off', t: 'Welcome to the world of Manthan.', go: () => { const s = 1.7; tour.rate = .45; tour.cam = clampCam({ x: (vw - SW * s) / 2, y: 0, s }); } },
    { mid: 1, k: 'Kick-off', t: 'I’m your commentator for today. Let’s fly in.', go: () => { tour.rate = .55; tour.cam = { x: baseX, y: baseY, s: 1 }; } },
    // the valley: brief overview without over-explaining every pin
    { k: 'The ground', t: 'This is his ground. Every place in it is a part of his story — his college, the studio he co-founded, where he builds today, and his bike Lucy.', go: () => { tour.rate = .8; tour.cam = { x: baseX, y: baseY, s: 1 }; } },
    // how he got here
    { y: () => secY('#story', .8), spot: '#tell', k: 'The story', t: 'Football taught him tactical speed. Anime taught him every hero gets a training arc. Code is where he trains.' },
    // the journey
    { y: () => secY('#journey', 0), k: 'The journey', t: 'Now, let me show you how he got here. Ten stops, from Virar to Mumbai.' },
    { walk: 2, k: '2023 · KVMIT', t: 'In 2023, he starts Computer Engineering at KVMIT in Malad — and begins shipping real code.' },
    { walk: 4, k: '2024 · PsmCodes', t: 'Then he co-founds PsmCodes, leading delivery across forty-plus commercial sites under pressure.' },
    { walk: 5, k: '2025 · Medkon & BTC', t: 'Through 2025, it’s WordPress and headless Shopify work with teams at Medkon and Beyond The Click.' },
    { walk: 7, k: '2026 · Thepiecraft', t: 'And in 2026, he signs for Thepiecraft Marketing — leading full-stack builds and Hydrogen storefronts.' },
    // the work
    { y: () => secY('#boxTrack', .55), k: 'The highlight reel', t: 'These are the builds. Real products for real businesses — CRMs, offline-first POS, and 3D luxury storefronts.' },
    { y: () => secY('#brand', .35), k: 'Client sites', t: 'Stores, hospitality brands and side quests, all live in production.' },
    // flagship app: YAARI / YatriSync case study
    { y: () => secY('#lastlook', 0), spot: '#lastlook h2', k: 'YatriSync', t: 'Next: a real case study. The app he built for his own group rides.' },
    { y: () => secY('#llRevTrack', .95), spot: '#llRev', k: 'The problem', t: 'The problem was simple: one wrong turn and the convoy split. So he built YAARI — live convoy sync for group rides.' },
    { y: () => secY('#llRoles', 0) - vh * .25, spot: '#llRoles', k: 'How I built it', t: 'He wore every hat — rider, architect, map UI, routing, real-time sync, and the Android build.' },
    { y: () => secY('.ll-stats', 0) - vh * .35, spot: '.ll-stats', k: 'The result', t: 'A 6-character join code, 90-second separation forecast, and live convoy alerts — built to keep the group together.' },
    // stack & process
    { y: () => secY('#stackTrack', .7), k: 'The loadout', t: 'His loadout: React, Next.js, TypeScript, Node, and Shopify Hydrogen — built for ninety-nine-plus Core Web Vitals.' },
    { y: () => secY('#process', 0) + vh * .1, k: 'The replay', t: 'Before he writes a line of code, he watches the replay — scope the data, then ship in clean slices.' },
    // off the clock
    { y: () => secY('#life', 0), spot: '#life h2', k: 'Off the clock', t: 'But that’s the work. Off the clock, it’s football in shirt number four, Lucy, and late-night anime.' },
    { y: () => secY('#life', 0) + vh * .35, spot: '#life .item.about', k: 'Off the clock', t: 'Turf battles in Virar and Mumbai, one more episode at 1 AM, and rebuilding things to make them faster.' },
    // the wall & say hi
    { y: () => secY('#notes', 0), k: 'The wall', t: 'Before you go, people leave notes for him on this wall. Say hi, or tell him what you’re building.' },
    { y: () => secY('#hello', 0), spot: '#hello h2', k: 'Say hi', t: 'So, that’s Manthan. Open to ambitious builds and full-time roles — and he replies fast.' }
  ];
  const npBtn = $('#np');
  (() => {
    const btn = npBtn; if (!btn) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
    const eio = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;

    // Build timeline from Manthan's TOUR script: 0..7.6s orb welcome, 7.6..13.4s cloud flight, 13.4s+ guided walkthrough
    const INTRO_END = 13.4;
    const STEPS = [];
    let jt = INTRO_END;
    const chaps = [0, INTRO_END];
    let lastKind = '';
    TOUR.slice(2).forEach((item, idx) => {
      const txt = item.t || '';
      const dur = Math.max(2.6, 1.3 + txt.split(/\s+/).length * 0.34);
      const kind = item.place !== undefined || item.go ? 'hero' : item.walk !== undefined ? 'map' : item.y ? 'pg' : 'end';
      if (kind !== lastKind && idx > 0) chaps.push(jt);
      lastKind = kind;
      STEPS.push({ ...item, t: jt, d: dur, end: jt + dur, kind, idx });
      jt += dur + 0.55;
    });
    const END = jt + 0.4;
    const CHAPS = [...new Set(chaps)].slice(0, 8);

    const CARDS = [
      { t: 1.4, out: 7.4, pos: 'mid', lines: [['big', [[1.4, 3.3, 'Welcome to the world of *Manthan.*']]], ['sub', [[3.5, 6.2, 'I’m your commentator for today. Let’s fly in.']]]] },
      ...STEPS.map(s => ({
        t: s.t, out: s.end + 0.15, pos: 'low', lite: s.kind === 'map' || s.kind === 'pg',
        lines: [[s.kind === 'map' || s.kind === 'pg' ? 'jm' : 'lo', [[s.t, s.end - 0.15, s.t_text || s.t]]]]
      }))
    ];
    // Fix text property collision on step object
    STEPS.forEach((s, i) => { CARDS[i + 1].lines[0][1][0][2] = s.t_raw || TOUR[i + 2].t; });

    const wordsHTML = (txt, s, e) => {
      const ws = txt.split(' '), L = Math.max(1, txt.length); let c = 0;
      return ws.map(w => {
        const at = s + (e - s) * (c / L) - .06; c += w.length + 1;
        const it = /^\*.*\*$/.test(w);
        return `<span class="tr-w" data-t="${at.toFixed(2)}">${it ? `<em>${w.slice(1, -1)}</em>` : w}</span>`;
      }).join(' ');
    };
    function mkCard(C) {
      const el = document.createElement('div'); el.className = 'tr-cap ' + C.pos;
      el.innerHTML = C.lines.map(([cls, segs]) => `<p class="tr-l ${cls}">${segs.map(([s, e, tx]) => wordsHTML(tx, s, e)).join(' ')}</p>`).join('');
      root.insertBefore(el, $('.tr-ctl', root));
      const ws = [];
      $$('.tr-l', el).forEach((l, li) => {
        const t0 = C.lines[li][1][0][0] - .1;
        $$('.tr-w', l).forEach((w, i) => ws.push([w, t0 + i * .03]));
      });
      return { el, C, ws, out: false };
    }

    // 3D painted clouds canvas
    const CLOUD = new Image(); CLOUD.decoding = 'async'; CLOUD.src = '/v2/h/cloud_s.webp';
    let ctx = null, shapes = null, puffs = [], dpr = 1, flew = false;
    const rnd = (a, b) => a + Math.random() * (b - a);
    function cut() {
      const W = CLOUD.naturalWidth, H = CLOUD.naturalHeight; if (!W || !H) return;
      const mk = (sx, sy, sw, sh, flip, soft) => {
        const c = document.createElement('canvas'); c.width = Math.round(sw); c.height = Math.round(sh);
        const x = c.getContext('2d');
        if (flip) { x.translate(c.width, 0); x.scale(-1, 1); }
        x.drawImage(CLOUD, sx, sy, sw, sh, 0, 0, c.width, c.height);
        x.setTransform(c.width / 2, 0, 0, c.height / 2, c.width / 2, c.height * .54);
        x.globalCompositeOperation = 'destination-in';
        const g = x.createRadialGradient(0, 0, 0, 0, 0, 1);
        g.addColorStop(0, '#000'); g.addColorStop(soft ? .55 : .7, '#000'); g.addColorStop(.98, 'rgba(0,0,0,0)');
        x.fillStyle = g; x.fillRect(-1.2, -1.3, 2.4, 2.6);
        return c;
      };
      shapes = [mk(0, 0, W, H), mk(0, 0, W, H, true), mk(0, H * .32, W * .52, H * .68, false, true), mk(W * .5, H * .22, W * .5, H * .78, true, true)];
    }
    function spawn(P, far, centre, wide) {
      const ang = rnd(0, Math.PI * 2), r = centre ? rnd(0, .4) : rnd(wide ? 1.35 : .95, 2.6);
      P.x = Math.cos(ang) * r * 1.7; P.y = Math.sin(ang) * r * .62 + .3; P.z = far ? rnd(6, 8) : rnd(.9, 8);
      P.fog = !centre && Math.random() < .1; P.s = Math.floor(Math.random() * 4);
      P.k = P.fog ? rnd(2.2, 3.4) : rnd(.8, 1.6); P.d = rnd(-.025, .025); P.dead = false;
      return P;
    }
    const FOG = (() => {
      const c = document.createElement('canvas'); c.width = 512; c.height = 256;
      const x = c.getContext('2d'); x.setTransform(256, 0, 0, 128, 256, 128);
      const g = x.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(.5, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(-1, -1, 2, 2); return c;
    })();
    function glInit() {
      ctx = cv.getContext('2d'); puffs = Array.from({ length: 20 }, () => spawn({}, false, false, true)); flew = false;
      if (CLOUD.complete && CLOUD.naturalWidth) cut(); else CLOUD.onload = cut;
    }
    function sizeCv() {
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      const w = Math.round(innerWidth * dpr), h = Math.round(innerHeight * dpr);
      if (cv && (cv.width !== w || cv.height !== h)) { cv.width = w; cv.height = h; }
    }
    function drawSky(T, speed, dT, sky, alpha) {
      if (!ctx) return;
      const W = cv.width, H = cv.height;
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, W, H);
      if (sky > .001) {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, '#1E3A8A'); g.addColorStop(.3, '#3B82F6'); g.addColorStop(.6, '#93C5FD'); g.addColorStop(.82, '#FDE68A'); g.addColorStop(1, '#FDBA74');
        ctx.globalAlpha = sky; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        const su = sm(8.2, 9.9, T) * (T < 16 ? 1 : 0);
        if (su > .001) {
          const sn = ctx.createRadialGradient(W * .5, H * .17, 0, W * .5, H * .17, H * .46);
          sn.addColorStop(0, `rgba(255,240,206,${(.62 * su).toFixed(3)})`);
          sn.addColorStop(.35, `rgba(255,214,160,${(.22 * su).toFixed(3)})`);
          sn.addColorStop(1, 'rgba(255,214,160,0)');
          ctx.fillStyle = sn; ctx.fillRect(0, 0, W, H);
        }
      }
      if (!shapes || alpha <= .001) return;
      if (!flew && T > 7.7) {
        flew = true;
        puffs.filter(P => !P.fog && P.z > 5.5).slice(0, 6).forEach((P, i) => { spawn(P, false, true); P.fog = false; P.k = rnd(1.3, 1.8); P.z = 6.4 + i * .32; });
      }
      const F = H * .95, cx = W / 2 + Math.sin(T * .09) * W * .012, cy = H * .5 + Math.sin(T * .07 + 1) * H * .008;
      puffs.forEach(P => { if (P.dead) return; P.z -= speed * dT; P.x += P.d * dT; if (P.z < .22) { if (T < 11.8) spawn(P, true, false, true); else P.dead = true; } });
      puffs.filter(P => !P.dead).sort((p, q) => q.z - p.z).forEach(P => {
        const sh = P.fog ? FOG : shapes[P.s], w = P.k * F / P.z * 1.1, h = w * sh.height / sh.width;
        const a = alpha * sm(8, 5.6, P.z) * sm(.22, .9, P.z) * (P.fog ? .32 : .97);
        if (a < .004 || w > W * 12) return;
        ctx.globalAlpha = a; ctx.drawImage(sh, cx + P.x / P.z * F - w / 2, cy + P.y / P.z * F - h * .6, w, h);
      });
    }

    // Gentle ambient synth pad & wind during cloud flight + optional speechSynthesis
    let ac = null, master, mus, wind, padIn, padT = 0, nextChord = 0, ci = 0, useAc = false;
    const hz = m => 440 * Math.pow(2, (m - 69) / 12);
    const CH = [[50, 57, 61, 64, 69], [47, 54, 57, 62, 66], [43, 50, 54, 59, 62], [45, 52, 57, 61, 64]];
    function audio() {
      if (ac || !AC) return ac;
      try { ac = new AC({ latencyHint: 'playback' }); } catch (_) { return null; }
      master = ac.createGain(); master.gain.value = .85; master.connect(ac.destination);
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400;
      padIn = ac.createGain(); mus = ac.createGain(); mus.gain.value = 0;
      padIn.connect(lp); lp.connect(mus); mus.connect(master);
      const nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), nd = nb.getChannelData(0); let b = 0;
      for (let i = 0; i < nd.length; i++) { b = (b + .02 * (Math.random() * 2 - 1)) / 1.02; nd[i] = b * 3; }
      const ns = ac.createBufferSource(); ns.buffer = nb; ns.loop = true;
      const bp = ac.createBiquadFilter(); bp.type = 'lowpass'; bp.frequency.value = 650;
      wind = ac.createGain(); wind.gain.value = 0; ns.connect(bp); bp.connect(wind); wind.connect(master); ns.start();
      return ac;
    }
    function pad() {
      if (!ac) return;
      if (nextChord < ac.currentTime) nextChord = ac.currentTime + .05;
      while (nextChord < ac.currentTime + 3) {
        CH[ci % 4].forEach((m, i) => [-5, 5].forEach(dt => {
          const o = ac.createOscillator(), gg = ac.createGain();
          o.type = i ? 'triangle' : 'sine'; o.frequency.value = hz(m); o.detune.value = dt;
          const v = i ? .012 : .024;
          gg.gain.setValueAtTime(0, nextChord); gg.gain.linearRampToValueAtTime(v, nextChord + 2.2);
          gg.gain.setValueAtTime(v, nextChord + 5.5); gg.gain.linearRampToValueAtTime(0, nextChord + 8.2);
          o.connect(gg); gg.connect(padIn); o.start(nextChord); o.stop(nextChord + 8.4);
        }));
        nextChord += 6.5; ci++;
      }
    }
    const ramp = (p, v, at, dur) => { if (!p) return; p.cancelScheduledValues(at); p.setValueAtTime(p.value, at); p.linearRampToValueAtTime(v, at + dur); };
    const synth = 'speechSynthesis' in window ? speechSynthesis : null;
    const pickVoice = () => {
      const v = synth ? synth.getVoices().filter(x => /^en/i.test(x.lang)) : [];
      return v.find(x => /Google UK English Male|Ravi|Guy|Ryan|Daniel/i.test(x.name)) || v.find(x => /en-(IN|GB)/i.test(x.lang)) || v[0] || null;
    };
    if (synth) synth.getVoices();
    const sayText = txt => {
      if (!synth) return;
      try {
        synth.cancel();
        const u = new SpeechSynthesisUtterance(txt.replace(/\*/g, ''));
        const v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; }
        u.rate = Math.min(1.8, 1.02 * rate);
        synth.speak(u);
      } catch (_) {}
    };

    let root = null, cv = null, orbEl = null, hazeEl = null, spEl = null, rings = [];
    let orb = null, on = false, paused = false, rate = 1, tNow = 0, lastReal = 0, started = false, raf = 0;
    let cards = [], activeStep = -1, spokeIntro = false, spokeCloud = false, org = [innerWidth - 200, 40];

    function build() {
      root = document.createElement('div'); root.className = 'tr'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'A guided tour of Manthan’s portfolio');
      root.innerHTML = `<canvas class="tr-sky" aria-hidden="true"></canvas><div class="tr-veil" aria-hidden="true"></div><div class="tr-vig" aria-hidden="true"></div><div class="tr-low" aria-hidden="true"></div><div class="tr-spot" aria-hidden="true"></div><div class="tr-haze" aria-hidden="true"></div><div class="tr-orb" aria-hidden="true"><u></u><b></b><b></b><i></i></div>
        <div class="tr-ctl"><button type="button" class="tr-pp" aria-label="Pause"><svg class="pa" viewBox="0 0 14 14"><rect x="2.5" y="1.5" width="3.2" height="11" rx="1"/><rect x="8.3" y="1.5" width="3.2" height="11" rx="1"/></svg><svg class="pl" viewBox="0 0 14 14"><path d="M3.5 1.8v10.4c0 .6.7 1 1.2.7l8-5.2a.8.8 0 0 0 0-1.4l-8-5.2c-.5-.3-1.2.1-1.2.7z"/></svg></button><button type="button" class="tr-rate" aria-label="Playback speed">1×</button><span class="tr-bar" role="slider" aria-label="Jump to a part of the tour" tabindex="-1"><i></i></span><button type="button" class="tr-skip" aria-label="Skip to the next part"><svg viewBox="0 0 14 14"><path d="M2 2.2v9.6c0 .5.6.8 1 .5L9 7.6a.7.7 0 0 0 0-1.2L3 1.7c-.4-.3-1 0-1 .5z"/><rect x="10" y="2" width="2.2" height="10" rx="1"/></svg></button><button type="button" class="tr-x">End tour</button></div>
        <div class="tr-end"><p>Thanks for taking the tour.</p><span class="tr-s">Let’s ship something nobody rage quits.</span><div><a class="go" href="mailto:manthansawant2007@gmail.com">Say hi</a><button type="button" class="tr-own">Back home</button></div></div>`;
      document.body.appendChild(root);
      spEl = $('.tr-spot', root); hazeEl = $('.tr-haze', root); orbEl = $('.tr-orb', root); rings = $$('b', orbEl); cv = $('.tr-sky', root);
      glInit(); sizeCv();
      $('.tr-pp', root).addEventListener('click', e => { e.stopPropagation(); pause(); });
      $('.tr-x', root).addEventListener('click', e => { e.stopPropagation(); end(); });
      $('.tr-rate', root).addEventListener('click', e => { e.stopPropagation(); rate = rate === 1 ? 1.5 : rate === 1.5 ? 2 : 1; $('.tr-rate', root).textContent = (rate === 1.5 ? '1.5' : rate) + '×'; });
      $('.tr-skip', root).addEventListener('click', e => { e.stopPropagation(); const n = CHAPS.find(c => c > tNow + .5); seek(n == null ? END - .05 : n); });
      const bar = $('.tr-bar', root);
      bar.innerHTML += CHAPS.slice(1).map(c => `<b style="left:${(c / END * 100).toFixed(2)}%"></b>`).join('');
      bar.addEventListener('click', e => { e.stopPropagation(); const r = bar.getBoundingClientRect(); seek(clamp((e.clientX - r.left) / r.width) * END); });
      $('.tr-own', root).addEventListener('click', e => { e.stopPropagation(); end(); goTo(0); });
      root.addEventListener('click', () => { if (on && !root.classList.contains('done')) pause(); });
    }

    function pause() {
      if (!on) return;
      paused = !paused; root.classList.toggle('paused', paused);
      $('.tr-pp', root).setAttribute('aria-label', paused ? 'Play' : 'Pause');
      if (useAc) paused ? ac.suspend() : ac.resume();
      if (synth) paused ? synth.pause() : synth.resume();
    }
    const blockInput = e => { if (on) e.preventDefault(); };
    function lockPage(lock) {
      if (lock) {
        unfocus && focusId && unfocus();
        document.documentElement.classList.add('touring');
        addEventListener('wheel', blockInput, { passive: false });
        addEventListener('touchmove', blockInput, { passive: false });
      } else {
        document.documentElement.classList.remove('touring');
        removeEventListener('wheel', blockInput);
        removeEventListener('touchmove', blockInput);
      }
    }
    const placeOn = id => {
      $$('.pin', scene).forEach(b => b.classList.toggle('on', b.dataset.id === id));
      if (id && SPOT[id]) { tour.cam = focusCam(id); tour.spot = SPOT[id]; tour.lit = true; tour.rate = reduce ? 99 : 1.5; }
      else { tour.lit = false; tour.spot = null; }
    };
    function seek(t) {
      t = clamp(t, 0, END - .05);
      if (synth) synth.cancel();
      cards.forEach(c => c.el.remove()); cards = []; activeStep = -1;
      if (t < INTRO_END) { placeOn(null); goTo(0); }
      if (t < 7.7) { flew = false; puffs.forEach(P => spawn(P, false, false, true)); }
      if (t < END) root.classList.remove('done');
      tNow = t; spokeIntro = t > 1.4; spokeCloud = t > 3.5;
      paused && pause();
    }

    function orbTick(T, dt) {
      if (!orb || !orbEl) return;
      const W = innerWidth, H = innerHeight, C = [W / 2, H * .38], k = r => 1 - Math.exp(-dt * r);
      const speaking = cards.some(c => !c.out && T >= c.C.t && T <= c.C.out - .2);
      const a = started && !paused && speaking ? .55 + Math.sin(T * 7) * .25 : 0;
      orb.amp += (a - orb.amp) * k(a > orb.amp ? 18 : 6);
      let x, y, s, op = 1, b = 0;
      if (T < INTRO_END || !started) {
        const q = sm(7.6, 10.2, T);
        x = C[0]; y = C[1] + (H * .17 - C[1]) * q; s = 1 + q * 1.8; b = q * 30; op = 1 - sm(8.6, 10.2, T);
        const g = clamp((performance.now() / 1000 - orb.t0) / 1.4);
        if (g < 1) {
          const u = eio(g), P0 = orb.from, P1 = [P0[0] + (x - P0[0]) * .2, P0[1] + (y - P0[1]) * .95], v = 1 - u;
          x = v * v * P0[0] + 2 * v * u * P1[0] + u * u * x;
          y = v * v * P0[1] + 2 * v * u * P1[1] + u * u * y;
          s = orb.s0 + (s - orb.s0) * eio(clamp(g * 1.12 - .06));
        } else s *= 1 + Math.sin(performance.now() / 1000 * 1.25) * .01;
        orb.x = x; orb.y = y; orb.s = s; orb.rest = op < .02;
      } else {
        if (T < END - .6) {
          const c = cards.find(c => c.C.pos !== 'mid' && !c.out && T >= c.C.t - .1);
          const l = c && $('.tr-l', c.el).getBoundingClientRect();
          orb.tx = Math.min(72, Math.max(24, W * .05)) + 10;
          if (l && l.height) orb.ty = l.top + l.height / 2; else if (!orb.ty0) orb.ty = H - 70;
          orb.ty0 = 1;
          const near = !!c;
          orb.op = (orb.op || 0) + ((near ? 1 : 0) - (orb.op || 0)) * k(near ? 6 : 5);
          s = .18; op = orb.op;
        } else {
          const h = $('.tr-end p', root), r = h && h.getBoundingClientRect();
          orb.tx = W / 2; orb.ty = r && r.height ? r.top - 52 : H / 2 - 120;
          s = .46; orb.slow = true;
        }
        if (orb.rest) { orb.x = orb.tx; orb.y = orb.ty; orb.s = s; orb.rest = false; }
        const kr = orb.slow ? 2.2 : 4.5; orb.slow = false;
        orb.x += (orb.tx - orb.x) * k(kr); orb.y += (orb.ty - orb.y) * k(kr); orb.s += (s - orb.s) * k(kr * .9);
        x = orb.x; y = orb.y; s = orb.s;
      }
      orb.ph = (orb.ph + dt * (.35 + orb.amp * 1.1)) % 1; orb.rot += dt * orb.amp * 150;
      const sc = s * (1 + orb.amp * (s < .5 ? .28 : .1));
      orbEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
      orbEl.style.opacity = op.toFixed(3);
      orbEl.style.filter = b > .4 ? `blur(${(b / sc).toFixed(1)}px)` : '';
      orbEl.style.setProperty('--rot', orb.rot.toFixed(1) + 'deg');
      orbEl.style.setProperty('--glow', (.5 + orb.amp * .5).toFixed(3));
      rings.forEach((r, i) => {
        const p = (orb.ph + i * .5) % 1;
        r.style.transform = `scale(${(1 + p * .75).toFixed(3)})`;
        r.style.opacity = ((1 - p) * Math.min(1, orb.amp * 1.6) * .6 * (s > .5 ? 1 : 0)).toFixed(3);
      });
    }

    function tick() {
      raf = requestAnimationFrame(tick);
      const now = performance.now() / 1000;
      const dt = lastReal ? Math.min(.1, now - lastReal) : .016;
      lastReal = now;
      if (started && !paused) tNow = Math.min(END, tNow + dt * rate);
      const T = tNow;

      // Intro blur haze & cloud flight canvas (0..13.4s)
      const hazeOp = T < 7.6 ? sm(0, .9, T) : 1 - sm(7.6, 10.6, T);
      hazeEl.style.opacity = hazeOp.toFixed(3);
      const skyOp = sm(7.4, 9.2, T) * (1 - sm(12.2, INTRO_END, T));
      cv.style.opacity = skyOp.toFixed(3);
      if (skyOp > .005) {
        const spd = 1.6 + sm(7.7, 11.5, T) * 3.8;
        drawSky(T, paused ? 0 : spd, dt, sm(7.4, 9.2, T), sm(7.6, 9.4, T));
      }
      if (useAc && ac) {
        pad();
        const wWant = T > 7.4 && T < 12.8 ? .14 * skyOp : 0;
        wind.gain.setTargetAtTime(wWant, ac.currentTime, .25);
      }

      // Intro narration
      if (started && !paused) {
        if (!spokeIntro && T >= 1.4) { spokeIntro = true; sayText('Welcome to the world of Manthan.'); }
        if (!spokeCloud && T >= 3.5) { spokeCloud = true; sayText('I’m your commentator for today. Let’s fly in.'); }
      }

      // Active walkthrough step
      if (T >= INTRO_END && T < END) {
        const si = STEPS.findIndex(s => T >= s.t && T <= s.end + .25);
        if (si !== activeStep && si >= 0) {
          activeStep = si;
          const s = STEPS[si];
          root.classList.toggle('lite', s.kind === 'map' || s.kind === 'pg');
          root.classList.add('low');
          if (s.go) { placeOn(null); s.go(); spEl.style.opacity = 0; }
          else if (s.place !== undefined) { placeOn(s.place); spEl.style.opacity = 0; }
          else if (s.walk !== undefined) {
            placeOn(null);
            const jy = secY('#journey', 0);
            if (jy != null && Math.abs(Y() - jy) > vh * .6) goTo(Math.max(0, jy), 1.2);
            walkTo(s.walk);
            spEl.style.opacity = 0;
          }
          else if (s.y) {
            placeOn(null);
            const y = s.y();
            if (y != null) goTo(Math.max(0, y), Math.min(2.2, .9 + Math.abs(y - Y()) / 2600));
            if (s.spot) {
              setTimeout(() => {
                if (!on || activeStep !== si) return;
                const el = $(s.spot), r = el && el.getBoundingClientRect();
                if (r && r.width) {
                  spEl.style.setProperty('--sx', (r.left + r.width / 2) + 'px');
                  spEl.style.setProperty('--sy', (r.top + r.height / 2) + 'px');
                  spEl.style.setProperty('--rx', Math.max(180, r.width * .72) + 'px');
                  spEl.style.setProperty('--ry', Math.max(110, r.height * .95) + 'px');
                  spEl.style.opacity = 1;
                }
              }, 750);
            } else spEl.style.opacity = 0;
          }
          if (!paused) sayText(s.say || s.t);
        }
      } else if (T < INTRO_END) {
        root.classList.remove('low', 'lite');
        spEl.style.opacity = 0;
      }

      // Captions spawn + word-by-word reveal
      CARDS.forEach(C => {
        if (T >= C.t - .2 && T <= C.out && !cards.some(c => c.C === C)) cards.push(mkCard(C));
      });
      cards.forEach(c => {
        c.ws.forEach(([w, at]) => { if (T >= at && !w.classList.contains('on')) w.classList.add('on'); });
        if (T > c.C.out && !c.out) { c.out = true; c.el.classList.add('out'); setTimeout(() => c.el.remove(), 950); }
      });
      cards = cards.filter(c => c.el.isConnected);

      // End card
      if (T >= END - .25 && !root.classList.contains('done')) {
        root.classList.add('done'); root.classList.remove('low'); spEl.style.opacity = 0;
        if (useAc && ac) ramp(mus.gain, .26, ac.currentTime, 2);
      }

      const barFill = $('.tr-bar i', root);
      if (barFill) barFill.style.transform = `scaleX(${clamp(T / END).toFixed(4)})`;
      orbTick(T, dt);
    }

    async function begin() {
      if (on) return end();
      const br = ($('.np-i', btn) || btn).getBoundingClientRect(), fromBtn = br.width > 0;
      if (fromBtn) org = [br.left + br.width / 2, br.top + br.height / 2];
      const st = fromBtn ? { x: org[0], y: org[1], s: br.width / 120 } : { x: innerWidth / 2, y: innerHeight * .38, s: .3 };
      on = true; lockPage(true); tour.e = 0;
      if (!root) build();
      root.classList.remove('closing', 'done', 'paused', 'low', 'lite');
      root.classList.add('live', 'in');
      hazeEl.style.opacity = 0; cv.style.opacity = 0; spEl.style.opacity = 0;
      orb = { from: [st.x, st.y], s0: st.s, x: st.x, y: st.y, s: st.s, t0: performance.now() / 1000, amp: 0, ph: 0, rot: 0, rest: true, op: 0 };
      setTimeout(() => { if (on) btn.hidden = true; }, 420);
      audio();
      if (ac) { try { await ac.resume(); } catch (_) {} }
      useAc = !!(ac && ac.state === 'running');
      if (useAc) ramp(mus.gain, .18, ac.currentTime, 2.5);
      tNow = 0; activeStep = -1; spokeIntro = false; spokeCloud = false; started = true;
      lastReal = performance.now() / 1000;
      cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
    }

    function end() {
      if (!on) return;
      on = false; started = false; cancelAnimationFrame(raf);
      if (synth) synth.cancel();
      if (ac) { ramp(mus.gain, 0, ac.currentTime, .8); ramp(wind.gain, 0, ac.currentTime, .4); }
      root.classList.remove('live'); root.classList.add('closing');
      rings.forEach(r => { r.style.opacity = 0; });
      const tf = orbEl.style.transform;
      orbEl.animate([{ transform: tf, opacity: +orbEl.style.opacity || 0, filter: 'blur(0px)' }, { transform: tf + ' scale(.82)', opacity: 0, filter: 'blur(6px)' }], { duration: 800, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'forwards' });
      $$('.pin', scene).forEach(b => b.classList.remove('on'));
      tour.cam = null; tour.lit = false; tour.spot = null; tour.e = null; tour.back = true;
      lockPage(false);
      setTimeout(() => { if (on) return; btn.hidden = false; btn.classList.add('arrive'); setTimeout(() => btn.classList.remove('arrive'), 900); }, 450);
      setTimeout(() => { if (on || !root) return; cards.forEach(c => c.el.remove()); cards = []; root.remove(); root = null; orb = null; ctx = null; ac && ac.suspend(); }, 1050);
    }

    btn.addEventListener('click', begin);
    addEventListener('resize', sizeCv);
    addEventListener('keydown', e => { if (e.key === 'Escape' && on) end(); });
    addEventListener('pagehide', end);
  })();
  stage.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { ptr.x = e.clientX / vw * 2 - 1; ptr.y = e.clientY / vh * 2 - 1; } });
  stage.addEventListener('click', e => { if (focusId && !e.target.closest('.hot, .pin, .sheet, .places')) unfocus(); });
  // phones: the portrait painting gets its own place pins, pinned to the buildings in it
  (() => {
    const ov = document.createElement('div'); ov.className = 'ph-pins';
    const SPOTS = [['nsut', 24, 44, 'l'], ['oyo', 80, 36, 'r'], ['mmt', 57, 50, 'r'], ['eazydiner', 86, 62, 'r'], ['lucy', 70, 69, 'r'], ['me', 27, 58, 'l']];
    ov.innerHTML = SPOTS.map(([id, x, y, a]) => { const p = $(`.pin[data-id="${id}"]`, scene); if (!p) return ''; const c = p.cloneNode(true); $$('.hint', c).forEach(h => h.remove()); c.classList.add('ph-pin'); if (a) c.classList.add(a); c.style.left = x + '%'; c.style.top = y + '%'; return c.outerHTML; }).join('')
    ;
    $('.ph-hero', stage).after(ov);
    $$('.ph-pin[data-id]', ov).forEach(b => b.addEventListener('click', e => { e.stopPropagation(); focusId === b.dataset.id ? unfocus() : focus(b.dataset.id); }));
    // a pin never sits on the headline or its subtitle: if it would, it hangs below its spot instead
    const clear = () => { const t = $('.hero-copy', stage); if (!t || innerWidth >= 860) return; const lim = t.getBoundingClientRect().bottom + 6;
      $$('.ph-pin', ov).forEach(p => { p.classList.remove('down'); if (p.dataset.id === 'oyo' || p.getBoundingClientRect().top < lim) p.classList.add('down'); });
      // and never under the bottom nav: on real phones the browser bars and home bar push the nav up over the lowest pins
      const nav = [...document.querySelectorAll('nav')].find(n => { const r = n.getBoundingClientRect(); return r.height && r.top > innerHeight * .6; });
      const floor = (nav ? nav.getBoundingClientRect().top : innerHeight - 92) - 12;
      const cb = t.getBoundingClientRect();
      $$('.ph-pin', ov).forEach(p => { p.style.translate = ''; const r = p.getBoundingClientRect(), dx = Math.round(Math.min(0, innerWidth - 10 - r.right) + Math.max(0, 10 - r.left));
        let dy = r.bottom > floor ? -Math.ceil(r.bottom - floor) : 0;
        // hanging below its spot isn't enough when the spot sits inside the copy: clear the whole text block
        if (r.left < cb.right && r.right > cb.left && r.top < cb.bottom && r.bottom > cb.top) dy = Math.max(dy, Math.ceil(cb.bottom + 6 - r.top));
        if (r.bottom + dy > floor) dy = Math.floor(floor - r.bottom);
        if (dx || dy) p.style.translate = `${dx}px ${dy}px`; }); };
    addEventListener('resize', clear); addEventListener('load', clear); setTimeout(clear, 900); setTimeout(clear, 2000);
    if (window.visualViewport) visualViewport.addEventListener('resize', clear);
  })();

  // mobile: drag to look around
  let drag0 = null;
  stage.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' && mobile && !focusId) drag0 = { x: e.clientX, ax }; });
  stage.addEventListener('pointermove', e => { if (drag0) { ax = clamp(drag0.ax - (e.clientX - drag0.x) / Math.max(1, SW - vw)); baseX = (vw - SW) * ax; } });
  addEventListener('pointerup', () => drag0 = null);
  setTimeout(() => stage.classList.add('ready'), 4700);
  if (!hoverable) hint.innerHTML = hint.innerHTML.replace('click a place', 'tap a place');

  // the headline is sized against the place tags, whose width depends on the web fonts: it stays hidden until that size is final, so it never jumps (no layout shift)
  if (heroCopy && !mobile) { heroCopy.classList.add('prefit'); let shown = false; const show = () => { if (shown) return; shown = true; fitCopy(); heroCopy.classList.remove('prefit'); };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(show)); setTimeout(show, 2000); }
  function frameValley(dt, y) {
    pV = mobile ? 0 : clamp((y - vTop) / vRange);
    if (focusId && pV > .04) unfocus();
    const e0 = ss(pV); tour.ev = tour.e != null ? tour.e : tour.back && Math.abs(tour.ev - e0) > .002 ? tour.ev + (e0 - tour.ev) * clamp(dt * 2.4) : (tour.back = false, e0);   // after a tour, the valley eases home instead of jumping
    const e = tour.ev;
    rate += ((focusId ? 3 : 2.2) - rate) * clamp(dt);
    const T = tour.cam || (focusId ? focusCam(focusId) : { x: baseX, y: baseY, s: 1 });
    const k = reduce ? 1 : 1 - Math.exp(-dt * (tour.cam ? tour.rate : rate));
    cur.x += (T.x - cur.x) * k; cur.y += (T.y - cur.y) * k; cur.s += (T.s - cur.s) * k;
    ptr.sx += (ptr.x - ptr.sx) * clamp(dt * 1.6); ptr.sy += (ptr.y - ptr.sy) * clamp(dt * 1.6);
    const intro = reduce ? 0 : 1 - ss(clamp((performance.now() - t0 - 200) / 2000));

    // only touch the DOM when something actually moved, so an idle hero costs nothing
    const ct = `translate3d(${cur.x.toFixed(2)}px, ${cur.y.toFixed(2)}px, 0) scale(${cur.s.toFixed(4)})`;
    if (ct !== frameValley.ct) { frameValley.ct = ct; cam.style.transform = ct; cam.style.setProperty('--ps', Math.pow(cur.s, -.75).toFixed(3)); }
    const fl = pV > .03; if (fl !== frameValley.fl) { frameValley.fl = fl; cam.classList.toggle('flying', fl); }
    // fly-through: each layer grows around the valley's focal point by depth; foreground flies out
    const px = reduce ? 0 : ptr.sx, py = reduce ? 0 : ptr.sy;
    // the DOM layers (pins, hot areas, the gramophone) ride the same depth maths as the shader, so they stay glued to their buildings
    for (const L of layers) {
      const d = L.d, sc = gain(e, d), k = (d - .45) * (1 - fa);
      const lt = `translate3d(${(-px * PAR[0] * k * SW).toFixed(1)}px, ${(-py * PAR[1] * k * SW).toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
      if (lt !== L.t) { L.t = lt; L.el.style.transform = lt; }
    }
    drawGL(e, px, py, dt);
    const t = range(pV, .02, .3);
    heroCopy.style.transform = `translate3d(0, ${(-t * vh * .35).toFixed(1)}px, 0)`;
    if (!focusId) heroCopy.style.opacity = (1 - t * 1.2).toFixed(3);
    heroScrim.style.opacity = focusId ? 0 : Math.max(0, 1 - t * 1.2).toFixed(3);
    places.style.opacity = pV > .002 ? (1 - range(pV, .0, .08)).toFixed(3) : '';
    places.style.pointerEvents = pV > .06 ? 'none' : '';
    if ((pV > .002 || focusId) && cue.classList.contains('idle')) cue.classList.remove('idle');
    shade.style.opacity = range(pV, .25, .65).toFixed(3);
    if (!focusId) { const fo = (1 - range(pV, .0, .12)); chips.style.opacity = pV > .002 ? fo.toFixed(3) : ''; hint.style.opacity = pV > .002 ? fo.toFixed(3) : ''; }
  }

  /* =========================================================
     2 · HOW I GOT HERE
     ========================================================= */
  const tell = $('#tell'), tellBox = $('#tellBox'), story = $('#story'), svgD = $('#doodles');
  const words = [], marks = [];
  (function split(node, mark) {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(tok => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { f.appendChild(document.createTextNode(tok)); return; }
          const s = document.createElement('span'); s.className = 'w'; s.textContent = tok; f.appendChild(s); words.push({ el: s, mark });
        });
        n.replaceWith(f);
      } else if (n.classList && n.classList.contains('hl')) { const m = { el: n, last: 0, dd: n.dataset.dd, paths: [] }; marks.push(m); split(n, m); }
    });
  })(tell, null);
  words.forEach((w, i) => { if (w.mark) w.mark.last = i; });
  const stickies = $$('.sticky', tellBox);
  let sTop = 0, sRange = 1;

  const rnd = (a => () => (a = (a * 16807) % 2147483647) / 2147483647)(7);
  function roughEllipse(cx, cy, rx, ry) {
    let d = ''; const n = 36, turns = 1.12, st = -.4;
    for (let i = 0; i <= n; i++) {
      const t = st + (i / n) * Math.PI * 2 * turns, j = 1 + (rnd() - .5) * .06 + (i / n) * .05;
      const x = cx + Math.cos(t) * rx * j, y = cy + Math.sin(t) * ry * j;
      d += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    return d;
  }
  function buildDoodles() {
    const B = tellBox.getBoundingClientRect(); svgD.innerHTML = '';
    svgD.setAttribute('viewBox', `0 0 ${B.width} ${B.height}`);
    const add = (d, color, w, m) => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); p.setAttribute('stroke', color); p.setAttribute('stroke-width', w); svgD.appendChild(p); const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; m.paths.push({ p, L }); };
    const rectOf = m => { const rs = [...m.el.getClientRects()]; const r = rs[rs.length - 1]; return { x: r.left - B.left, y: r.top - B.top, w: r.width, h: r.height, first: rs[0] }; };
    marks.forEach(m => {
      m.paths = []; const r = rectOf(m);
      if (m.dd === 'circle') {
        const rs = [...m.el.getClientRects()]; const x0 = Math.min(...rs.map(q => q.left)) - B.left, x1 = Math.max(...rs.map(q => q.right)) - B.left, y0 = Math.min(...rs.map(q => q.top)) - B.top, y1 = Math.max(...rs.map(q => q.bottom)) - B.top;
        add(roughEllipse((x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2 + 18, (y1 - y0) / 2 + 12), '#FF6B4A', 4, m);
      } else if (m.dd === 'gear') {
        const cx = r.x + r.w + 8, cy = r.y - 6, R = Math.max(14, r.h * .28); let d = '';
        for (let i = 0; i <= 48; i++) { const t = i / 48 * Math.PI * 2, rr = R * (i % 6 < 3 ? 1 : .78); d += (i ? ' L' : 'M') + (cx + Math.cos(t) * rr).toFixed(1) + ' ' + (cy + Math.sin(t) * rr).toFixed(1); }
        add(d, '#13233A', 3, m); add(roughEllipse(cx, cy, R * .35, R * .35), '#13233A', 3, m);
      } else if (m.dd === 'under') {
        const y = r.y + r.h - 2; let d = `M${r.x} ${y}`; const seg = 26;
        for (let x = r.x; x < r.x + r.w; x += seg) d += ` q ${seg / 2} ${(x / seg) % 2 ? 9 : -9} ${seg} 0`;
        add(d, '#13233A', 3.5, m);
      } else if (m.dd === 'stars' && !mobile) {
        const sx = r.x + r.w + 14, sy = r.y + 4, star = (x, y, s) => `M${x} ${y - s}L${x} ${y + s}M${x - s} ${y}L${x + s} ${y}M${x - s * .6} ${y - s * .6}L${x + s * .6} ${y + s * .6}M${x + s * .6} ${y - s * .6}L${x - s * .6} ${y + s * .6}`;
        add(star(sx + 10, sy + 6, 13), '#FF6B4A', 3.5, m); add(star(sx + 36, sy - 16, 8), '#2F7FD8', 3, m); add(star(sx + 4, sy - 24, 6), '#13233A', 2.5, m);
      } else if (m.dd === 'scribble' && !mobile) {
        const y = r.y + r.h * .98; add(`M${r.x - 6} ${y} C ${r.x + r.w * .3} ${y + 10}, ${r.x + r.w * .6} ${y - 6}, ${r.x + r.w + 8} ${y + 4} M${r.x + 4} ${y + 12} C ${r.x + r.w * .4} ${y + 18}, ${r.x + r.w * .7} ${y + 6}, ${r.x + r.w} ${y + 14}`, '#FF6B4A', 3.5, m);
      }
    });
  }
  // phones: a reveal starts when its block comes into view and plays on its own, the scroll never holds it
  const PLAY = {};
  function playIn(el, k, ms) { if (!PLAY[k]) { const r = el.getBoundingClientRect(); if (r.top < vh * .8 && r.bottom > 0) PLAY[k] = performance.now(); else return 0; } return clamp((performance.now() - PLAY[k]) / ms); }
  function layoutStory() { sTop = top(story); sRange = Math.max(1, story.offsetHeight - vh); const dk = Math.round(tellBox.offsetWidth) + 'x' + Math.round(tellBox.offsetHeight) + ':' + words.length;
    if (dk !== layoutStory.dk) { layoutStory.dk = dk; buildDoodles(); lastQ = -1; } }
  let lastQ = -1;
  function frameStory(y) {
    const q = playIn(tell, 'st', 2800);
    if (Math.abs(q - lastQ) < .001) return; lastQ = q;
    const lit = q * words.length * 1.05;
    const b0 = DIMW(); words.forEach((w, i) => { w.el.style.opacity = (b0 + (1 - b0) * clamp(lit - i)).toFixed(3); });
    marks.forEach(m => {
      const on = lit >= m.last + 1; m.el.classList.toggle('on', on);
      const t = clamp((lit - m.last - 1) / 3);
      m.paths.forEach((P, k) => { const tt = clamp(t * m.paths.length - k); P.p.style.strokeDashoffset = (P.L * (1 - ss(tt))).toFixed(1); });
    });
    stickies.forEach(s => { if (q >= +s.dataset.at) s.classList.add('in'); });
    const mh = $('#moveHint'); if (q > .8 && !mh.classList.contains('in')) placeHint(); mh.classList.toggle('in', q > .8);
  }
  // "these notes move" sits on the left edge of the yellow note, pointing into it
  function placeHint() {
    const mh = $('#moveHint'), note = stickies[0]; if (!mh || !note) return;
    mh.style.left = (note.offsetLeft - mh.offsetWidth + 16) + 'px';
    mh.style.top = (note.offsetTop + note.offsetHeight * .72 - mh.offsetHeight / 2) + 'px';
  }
  addEventListener('resize', () => { if ($('#moveHint').classList.contains('in')) placeHint(); });
  function draggable(el, onMove) {
    let s = null;
    el.addEventListener('pointerdown', e => {
      if (e.target.closest('a, button')) return;
      e.preventDefault(); el.setPointerCapture(e.pointerId); el.classList.add('drag');
      const cs = getComputedStyle(el); s = { x: e.clientX, y: e.clientY, tx: parseFloat(cs.getPropertyValue('--tx')) || 0, ty: parseFloat(cs.getPropertyValue('--ty')) || 0 };
      el.style.zIndex = ++draggable.z;
    });
    el.addEventListener('pointermove', e => { if (!s) return; el.style.setProperty('--tx', (s.tx + e.clientX - s.x) + 'px'); el.style.setProperty('--ty', (s.ty + e.clientY - s.y) + 'px'); el.dataset.moved = 1; onMove && onMove(); });
    const end = () => { s = null; el.classList.remove('drag'); };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  }
  draggable.z = 10;
  stickies.forEach(s => { draggable(s); s.addEventListener('pointerdown', () => $('#moveHint').classList.add('done'), { once: true }); });
  $$('.item', $('#desk')).forEach(el => {
    el.style.transform = 'translate(var(--tx,0), var(--ty,0)) rotate(var(--r,0deg))';
    draggable(el);
    if (el.classList.contains('vinyl')) { let d0 = null;
      el.addEventListener('pointerdown', e => { d0 = [e.clientX, e.clientY]; });
      el.addEventListener('pointerup', e => { if (e.target.closest('a, button')) return; if (d0 && Math.hypot(e.clientX - d0[0], e.clientY - d0[1]) < 6) el.classList.toggle('ask'); d0 = null; });
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.classList.toggle('ask'); } });
      $('.vn-x', el).addEventListener('click', () => el.classList.remove('ask')); }
    if (el.classList.contains('mag')) el.addEventListener('pointerdown', () => { el.classList.remove('wig'); void el.offsetWidth; el.classList.add('wig'); });
  });

  /* =========================================================
     3 · THE JOURNEY (a map you discover)
     ========================================================= */
  const journey = $('#journey'), jTrack = $('#jTrack'), mapview = $('#mapview'), world3 = $('#world3'), mapArt = $('#mapArt'), jcard = $('#jcard'), jcIn = $('#jcIn'), compass = $('#compass'), needle = $('#needle'), meTip = $('#meTip'), polsEl = $('#pols');
  const N = STOPS.length, MW = 4720, MH = 3900;
  // the route is a heart: it starts at the tip, climbs the Delhi lobe, crosses the river, and comes home down the Gurgaon side
  const HX = MW / 2, HY = 1780, HKX = 110, HKY = 100;
  const heartAt = t => [HX + 16 * Math.sin(t) ** 3 * HKX, HY - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * HKY];
  const heartPts = Array.from({ length: 721 }, (_, k) => heartAt(Math.PI + 2 * Math.PI * k / 720));
  const heartLen = [0]; for (let k = 1; k < heartPts.length; k++) heartLen.push(heartLen[k - 1] + Math.hypot(heartPts[k][0] - heartPts[k - 1][0], heartPts[k][1] - heartPts[k - 1][1]));
  const heartPoint = f => { const L = f * heartLen[heartLen.length - 1]; let k = 1; while (k < heartLen.length - 1 && heartLen[k] < L) k++; const a = heartPts[k - 1], b = heartPts[k], u = (L - heartLen[k - 1]) / Math.max(1e-6, heartLen[k] - heartLen[k - 1]); return [Math.round(a[0] + (b[0] - a[0]) * u), Math.round(a[1] + (b[1] - a[1]) * u)]; };
  const HEART_F = [.04, .12, .20, .28, .36, .50, .62, .72, .82, .93];
  STOPS.forEach((st, i) => { st.at = heartPoint(HEART_F[i]); });
  const heartD = 'M' + heartPts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  const jHead = $('#jHead'), jFade = $('#jFade');
  let spot, spotG; const spotC = { x: STOPS[0].at[0], y: STOPS[0].at[1] };
  let jCar = false, jpos = -1, jposT = -1, jdrag = false, jIdx = -1;
  const holeR = STOPS.map(() => 0);
  let jTop = 0, jRange = 1, carve, casing, ghost, fogPath, holes = [], pathLen = 0, stopL = [], jmarks = [], pois = [], lastCard = -2, heading = 0, polFor = -2;
  const mrand = (a => () => (a = (a * 16807) % 2147483647) / 2147483647)(42);
  const blob = (cx, cy, rx, ry, amp, seed) => { let d = ''; for (let a = 0; a <= 64; a++) { const t = a / 64 * Math.PI * 2, w = 1 + amp * (Math.sin(3 * t + seed) * .6 + Math.sin(5 * t + seed * 2) * .3 + Math.sin(8 * t + seed) * .1); d += (a ? 'L' : 'M') + (cx + Math.cos(t) * rx * w).toFixed(1) + ' ' + (cy + Math.sin(t) * ry * w).toFixed(1); } return d + 'Z'; };
  const grad = c => `linear-gradient(145deg, color-mix(in srgb, ${c} 55%, #fff), ${c})`;
  (function drawMap() {
    const FONT = 'Bricolage Grotesque, sans-serif', LAND = '#FDFCF9', PARK = '#CDE8C4', PARK2 = '#BEDCA0', WATER = '#AAD3F2', WATER_E = '#86C1EA';
    let h = `<defs><radialGradient id="hole"><stop offset="0" stop-color="#000"/><stop offset=".35" stop-color="#000"/><stop offset=".7" stop-color="#777"/><stop offset="1" stop-color="#fff"/></radialGradient>
      <mask id="fogMask" maskUnits="userSpaceOnUse" x="-900" y="-900" width="${MW + 1800}" height="${MH + 1800}"><rect x="-900" y="-900" width="${MW + 1800}" height="${MH + 1800}" fill="#fff"/>
      <path id="fogPath" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="260" stroke-linecap="round" stroke-linejoin="round"/>${STOPS.map((_, i) => `<circle id="hole${i}" r="0" fill="url(#hole)"/>`).join('')}</mask>
      <radialGradient id="spotG" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="820"><stop offset="0" stop-color="${LAND}" stop-opacity="0"/><stop offset=".4" stop-color="${LAND}" stop-opacity="0"/><stop offset="1" stop-color="${LAND}" stop-opacity=".86"/></radialGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EAF3FD"/><stop offset="1" stop-color="#C9DDF2"/></linearGradient></defs>`;
    h += `<rect x="-3000" y="-3000" width="${MW + 6000}" height="${MH + 6000}" fill="${LAND}"/>`;
    // two cities: a tight street grid with building footprints between the streets
    const CITIES = [[HX - 1050, HY + 150, 1380], [HX + 1050, HY + 150, 1380]];
    h += `<defs><radialGradient id="cityG"><stop offset="0" stop-color="#ECE8E1"/><stop offset=".8" stop-color="#EEEAE3"/><stop offset="1" stop-color="${LAND}" stop-opacity="0"/></radialGradient>${CITIES.map(([cx, cy, R], k) => `<clipPath id="cityC${k}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath>`).join('')}</defs>`;
    const ST = 150, AR = 600, dens = (x, y) => Math.max(...CITIES.map(([cx, cy, R]) => 1 - Math.hypot(x - cx, y - cy) / (R * 1.25)));
    let bld = '', minor = '', major = '';
    for (let x0 = -ST * 2; x0 < MW + ST * 2; x0 += ST) for (let y0 = -ST * 2; y0 < MH + ST * 2; y0 += ST) {
      const dn = dens(x0 + ST / 2, y0 + ST / 2); if (mrand() > .12 + dn * .95) continue;
      const n = dn < .2 ? 1 : mrand() < .35 ? 1 : 2 + Math.floor(mrand() * 2), m = 18;
      for (let q = 0; q < n; q++) { const w = (ST - m * 2) / (n > 2 ? 2 : n) - 6, hh = n > 2 ? (ST - m * 2) / 2 - 6 : ST - m * 2 - mrand() * 40;
        const bx = x0 + m + (n > 2 ? (q % 2) * (w + 12) : q * (w + 12)), by = y0 + m + (n > 2 ? Math.floor(q / 2) * (hh + 12) : 0);
        if (mrand() < .9) bld += `<rect x="${bx.toFixed(0)}" y="${by.toFixed(0)}" width="${Math.max(10, w).toFixed(0)}" height="${Math.max(10, hh).toFixed(0)}" rx="4"/>`; }
    }
    for (let g = -ST * 2; g <= Math.max(MW, MH) + ST * 2; g += ST) { const isA = g % AR === 0; const seg = (g <= MW + ST * 2 ? `M${g} -400V${MH + 400}` : '') + (g <= MH + ST * 2 ? `M-400 ${g}H${MW + 400}` : ''); if (isA) major += seg; else minor += seg; }
    CITIES.forEach(([cx, cy, R]) => { major += `M${cx - R} ${cy - R * .7}L${cx + R} ${cy + R * .8}`; });
    // the grid fades out softly at the edges of the map, so it never ends in a hard line
    h += `<defs><radialGradient id="edgeG" cx=".5" cy=".5" r=".62"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="edgeM" maskUnits="userSpaceOnUse" x="-400" y="-400" width="${MW + 800}" height="${MH + 800}"><rect x="-400" y="-400" width="${MW + 800}" height="${MH + 800}" fill="url(#edgeG)"/></mask></defs>
      <g mask="url(#edgeM)"><g fill="#E3DED5">${bld}</g>
      <path d="${minor}" fill="none" stroke="#E2DDD3" stroke-width="12"/><path d="${minor}" fill="none" stroke="#FFFFFF" stroke-width="8"/>
      <path d="${major}" fill="none" stroke="#DCD5C9" stroke-width="22"/><path d="${major}" fill="none" stroke="#FFFFFF" stroke-width="16"/></g>`;
    // parks and water, flat like a real map
    [[HX - 1020, HY + 820, 300, 140], [HX + 1000, HY - 60, 280, 160], [520, 520, 360, 190], [MW - 520, 560, 340, 180], [560, MH - 420, 380, 160], [MW - 560, MH - 380, 360, 150], [HX - 1500, HY + 380, 170, 110], [HX + 1420, HY + 700, 190, 110]].forEach(([cx, cy, rx, ry], k) => {
      h += `<path d="${blob(cx, cy, rx, ry, .1, k * 1.7)}" fill="${PARK}"/>`; });
    h += `<path d="${blob(HX - 1000, HY - 80, 230, 120, .1, 3)}" fill="${WATER}"/>`;
    // the river splits Delhi from Gurgaon, right down the middle
    const river = `M${HX - 40} -300 C ${HX + 70} 500, ${HX - 70} 1300, ${HX} 2100 S ${HX + 60} 3200, ${HX - 20} ${MH + 400}`;
    h += `<path d="${river}" fill="none" stroke="${WATER}" stroke-width="80" stroke-linecap="round"/>`;
    // the expressway between the two cities
    const main = `M-300 ${HY + 420} C ${MW * .25} ${HY + 360}, ${MW * .5} ${HY + 480}, ${MW * .75} ${HY + 400} S ${MW + 200} ${HY + 380}, ${MW + 400} ${HY + 420}`;
    h += `<path d="${main}" fill="none" stroke="#EDC458" stroke-width="30" stroke-linecap="round"/><path d="${main}" fill="none" stroke="#FCDE86" stroke-width="24" stroke-linecap="round"/>`;
    h += `<g transform="translate(${HX - 260} ${HY + 420})"><rect x="-30" y="-14" width="60" height="28" rx="6" fill="#fff" stroke="#E4B847" stroke-width="2.5"/><text y="7" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="17" fill="#8A6A1E">NH48</text></g>`;
    // the route runs on a road of its own
    h += `<path d="${heartD}" fill="none" stroke="#DCD5C9" stroke-width="34" stroke-linejoin="round"/><path d="${heartD}" fill="none" stroke="#FFFFFF" stroke-width="27" stroke-linejoin="round"/>`;
    // labels: quiet grey with a paper halo, like a real map
    h += `<g font-family="${FONT}" font-weight="700" fill="#8C9096" stroke="${LAND}" stroke-width="10" paint-order="stroke" stroke-linejoin="round" letter-spacing="14" text-anchor="middle" font-size="46"><text x="${HX - 1000}" y="${HY + 250}">VIRAR</text><text x="${HX + 1000}" y="${HY + 250}">MUMBAI</text></g>`;
    h += `<g font-family="${FONT}" font-weight="600" font-size="22" fill="#6E9FCB" text-anchor="middle"><text x="${HX - 1000}" y="${HY - 72}">Blue Lake</text></g>`;
    window.__mapRoads = { main, river };
    // ---- the trail
    const d = heartD;
    // ---- landmarks, drawn flat in the map's own style
    const box = (x, y, w, hh, dd, f, sd, rf) => { const dx = dd * .55, dy = -dd * .4; return `<path d="M${x} ${y - hh}h${w}v${hh}h${-w}z" fill="${f}"/><path d="M${x + w} ${y - hh}l${dx} ${dy}v${hh}l${-dx} ${-dy}z" fill="${sd}"/><path d="M${x} ${y - hh}l${dx} ${dy}h${w}l${-dx} ${-dy}z" fill="${rf}"/>`; };
    const wins = (x, y, cols, rows, cw, ch, gx, gy, c) => { let o = ''; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) o += `<rect x="${x + i * (cw + gx)}" y="${y + j * (ch + gy)}" width="${cw}" height="${ch}" rx="2" fill="${c}"/>`; return o; };
    const tree = (x, y, r = 16, c = '#8CC26C') => `<rect x="${x - 2}" y="${y - 6}" width="4" height="12" fill="#8B6B45"/><circle cx="${x}" cy="${y - r}" r="${r}" fill="${c}"/><circle cx="${x - r * .35}" cy="${y - r * 1.2}" r="${r * .5}" fill="#A9D48A"/>`;
    const pad = (x, y, rx = 170, ry = 58, c = '#EADFC8') => `<rect x="${x - rx}" y="${y - ry * .9}" width="${rx * 2 + 30}" height="${ry * 1.5}" rx="22" fill="${c}" stroke="#DDCFB3" stroke-width="3"/><rect x="${x - 18}" y="${y + ry * .6}" width="36" height="34" fill="#F4EEE2"/>`;
    const logoSign = () => '';   // landmarks stay unbranded
    const house = (x, y, w, hh, wall, roof, win) => `<rect x="${x}" y="${y - hh}" width="${w}" height="${hh}" fill="${wall}"/><path d="M${x - 10} ${y - hh + 2}L${x + w / 2} ${y - hh - w * .42}L${x + w + 10} ${y - hh + 2}z" fill="${roof}"/>` + wins(x + 12, y - hh + 14, 2, 1, 22, 20, w - 70, 0, win) + `<rect x="${x + w / 2 - 12}" y="${y - 32}" width="24" height="32" rx="3" fill="${roof}"/>`;
    // ---- places: clean front-view illustrations, one soft palette, no blocky extrusions
    const gnd = (x, y, w) => `<ellipse cx="${x}" cy="${y + 3}" rx="${w / 2}" ry="${Math.max(10, w * .075)}" fill="#3A2A12" opacity=".09"/>`;
    const tr = (x, y, s = 1, c = '#7DB968') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-24" width="6" height="24" rx="3" fill="#8A6A48"/><circle cy="-42" r="21" fill="${c}"/><circle cx="-8" cy="-49" r="8" fill="#fff" opacity=".2"/></g>`;
    const bush = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="-8" rx="17" ry="10" fill="#8AC474"/><ellipse cx="-5" cy="-12" rx="6" ry="3.5" fill="#fff" opacity=".22"/></g>`;
    const grid = (x, y, cols, rows, w, h, gx, gy, c, r = 2.5, hi = false) => { let o = ''; for (let a = 0; a < cols; a++) for (let b = 0; b < rows; b++) { const X = x + a * (w + gx), Y = y + b * (h + gy); o += `<rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`; if (hi) o += `<path d="M${X + 3} ${Y + h - 3}L${X + w - 3} ${Y + 3}" stroke="#fff" stroke-width="1.6" opacity=".45"/>`; } return o; };
    const arches = (x, y, n, w, h, gap, c) => { let o = ''; for (let a = 0; a < n; a++) { const X = x + a * (w + gap); o += `<path d="M${X} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}z" fill="${c}"/>`; } return o; };
    const LM = {
      jee: (x, y) => gnd(x, y, 330) + tr(x - 170, y, 1.05) + tr(x + 175, y, .9, '#8CC66F') + bush(x - 118, y) + bush(x + 125, y, .9) +
        `<rect x="${x - 135}" y="${y - 82}" width="270" height="82" rx="4" fill="#D66C4E"/><rect x="${x - 141}" y="${y - 90}" width="282" height="11" rx="3" fill="#B4513A"/>` +
        arches(x - 120, y - 70, 4, 18, 28, 12, '#FCEBD6') + arches(x + 29, y - 70, 4, 18, 28, 12, '#FCEBD6') + grid(x - 120, y - 30, 4, 1, 18, 18, 12, 0, '#FCEBD6') + grid(x + 29, y - 30, 4, 1, 18, 18, 12, 0, '#FCEBD6') +
        `<rect x="${x - 30}" y="${y - 178}" width="60" height="178" rx="3" fill="#E3805F"/><rect x="${x + 16}" y="${y - 178}" width="14" height="178" fill="#C8654A"/>` +
        `<path d="M${x - 38} ${y - 178}L${x} ${y - 226}L${x + 38} ${y - 178}z" fill="#9C4430"/><rect x="${x - 38}" y="${y - 182}" width="76" height="8" rx="2" fill="#B4513A"/>` +
        `<circle cx="${x}" cy="${y - 146}" r="16" fill="#FFF8EC" stroke="#9C4430" stroke-width="3"/><path d="M${x} ${y - 155}v9h7" stroke="#13233A" stroke-width="2.6" fill="none" stroke-linecap="round"/>` +
        arches(x - 11, y - 118, 1, 22, 34, 0, '#FCEBD6') + `<path d="M${x - 16} ${y}V${y - 26}a16 16 0 0 1 32 0V${y}z" fill="#6E2C1F"/><rect x="${x - 50}" y="${y - 4}" width="100" height="6" rx="2" fill="#EADCC6"/>` +
        `<path d="M${x} ${y - 226}v-26" stroke="#6E2C1F" stroke-width="3"/><path d="M${x} ${y - 252}h24l-6 7 6 7h-24z" fill="#FFD23F"/>`,
      app: (x, y) => gnd(x, y, 250) + tr(x - 120, y, .95) + bush(x + 108, y) +
        `<rect x="${x - 82}" y="${y - 104}" width="164" height="104" rx="6" fill="#F1ECFB"/><rect x="${x - 90}" y="${y - 116}" width="180" height="16" rx="6" fill="#7B5CD6"/>` +
        `<rect x="${x - 64}" y="${y - 84}" width="82" height="58" rx="6" fill="#2B2140"/><rect x="${x - 54}" y="${y - 76}" width="62" height="40" rx="3" fill="#B8A8FF"/>` +
        `<circle cx="${x - 38}" cy="${y - 62}" r="5" fill="#F24E1E"/><circle cx="${x - 26}" cy="${y - 62}" r="5" fill="#1ABCFE"/><circle cx="${x - 14}" cy="${y - 62}" r="5" fill="#0ACF83"/><rect x="${x - 44}" y="${y - 50}" width="40" height="5" rx="2.5" fill="#fff" opacity=".7"/>` +
        `<rect x="${x + 30}" y="${y - 66}" width="34" height="66" rx="5" fill="#7B5CD6"/><circle cx="${x + 56}" cy="${y - 34}" r="2.5" fill="#FFD23F"/>` +
        `<g transform="translate(${x} ${y - 150})"><circle r="16" fill="#FFE27A"/><rect x="-7" y="14" width="14" height="10" rx="3" fill="#B8A8FF"/><path d="M-26 -14l-8-6M26 -14l8-6M0 -26v-9M-30 4h-9M30 4h9" stroke="#FFC21A" stroke-width="3.4" stroke-linecap="round"/></g>` +
        `<circle cx="${x + 88}" cy="${y - 7}" r="8" fill="#fff" stroke="#D8D0EC" stroke-width="2"/><path d="M${x + 83} ${y - 9}l6 3M${x + 86} ${y - 3}l5-6" stroke="#C8BFE3" stroke-width="1.6"/>`,
      iitd: (x, y) => gnd(x, y, 360) + tr(x - 190, y, 1.05) + tr(x + 195, y, .95, '#8CC66F') + bush(x - 150, y, .9) + bush(x + 152, y, .9) +
        `<rect x="${x - 160}" y="${y - 66}" width="320" height="66" rx="4" fill="#F1EBDD"/><rect x="${x - 166}" y="${y - 74}" width="332" height="10" rx="3" fill="#CFC4AC"/>` +
        grid(x - 146, y - 56, 10, 1, 12, 34, 16, 0, '#5B7FA8', 2, true) + grid(x + 42, y - 56, 4, 1, 12, 34, 16, 0, '#5B7FA8', 2, true) +
        `<rect x="${x - 44}" y="${y - 160}" width="88" height="160" rx="4" fill="#E7DFCD"/><rect x="${x - 50}" y="${y - 168}" width="100" height="10" rx="3" fill="#CFC4AC"/>` +
        grid(x - 32, y - 146, 4, 4, 12, 18, 8, 10, '#5B7FA8', 2, true) + grid(x - 34, y - 44, 5, 1, 6, 44, 11, 0, '#D9CFB8', 2) +
        `<g transform="translate(${x} ${y - 196})"><circle r="22" fill="#2E9E6B"/><path d="M-7 8h14M-5 14h10M0 -10a10 10 0 0 0-5 18h10a10 10 0 0 0-5-18z" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>` +
        `<ellipse cx="${x}" cy="${y + 26}" rx="120" ry="12" fill="#A6D38C" opacity=".6"/>`,
      ht: (x, y) => gnd(x, y, 260) + tr(x - 125, y, .95) + bush(x + 118, y) +
        `<rect x="${x - 118}" y="${y - 74}" width="74" height="74" rx="4" fill="#F3EEE3"/>` + grid(x - 108, y - 64, 3, 3, 14, 14, 9, 8, '#9CB7D6', 2) +
        `<defs><linearGradient id="htG" x1="0" x2="1"><stop offset="0" stop-color="#3A7BC4"/><stop offset="1" stop-color="#1F4E8A"/></linearGradient></defs>` +
        `<rect x="${x - 46}" y="${y - 236}" width="92" height="236" rx="5" fill="url(#htG)"/>` + grid(x - 34, y - 222, 4, 11, 12, 12, 8, 8, '#BFD9F2', 2) +
        `<rect x="${x - 58}" y="${y - 270}" width="116" height="36" rx="8" fill="#fff"/><text x="${x}" y="${y - 244}" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="22" fill="#1E4E86" letter-spacing="1">BTC</text>` +
        `<rect x="${x - 16}" y="${y - 30}" width="32" height="30" rx="3" fill="#163A66"/>`,
      eazydiner: (x, y) => gnd(x, y, 300) + tr(x - 155, y) + tr(x + 158, y, .9, '#8CC66F') +
        `<rect x="${x - 115}" y="${y - 104}" width="230" height="104" rx="5" fill="#FFF4E6"/><rect x="${x - 121}" y="${y - 112}" width="242" height="13" rx="4" fill="#F4511E"/>` +
        `<rect x="${x - 98}" y="${y - 62}" width="72" height="46" rx="4" fill="#FFD9A8"/><rect x="${x + 26}" y="${y - 62}" width="72" height="46" rx="4" fill="#FFD9A8"/><rect x="${x - 17}" y="${y - 58}" width="34" height="58" rx="4" fill="#7A3A1E"/>` +
        `<g>${Array.from({ length: 11 }, (_, k) => `<rect x="${x - 110 + k * 20}" y="${y - 88}" width="20" height="16" fill="${k % 2 ? '#fff' : '#F4511E'}"/>`).join('')}<path d="M${x - 110} ${y - 72}${'q10 9 20 0'.repeat(11)}" fill="#F4511E"/></g>` +
        [[-70, '#FFB38A'], [70, '#F4511E']].map(([d, c]) => `<g transform="translate(${x + d} ${y + 34})"><rect x="-2" y="-30" width="4" height="30" fill="#6B4A2E"/><path d="M-24 -28q24 -20 48 0z" fill="${c}"/><ellipse rx="15" ry="5" fill="#D8C4A4"/></g>`).join('') +
        logoSign('logo-eazydiner', x, y - 146, 44, 22),
      mmt: (x, y) => gnd(x, y, 290) + tr(x - 140, y) + bush(x + 130, y) +
        `<defs><linearGradient id="mmtG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D9EAFB"/><stop offset="1" stop-color="#8FB7E3"/></linearGradient></defs>` +
        `<rect x="${x - 110}" y="${y - 42}" width="220" height="42" rx="4" fill="#EEF3F9"/><rect x="${x - 26}" y="${y - 34}" width="52" height="34" rx="3" fill="#6E93BE"/>` +
        `<rect x="${x - 70}" y="${y - 206}" width="140" height="170" rx="6" fill="url(#mmtG)"/><rect x="${x + 44}" y="${y - 206}" width="26" height="170" fill="#7FA6CF" opacity=".55"/>` +
        grid(x - 58, y - 194, 5, 8, 16, 12, 6, 7, '#F4F9FF', 2) +
        logoSign('logo-mmt', x, y - 236, 48, 14),
      oyo: (x, y) => gnd(x, y, 270) + tr(x - 132, y, .95) + tr(x + 135, y, .85, '#8CC66F') +
        `<rect x="${x - 84}" y="${y - 186}" width="168" height="186" rx="6" fill="#FFFFFF"/><rect x="${x + 60}" y="${y - 186}" width="24" height="186" fill="#EFEAE3"/><rect x="${x - 90}" y="${y - 194}" width="180" height="12" rx="4" fill="#E9E2D8"/>` +
        Array.from({ length: 4 }, (_, r) => grid(x - 66, y - 174 + r * 34, 4, 1, 22, 20, 12, 0, '#F4CBC3', 3) + `<path d="M${x - 70} ${y - 150 + r * 34}h140" stroke="#DC402A" stroke-width="3" stroke-linecap="round"/>`).join('') +
        `<rect x="${x - 38}" y="${y - 44}" width="76" height="9" rx="4" fill="#DC402A"/><rect x="${x - 16}" y="${y - 35}" width="32" height="35" rx="3" fill="#8E2A1B"/>` +
        logoSign('logo-oyo', x, y - 224, 46, 14),
      lastlook: (x, y) => gnd(x, y, 230) + tr(x - 118, y, .95) + bush(x + 112, y) +
        `<rect x="${x - 50}" y="${y - 196}" width="100" height="196" rx="22" fill="#2B2118"/><rect x="${x - 42}" y="${y - 184}" width="84" height="172" rx="15" fill="#F6DCB9"/><rect x="${x - 14}" y="${y - 192}" width="28" height="7" rx="3.5" fill="#2B2118"/>` +
        `<rect x="${x - 30}" y="${y - 70}" width="60" height="9" rx="4.5" fill="#D9B98E"/><rect x="${x - 22}" y="${y - 54}" width="44" height="9" rx="4.5" fill="#E6CCA6"/>` +
        logoSign('logo-lastlook', x, y - 124, 50) +
        `<g transform="translate(${x + 78} ${y - 6})"><path d="M0 0C0 0 -24 -32 -24 -52a24 24 0 0 1 48 0c0 20 -24 52 -24 52z" fill="#9A6A3E"/><circle cy="-53" r="9" fill="#fff"/></g>`,
      creator: (x, y) => gnd(x, y, 250) + tr(x + 125, y, .9, '#8CC66F') +
        `<rect x="${x - 78}" y="${y - 98}" width="156" height="98" rx="6" fill="#FFEAF1"/><rect x="${x - 86}" y="${y - 110}" width="172" height="15" rx="6" fill="#E1306C"/>` +
        `<rect x="${x - 60}" y="${y - 80}" width="74" height="50" rx="6" fill="#2B1D26"/><path d="M${x - 29} ${y - 66}v22l18-11z" fill="#fff"/>` +
        `<rect x="${x + 28}" y="${y - 62}" width="32" height="62" rx="5" fill="#E1306C"/>` +
        `<g transform="translate(${x - 118} ${y})"><path d="M0 -58v58M-12 0l12 -16 12 16" stroke="#13233A" stroke-width="3" fill="none"/><circle cy="-80" r="22" fill="none" stroke="#FFE08A" stroke-width="7"/><circle cy="-80" r="22" fill="#FFF6CC" opacity=".35"/></g>`
    };
    LM.roots = LM.jee;
    LM.virar = LM.jee;
    LM.kvmit = LM.iitd;
    LM.advantech = LM.app;
    LM.psmcodes = LM.mmt;
    LM.medkon = LM.eazydiner;
    LM.btc = LM.ht;
    LM.thepiecraft = LM.oyo;
    LM.commerce = LM.lastlook;
    LM.transfer = LM.creator;
    let lmH = '', rtH = '';
    STOPS.forEach((st, i) => { rtH += `<circle class="ripple" id="rip${i}" cx="${st.at[0]}" cy="${st.at[1] - 60}" r="90" fill="none" stroke="${st.c}" stroke-width="6"/>`; const drawLm = LM[st.id] || LM.creator; lmH += `<g class="lm" id="lm${i}">${drawLm(st.at[0], st.at[1] - 40)}</g>`; });
    // start and finish flags
    h += `<g font-family="${FONT}" font-weight="800" font-size="22"><g transform="translate(${HX - 70} ${HY + 1720})"><path d="M0 0v-70" stroke="#13233A" stroke-width="4"/><path d="M0 -70h54l-10 14 10 14h-54z" fill="#FF6B4A"/><text x="8" y="-49" fill="#fff" font-size="16">2023</text></g>
      <g transform="translate(${HX + 40} ${HY + 1720})"><path d="M0 0v-70" stroke="#13233A" stroke-width="4"/><path d="M0 -70h70l-10 14 10 14h-70z" fill="#4285F4"/><text x="8" y="-49" fill="#fff" font-size="16">NOW</text></g></g>`;
    rtH += `<path id="ghostPath" d="${d}" fill="none" stroke="#4285F4" stroke-opacity=".8" stroke-width="3.5" stroke-dasharray="1 9" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;
    rtH += `<path id="casing" d="${d}" fill="none" stroke="#1A5FD0" stroke-width="15" stroke-linecap="round"/><path id="carve" d="${d}" fill="none" stroke="#4285F4" stroke-width="10" stroke-linecap="round"/>`;
    mapArt.setAttribute('viewBox', `0 0 ${MW} ${MH}`); mapArt.innerHTML = h;
    // the base map is drawn once into a bitmap (per theme), so moving the camera only slides an image and never repaints thousands of shapes
    (function bakeMap() {
      const DARK = { fill: { '#FDFCF9': '#1C1C1C', '#E3DED5': '#262626', '#CDE8C4': '#1E2B22', '#AAD3F2': '#1A2733', '#fff': '#2A2D32', '#8C9096': '#8A9099', '#6E9FCB': '#8A9099', '#8A6A1E': '#C9B27A' },
        stroke: { '#E2DDD3': '#17181A', '#DCD5C9': '#17181A', '#FFFFFF': '#333333', '#AAD3F2': '#1A2733', '#EDC458': '#5C4A1F', '#FCDE86': '#7A6328', '#FDFCF9': '#1C1C1C', '#E4B847': '#7A6328' } };
      const svgFor = dark => { let b = h.replace(/<defs><radialGradient id="hole">[\s\S]*?<\/defs>/, '');
        if (dark) { const keep = []; b = b.replace(/<mask[\s\S]*?<\/mask>/g, m => (keep.push(m), `@@M${keep.length - 1}@@`));
          b = b.replace(/(fill|stroke)="(#[0-9A-Fa-f]{3,6})"/g, (m, a, c) => { const t = DARK[a][c] || DARK[a][c.toUpperCase()]; return t ? `${a}="${t}"` : m; });
          b = b.replace(/@@M(\d+)@@/g, (m, i) => keep[+i]); }
        // decode the svg straight at the bitmap size: a full-size decode is ~75MB and can kill a phone's tab
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MW} ${MH}" width="${Math.round(MW * R)}" height="${Math.round(MH * R)}">${b}</svg>`; };
      const cache = {}; let cv = null;
      const R = Math.min(innerWidth < 860 ? .42 : .75, 4096 / MW);
      const bake = () => { const dark = document.documentElement.dataset.theme === 'dark', key = dark ? 'd' : 'l';
        const show = c => { if (cv && cv !== c) cv.remove(); cv = c; if (!c.isConnected) mapArt.after(c); mapArt.style.visibility = 'hidden'; };
        if (cache[key]) return show(cache[key]);
        const img = new Image(); img.decoding = 'async';
        img.onload = () => { const c = document.createElement('canvas'); c.className = 'mapbake'; c.width = Math.round(MW * R); c.height = Math.round(MH * R);
          const x = c.getContext('2d'); if (!x) { mapArt.style.visibility = ''; return; } x.drawImage(img, 0, 0, c.width, c.height); x.scale(R, R); URL.revokeObjectURL(img.src);
          // the edges dissolve into the page: solid in the middle, fading out towards every side
          x.globalCompositeOperation = 'destination-in'; x.save(); x.translate(MW / 2, MH / 2); x.scale(MW / 2, MH / 2);
          const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, '#000'); g.addColorStop(.58, '#000'); g.addColorStop(.8, 'rgba(0,0,0,.55)'); g.addColorStop(.97, 'rgba(0,0,0,0)');
          x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.restore(); x.globalCompositeOperation = 'source-over';
          // hand the pixels to a plain image and free the canvas: the browser can drop and re-decode an image under memory pressure, a canvas it can't
          c.toBlob(b => { const out = new Image(); out.className = 'mapbake'; out.alt = ''; out.decoding = 'async';
            const done = () => { c.width = c.height = 0; if (innerWidth < 860) for (const k in cache) if (k !== key) { URL.revokeObjectURL(cache[k].src); delete cache[k]; }
              cache[key] = out; if ((document.documentElement.dataset.theme === 'dark') === dark) show(out); };
            if (!b) { cache[key] = c; if ((document.documentElement.dataset.theme === 'dark') === dark) show(c); return; }
            out.onload = done; out.onerror = () => { mapArt.style.visibility = ''; }; out.src = URL.createObjectURL(b); }, 'image/webp', .9); };
        img.onerror = () => { mapArt.style.visibility = ''; };
        img.src = URL.createObjectURL(new Blob([svgFor(dark)], { type: 'image/svg+xml' }));
      };
      let baked = false; const bakeLater = () => { baked = true; (window.requestIdleCallback || (f => setTimeout(f, 60)))(bake, { timeout: 1500 }); };
      // baked when the map is about to scroll into view, not during page load (it is a long task)
      const jSec = document.getElementById('journey'); if (jSec && 'IntersectionObserver' in window) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); bakeLater(); } }, { rootMargin: '60% 0px' }); io.observe(jSec); } else setTimeout(bakeLater, 4200);
      addEventListener('themechange', () => { if (baked) bake(); });
    })();
    const layer = (id, html, z) => { const el = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); el.id = id; el.setAttribute('class', 'maplayer'); el.setAttribute('viewBox', `0 0 ${MW} ${MH}`); el.setAttribute('aria-hidden', 'true'); if (z) el.style.zIndex = z; el.innerHTML = html; world3.insertBefore(el, meTip); return el; };
    layer('routeArt', rtH);
    layer('lmArt', lmH);
    const sp = document.createElement('div'); sp.className = 'spot2'; sp.id = 'spot'; $('#jPin').insertBefore(sp, $('#jFade'));
    world3.style.width = MW + 'px'; world3.style.height = MH + 'px';
    spot = $('#spot'); carve = $('#carve'); casing = $('#casing'); ghost = $('#ghostPath');
    pathLen = carve.getTotalLength();
    [carve, casing].forEach(p => { p.style.strokeDasharray = pathLen; p.style.strokeDashoffset = pathLen; });
    { const STEP = 16, pts = []; for (let l = 0; l <= pathLen; l += STEP) pts.push(carve.getPointAtLength(l));   // the route is sampled once and shared by every stop
      stopL = STOPS.map(st => { let bi = 0, bd = 1e12; pts.forEach((q, i) => { const dd = (q.x - st.at[0]) ** 2 + (q.y - st.at[1]) ** 2; if (dd < bd) { bd = dd; bi = i; } });
        let best = bi * STEP; bd = 1e12; for (let l = Math.max(0, best - STEP); l <= Math.min(pathLen, best + STEP); l += 2) { const q = carve.getPointAtLength(l), dd = (q.x - st.at[0]) ** 2 + (q.y - st.at[1]) ** 2; if (dd < bd) { bd = dd; best = l; } } return best; }); }
    const pinShape = c => `<svg viewBox="0 0 54 66"><path d="M27 64C27 64 4 40 4 25a23 23 0 0 1 46 0c0 15-23 39-23 39z" fill="${c}" stroke="#fff" stroke-width="3"/></svg>`;
    STOPS.forEach((st, i) => {
      const m = document.createElement('button'); m.className = 'mk'; m.type = 'button'; m.style.setProperty('--c', st.c); m.style.left = st.at[0] + 'px'; m.style.top = st.at[1] + 'px';
      m.setAttribute('aria-label', `Go to ${st.when}: ${st.name}`);
      m.innerHTML = `<span class="halo"></span><span class="dot"></span><span class="pinhead">${pinShape(st.c)}${st.logo ? `<img class="lg" src="${img(st.logo)}" alt="">` : `<span class="ic"><svg viewBox="0 0 24 24">${ICONS[st.icon]}</svg></span>`}</span><span class="nm">${st.name}</span>`;
      m.addEventListener('click', () => { if (!dragMoved) walkTo(i); }); world3.insertBefore(m, meTip); jmarks.push(m);
      st.pois.forEach(([x, y, ic, tip, url, col]) => {
        const p = document.createElement(url ? 'a' : 'button'); p.className = 'poi' + (url ? ' link' : ''); p.style.setProperty('--c', col || st.c); p.style.left = (st.at[0] + x) + 'px'; p.style.top = (st.at[1] + y) + 'px'; p.dataset.stop = i;
        if (url) { p.href = url; p.target = '_blank'; p.rel = 'noopener'; p.innerHTML = `<svg viewBox="0 0 24 24">${ICONS[ic]}</svg>${tip} ↗`; }
        else { p.type = 'button'; p.setAttribute('aria-label', tip); p.innerHTML = `<svg viewBox="0 0 24 24">${ICONS[ic]}</svg><span class="tip">${tip}</span>`;
          p.addEventListener('click', e => { e.stopPropagation(); if (dragMoved) return; const on = !p.classList.contains('tipon'); pois.forEach(q => q.classList.remove('tipon')); p.classList.toggle('tipon', on); }); }
        world3.insertBefore(p, meTip); pois.push(p); });
    });
  })();
  const lms = STOPS.map((_, i) => $('#lm' + i)), rips = STOPS.map((_, i) => $('#rip' + i)), found = STOPS.map(() => false);
  // timeline
  const jtlDots = $('#jtlDots'), jtlYr = $('#jtlYr');
  const tlBtns = STOPS.map((st, i) => { const li = document.createElement('li'); const b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--c', st.c); b.setAttribute('aria-label', `${st.when}, ${st.name}`); b.title = `${st.when} · ${st.name}`; b.addEventListener('click', () => walkTo(i)); li.appendChild(b); jtlDots.appendChild(li); return b; });
  // polaroids
  const photoHTML = (st, [src, cap]) => src ? `<img src="${img(src)}" alt="${cap}" loading="lazy">` : `<svg viewBox="0 0 24 24">${ICONS.camera}</svg>`;
  function showPols(i) {
    if (polFor === i) return; polFor = i;
    polsEl.classList.remove('in');
    clearTimeout(showPols.t);
    if (i < 0) { showPols.t = setTimeout(() => polsEl.innerHTML = '', 400); return; }
    const st = STOPS[i], left = false;
    showPols.t = setTimeout(() => {
      polsEl.style.left = st.at[0] + 'px'; polsEl.style.top = (st.at[1] - st.lift + 20) + 'px';
      const spots = left ? [[-470, -20, 6], [-330, 30, -8], [-190, -30, 4], [-60, 40, -5]] : mobile ? [[-190, 10, -8], [-150, 50, 4], [-110, 0, 9], [-70, 40, -5]] : [[235, 20, -7], [360, -40, 4], [485, 30, 9], [610, -30, -5]];
      if (left && st.photos.length < 4) spots.shift();
      polsEl.innerHTML = st.photos.map((ph, k) => `<button class="pol" type="button" style="--k:${k};--x:${spots[k][0]}px;--y:${spots[k][1]}px;--r:${spots[k][2]}deg;--g:${grad(st.c)}" data-i="${k}" aria-label="Open photo: ${ph[1]}"><span class="ph${ph[0] ? '' : ' empty'}">${photoHTML(st, ph)}</span><span>${ph[1]}</span></button>`).join('');
      requestAnimationFrame(() => requestAnimationFrame(() => polsEl.classList.add('in')));
    }, 280);
  }
  polsEl.addEventListener('click', e => { const b = e.target.closest('.pol'); if (b && polFor >= 0) openLB(polFor, +b.dataset.i); });
  // photo viewer
  const lb = $('#lb'), lbTrack = $('#lbTrack'), lbCount = $('#lbCount');
  let lbN = 0;
  function openLB(i, start, alt) {
    const st = alt || STOPS[i]; lbN = st.photos.length;
    lb.style.setProperty('--g', grad(st.c));
    $('#lbWhen').textContent = `${st.when} · ${st.place}`; $('#lbTitle').textContent = st.title;
    lbTrack.innerHTML = st.photos.map(([src, cap], n) => `<figure class="lb-slide" style="margin:0"><div class="frame" style="--rot:${[-1.6, 1.2, -.8][n % 3]}deg">${src ? `<img src="${img(src)}" alt="${cap}">` : `<div class="empty"><svg viewBox="0 0 24 24">${ICONS.camera}</svg>Photo coming soon</div>`}<figcaption>${cap}</figcaption></div></figure>`).join('');
    lb.classList.add('open'); lenis && lenis.stop(); document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(() => { lbTrack.scrollLeft = start * lbTrack.clientWidth; lbCount.textContent = `${start + 1} / ${lbN}`; $('#lbX').focus({ preventScroll: true }); });
  }
  function closeLB() { if (!lb.classList.contains('open')) return; lb.classList.remove('open'); document.documentElement.style.overflow = ''; lenis && lenis.start(); }
  const lbGo = d => lbTrack.scrollBy({ left: d * lbTrack.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
  lbTrack.addEventListener('scroll', () => { lbCount.textContent = `${Math.round(lbTrack.scrollLeft / Math.max(1, lbTrack.clientWidth)) + 1} / ${lbN}`; }, { passive: true });
  $('#lbPrev').addEventListener('click', () => lbGo(-1)); $('#lbNext').addEventListener('click', () => lbGo(1)); $('#lbX').addEventListener('click', closeLB);
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-slide') || e.target === lbTrack) closeLB(); });
  addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') closeLB(); if (e.key === 'ArrowRight') lbGo(1); if (e.key === 'ArrowLeft') lbGo(-1); });
  // the card
  const CASE_OF = { piecraft: 'piecraft', shawarma: 'shawarma', avirena: 'avirena', mumbaibazar: 'mumbaibazar' };
  function cardHTML(i) {
    const st = STOPS[i];
    const tile = st.logo ? `<span class="tile"><img src="${img(st.logo)}" alt="${st.name} logo"></span>` : `<span class="tile"><svg viewBox="0 0 24 24">${ICONS[st.icon]}</svg></span>`;
    return `<div class="jc-top">${tile}<p><b>${st.name}</b>${st.when} · ${st.place}</p><em>${String(i + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}</em></div>
      <div class="jc-bd"><h3>${st.title}</h3><p class="txt">${st.txt}</p><button type="button" class="jc-more" aria-expanded="false">Read more</button>
      ${st.share ? `<div class="jc-share"><a href="${IG}" target="_blank" rel="noopener"><i style="background:linear-gradient(45deg,#F58529,#DD2A7B,#8134AF)"><svg viewBox="0 0 24 24">${ICONS.ig}</svg></i><div>@mannyyy.15_<span>Football &amp; builds on Instagram</span></div><em>↗</em></a><a href="${LI}" target="_blank" rel="noopener"><i style="background:#0A66C2"><svg viewBox="0 0 24 24">${ICONS.in}</svg></i><div>Manthan Sawant<span>373+ commits &amp; repos on GitHub</span></div><em>↗</em></a></div>` : ''}
      ${st.stats ? `<ul class="jc-stats">${st.stats.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ul>` : ''}
      ${st.photos && st.photos.length ? `<div class="jc-gal"><p>Gallery</p><div style="--n:${st.photos.length}">${st.photos.map(([src, cap], k) => `<button type="button" class="jc-ph" data-lb="${k}" aria-label="Open photo: ${cap}" style="--r:${[-3, 2, -1.5][k % 3]}deg"><span class="ph${src ? '' : ' empty'}">${src ? `<img src="${img(src)}" alt="" loading="lazy">` : `<svg viewBox="0 0 24 24">${ICONS.camera}</svg>`}</span><small>${cap}</small></button>`).join('')}</div></div>` : ''}
      ${st.work ? `<div class="jc-act">${CASE_OF[st.work] ? `<button type="button" class="cbtn" data-case="${CASE_OF[st.work]}">View case study<svg viewBox="0 0 24 24">${ICONS.arrowR}</svg></button>` : `<a class="cbtn" href="${st.work}" target="_blank" rel="noopener">View work<svg viewBox="0 0 24 24">${ICONS.arrowR}</svg></a>`}</div>` : ''}</div>`;
  }
  function showCard(i) {
    if (lastCard === i) return; const first = lastCard < 0; lastCard = i;
    jcard.classList.toggle('in', i >= 0);
    if (i < 0) return;
    jcard.style.setProperty('--c', STOPS[i].c);
    if (jCar) { clearTimeout(showCard.t); jcIn.innerHTML = cardHTML(i); jcard.scrollTop = 0; jcard.classList.remove('open', 'swap'); return; }
    jcard.classList.add('swap'); clearTimeout(showCard.t);
    showCard.t = setTimeout(() => { jcIn.innerHTML = cardHTML(i); jcard.scrollTop = 0; jcard.classList.remove('swap'); }, first ? 0 : 260);
  }
  jcard.addEventListener('click', e => { const oc = e.target.closest('[data-case]'); if (oc) { openCaseAt(oc.dataset.case, oc); return; } const mo = e.target.closest('.jc-more'); if (mo) { const o = jcard.classList.toggle('open'); mo.setAttribute('aria-expanded', o); mo.textContent = o ? 'Show less' : 'Read more'; if (!o) jcard.scrollTop = 0; return; } const s = e.target.closest('[data-step]'); if (s) walkTo(+s.dataset.step); const p = e.target.closest('[data-photos]'); if (p) openLB(+p.dataset.photos, 0); const g = e.target.closest('[data-lb]'); if (g && lastCard >= 0) openLB(lastCard, +g.dataset.lb); });
  // map controls
  let uz = 1, pan = { x: 0, y: 0 }, dragMoved = false, drag = null, lastActive = -2;
  $('#mapIn').addEventListener('click', () => uz = clamp(uz * 1.3, .55, 2.4));
  $('#mapOut').addEventListener('click', () => uz = clamp(uz / 1.3, .55, 2.4));
  $('#mapRe').addEventListener('click', () => { uz = 1; pan.x = 0; pan.y = 0; });
  mapview.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.target.closest('.poi, .mk, .pol')) return; drag = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y }; dragMoved = false; mapview.classList.add('drag'); });
  addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) dragMoved = true; pan.x = drag.px + dx; pan.y = drag.py + dy; });
  addEventListener('pointerup', () => { if (drag) { drag = null; mapview.classList.remove('drag'); setTimeout(() => dragMoved = false, 0); } });
  mapview.addEventListener('click', e => { if (!e.target.closest('.poi')) pois.forEach(q => q.classList.remove('tipon')); });
  function layoutJourney() { jCar = vw <= 1100; journey.classList.toggle('jcm', jCar); $('.j-how').textContent = jCar ? 'Tap through them, or swipe the map.' : 'Scroll to walk the path.'; jTrack.style.height = jCar ? '' : DONE.j ? '100vh' : (N * 84 + 200) + 'vh'; jTop = top(jTrack); jRange = Math.max(1, jTrack.offsetHeight - vh); headB = jHead.offsetTop + jHead.offsetHeight; jFade.style.setProperty('--hb', headB + 'px'); }
  const PH = { hold: .012, zoom: .115, walk: .91 };
  function phase(p) {
    if (p < PH.hold) return { pos: -1, k: 0, out: 0 };
    if (p < PH.zoom) { const k = ss((p - PH.hold) / (PH.zoom - PH.hold)); return { pos: -1 + k, k, out: 0 }; }
    if (p < PH.walk) { const t = (p - PH.zoom) / (PH.walk - PH.zoom) * (N - 1), i = Math.min(N - 2, Math.floor(t)), f = t - i; return { pos: i + f - .55 * Math.sin(2 * Math.PI * f) / (2 * Math.PI), k: 1, out: 0 }; }
    return { pos: N - 1, k: 1, out: ss(clamp((p - PH.walk) / .07)) };
  }
  const lenAt = pos => { if (pos <= 0) return pos < -.999 ? 0 : stopL[0] * (1 + pos); const i = Math.min(N - 2, Math.floor(pos)), f = pos - i; return stopL[i] + (stopL[i + 1] - stopL[i]) * f; };
  const cam3 = { x: 0, y: 0, s: 0, ok: false };
  const cardW = () => mobile ? 0 : Math.min(26 * 16, vw - 32) + 44;
  function viewFor(cx, cy, s) { const L = cardW(), fx = mobile ? vw * .5 : L + (vw - L) * .36, fy = mobile ? vh * .33 : vh * .58; return { x: fx - cx * s, y: fy - cy * s, s }; }
  let headB = 240;
  function overview() { const t = headB + 10, b = mobile ? 70 : 90, s = Math.min((vw - 48) / MW, (vh - t - b) / MH) * (mobile ? 1.12 : 1); return { x: (vw - MW * s) / 2, y: t + (vh - t - b - MH * s) / 2, s }; }
  const tg = (el, c, on) => { on = !!on; if (el.classList.contains(c) !== on) el.classList.toggle(c, on); };   // touch the class list only when something changes
  // with the pointer over a stop's card, the wheel scrolls the card while it still has text to show; at its top or bottom the map takes over again
  { const jc = $('#jcard');
    jc.addEventListener('wheel', e => { const can = jc.scrollHeight > jc.clientHeight + 2 && (e.deltaY > 0 ? jc.scrollTop + jc.clientHeight < jc.scrollHeight - 1 : jc.scrollTop > 0);
      if (can) jc.setAttribute('data-lenis-prevent', ''); else jc.removeAttribute('data-lenis-prevent'); jc.style.overscrollBehavior = can ? 'contain' : 'auto'; }, { passive: true, capture: true }); }
  function frameJourney(dt, y) {
    if (jCar) { const ke = reduce ? 1 : 1 - Math.exp(-dt * (jdrag ? 22 : 4.6)); jpos += (jposT - jpos) * ke; if (Math.abs(jposT - jpos) < .0005) jpos = jposT; }
    const p = jCar ? (jpos <= -.999 ? 0 : .5) : clamp((y - jTop) / jRange), ph = jCar ? (jpos < 0 ? { pos: jpos, k: ss(jpos + 1), out: 0 } : { pos: jpos, k: 1, out: 0 }) : phase(p);
    const L = lenAt(Math.max(ph.pos, 0)), tip = carve.getPointAtLength(Math.max(0.01, L));
    const O = overview(), Z = (mobile ? .5 : jCar ? .52 : clamp(vw / 3000, .44, .6)) * uz;
    const dip = 0;
    const F = viewFor(tip.x, tip.y, Z * (1 - dip));
    const k = ph.out ? 1 - ph.out : ph.k;
    const hk = ss(clamp(k * 1.6));
    jHead.style.opacity = (1 - hk).toFixed(3); jHead.style.transform = `translate3d(0, ${(-hk * 40).toFixed(1)}px, 0)`; jFade.style.opacity = (1 - ss(k)).toFixed(3);
    tg(world3, 'far', k < .5); tg(journey, 'jfar', k < .5); tg(journey, 'jstart', ph.pos <= -.995 && !ph.out);
    const T = { x: O.x + (F.x - O.x) * k + pan.x, y: O.y + (F.y - O.y) * k + pan.y, s: O.s + (F.s - O.s) * k };
    if (!cam3.ok) Object.assign(cam3, T, { ok: true });
    const e = reduce ? 1 : 1 - Math.exp(-dt * 6);
    cam3.x += (T.x - cam3.x) * e; cam3.y += (T.y - cam3.y) * e; cam3.s += (T.s - cam3.s) * e;
    world3.style.transform = `translate3d(${cam3.x.toFixed(1)}px, ${cam3.y.toFixed(1)}px, 0) scale(${cam3.s.toFixed(4)})`;
    const inv = Math.round(clamp(1 / cam3.s, .55, 3) * 20) / 20; if (inv !== frameJourney.inv) { frameJourney.inv = inv; world3.style.setProperty('--inv', inv.toFixed(3)); }
    // phones: the route jumps straight to the next stop instead of repainting on every frame of the glide
    const carved = jCar && mobile ? (jposT < 0 ? 0 : lenAt(jposT)) : ph.pos < 0 ? stopL[0] * clamp(ph.pos + 1) : L;
    const q = mobile ? 14 : 4, off = (Math.round((pathLen - carved) / q) * q).toFixed(0);
    if (off !== frameJourney.off) { frameJourney.off = off; carve.style.strokeDashoffset = off; casing.style.strokeDashoffset = off; }
    const go = (1 - ph.k * .8 + ph.out * .8).toFixed(2); if (go !== frameJourney.go) { frameJourney.go = go; ghost.style.opacity = go; }
    const settled = ph.k > .95 && !ph.out && Math.abs(ph.pos - Math.round(ph.pos)) < .06;
    const active = ph.pos < -.35 || ph.out > .3 ? -1 : Math.round(ph.pos);
    if (active !== lastActive) { lastActive = active; pan.x = 0; pan.y = 0; pois.forEach(q => q.classList.remove('tipon')); }
    lms.forEach((g, i) => { const reached = ph.pos >= i - .08 && ph.k > .5 && ph.out < .3; tg(g, 'seen', reached); tg(g, 'all', ph.k < .5 || ph.out > .3);
      tg(g, 'act', i === Math.round(ph.pos) && ph.k > .9 && ph.out < .3);
      if (reached && !found[i]) { found[i] = true; rips[i].classList.remove('go'); void rips[i].getBBox(); rips[i].classList.add('go'); } if (!reached && ph.pos < i - .5) found[i] = false; });
    jmarks.forEach((m, i) => { const seen = ph.k < .5 || ph.out > .3 || ph.pos >= i - .08; tg(m, 'seen', seen); tg(m, 'on', i === active); tg(m, 'dim', ph.k > .5 && !ph.out && ph.pos < i - .08); });
    pois.forEach(q => { tg(q, 'seen', ph.pos >= +q.dataset.stop - .08 && ph.k > .9 && !ph.out); tg(q, 'here', +q.dataset.stop === active); });
    tg(world3, 'focus', active >= 0);
    if (active >= 0) { const a = STOPS[active].at, e2 = reduce ? 1 : clamp(dt * 3.5); spotC.x += (a[0] + 190 - spotC.x) * e2; spotC.y += (a[1] - 120 - spotC.y) * e2; }
    if (active >= 0) { const sx = (cam3.x + spotC.x * cam3.s).toFixed(0), sy = (cam3.y + spotC.y * cam3.s).toFixed(0), sr = (900 * cam3.s).toFixed(0), key = sx + ',' + sy + ',' + sr; if (key !== frameJourney.sp) { frameJourney.sp = key; spot.style.setProperty('--sx', sx + 'px'); spot.style.setProperty('--sy', sy + 'px'); spot.style.setProperty('--sr', sr + 'px'); } }
    tg(spot, 'on', active >= 0 && ph.k > .9);
    showPols(-1);
    meTip.style.opacity = ph.pos > -.5 && ph.out < .5 ? 1 : 0;
    { const mt = `translate3d(${tip.x.toFixed(1)}px, ${tip.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(var(--inv, 1))`; if (mt !== frameJourney.mt) { frameJourney.mt = mt; meTip.style.transform = mt; } }
    const ahead = carve.getPointAtLength(Math.min(pathLen, L + 40)), want = ph.pos < 0 || ph.out ? 0 : Math.atan2(ahead.x - tip.x, -(ahead.y - tip.y)) * 180 / Math.PI;
    let dh = ((want - heading + 540) % 360) - 180; heading += dh * (reduce ? 1 : clamp(dt * 4));
    needle.style.transform = `rotate(${heading.toFixed(1)}deg)`; meTip.style.setProperty('--hd', heading.toFixed(1) + 'deg');
    tg(compass, 'in', p > .005 && p < .999);
    tlBtns.forEach((b, i) => { tg(b, 'on', i === active); tg(b, 'done', ph.pos >= i - .08 && ph.k > .5); });
    { const yt = active >= 0 ? `${STOPS[active].when} · ${STOPS[active].place}` : '2021 → now'; if (yt !== frameJourney.yt) { frameJourney.yt = yt; jtlYr.textContent = yt; } }   // a text write every frame would re-layout the whole page every frame
    showCard(active);
    if (jCar) { const f = ph.pos < 0 ? 0 : ph.pos - Math.round(ph.pos), dx = (-f * 150).toFixed(1), da = Math.max(0, 1 - Math.abs(f) * 2.1).toFixed(3);
      if (dx !== frameJourney.dx || da !== frameJourney.da) { frameJourney.dx = dx; frameJourney.da = da; jcIn.style.transform = `translate3d(${dx}px, 0, 0)`; jcIn.style.opacity = da; } }
    tg(journey, 'over', !jCar && ph.out > .6);
  }
  const stopP = i => i < 0 ? 0 : PH.zoom + Math.min(N - 1.001, i + .1) / (N - 1) * (PH.walk - PH.zoom);
  function carTo(i) {
    if (jIdx < 0 && i >= 0 && Math.abs(Y() - jTop) > 20) goTo(jTop, 1);
    jIdx = clamp(i, -1, N - 1); jposT = jIdx;
    $('#jcPrev').disabled = jIdx < 0; $('#jcCount').textContent = jIdx < 0 ? '' : `${jIdx + 1} / ${N}`;
    $('#jcNext').innerHTML = jIdx < 0 ? 'Start the journey <span aria-hidden="true">→</span>' : jIdx === N - 1 ? 'See my work <span aria-hidden="true">↓</span>' : 'Next stop <span aria-hidden="true">→</span>';
    journey.classList.toggle('started', jIdx >= 0);
  }
  $('#jtlView').addEventListener('click', () => { if (jCar) { carTo(0); goTo(jTop); } else walkTo(0); });
  $('#jcPrev').addEventListener('click', () => carTo(jIdx - 1));
  $('#jcNext').addEventListener('click', () => { if (jIdx === N - 1) goTo(top($('#work'))); else carTo(jIdx + 1); });
  // swipe between stops: the map and card follow the finger, then glide to the next stop or spring back
  let sw = null, swEat = false;
  const jPinEl = $('#jPin');
  jPinEl.addEventListener('pointerdown', e => { if (!jCar || e.pointerType === 'mouse' || e.target.closest('.jcar, .mapctl, a, .jtl')) return; sw = { x: e.clientX, y: e.clientY, t: performance.now(), ax: null, base: jIdx, vx: 0, lx: e.clientX, lt: performance.now() }; });
  jPinEl.addEventListener('pointermove', e => { if (!sw) return; const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
    if (!sw.ax) { if (Math.hypot(dx, dy) < 8) return; sw.ax = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y'; if (sw.ax === 'x') { jdrag = true; try { jPinEl.setPointerCapture(e.pointerId); } catch (_) {} } }
    if (sw.ax !== 'x') return;
    const now = performance.now(); sw.vx = sw.vx * .6 + ((e.clientX - sw.lx) / Math.max(1, now - sw.lt)) * .4; sw.lx = e.clientX; sw.lt = now;
    let t = sw.base - dx / Math.min(vw * .75, 520); const lo = Math.max(-1, sw.base - 1), hi = Math.min(N - 1, sw.base + 1);
    if (t < lo) t = lo - (lo - t) * .25; if (t > hi) t = hi + (t - hi) * .25; jposT = t; });
  const swEnd = e => { if (!sw) return; const s0 = sw; sw = null; if (s0.ax !== 'x') return; jdrag = false; swEat = true; setTimeout(() => swEat = false, 50);
    const dx = e.clientX - s0.x, far = Math.abs(dx) > Math.min(vw * .16, 90), fast = Math.abs(s0.vx) > .35;
    const go = (far || fast) ? (dx < 0 ? 1 : -1) : 0, to = clamp(s0.base + go, -1, N - 1);
    if (to === -1 && s0.base === 0) carTo(0); else carTo(to); };
  jPinEl.addEventListener('pointerup', swEnd); jPinEl.addEventListener('pointercancel', swEnd);
  jPinEl.addEventListener('click', e => { if (swEat) { e.stopPropagation(); e.preventDefault(); } }, true);
  function reopenJourney() {
    if (!DONE.j) return; DONE.j = 0; delete HW.j;
    const y = Y(); layout(); if (Y() !== y) { lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); }
  }
  function walkTo(i) {
    reopenJourney();
    if (jCar) { carTo(i); if (Math.abs(Y() - jTop) > vh * .5) goTo(jTop); return; }
    i = clamp(i, 0, N - 1);
    const t = Math.min(N - 1.001, i + .1), p = PH.zoom + t / (N - 1) * (PH.walk - PH.zoom);
    goTo(jTop + (i === 0 ? PH.zoom + .01 : p) * jRange, 2.2);
  }

  /* =========================================================
     4 · WORK (the box)
     ========================================================= */
  const box3 = $('#box3'), boxFit = $('#boxFit'), boxStage = $('#boxStage'), boxTrack = $('#boxTrack'), boxCap = $('#boxCap'), csEl = $('#cs');
  const BW = 660, BD = 260, BH = 96, CW = 224, CH = 304, VIEW_Z = 30, VIEW_X = 57;
  const face = (cls, w, h, x, y, z, rot, html = '') => { const el = document.createElement('div'); el.className = 'f ' + cls; el.style.width = w + 'px'; el.style.height = h + 'px';
    el.style.left = (x - w / 2) + 'px'; el.style.top = (y - h) + 'px'; el.style.transform = `translate3d(0,0,${z}px) ${rot}`; el.innerHTML = html; box3.appendChild(el); return el; };
  face('wall-i', BW, BH, BW / 2, 0, 0, 'rotateX(-90deg)');
  face('wall-i', BD, BH, 0, BD / 2, 0, 'rotateZ(90deg) rotateX(-90deg)');
  const lid = face('box-lid', BW, BD, BW / 2, 0, BH, 'rotateX(-180deg)');
  const SUNK = -(CH - BH + 40);
  // the back of a card, shown on hover: the numbers it moved, or for unshipped work what changed and the targets
  const wkBack = w => { const res = (w.res || []).slice(0, 2);
    if (!res.length && !w.wins) return '';
    const body = res.length ? `<ul class="wb-n">${res.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ul>`
      : `<ul class="wb-l">${w.wins.map(t => `<li><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>${t}</li>`).join('')}</ul><div class="wb-g">${w.goals.map(([b, t]) => `<span><b>${b}</b>${t}</span>`).join('')}</div><small class="wb-t">Targets, launching soon</small>`;
    return `<div class="wk-bk" aria-hidden="true"><p class="wb-k">${res.length ? 'The numbers' : 'What changed'}</p>${body}<span class="wb-go">Open case study →</span></div>`; };
  const wks = WORK.map((w, i) => {
    const x = 108 + i * ((BW - 216) / (WORK.length - 1));
    const el = document.createElement('button'); el.className = 'wk' + (w.cls ? ' ' + w.cls : ''); el.type = 'button';
    el.style.setProperty('--bg', w.bg); el.style.setProperty('--glow', w.glow); el.style.setProperty('--c', w.c);
    el.style.left = (x - CW / 2) + 'px'; el.style.top = (BD / 2 - CH) + 'px';
    el.setAttribute('aria-label', `${w.name}, open case study`);
    const [kind, main, sub] = w.face;
    el.classList.add('wk-trophy');
    el.innerHTML = `<div class="bd-trophy">
      <div class="bd-orb"><span class="bd-num">${String(i + 1).padStart(2, '0')}</span>
        <svg class="bd-seams" viewBox="0 0 100 100" aria-hidden="true">
          <polygon points="50,33 65,44 59,62 41,62 35,44" fill="rgba(110,62,4,.28)" stroke="rgba(255,244,190,.65)" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M50 33V12M65 44l20-8M59 62l13 18M41 62L28 80M35 44L15 36" stroke="rgba(255,244,190,.55)" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M22 22c10-8 24-12 38-10" stroke="rgba(255,255,255,.55)" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="bd-neck" aria-hidden="true"></div>
      <div class="bd-base">
        <div class="bd-plaque">
          <span class="bd-co">${w.co.split(' · ')[0]}</span>
          <b class="bd-title">${w.name}</b>
          <em class="bd-stat">${main} · ${sub}</em>
        </div>
      </div>
    </div>${wkBack(w)}`;
    box3.appendChild(el);
    return { el, w, i, x, z: SUNK };
  });
  face('wall-o', BD, BH, BW, BD / 2, 0, 'rotateZ(-90deg) rotateX(-90deg)');
  face('wall-o', BW, BH, BW / 2, BD, 0, 'rotateX(-90deg)', '<span class="brand">Trophy Cabinet</span>');
  const stand = z => `translate3d(0px, 0px, ${z}px) rotateZ(-90deg) rotateX(-90deg) rotateY(0deg)`;
  const faced = k => `translate3d(${(BW / 2 - k.x).toFixed(1)}px, ${BD * .95}px, 210px) rotateZ(${-VIEW_Z}deg) rotateX(${-VIEW_X}deg) rotateY(0deg)`;
  // a card sunk into the box is clipped at the box floor, so nothing ever pokes out underneath
  const rim = (k, z) => { k.el.style.clipPath = z < 0 ? `inset(${z <= SUNK ? 0 : -90}px -90px ${-z}px -90px)` : (k.el.style.clipPath ? 'inset(-90px -90px 0px -90px)' : ''); };
  wks.forEach(k => { k.el.style.transform = stand(k.z); rim(k, k.z); });
  let boxOpen = false, picked = null, hoverK = null, boxS = 1;
  const boxInfo = document.createElement('div'); boxInfo.className = 'box-info'; boxStage.appendChild(boxInfo);
  boxInfo.innerHTML = `<ol class="bi-list">${WORK.map((w, i) => `<li><button type="button" data-k="${i}" style="--c:${w.c}"><b>${String(i + 1).padStart(2, '0')}</b><em>${w.name}</em><span>${w.co}</span></button></li>`).join('')}</ol>`;
  { const sh = $('#work .sec-head'); sh.classList.add('bi-head'); boxInfo.prepend(sh); }
  boxInfo.addEventListener('pointerover', e => { const b = e.target.closest('[data-k]'); if (!b || picked || !boxOpen) return; const k = wks[+b.dataset.k]; if (hoverK !== k) { hoverK && hoverK.leave(); k.enter(); } });
  boxInfo.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) pick(wks[+b.dataset.k]); });
  function setCap(k) {
    boxInfo.style.setProperty('--c', k ? k.w.c : 'var(--coral)');
    $$('[data-k]', boxInfo).forEach(b => b.classList.toggle('on', k && +b.dataset.k === k.i));
  }

  function openBox() {
    if (boxOpen) return; boxOpen = true; boxStage.classList.add('opened');
    lid.style.transform = `translate3d(0,0,${BH}px) rotateX(-72deg)`;
    wks.forEach((k, i) => setTimeout(() => { if (picked !== k) { k.z = 0; k.el.style.transition = 'transform 1.2s cubic-bezier(.2, .9, .25, 1), clip-path 1.2s cubic-bezier(.2, .9, .25, 1), box-shadow .5s, filter .5s'; k.el.style.transform = stand(0); rim(k, 0); setTimeout(() => { if (k.z === 0) k.el.style.clipPath = ''; }, 1300); } }, 800 + i * 130));
  }

  /* ---------- Three.js 3D Ballon d'Or Trophy Rack (using real ballondor.glb + studio.hdr) ---------- */
  (async () => {
    let T = window.THREE, GLTFLoader = null, RGBELoader = null;
    try {
      const [mThree, mGltf, mRgbe] = await Promise.all([
        import('https://esm.sh/three@0.160.0'),
        import('https://esm.sh/three@0.160.0/examples/jsm/loaders/GLTFLoader.js'),
        import('https://esm.sh/three@0.160.0/examples/jsm/loaders/RGBELoader.js')
      ]);
      T = mThree; GLTFLoader = mGltf.GLTFLoader; RGBELoader = mRgbe.RGBELoader;
    } catch (_) {}
    if (!T) return;

    boxStage.classList.add('rack3d');
    const cv = document.createElement('canvas'); cv.className = 'trophy-rack-cv';
    boxStage.insertBefore(cv, boxInfo);
    const tip = document.createElement('div'); tip.className = 'trophy-tip'; tip.setAttribute('aria-hidden', 'true');
    boxStage.appendChild(tip);

    let renderer;
    try {
      renderer = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch (_) { boxStage.classList.remove('rack3d'); cv.remove(); tip.remove(); return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;

    const scene3 = new T.Scene();
    const cam3 = new T.PerspectiveCamera(34, 1, 0.1, 60);
    cam3.position.set(0, 1.5, 8.8);
    cam3.lookAt(0, 0.42, 0);

    // Exact studio lighting from ousmaneballondor.fr for authentic champagne-gold reflections
    scene3.add(new T.AmbientLight(0xFFFFFF, 2.5));
    const keyL = new T.DirectionalLight(0xFFFFFF, 1.5); keyL.position.set(5, 5, 5); scene3.add(keyL);
    const rimL = new T.DirectionalLight(0xFFFFFF, 1.5); rimL.position.set(-5, 5, -5); scene3.add(rimL);
    const botL = new T.DirectionalLight(0xFFFFFF, 1.0); botL.position.set(0, -5, 0); scene3.add(botL);

    // Load studio HDRI environment map with EquirectangularReflectionMapping (exact ousmaneballondor.fr setup)
    let hdrTex = null;
    if (RGBELoader) {
      try {
        new RGBELoader().load('/v2/models/studio.hdr', tex => {
          tex.mapping = T.EquirectangularReflectionMapping;
          hdrTex = tex;
          scene3.environment = tex;
          trophies.forEach(t => t.ballGrp.traverse(o => {
            if (o.isMesh && o.material) { o.material.envMap = tex; o.material.envMapIntensity = 1; o.material.needsUpdate = true; }
          }));
        });
      } catch (_) {}
    }

    // Trophy Rack / Display Cabinet group (lowered slightly so top canopy clears the section subtitle)
    const rack = new T.Group();
    rack.position.y = -0.22;
    scene3.add(rack);

    const woodMat = new T.MeshStandardMaterial({ color: 0x1A1822, metalness: 0.25, roughness: 0.42 });
    const brassMat = new T.MeshStandardMaterial({ color: 0xE6B94E, metalness: 0.88, roughness: 0.24 });
    const ledMat = new T.MeshBasicMaterial({ color: 0xFFE39A });
    const backMat = new T.MeshStandardMaterial({ color: 0x11131B, metalness: 0.3, roughness: 0.55 });

    const shelfW = 7.4, shelfD = 1.85;
    const shelf = new T.Mesh(new T.BoxGeometry(shelfW, 0.22, shelfD), woodMat);
    shelf.position.set(0, -0.58, 0); rack.add(shelf);
    const trim = new T.Mesh(new T.BoxGeometry(shelfW + 0.04, 0.055, 0.06), brassMat);
    trim.position.set(0, -0.53, shelfD / 2 + 0.01); rack.add(trim);
    const backWall = new T.Mesh(new T.BoxGeometry(shelfW, 2.65, 0.14), backMat);
    backWall.position.set(0, 0.64, -shelfD / 2 + 0.05); rack.add(backWall);
    const topCanopy = new T.Mesh(new T.BoxGeometry(shelfW, 0.16, shelfD * 0.72), woodMat);
    topCanopy.position.set(0, 1.95, -shelfD * 0.14); rack.add(topCanopy);
    const ledStrip = new T.Mesh(new T.BoxGeometry(shelfW - 0.5, 0.035, 0.05), ledMat);
    ledStrip.position.set(0, 1.85, 0.15); rack.add(ledStrip);
    [-shelfW / 2 + 0.1, shelfW / 2 - 0.1].forEach(px => {
      const pil = new T.Mesh(new T.BoxGeometry(0.18, 2.65, shelfD * 0.72), woodMat);
      pil.position.set(px, 0.64, -shelfD * 0.14); rack.add(pil);
    });

    const goldMat = new T.MeshStandardMaterial({ color: 0xF5C443, metalness: 0.94, roughness: 0.17 });
    const goldDarkMat = new T.MeshStandardMaterial({ color: 0xB87B14, metalness: 0.9, roughness: 0.28 });
    const seamMat = new T.LineBasicMaterial({ color: 0x7A4A03, transparent: true, opacity: 0.6 });
    const baseMat = new T.MeshStandardMaterial({ color: 0x161923, metalness: 0.45, roughness: 0.22 });

    const trophies = WORK.map((w, i) => {
      const grp = new T.Group();
      const xPos = (i - (WORK.length - 1) / 2) * Math.min(1.6, 5.6 / Math.max(1, WORK.length - 1));
      grp.position.set(xPos, -0.47, 0.12);

      // Pedestal + engraved gold nameplate (CanvasTexture)
      const plinth = new T.Mesh(new T.BoxGeometry(1.06, 0.28, 0.84), baseMat);
      plinth.position.y = 0.14; grp.add(plinth);
      const plinthTop = new T.Mesh(new T.BoxGeometry(0.84, 0.06, 0.68), goldDarkMat);
      plinthTop.position.y = 0.31; grp.add(plinthTop);

      const pCv = document.createElement('canvas'); pCv.width = 512; pCv.height = 144;
      const px = pCv.getContext('2d');
      const pg = px.createLinearGradient(0, 0, 512, 144);
      pg.addColorStop(0, '#E8C97A'); pg.addColorStop(0.5, '#F5DF9D'); pg.addColorStop(1, '#C59B42');
      px.fillStyle = pg; px.fillRect(0, 0, 512, 144);
      px.strokeStyle = 'rgba(72, 48, 8, 0.55)'; px.lineWidth = 6; px.strokeRect(8, 8, 496, 128);
      px.fillStyle = '#2B1D04'; px.textAlign = 'center';
      px.font = '700 22px "Bricolage Grotesque", sans-serif';
      px.fillText(`${String(i + 1).padStart(2, '0')} · ${w.co.split(' · ')[0].toUpperCase()}`, 256, 46);
      px.font = '800 38px "Bricolage Grotesque", sans-serif';
      px.fillText(w.name, 256, 94);
      px.font = '600 18px "Geist", sans-serif';
      px.fillStyle = 'rgba(43, 29, 4, 0.78)';
      px.fillText(w.face[1] + ' · ' + w.face[2], 256, 124);
      const pTex = new T.CanvasTexture(pCv); pTex.colorSpace = T.SRGBColorSpace; pTex.anisotropy = 8;
      const plaqueMat = new T.MeshStandardMaterial({ map: pTex, metalness: 0.35, roughness: 0.38 });
      const plaque = new T.Mesh(new T.BoxGeometry(0.92, 0.22, 0.03), plaqueMat);
      plaque.position.set(0, 0.14, 0.425); grp.add(plaque);

      // Model holder (starts with instant fallback sphere, replaced by real ballondor.glb on load)
      const ballGrp = new T.Group();
      ballGrp.position.y = 0.34;
      const stem = new T.Mesh(new T.CylinderGeometry(0.12, 0.24, 0.38, 24), goldDarkMat);
      stem.position.y = 0.18;
      const ballGeo = new T.IcosahedronGeometry(0.46, 1);
      const ballMesh = new T.Mesh(ballGeo, goldMat);
      ballMesh.position.y = 0.84;
      const seamMesh = new T.LineSegments(new T.EdgesGeometry(ballGeo), seamMat);
      seamMesh.position.y = 0.84;
      ballGrp.add(stem, ballMesh, seamMesh);
      grp.add(ballGrp);

      const hit = new T.Mesh(new T.BoxGeometry(1.15, 2.0, 1.1), new T.MeshBasicMaterial({ visible: false }));
      hit.position.y = 0.95; hit.userData.idx = i; grp.add(hit);

      rack.add(grp);
      return { grp, ballGrp, hit, w, i, xPos, lift: 0, rot: i * 0.6 };
    });

    // Load real Ballon d'Or GLB model and swap into every trophy slot
    if (GLTFLoader) {
      new GLTFLoader().load('/v2/models/ballondor.glb', gltf => {
        const proto = gltf.scene;
        const box = new T.Box3().setFromObject(proto);
        const size = box.getSize(new T.Vector3());
        const center = box.getCenter(new T.Vector3());
        const scale = 1.48 / Math.max(size.x, size.y, size.z, 0.001);
        trophies.forEach(t => {
          const clone = proto.clone(true);
          clone.scale.setScalar(scale);
          clone.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
          if (hdrTex) clone.traverse(o => {
            if (o.isMesh && o.material) { o.material.envMap = hdrTex; o.material.envMapIntensity = 1; o.material.needsUpdate = true; }
          });
          t.ballGrp.clear();
          t.ballGrp.add(clone);
        });
      });
    }

    const ray = new T.Raycaster();
    const ptr3 = new T.Vector2(99, 99);
    let hoverIdx = -1, rackRotX = 0, rackRotY = 0;

    function sizeRack() {
      const r = boxStage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      renderer.setSize(r.width, r.height, false);
      cam3.aspect = r.width / r.height;
      // Frame the rack cleanly between the top heading and bottom project list
      cam3.position.z = r.width < 860 ? 11.4 : 8.2;
      cam3.updateProjectionMatrix();
    }
    addEventListener('resize', sizeRack);
    sizeRack();

    function setHover(idx) {
      if (hoverIdx === idx) return;
      hoverIdx = idx;
      cv.style.cursor = idx >= 0 ? 'pointer' : '';
      setCap(idx >= 0 ? wks[idx] : null);
      if (idx >= 0) {
        const w = WORK[idx], [, main, sub] = w.face;
        tip.innerHTML = `<span class="tt-co">${w.co}</span><b class="tt-nm">${w.name}</b><span class="tt-st">${main} · ${sub}</span><span class="tt-go">Click trophy to open →</span>`;
        const v = trophies[idx].grp.position.clone(); v.y += 1.75; v.applyMatrix4(rack.matrixWorld); v.project(cam3);
        const r = boxStage.getBoundingClientRect();
        tip.style.left = ((v.x * .5 + .5) * r.width).toFixed(1) + 'px';
        tip.style.top = ((-v.y * .5 + .5) * r.height).toFixed(1) + 'px';
        tip.classList.add('on');
      } else tip.classList.remove('on');
    }

    cv.addEventListener('pointermove', e => {
      const r = cv.getBoundingClientRect();
      ptr3.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      ptr3.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      ray.setFromCamera(ptr3, cam3);
      const hits = ray.intersectObjects(trophies.map(t => t.hit));
      setHover(hits.length ? hits[0].object.userData.idx : -1);
    });
    cv.addEventListener('pointerleave', () => { ptr3.set(99, 99); setHover(-1); });
    cv.addEventListener('click', () => {
      if (hoverIdx >= 0) { boxOpen = true; pick(wks[hoverIdx]); }
    });
    // Sync bottom project list hover with 3D trophies
    boxInfo.addEventListener('pointerover', e => {
      const b = e.target.closest('[data-k]');
      if (b) { boxOpen = true; setHover(+b.dataset.k); }
    });
    boxInfo.addEventListener('pointerleave', () => setHover(-1));

    let lastT = performance.now();
    function tickRack(now) {
      requestAnimationFrame(tickRack);
      const r = boxStage.getBoundingClientRect();
      if (r.bottom < -100 || r.top > innerHeight + 100) return;
      const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;

      // Gentle 3D tilt following cursor
      const tx = ptr3.x > 10 ? 0 : ptr3.x * 0.14;
      const ty = ptr3.y > 10 ? 0.04 : 0.04 - ptr3.y * 0.07;
      rackRotY += (tx - rackRotY) * Math.min(1, dt * 5);
      rackRotX += (ty - rackRotX) * Math.min(1, dt * 5);
      rack.rotation.set(rackRotX, rackRotY, 0);

      trophies.forEach((t, i) => {
        const isH = i === hoverIdx;
        const targetLift = isH ? 0.28 : 0;
        t.lift += (targetLift - t.lift) * Math.min(1, dt * 9);
        t.grp.position.y = -0.47 + t.lift;
        t.rot += dt * (isH ? 1.8 : 0.45);
        t.ballGrp.rotation.y = t.rot;
      });
      renderer.render(scene3, cam3);
    }
    requestAnimationFrame(tickRack);
  })();
  wks.forEach(k => {
    const enter = () => { if (picked || !boxOpen) return; hoverK = k; k.el.classList.add('hover'); k.el.style.transform = stand(70); rim(k, 70); setCap(k); };
    const leave = () => { if (picked) return; k.el.classList.remove('hover'); k.el.style.transform = stand(k.z); rim(k, k.z); if (hoverK === k) { hoverK = null; setCap(null); } };
    k.enter = enter; k.leave = leave;
    k.el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && hoverK !== k) { hoverK && hoverK.leave(); enter(); } });
    k.el.addEventListener('focus', enter); k.el.addEventListener('blur', leave);
    k.el.addEventListener('click', () => pick(k));
  });
  // hover stays on a card until the pointer reaches another card or leaves the box, so a lifted card never flickers
  boxStage.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || !hoverK || picked) return; if (!e.target.closest('#box3, .box-info')) hoverK.leave(); });
  boxStage.addEventListener('pointerleave', () => { if (hoverK && !picked) hoverK.leave(); });
  // the box is measured once (lid open, cards lifted), then centred and scaled into the gap between the heading and the project list
  let boxExt = null, boxSW = 0, boxCur = 0, boxPos = '';
  function boxMeasure() {
    const parts = [...box3.children].filter(e => !e.classList.contains('box-shadow')), saved = parts.map(e => [e.style.transition, e.style.transform]);
    const fitT = boxFit.style.transform, b3T = box3.style.transform; boxFit.style.transform = 'none'; box3.style.transform = '';
    parts.forEach(e => { e.style.transition = 'none'; if (e === lid) e.style.transform = `translate3d(0,0,${BH}px) rotateX(-72deg)`; else if (e.classList.contains('wk')) e.style.transform = stand(70); });
    const o = boxFit.getBoundingClientRect(); let l = 1e9, t = 1e9, r = -1e9, b = -1e9;
    parts.forEach(e => { const q = e.getBoundingClientRect(); l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); });
    parts.forEach((e, i) => { e.style.transform = saved[i][1]; });
    void box3.offsetWidth; parts.forEach((e, i) => { e.style.transition = saved[i][0]; });
    boxFit.style.transform = fitT; box3.style.transform = b3T;
    boxExt = { l: l - o.left, t: t - o.top, w: r - l, h: b - t };
  }
  function boxZone() {
    const st = boxStage.getBoundingClientRect(), vis = el => el && el.offsetParent !== null && getComputedStyle(el).display !== 'none';
    const hd = $('.bi-head', boxInfo); let top = (hd ? hd.getBoundingClientRect().bottom - st.top : 0) + (mobile ? 18 : 28);
    const list = $('.bi-list', boxInfo), bot = (vis(list) ? list.getBoundingClientRect().top : st.bottom) - st.top - (mobile ? 10 : 18);
    return { x: 16, y: top, w: st.width - 32, h: Math.max(120, bot - top) };
  }
  // the box spins into view with the scroll, then follows the pointer a little; it settles square whenever a card is picked
  const bRot = { x: VIEW_X, z: VIEW_Z, ok: false }, bPtr = { x: 0, y: 0, tx: 0, ty: 0 };
  boxStage.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; bPtr.tx = e.clientX / vw * 2 - 1; bPtr.ty = e.clientY / vh * 2 - 1; }, { passive: true });
  boxStage.addEventListener('pointerleave', () => { bPtr.tx = 0; bPtr.ty = 0; });
  function boxSpin(dt, q) {
    const settle = picked || reduce, e = 1;
    const pe = 1 - Math.exp(-dt * 3); bPtr.x += (bPtr.tx - bPtr.x) * pe; bPtr.y += (bPtr.ty - bPtr.y) * pe;
    const tilt = settle || !boxOpen ? 0 : 1;
    const tx = VIEW_X - bPtr.y * 2.5 * tilt, tz = VIEW_Z + bPtr.x * 4.5 * tilt;
    const k = !bRot.ok || !dt || reduce ? 1 : 1 - Math.exp(-dt * (picked ? 12 : 6)); bRot.ok = true;
    bRot.x += (tx - bRot.x) * k; bRot.z += (tz - bRot.z) * k;
    const t = `rotateX(${bRot.x.toFixed(2)}deg) rotateZ(${bRot.z.toFixed(2)}deg)`; if (t !== boxSpin.t) { boxSpin.t = t; box3.style.transform = t; }
  }
  function boxScale(dt) { { const r0 = boxTrack.getBoundingClientRect(); boxSpin(dt || 0, clamp((vh - r0.top) / r0.height)); } if (picked) return boxS; if (!boxExt) boxMeasure();
    const z = boxZone(), fit = Math.min(z.w / boxExt.w, z.h / boxExt.h, mobile ? 1.1 : 1.15);
    const r = boxTrack.getBoundingClientRect(), q = clamp((vh - r.top) / (r.height)), want = mobile ? fit : fit * (.5 + .5 * ss(clamp(q / .42)));
    boxCur = !boxCur || !dt || reduce ? want : boxCur + (want - boxCur) * (1 - Math.exp(-dt * 7));
    const x = z.x + z.w / 2 - boxCur * (boxExt.l + boxExt.w / 2), y = z.y + z.h / 2 - boxCur * (boxExt.t + boxExt.h / 2), pos = x.toFixed(1) + ',' + y.toFixed(1);
    if (pos !== boxPos) { boxPos = pos; boxFit.style.left = x.toFixed(1) + 'px'; boxFit.style.top = y.toFixed(1) + 'px'; }
    if (Math.abs(boxCur - boxSW) > .0004) { boxSW = boxCur; boxS = boxCur; boxFit.style.transform = `scale(${boxCur.toFixed(4)})`; } return boxS; }
  const pickEase = 'cubic-bezier(.55, 0, .15, 1)';
  function pick(k) {
    if (picked || !boxOpen) return;
    picked = k; k.el.classList.remove('hover');
    const from = k.el.style.transform, to = faced(k);
    k.el.style.transition = 'none';
    const a = k.el.animate([{ transform: from }, { transform: stand(CH + 60), offset: .38 }, { transform: to }], { duration: reduce ? 1 : 1500, easing: pickEase, fill: 'forwards' });
    a.onfinish = () => { k.el.style.transform = to; a.cancel(); setTimeout(() => expand(k), 160); };
  }
  // your opinion: which part could be better, and how you'd have solved it — it reaches me directly
  const fbHTML = (id, secs) => `<section class="fb" data-fb="${id}" data-rv><div class="fb-in">
    <div class="fb-intro"><p class="fb-k">Your opinion</p><h3>How would you have solved it?</h3><p class="fb-s">Tell me which part could be better, or how you’d have approached the problem. It lands straight in my inbox.</p>
      <div class="fb-me"><img src="/images/mannyyy_04_jersey.webp" alt=""><span><b>Manthan Sawant</b><small>I read every one myself</small></span></div></div>
    <form class="fb-f" novalidate>
      <fieldset><legend class="fb-lg">Which part could be better?</legend><div class="fb-chips">${secs.map(t => `<button type="button" class="fb-c" aria-pressed="false">${t}</button>`).join('')}</div></fieldset>
      <label class="fb-fl"><span>Your take</span><textarea name="t" maxlength="800" rows="4" placeholder="I would have…"></textarea></label>
      <div class="fb-row"><label class="fb-fl"><span>Name <i>*</i></span><input name="n" maxlength="60" placeholder="Your name" autocomplete="name" required></label><label class="fb-fl"><span>Email <i>*</i></span><input name="e" type="email" maxlength="120" placeholder="you@email.com" autocomplete="email" required></label></div>
      <div class="fb-end"><p class="fb-err" role="alert"></p><button type="submit" class="fb-go">Send it to Manthan <span aria-hidden="true">→</span></button></div>
    </form>
    <div class="fb-done" hidden><span>✓</span><b>Thanks for putting this out there!</b><p>I’ve received it and will reach out to you.</p></div></div></section>`;
  csEl.addEventListener('input', e => { if (e.target.closest('.fb')) e.target.classList.remove('bad'); });
  csEl.addEventListener('click', e => { const c = e.target.closest('.fb-c'); if (c) { const on = c.getAttribute('aria-pressed') !== 'true'; c.setAttribute('aria-pressed', on); c.classList.toggle('on', on); } });
  csEl.addEventListener('submit', async e => {
    const f = e.target.closest('.fb-f'); if (!f) return; e.preventDefault();
    const sec = f.closest('.fb'), err = $('.fb-err', f), go = $('.fb-go', f);
    const text = f.t.value.trim(), parts = $$('.fb-c.on', f).map(b => b.textContent), name = f.n.value.trim(), email = f.e.value.trim();
    $$('.bad', f).forEach(x => x.classList.remove('bad'));
    const miss = [];
    if (!text && !parts.length) miss.push([f.t, 'Pick a part or write a line first.']);
    if (!name) miss.push([f.n, 'Add your name.']);
    if (!email) miss.push([f.e, 'Add your email, so I can reply.']); else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) miss.push([f.e, 'That email doesn’t look right.']);
    if (miss.length) { miss.forEach(([el]) => el.classList.add('bad')); err.textContent = miss[0][1]; miss[0][0].focus(); return; }
    err.textContent = ''; go.disabled = true; go.firstChild.textContent = 'Sending… ';
    const body = { cs: sec.dataset.fb, parts, text: text.slice(0, 800), name: name.slice(0, 60), email: email.slice(0, 120), at: Date.now() };
    let ok = false;
    if (noteDb && noteUid && noteCanWrite) { try { await noteDb.collection('feedback/' + noteUid + '/items').add(body); ok = true; } catch (_) {} }
    if (!ok) { location.href = `mailto:manthansawant2007@gmail.com?subject=${encodeURIComponent('Feedback on ' + sec.dataset.fb + ' case study')}&body=${encodeURIComponent((parts.length ? 'Could be better: ' + parts.join(', ') + '\n\n' : '') + text + (name ? '\n\n— ' + name : ''))}`; }
    f.hidden = true; const dn = $('.fb-done', sec); $('b', dn).textContent = `Thanks, ${name.split(' ')[0]}!`; dn.hidden = false;
  });
  // ---------- coming soon: the case study is still being written ----------
  const SOON = {};
  const SN_SECS = ['The problem', 'Research', 'Ideas', 'Design', 'Results'];
  function soonHTML(w) {
    const o = SOON[w.id] || {}, nm = o.name || w.name;
    return `<div class="cs-bar sn-bar"><button class="cs-close" id="csClose" type="button"><span class="ar" aria-hidden="true">←</span>Back to the box</button><span class="sn-bk">${w.logo ? `<img src="/v2/s/${w.logo}.webp" alt="">` : ''}${nm}</span></div>
    <div class="sn-pg">
      <section class="sn-wrap">
        <div class="sn-copy">
          <p class="sn-k"><i></i>Case study in progress</p>
          <h2 class="sn-t">This story is still being <em>written.</em></h2>
          <p class="sn-lead">I’m putting the ${nm} case study into words. Leave your email and I’ll send it to you the day it’s live.</p>
          <form class="sn-f" novalidate><label class="sn-fl"><span class="vh">Your email</span><input name="e" type="email" maxlength="120" placeholder="you@email.com" autocomplete="email" required></label><button type="submit" class="sn-pri">Notify me</button></form>
          <p class="sn-err" role="alert"></p>
          <p class="sn-ok" hidden>✓ You’re on the list. I’ll write to you when it’s live.</p>
        </div>
        <div class="sn-doc" aria-hidden="true">
          <div class="sn-dt"><span>${w.logo ? `<img src="/v2/s/${w.logo}.webp" alt="">` : ''}</span><b id="snType"></b><i class="sn-caret"></i></div>
          <p class="sn-dco">${w.co}</p>
          <div class="sn-hero-ph"></div>
          ${SN_SECS.map((t, i) => `<div class="sn-s" style="--i:${i}"><p>${t}</p><i style="--w:${[92, 78, 86, 70, 82][i]}%"></i><i style="--w:${[64, 88, 58, 80, 52][i]}%"></i></div>`).join('')}
        </div>
      </section>
      <section class="sn-more">
        <p class="c3-morek">Finished stories, ready to read</p>
        <div class="c3-more">${WORK.filter(x => x.id !== w.id && !CS_SOON.includes(x.id)).map(x => `<button type="button" class="c3-wc" data-switch="${x.id}" style="--bg:${x.bg};--g:${x.glow}"><span class="wc-top">${x.logo ? `<img src="/v2/s/${x.logo}.webp" alt="">` : `<i class="wc-ic"><svg viewBox="0 0 24 24">${ICONS[x.icon]}</svg></i>`}<em>${x.status}</em></span><span class="wc-face ${x.face[0]}"><b>${x.face[1]}</b><small>${x.face[2]}</small></span><span class="wc-name"><b>${x.name}</b><small>${x.co}</small></span><span class="wc-go">Read the case study →</span></button>`).join('')}</div>
      </section>
      <footer class="sn-foot"><p class="c3-morek">Say hello</p>
        <div class="c3-links"><a class="soc li" href="https://github.com/Mannyyy-15" target="_blank" rel="noopener" aria-label="LinkedIn"><svg class="soc-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg><span class="soc-t">LinkedIn ↗</span></a><a class="soc ig" href="https://www.instagram.com/mannyyy.15_" target="_blank" rel="noopener" aria-label="Instagram"><svg class="soc-i" viewBox="0 0 24 24" aria-hidden="true"><path  d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg><span class="soc-t">Instagram ↗</span></a><a class="soc gm" href="mailto:manthansawant2007@gmail.com" aria-label="Email me"><svg class="soc-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/></svg><span class="soc-t">Email me</span></a><a href="https://calendly.com/Mannyyy-15/30min" target="_blank" rel="noopener" data-book>Book a free call ↗</a><button type="button" data-close>Back to the box</button></div></footer>
    </div>`;
  }
  function soonCleanup() { (initSoon.tt || []).forEach(clearTimeout); initSoon.tt = []; }

  function yatrisyncCaseHTML(w) {
    const i = WORK.indexOf(w);
    const chips = (w.meta||[]).map(([b,t])=>`<li><b>${b}</b>${t}</li>`).join('');
    const res = (w.res||[]).map(([b,t])=>`<li><b>${b}</b><span>${t}</span></li>`).join('');
    return `<div class="cs-bar"><button class="cs-close" id="csClose" type="button"><span class="ar" aria-hidden="true">?</span>Back to the box</button><a class="cs-full" href="${w.cs}" target="_blank" rel="noopener">${w.csLabel || 'See it live'} ?</a></div>

      <header class="cs-hero cs-in y-hero">
        <span class="k"><i><svg viewBox="0 0 24 24">${ICONS[w.icon]}</svg></i>Case study ? Personal project</span>
        <h2>YAARI / <span style="color:var(--c)">YatriSync</span></h2>
        <p class="pitch">${w.pitch}</p>
        <ul class="cs-meta">${chips}</ul>
        <div class="y-hero-cta">
          <a class="y-btn" href="${w.cs}" target="_blank" rel="noopener">See the live app ?</a>
          <a class="y-btn ghost" href="https://github.com/Mannyyy-15/YatriSync" target="_blank" rel="noopener">View code on GitHub ?</a>
        </div>
      </header>

      <div class="y-shot cs-in">
        <div class="win">
          <div class="chrome"><i></i><i></i><i></i><span>yatrisync-web.vercel.app</span></div>
          <div class="page"><img src="${img('site-yatrisync.webp')}" alt="YatriSync web app landing page" loading="lazy"></div>
        </div>
        <p class="y-shot-cap">The live YAARI landing page ? built for real group rides.</p>
      </div>

      <div class="cs-body cs-in"><div>

        <section class="cs-sec y-sec">
          <h3>Chapter 1 ? The problem</h3>
          <div>
            <p class="y-lead">Group rides don&rsquo;t fail because of maps. They fail because <b>the convoy loses its shared picture.</b></p>
            <p>On group rides, one wrong turn or a slow signal breaks the pack. Riders don&rsquo;t share a live position, there&rsquo;s no common route, and by the time someone calls, the gap is already big. I felt this on real rides ? so I built the tool I wanted.</p>
            <div class="y-sim" id="ySim">
              <div class="y-sim-top">
                <span class="y-sim-k">Ride simulation</span>
                <div class="y-sim-tabs" role="tablist" aria-label="Ride state">
                  <button type="button" class="y-tab on" data-ys="together" role="tab" aria-selected="true">Together</button>
                  <button type="button" class="y-tab" data-ys="split" role="tab" aria-selected="false">Convoy splits</button>
                  <button type="button" class="y-tab" data-ys="rejoin" role="tab" aria-selected="false">Rejoin route</button>
                </div>
              </div>
              <div class="y-sim-stage">
                <svg class="y-map" viewBox="0 0 720 280" aria-label="Convoy map simulation">
                  <defs>
                    <linearGradient id="ygRoad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6D9A8"/><stop offset="1" stop-color="#EBCB93"/></linearGradient>
                    <filter id="yGlow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
                  </defs>
                  <rect x="0" y="0" width="720" height="280" rx="22" fill="#F7ECD8"/>
                  <g opacity=".35" stroke="#CFAE7A" stroke-width="1" fill="none">
                    <path d="M0 70H720M0 140H720M0 210H720M90 0V280M180 0V280M270 0V280M360 0V280M450 0V280M540 0V280M630 0V280"/>
                  </g>
                  <path d="M60 210 C150 200, 170 120, 260 120 S 360 170, 430 150 S 560 80, 660 90" fill="none" stroke="url(#ygRoad)" stroke-width="34" stroke-linecap="round"/>
                  <path d="M60 210 C150 200, 170 120, 260 120 S 360 170, 430 150 S 560 80, 660 90" fill="none" stroke="#B88952" stroke-width="4" stroke-linecap="round" stroke-dasharray="10 10" opacity=".55"/>
                  <path id="yRejoin" d="M360 240 C390 220, 410 190, 430 150" fill="none" stroke="#2F9E6F" stroke-width="5" stroke-linecap="round" stroke-dasharray="8 8" opacity="0"/>
                  <g id="yAlert" opacity="0">
                    <circle cx="430" cy="150" r="18" fill="#FF6B4A" opacity=".18"/>
                    <circle cx="430" cy="150" r="10" fill="#FF6B4A" opacity=".28"/>
                    <path d="M430 140v11" stroke="#FF6B4A" stroke-width="3" stroke-linecap="round"/>
                    <circle cx="430" cy="156" r="1.8" fill="#FF6B4A"/>
                  </g>
                  <g id="yR1" class="y-rider"><circle r="11" fill="#2F7FD8"/><circle r="4" fill="#fff" opacity=".9"/></g>
                  <g id="yR2" class="y-rider"><circle r="11" fill="#F2A93B"/><circle r="4" fill="#fff" opacity=".9"/></g>
                  <g id="yR3" class="y-rider"><circle r="11" fill="#4F9E4A"/><circle r="4" fill="#fff" opacity=".9"/></g>
                  <g id="yR4" class="y-rider"><circle r="11" fill="#FF6B4A"/><circle r="4" fill="#fff" opacity=".9"/></g>
                  <g id="yR5" class="y-rider"><circle r="11" fill="#8B6BE8"/><circle r="4" fill="#fff" opacity=".9"/></g>
                  <g id="yYou" opacity="0"><rect x="-18" y="-30" rx="8" width="36" height="20" fill="#13233A"/><text x="0" y="-16" text-anchor="middle" font-size="10" font-family="Bricolage Grotesque, sans-serif" fill="#fff" font-weight="700">you</text></g>
                </svg>
                <div class="y-sim-note" id="yNote">
                  <b id="yNoteT">All riders together.</b>
                  <span id="yNoteD">One ride room, one route, one live map.</span>
                </div>
              </div>
              <div class="y-sim-stats">
                <div><b id="yStatA">5/5</b><span>riders in convoy</span></div>
                <div><b id="yStatB">0</b><span>active alerts</span></div>
                <div><b id="yStatC">shared</b><span>route status</span></div>
              </div>
            </div>
          </div>
        </section>

        <section class="cs-sec y-sec">
          <h3>Chapter 2 ? The fix</h3>
          <div>
            <p class="y-lead">One ride, one code, one live map.</p>
            <p>YAARI gives the group a single ride room. A lead creates a ride, everyone joins with a <b>6-character code</b>, and the convoy shows up on a live map. The system watches the gap and raises <b>6 convoy signals/alerts</b> (including road-hazard alerts) so separation is caught early, not after someone is lost.</p>

            <div class="y-flow" id="yFlow">
              <div class="y-flow-steps" role="tablist" aria-label="Ride flow">
                <button type="button" class="y-step on" data-yf="0"><span>1</span><b>Create ride</b></button>
                <button type="button" class="y-step" data-yf="1"><span>2</span><b>Share code</b></button>
                <button type="button" class="y-step" data-yf="2"><span>3</span><b>Ride live</b></button>
                <button type="button" class="y-step" data-yf="3"><span>4</span><b>Rejoin</b></button>
              </div>
              <div class="y-phone">
                <div class="y-phone-notch"></div>
                <div class="y-phone-ui">
                  <p class="y-ui-k" id="yUiK">Ride room</p>
                  <h4 id="yUiH">Start a convoy</h4>
                  <p id="yUiP">The lead creates a ride room and gets a shareable code.</p>
                  <div class="y-ui-main" id="yUiMain">
                    <div class="y-code">YAARI</div>
                    <div class="y-code-sub">ride code</div>
                  </div>
                  <div class="y-ui-pills" id="yUiPills">
                    <span class="on">Create</span><span>Join</span><span>Map</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="y-feats">
              <article class="y-feat"><span class="y-feat-n">01</span><h4>6-char join code</h4><p>Create a ride, share a code, and the whole convoy joins the same room.</p></article>
              <article class="y-feat"><span class="y-feat-n">02</span><h4>Live convoy map</h4><p>Every rider?s position on one Leaflet map ? no ?where are you?? calls.</p></article>
              <article class="y-feat"><span class="y-feat-n">03</span><h4>6 convoy signals</h4><p>Gap and road-hazard alerts surface separation before it becomes a lost rider.</p></article>
              <article class="y-feat"><span class="y-feat-n">04</span><h4>One-tap rejoin</h4><p>OSRM builds a route back to the group when someone falls behind.</p></article>
            </div>

            <div class="y-signals" id="ySignals">
              <div class="y-signals-l">
                <p class="y-sim-k">Convoy signals (6)</p>
                <h4 class="y-signals-h">Tap a signal to see what riders get.</h4>
                <div class="y-sig-list">
                  <button type="button" class="y-sig on" data-sig="0"><i class="dot" style="--d:#FFB020"></i><span>Rider lagging</span></button>
                  <button type="button" class="y-sig" data-sig="1"><i class="dot" style="--d:#FF6B4A"></i><span>Gap growing</span></button>
                  <button type="button" class="y-sig" data-sig="2"><i class="dot" style="--d:#F04D4D"></i><span>90s separation forecast</span></button>
                  <button type="button" class="y-sig" data-sig="3"><i class="dot" style="--d:#E07A2F"></i><span>Road hazard alert</span></button>
                  <button type="button" class="y-sig" data-sig="4"><i class="dot" style="--d:#2F9E6F"></i><span>Rejoin route ready</span></button>
                  <button type="button" class="y-sig" data-sig="5"><i class="dot" style="--d:#2F7FD8"></i><span>Rider back in convoy</span></button>
                </div>
              </div>
              <div class="y-sig-phone">
                <div class="y-phone-notch"></div>
                <div class="y-alert-card" id="yAlertCard">
                  <p class="y-alert-tag" id="yAlertTag">Convoy signal</p>
                  <h4 id="yAlertH">Rider lagging</h4>
                  <p id="yAlertP">A rider drops behind the convoy pace ? YAARI flags it early so the group can react before the gap gets big.</p>
                  <div class="y-alert-bar"><span id="yAlertBar" style="width:42%;background:#FFB020"></span></div>
                  <div class="y-alert-meta"><span id="yAlertMeta">status: watching</span><b id="yAlertAction">Open map</b></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="cs-sec y-sec">
          <h3>Chapter 3 ? The rejoin</h3>
          <div>
            <p class="y-lead">Don&rsquo;t panic &mdash; reroute.</p>
            <p>When a rider falls behind, YAARI forecasts separation (a <b>90-second convoy-separation forecast</b>) and uses OSRM to generate a <b>one-tap rejoin route</b> back to the group. The goal: fewer calls, less guessing, and nobody riding alone.</p>
            <ul class="cs-res">${res}</ul>
          </div>
        </section>

        <section class="cs-sec y-sec">
          <h3>Chapter 4 ? Build &amp; ship</h3>
          <div>
            <p class="y-lead">Built end to end, solo.</p>
            <p>I owned the product, the map UI, the real-time sync, and the Android build ? the same full-stack approach I use for client work, but this one came from my own problem.</p>
            <div class="y-stack" aria-label="Stack">
              <span>React 19</span><span>TypeScript</span><span>Leaflet</span><span>Firebase</span><span>Express</span><span>OSRM</span><span>Capacitor 8</span><span>Android APK</span>
            </div>
          </div>
        </section>

        <section class="cs-sec y-sec">
          <h3>Want to try it?</h3>
          <div class="cs-end">
            <a href="${w.cs}" target="_blank" rel="noopener">See YAARI live ?</a>
            <a href="https://github.com/Mannyyy-15/YatriSync" target="_blank" rel="noopener" style="background:transparent;color:var(--ink);border:1px solid rgba(19,35,58,.18)">View code on GitHub ?</a>
            <button type="button" data-close>Back to the box</button>
          </div>
        </section>
        ${fbHTML(w.name, ['The problem', 'The fix', 'The rejoin', 'The build'])}
      </div></div>`;
  }

  function initYatriCase() {
    const root = csEl; if (!root) return;
    const tabs = [...root.querySelectorAll('[data-ys]')];
    const map = root.querySelector('.y-map'); if (!tabs.length || !map) return;
    const riders = ['yR1','yR2','yR3','yR4','yR5'].map(id=>root.querySelector('#'+id));
    const rejoin = root.querySelector('#yRejoin');
    const alert = root.querySelector('#yAlert');
    const you = root.querySelector('#yYou');
    const noteT = root.querySelector('#yNoteT');
    const noteD = root.querySelector('#yNoteD');
    const sA = root.querySelector('#yStatA');
    const sB = root.querySelector('#yStatB');
    const sC = root.querySelector('#yStatC');
    const pts = {
      together: [[120,182],[190,150],[260,120],[340,146],[430,150]],
      split:    [[120,182],[190,150],[260,120],[340,146],[360,240]],
      rejoin:   [[150,175],[210,140],[290,125],[360,140],[430,150]]
    };
    function place(state){
      const p = pts[state] || pts.together;
      riders.forEach((g,i)=>{ if(!g) return; const [x,y]=p[i]; g.style.transform = `translate(${x}px,${y}px)`; g.style.transition = 'transform .8s cubic-bezier(.22,1,.36,1)'; });
      if(rejoin) rejoin.style.opacity = state === 'rejoin' ? '1' : '0';
      if(alert) alert.style.opacity = state === 'split' ? '1' : '0';
      if(you) { you.style.opacity = state === 'split' ? '1' : '0'; you.style.transform = 'translate(360px,240px)'; }
      if(state==='together'){ noteT.textContent='All riders together.'; noteD.textContent='One ride room, one route, one live map.'; sA.textContent='5/5'; sB.textContent='0'; sC.textContent='shared'; }
      if(state==='split'){ noteT.textContent='One rider drifts off route.'; noteD.textContent='YAARI detects the gap and raises a convoy alert before the group loses them.'; sA.textContent='4/5'; sB.textContent='1'; sC.textContent='gap detected'; }
      if(state==='rejoin'){ noteT.textContent='One-tap rejoin route.'; noteD.textContent='OSRM plots a route back to the convoy ? fewer calls, less guessing.'; sA.textContent='5/5'; sB.textContent='0'; sC.textContent='rejoined'; }
    }
    tabs.forEach(btn=>btn.addEventListener('click', ()=>{
      tabs.forEach(b=>{ b.classList.toggle('on', b===btn); b.setAttribute('aria-selected', b===btn?'true':'false'); });
      place(btn.dataset.ys);
    }));
    place('together');

    // flow demo
    const steps = [...root.querySelectorAll('[data-yf]')];
    const uiK=root.querySelector('#yUiK'), uiH=root.querySelector('#yUiH'), uiP=root.querySelector('#yUiP'), uiMain=root.querySelector('#yUiMain'), uiPills=root.querySelector('#yUiPills');
    const flow = [
      {k:'Ride room', h:'Start a convoy', p:'The lead creates a ride room and gets a shareable code.', main:'<div class="y-code">YAARI</div><div class="y-code-sub">ride code</div>', pills:['Create','Join','Map'], on:0},
      {k:'Join with code', h:'6 characters. You?re in.', p:'Everyone enters the same code and lands on the same convoy.', main:'<div class="y-code y-code-big">K7M 4Q2</div><div class="y-code-sub">share this code</div>', pills:['Create','Join','Map'], on:1},
      {k:'Live convoy', h:'See the whole group.', p:'Live positions, route sync, and convoy signals on one map.', main:'<div class="y-mini-map"><i style="left:22%;top:62%"></i><i style="left:38%;top:44%;background:#F2A93B"></i><i style="left:55%;top:36%;background:#4F9E4A"></i><i style="left:70%;top:28%;background:#8B6BE8"></i><svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M10 48 C28 42,35 25,50 24 S72 30,90 14" fill="none" stroke="#B88952" stroke-width="2.5" stroke-dasharray="4 4"/></svg></div><div class="y-code-sub">5 riders ? live</div>', pills:['Route','Alerts','Live'], on:2},
      {k:'Rejoin', h:'Fell behind? Reroute.', p:'A 90-second forecast + OSRM gives a one-tap route back to the group.', main:'<div class="y-rejoin-ui"><b>Gap detected</b><span>90s separation forecast</span><em>One-tap rejoin route ?</em></div>', pills:['Forecast','OSRM','Rejoin'], on:2}
    ];
    function setFlow(i){
      const d=flow[i]||flow[0];
      steps.forEach((b,n)=>b.classList.toggle('on', n===i));
      if(uiK) uiK.textContent=d.k; if(uiH) uiH.textContent=d.h; if(uiP) uiP.textContent=d.p;
      if(uiMain) uiMain.innerHTML=d.main;
      if(uiPills) uiPills.innerHTML=d.pills.map((p,n)=>'<span class="'+(n===d.on?'on':'')+'">'+p+'</span>').join('');
    }
    steps.forEach(btn=>btn.addEventListener('click', ()=>setFlow(+btn.dataset.yf||0)));
    setFlow(0);

    // signals demo
    const sigs=[...root.querySelectorAll('[data-sig]')];
    const aTag=root.querySelector('#yAlertTag'), aH=root.querySelector('#yAlertH'), aP=root.querySelector('#yAlertP'), aBar=root.querySelector('#yAlertBar'), aMeta=root.querySelector('#yAlertMeta'), aAction=root.querySelector('#yAlertAction');
    const sigData=[
      {tag:'Convoy signal', h:'Rider lagging', p:'A rider drops behind the convoy pace ? YAARI flags it early so the group can react before the gap gets big.', w:'42%', c:'#FFB020', meta:'status: watching', action:'Open map'},
      {tag:'Convoy signal', h:'Gap growing', p:'The distance keeps increasing. The group sees the split forming in real time, not after a phone call.', w:'68%', c:'#FF6B4A', meta:'status: gap increasing', action:'Ping rider'},
      {tag:'Forecast', h:'90s separation forecast', p:'YAARI predicts the convoy will separate if the pace continues ? giving time to slow down or reroute.', w:'90%', c:'#F04D4D', meta:'forecast: 90 seconds', action:'Slow convoy'},
      {tag:'Road alert', h:'Road hazard alert', p:'A hazard is flagged for the convoy so riders behind don?t hit the same surprise at speed.', w:'55%', c:'#E07A2F', meta:'alert: hazard ahead', action:'View hazard'},
      {tag:'Rejoin', h:'Rejoin route ready', p:'OSRM calculates a one-tap route from the rider?s position back to the convoy.', w:'100%', c:'#2F9E6F', meta:'route: ready', action:'Start rejoin'},
      {tag:'Resolved', h:'Rider back in convoy', p:'The rider reaches the group and the convoy returns to a shared, live state.', w:'100%', c:'#2F7FD8', meta:'status: back together', action:'All good'}
    ];
    function setSig(i){
      const d=sigData[i]||sigData[0];
      sigs.forEach((b,n)=>b.classList.toggle('on', n===i));
      if(aTag) aTag.textContent=d.tag; if(aH) aH.textContent=d.h; if(aP) aP.textContent=d.p;
      if(aBar){ aBar.style.width=d.w; aBar.style.background=d.c; }
      if(aMeta) aMeta.textContent=d.meta; if(aAction) aAction.textContent=d.action;
    }
    sigs.forEach(btn=>btn.addEventListener('click', ()=>setSig(+btn.dataset.sig||0)));
    setSig(0);
  }
  function initSoon(w) {
    soonCleanup(); const root = csEl, later = (f, ms) => initSoon.tt.push(setTimeout(f, ms));
    // the title types itself, the sections fill in, and it starts over, like a draft being worked on
    const tEl = $('#snType', root), doc = $('.sn-doc', root), txt = `${(SOON[w.id] || {}).name || w.name}: the case study`;
    const run = () => { doc.classList.remove('fill'); tEl.textContent = ''; let i = 0;
      const step = () => { tEl.textContent = txt.slice(0, ++i); if (i < txt.length) later(step, 55 + Math.random() * 60); else { later(() => doc.classList.add('fill'), 300); later(run, 7000); } };
      later(step, 600); };
    run();
    $('.sn-f', root).addEventListener('submit', async e => {
      e.preventDefault(); const f = e.target, err = $('.sn-err', root), email = f.e.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = 'That email doesn’t look right.'; f.e.classList.add('bad'); f.e.focus(); return; }
      err.textContent = ''; f.e.classList.remove('bad'); f.querySelector('button').disabled = true;
      let ok = false;
      if (noteDb && noteUid && noteCanWrite) { try { await noteDb.collection('feedback/' + noteUid + '/items').add({ cs: (SOON[w.id] || {}).name || w.name, parts: ['Notify me'], text: 'Notify me when the case study is live.', name: '', email: email.slice(0, 120), at: Date.now() }); ok = true; } catch (_) {} }
      if (!ok) location.href = `mailto:manthansawant2007@gmail.com?subject=${encodeURIComponent('Notify me: ' + w.name + ' case study')}&body=${encodeURIComponent('Please let me know when it’s live: ' + email)}`;
      f.hidden = true; $('.sn-ok', root).hidden = false;
    });
  }
  // phones: sideways rows become one card at a time, stepped with buttons
  function phCar(root) {
    if (innerWidth >= 860) return;
    [['.c3-phones'], ['.mm-fl', '.row'], ['.sw-hand'], ['.sw-bento'], ['.sw-strip']].forEach(([hs, rs]) => $$(hs, root).forEach(host => {
      if (host._car) return; host._car = 1;
      const row = () => rs ? host.querySelector(rs) : host;
      const bar = document.createElement('div'); bar.className = 'ph-cb'; bar.innerHTML = '<button type="button" data-d="-1" aria-label="Previous">←</button><span>1 / 1</span><button type="button" data-d="1" aria-label="Next">→</button>';
      host.after(bar);
      const items = () => { const r = row(); return r ? [...r.children].filter(c => c.offsetParent !== null) : []; };
      const idx = () => { const r = row(); if (!r) return 0; return Math.round(r.scrollLeft / Math.max(1, r.clientWidth)); };
      const upd = () => { const r = row(); if (r && !r.classList.contains('ph-car')) { r.classList.add('ph-car'); r.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true }); } const n = items().length, i = Math.min(idx(), n - 1);
        $('span', bar).textContent = `${i + 1} / ${n}`; bar.querySelectorAll('button')[0].disabled = i <= 0; bar.querySelectorAll('button')[1].disabled = i >= n - 1; bar.hidden = n < 2; };
      bar.addEventListener('click', e => { const b = e.target.closest('[data-d]'); const r = row(); if (!b || !r) return; r.scrollTo({ left: (idx() + +b.dataset.d) * r.clientWidth, behavior: 'smooth' }); });
      new MutationObserver(() => { const r = row(); if (r) r.scrollLeft = 0; upd(); }).observe(host, { childList: true, subtree: !!rs });
      upd();
    }));
  }
  // the case-study top bar: a round back button on the left; the story's name and the Day/Night switch on the right
  const CS_NAME = { piecraft: 'PieCraft CRM', shawarma: 'Irani Shawarma POS', avirena: 'Avirena Jewels', mumbaibazar: 'Mumbai Bazar', yatrisync: 'YAARI (YatriSync)' };
  function csBar(w) {
    const bar = $('.cs-bar', csEl); if (!bar) return;
    const close = $('#csClose', bar); if (close) { close.setAttribute('aria-label', 'Back'); close.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'; }
    [...bar.children].forEach(c => { if (c !== close && !c.classList.contains('c3-prog')) c.classList.add('cs-old'); });
    const r = document.createElement('div'); r.className = 'cs-right';
    r.innerHTML = `<span class="cs-ttl">${CS_NAME[w.id] || w.name}</span><button type="button" class="cs-theme" aria-label="Switch theme"><span class="ct-i"><svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg><svg class="moon" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg></span><span class="ct-l"><span class="ct-n">Night</span><span class="ct-d">Day</span></span></button>`;
    bar.appendChild(r);
    if (!$('.cs-prog', csEl)) { const pg = document.createElement('div'); pg.className = 'cs-prog'; pg.innerHTML = '<i></i>'; csEl.prepend(pg); }
    $('.cs-prog', csEl).style.setProperty('--pc', w.c || 'var(--coral)'); csBar.p = 0; csBar.y = 0;
    // the page grows as sections load, so only let the bar slide back when you scroll up
    if (!csBar.sc) csEl.addEventListener('scroll', csBar.sc = () => { const pg = $('.cs-prog i', csEl); if (!pg) return;
      const y = csEl.scrollTop, max = Math.max(1, csEl.scrollHeight - csEl.clientHeight), raw = y >= max - 2 ? 1 : y / max;
      csBar.p = y < csBar.y - 1 || y < 2 ? raw : Math.max(csBar.p, raw); csBar.y = y;
      pg.style.transform = `scaleX(${csBar.p.toFixed(4)})`; }, { passive: true });
    $('.cs-theme', r).addEventListener('click', () => { const t = $('#themeBtn'); if (t) t.click(); });
  }
  function csHTML(w) {
    if (w.id === 'yatrisync') return yatrisyncCaseHTML(w);
    
    const i = WORK.indexOf(w);
    return `<div class="cs-bar"><button class="cs-close" id="csClose" type="button"><span class="ar" aria-hidden="true">←</span>Back to the box</button><a class="cs-full" href="${w.cs}" target="_blank" rel="noopener">${w.csLabel || 'Full case study'} ↗</a></div>
      <header class="cs-hero cs-in"><span class="k"><i><svg viewBox="0 0 24 24">${ICONS[w.icon]}</svg></i>${String(i + 1).padStart(2, '0')} · ${w.co}</span><h2>${w.name}</h2><p class="pitch">${w.pitch}</p>
        <ul class="cs-meta">${w.meta.map(([b, t]) => `<li><b>${b}</b>${t}</li>`).join('')}</ul></header>
      ${w.shots.length ? `<div class="cs-shots cs-in">${w.shots.map(k => `<img src="${img(k)}" alt="" loading="lazy">`).join('')}</div>` : ''}
      <div class="cs-body cs-in"><div>
        <section class="cs-sec"><h3>The problem</h3><p>${w.problem}</p></section>
        <section class="cs-sec"><h3>What I did</h3><ol>${w.did.map(t => `<li>${t}</li>`).join('')}</ol></section>
        ${w.res.length ? `<section class="cs-sec"><h3>What changed</h3><ul class="cs-res">${w.res.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ul></section>` : ''}
        <section class="cs-sec"><h3>Want more?</h3><div class="cs-end"><a href="${w.cs}" target="_blank" rel="noopener">${w.csLabel || 'Read the full case study'} ↗</a><button type="button" data-close>Back to the box</button></div></section>
        ${fbHTML(w.name, ['The problem', 'What I did', 'The results'])}
      </div></div>`;
  }
  const rectClip = r => `inset(${r.top.toFixed(1)}px ${(innerWidth - r.right).toFixed(1)}px ${(innerHeight - r.bottom).toFixed(1)}px ${r.left.toFixed(1)}px round 18px)`;
  function pick(k) {
    if (picked || !boxOpen) return;
    picked = k; k.el.classList.remove('hover'); k.el.classList.add('out');
    const sc = boxScale();
    // 1: lift straight out of the box
    k.el.style.transform = stand(CH + 40);
    setTimeout(() => {
      // 2: turn to face you, in front of the box
      const lift = 190;
      k.el.style.transform = `translate3d(${(BW / 2 - k.x).toFixed(1)}px, ${BD * .9}px, ${lift}px) rotateZ(${-VIEW_Z}deg) rotateX(${-VIEW_X}deg) rotateY(0deg)`;
      setTimeout(() => expand(k), 1450);
    }, reduce ? 0 : 520);
  }
  function expand(k) {
    const r = k.el.getBoundingClientRect();
    csEl.style.setProperty('--t', k.w.t); csEl.style.setProperty('--c', k.w.c);
    csEl.innerHTML = csHTML(k.w); csEl.scrollTop = 0; csEl.classList.toggle('soon', !!SOON[k.w.id]); if (SOON[k.w.id]) initSoon(k.w); if (k.w.id === 'yatrisync') initYatriCase(); phCar(csEl); csBar(k.w);
    csEl.style.transition = 'none'; csEl.style.clipPath = rectClip(r); csEl.classList.add('open');
    // a flat copy of the card grows with the page, then melts into it
    const g = k.el.cloneNode(true); g.classList.add('wk-ghost'); g.classList.remove('hover'); g.removeAttribute('aria-label');
    Object.assign(g.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', opacity: 1 });
    document.body.appendChild(g);
    csEl.offsetWidth;
    k.el.style.opacity = 0;
    csEl.style.transition = 'clip-path .9s cubic-bezier(.7, 0, .2, 1)';
    csEl.style.clipPath = 'inset(0px 0px 0px 0px round 0px)';
    const ga = g.animate([{ left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: '24px', opacity: 1 },
      { left: '0px', top: '0px', width: innerWidth + 'px', height: innerHeight + 'px', borderRadius: '0px', opacity: 1, offset: .6 },
      { left: '0px', top: '0px', width: innerWidth + 'px', height: innerHeight + 'px', borderRadius: '0px', opacity: 0 }], { duration: reduce ? 1 : 1300, easing: 'cubic-bezier(.7, 0, .2, 1)', fill: 'forwards' });
    ga.onfinish = () => g.remove();
    lenis && lenis.stop(); document.documentElement.style.overflow = 'hidden'; setRoute(k.w);
    setTimeout(() => { csEl.classList.add('ready'); $('#csClose').focus({ preventScroll: true }); }, 520);
  }
  let csFrom = null;
  function openCaseAt(id, from) {
    const k = wks.find(x => x.w.id === id); if (!k || picked) return;
    picked = k; csFrom = from; const r = from.getBoundingClientRect(); setRoute(k.w);
    csEl.style.setProperty('--t', k.w.t); csEl.style.setProperty('--c', k.w.c);
    csEl.innerHTML = csHTML(k.w); csEl.scrollTop = 0; csEl.classList.toggle('soon', !!SOON[k.w.id]); if (SOON[k.w.id]) initSoon(k.w); if (k.w.id === 'yatrisync') initYatriCase(); phCar(csEl); csBar(k.w);
    csEl.style.transition = 'none'; csEl.style.clipPath = rectClip(r); csEl.classList.add('open'); csEl.offsetWidth;
    csEl.style.transition = 'clip-path .9s cubic-bezier(.7, 0, .2, 1)'; csEl.style.clipPath = 'inset(0px 0px 0px 0px round 0px)';
    lenis && lenis.stop(); document.documentElement.style.overflow = 'hidden';
    setTimeout(() => { csEl.classList.add('ready'); $('#csClose').focus({ preventScroll: true }); }, 520);
  }
  function closeCase() {
    if (!picked) return; const k = picked; setRoute(null, 'replace');
    if (csFrom) { const from = csFrom; csFrom = null; csEl.classList.remove('ready');
      const r = from.getBoundingClientRect(); csEl.style.transition = 'clip-path .7s cubic-bezier(.7, 0, .2, 1)'; csEl.style.clipPath = rectClip(r);
      setTimeout(() => { csEl.classList.remove('open', 'soon'); csEl.innerHTML = ''; document.documentElement.style.overflow = ''; lenis && lenis.start();
        wks.forEach(w => { if (w.el.style.opacity === '0') { w.el.style.opacity = 1; w.el.style.transform = stand(boxOpen ? 0 : w.z); } }); picked = null; setCap(null); from.focus({ preventScroll: true }); }, 720);
      return; }
    csEl.classList.remove('ready');
    const r = k.el.getBoundingClientRect();
    csEl.style.transition = 'clip-path .75s cubic-bezier(.7, 0, .2, 1)'; csEl.style.clipPath = rectClip(r);
    setTimeout(() => {
      k.el.style.opacity = 1; csEl.classList.remove('open', 'soon'); csEl.innerHTML = '';
      document.documentElement.style.overflow = ''; lenis && lenis.start();
      const a = k.el.animate([{ transform: faced(k) }, { transform: stand(CH + 60), offset: .55 }, { transform: stand(0) }], { duration: reduce ? 1 : 1400, easing: pickEase, fill: 'forwards' });
      a.onfinish = () => { k.el.style.transform = stand(0); rim(k, 0); k.z = 0; a.cancel(); k.el.style.transition = ''; picked = null; setCap(null); k.el.focus({ preventScroll: true }); };
    }, 760);
  }
  // jump straight from one case study to another, without going back to the box
  function switchCase(id) {
    const k = wks.find(x => x.w.id === id); if (!k || !picked || k === picked) return;
    picked.el.style.opacity = 1; picked.el.style.transform = stand(0); rim(picked, 0); picked.z = 0;
    picked = k; k.el.style.transform = faced(k); k.el.style.opacity = 0; setRoute(k.w, 'replace');
    csEl.style.setProperty('--t', k.w.t); csEl.style.setProperty('--c', k.w.c);
    csEl.innerHTML = csHTML(k.w); csEl.scrollTop = 0; csEl.classList.toggle('soon', !!SOON[k.w.id]); if (SOON[k.w.id]) initSoon(k.w); if (k.w.id === 'yatrisync') initYatriCase(); phCar(csEl); csBar(k.w);
    $('#csClose').focus({ preventScroll: true });
  }
  /* ---------- addresses: every case study and section gets its own link and tab title ---------- */
  const SITE = 'Manthan Sawant';
  const CS_SLUG = { piecraft: 'piecraft-crm', shawarma: 'irani-shawarma-pos', avirena: 'avirena-jewels', mumbaibazar: 'mumbai-bazar', yatrisync: 'yatrisync' };
  const SEC_PATH = { journey: ['journey', 'The journey'], work: ['work', 'Work'], life: ['about', 'About me'], hello: ['contact', 'Say hi'] };
  const ROUTED = location.protocol.startsWith('http');
  const HOME_TITLE = document.title || SITE;
  const csTitle = w => `${CS_NAME[w.id] || w.name} · ${w.co.split(' · ')[0]} | ${SITE}`;
  const idFromPath = () => { const m = location.pathname.match(/^\/work\/([a-z0-9-]+)\/?$/); if (!m) return null; return Object.keys(CS_SLUG).find(k => CS_SLUG[k] === m[1]) || null; };
  const setRoute = (w, how = 'push') => {
    document.title = w ? csTitle(w) : HOME_TITLE;
    if (!ROUTED) return;
    const path = w ? `/work/${CS_SLUG[w.id]}` : '/';
    if (location.pathname === path) return;
    try { history[how === 'push' ? 'pushState' : 'replaceState']({ cs: w ? w.id : null }, '', path + (w ? '' : location.search)); } catch (_) {}
  };
  // a still point in the middle of the screen for links that open a case study directly
  const csAnchor = () => { let a = document.getElementById('csAnchor'); if (!a) { a = document.createElement('i'); a.id = 'csAnchor'; a.setAttribute('aria-hidden', 'true'); Object.assign(a.style, { position: 'fixed', left: '50%', top: '50%', width: '2px', height: '2px', pointerEvents: 'none' }); document.body.appendChild(a); } return a; };
  addEventListener('popstate', () => {
    const id = idFromPath();
    if (id) { if (!picked) openCaseAt(id, csAnchor()); else if (picked.w.id !== id) switchCase(id); document.title = csTitle(wks.find(x => x.w.id === id).w); }
    else { if (picked) closeCase(); document.title = HOME_TITLE; }
  });
  // sections: /journey, /work, /about, /contact
  $$('[data-go]').forEach(a => a.addEventListener('click', () => { const sp = SEC_PATH[a.dataset.go]; document.title = sp ? `${sp[1]} | ${SITE}` : HOME_TITLE;
    if (ROUTED) { try { history.replaceState(null, '', sp ? '/' + sp[0] : '/'); } catch (_) {} } }));
  if (ROUTED) addEventListener('load', () => setTimeout(() => {
    const id = idFromPath(); if (id) { openCaseAt(id, csAnchor()); document.title = csTitle(wks.find(x => x.w.id === id).w); return; }
    const sec = Object.keys(SEC_PATH).find(k => location.pathname.replace(/\/$/, '') === '/' + SEC_PATH[k][0]);
    if (sec) { const el = sec === 'work' ? $('#boxTrack') : $('#' + sec); if (el) { goTo(top(el) + (sec === 'journey' ? 4 : 0)); document.title = `${SEC_PATH[sec][1]} | ${SITE}`; } }
  }, 350));
  csEl.addEventListener('click', e => { if (e.target.closest('#csClose, [data-close]')) closeCase(); const sw = e.target.closest('[data-switch]'); if (sw) switchCase(sw.dataset.switch); });
  document.addEventListener('click', e => { const oc = e.target.closest('[data-open-case]'); if (!oc || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); openCaseAt(oc.dataset.openCase, oc); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && picked) closeCase(); });
  function frameWork(dt) {
    boxScale(dt); boxInfo.classList.toggle('in', boxStage.getBoundingClientRect().top < vh * .2);
    if (!boxOpen && boxStage.getBoundingClientRect().top < vh * (mobile ? .6 : .3)) openBox();
  }

  /* =========================================================
     4b · BRAND & WEB
     ========================================================= */
  const SITES = [
    {"name":"Avirena Jewels","url":"avirenajewels.com","href":"https://avirenajewels.com","img":"site-avirena.webp","kind":"Jewellery store · headless Shopify","dy":14,"r":1.2,"st":"<span class=\"stk pill\" style=\"left:-16px;top:-18px;transform:rotate(-6deg)\">live ↗</span>"},
    {"name":"Mumbai Bazar","url":"mumbaibazar.com","href":"https://mumbaibazar.com","img":"site-mumbaibazar.webp","kind":"eCommerce · Shopify Hydrogen","dy":-10,"r":-1.1,"st":"<span class=\"stk tape\" style=\"left:34%;top:-14px;transform:rotate(-4deg)\"></span>"},
    {"name":"Chaat Lounge","url":"chaatloungejogeshwari.com","href":"https://chaatloungejogeshwari.com/","img":"site-chaatlounge.webp","kind":"Restaurant site for a food brand","dy":-18,"r":-1.5,"st":"<span class=\"stk round\" style=\"--sc:#E4572E;left:-24px;top:-26px;transform:rotate(-10deg)\">food<br>web</span>"},
    {"name":"The PieCraft Rugs","url":"thepiecraft.in","href":"https://thepiecraft.in","img":"site-rugs.webp","kind":"Rug store on Shopify","dy":22,"r":1.2,"st":"<span class=\"stk tape\" style=\"right:18%;top:-14px;transform:rotate(6deg);background:rgba(159,211,255,.85)\"></span>"},
    {"name":"Thepiecraft Marketing","url":"thepiecraftmarketing.com","href":"https://thepiecraftmarketing.com","img":"site-piecraft.webp","kind":"Meta ads agency site","dy":-6,"r":-1,"st":"<span class=\"stk pill\" style=\"right:-18px;top:-18px;transform:rotate(-6deg)\">agency ↗</span>"},
    {"name":"DG Sports Club","url":"dg-sports-club-five.vercel.app","href":"https://dg-sports-club-five.vercel.app","img":"site-dgsports.webp","kind":"Sports academy in Virar","dy":26,"r":1.6,"st":"<span class=\"stk round\" style=\"--sc:#2E9E6B;left:-24px;top:-26px;transform:rotate(-10deg)\">sports<br>web</span>"},
    {"name":"Mom’s Cloud Kitchen","url":"moms-cloud-kitchen.vercel.app","href":"https://moms-cloud-kitchen.vercel.app","img":"site-momskitchen.webp","kind":"Food brand and franchise site","dy":-12,"r":-1.2,"st":"<span class=\"stk tape\" style=\"left:30%;top:-14px;transform:rotate(-3deg)\"></span>"},
    {"name":"YatriSync","url":"yatrisync-web.vercel.app","href":"https://yatrisync-web.vercel.app","img":"site-yatrisync.webp","kind":"Landing page for a group navigation app","dy":18,"r":-.8,"st":"<span class=\"stk pill\" style=\"right:-18px;top:-18px;transform:rotate(-6deg)\">app ↗</span>"},
    {"name":"Fragile Base","url":"fragilebase.com","href":"https://fragilebase.com","img":"site-fragilebase.webp","kind":"Fashion label on Shopify","dy":-16,"r":1.4,"st":"<span class=\"stk tape\" style=\"left:40%;top:-14px\"></span>"}
  ];
  const brandSec = $('#brand'), brandRow = $('#brandRow'), brandProg = $('#brandProg');
  brandRow.innerHTML = SITES.map(x => `<a class="site" href="${x.href}" target="_blank" rel="noopener" style="--dy:${x.dy}px;--r:${x.r}deg">${x.st}<div class="win"><div class="chrome"><i></i><i></i><i></i><span>${x.url}</span></div><div class="page"><img src="/images/${x.img}" alt="${x.name} website, home page" loading="lazy"></div></div><div class="cap"><b>${x.name}</b><span>${x.kind} · visit ↗</span></div></a>`).join('');
  let bTop = 0, bRange = 1, bShift = 0;
  let bManual = false;
  function layoutBrand() {
    bManual = false; brandSec.classList.toggle('manual', bManual);
    if (bManual) { brandSec.style.height = ''; brandRow.style.transform = ''; bTop = top(brandSec); bRange = 1; bShift = 0; return; }
    bShift = Math.max(0, brandRow.scrollWidth - vw);
    brandSec.style.height = (vh + bShift * 1.1) + 'px';
    bTop = top(brandSec); bRange = Math.max(1, brandSec.offsetHeight - vh);
  }
  const bcur = { x: 0 };
  const bStep = d => { const c = brandRow.querySelector('.site'); brandRow.scrollBy({ left: d * (c ? c.offsetWidth + 40 : vw * .6), behavior: reduce ? 'auto' : 'smooth' }); };
  $('#bPrev').addEventListener('click', () => bStep(-1)); $('#bNext').addEventListener('click', () => bStep(1));
  const bEnds = () => { $('#bPrev').disabled = brandRow.scrollLeft < 8; $('#bNext').disabled = brandRow.scrollLeft > brandRow.scrollWidth - brandRow.clientWidth - 8; };
  brandRow.addEventListener('scroll', bEnds, { passive: true }); setTimeout(bEnds, 500);
  let bAuto = 0, bStop = false;
  ['pointerdown', 'wheel', 'touchstart'].forEach(ev => brandRow.addEventListener(ev, () => { bStop = true; clearInterval(bAuto); }, { passive: true }));
  [$('#bPrev'), $('#bNext')].forEach(b => b.addEventListener('click', () => { bStop = true; clearInterval(bAuto); }));
  new IntersectionObserver((es, o) => es.forEach(e => { if (!bManual || !e.isIntersecting || bStop || reduce) return; o.disconnect();
    setTimeout(() => { if (bStop) return; bAuto = setInterval(() => { if (bStop || brandRow.scrollLeft > brandRow.scrollWidth - brandRow.clientWidth - 8) { clearInterval(bAuto); if (!bStop) setTimeout(() => brandRow.scrollTo({ left: 0, behavior: 'smooth' }), 1400); return; } bStep(1); }, 2200); }, 900); }), { threshold: .45 }).observe(brandRow);
  function frameBrand(dt) {
    if (bManual) return;
    const q = clamp(-brandSec.getBoundingClientRect().top / bRange);
    const k = reduce ? 1 : 1 - Math.exp(-dt * 8);
    bcur.x += (-q * bShift - bcur.x) * k;
    brandRow.style.transform = `translate3d(${bcur.x.toFixed(1)}px, 0, 0)`;
    brandProg.style.setProperty('--p', (q * 100).toFixed(1) + '%');
  }

  /* =========================================================
     5 · HOW I WORK
     ========================================================= */
  /* =========================================================
     5 · MY STACK (a gift that opens on scroll)
     ========================================================= */
  const TOOL_ROLE = {
    "Next.js": "Framework",
    "React": "UI",
    "TypeScript": "Language",
    "Node.js": "Backend",
    "Express": "Backend",
    "Shopify Hydrogen": "Commerce",
    "Shopify Liquid": "Commerce",
    "WordPress": "CMS",
    "Tailwind": "Styling",
    "SCSS": "Styling",
    "Firebase": "Data",
    "MongoDB": "Data",
    "MySQL": "Data",
    "Three.js": "3D",
    "GitHub": "Code",
    "Vercel": "Hosting",
    "Figma": "Design",
    "Claude": "AI"
  };
  const TOOLS = [
    {"n":"Next.js","bg":"#000000","how":"Routing, server rendering and API routes for sites and dashboards.","icon":"<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9.5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.4\"/><path d=\"M9 16.5v-9l7 9.5M15.2 7.5v5.5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"},
    {"n":"React","bg":"#20232A","how":"Every interface I build, from Shopify stores to the CRM.","icon":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#61DAFB\" stroke-width=\"1.3\"><ellipse cx=\"12\" cy=\"12\" rx=\"10\" ry=\"3.8\"/><ellipse cx=\"12\" cy=\"12\" rx=\"10\" ry=\"3.8\" transform=\"rotate(60 12 12)\"/><ellipse cx=\"12\" cy=\"12\" rx=\"10\" ry=\"3.8\" transform=\"rotate(120 12 12)\"/><circle cx=\"12\" cy=\"12\" r=\"1.9\" fill=\"#61DAFB\" stroke=\"none\"/></svg>"},
    {"n":"TypeScript","bg":"#3178C6","how":"Types across the API and the UI, so they agree before anything ships.","icon":"<svg viewBox=\"0 0 24 24\"><text x=\"12\" y=\"16.6\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, sans-serif\" font-weight=\"800\" font-size=\"11.5\" letter-spacing=\"-.3\" fill=\"#fff\">TS</text></svg>"},
    {"n":"Node.js","bg":"#1C1C1C","how":"APIs and integrations behind the CRM and client apps.","icon":"<svg viewBox=\"0 0 24 24\"><path fill=\"#5FA04E\" d=\"M12 2.2l8.5 4.9v9.8L12 21.8l-8.5-4.9V7.1z\"/><text x=\"12\" y=\"15.6\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, sans-serif\" font-weight=\"800\" font-size=\"8\" fill=\"#fff\">JS</text></svg>"},
    {"n":"Express","bg":"#1C1C1C","how":"REST APIs on Node when a project needs its own backend.","icon":"<svg viewBox=\"0 0 24 24\"><text x=\"12\" y=\"16.6\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, sans-serif\" font-weight=\"800\" font-size=\"11\" letter-spacing=\"-.3\" fill=\"#fff\">ex</text></svg>"},
    {"n":"Shopify Hydrogen","bg":"#0F172A","how":"Headless Shopify stores on the Storefront API, deployed to Oxygen.","icon":"<svg viewBox=\"0 0 24 24\"><path fill=\"#95BF47\" d=\"M5 8.5h14l-1.2 12a1.5 1.5 0 0 1-1.5 1.4H7.7a1.5 1.5 0 0 1-1.5-1.4z\"/><path d=\"M9 8.5V6.6a3 3 0 0 1 6 0v1.9\" fill=\"none\" stroke=\"#95BF47\" stroke-width=\"1.8\"/></svg>"},
    {"n":"Shopify Liquid","bg":"#5E8E3E","how":"Custom themes when a store doesn’t need to go headless.","icon":"<svg viewBox=\"0 0 24 24\"><text x=\"12\" y=\"16.6\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, sans-serif\" font-weight=\"800\" font-size=\"11\" letter-spacing=\"-.3\" fill=\"#fff\">{%}</text></svg>"},
    {"n":"WordPress","bg":"#21759B","how":"Real-estate and agency sites, plus WooCommerce catalogues and checkouts.","icon":"<svg viewBox=\"0 0 24 24\"><text x=\"12\" y=\"16.6\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, sans-serif\" font-weight=\"800\" font-size=\"11\" letter-spacing=\"-.3\" fill=\"#fff\">W</text></svg>"},
    {"n":"Tailwind","bg":"#0F172A","how":"Fast styling for dashboards and admin screens.","icon":"<svg viewBox=\"0 0 24 24\"><path fill=\"#38BDF8\" d=\"M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.85 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z\"/></svg>"},
    {"n":"SCSS","bg":"#CD6799","how":"The reusable component styles I used across 40+ client sites.","icon":"<svg viewBox=\"0 0 24 24\"><text x=\"12\" y=\"16.6\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, sans-serif\" font-weight=\"800\" font-size=\"11\" letter-spacing=\"-.3\" fill=\"#fff\">S</text></svg>"},
    {"n":"Firebase","bg":"#1C1C1C","how":"Auth and Firestore for apps that need data without a server.","icon":"<svg viewBox=\"0 0 24 24\"><path fill=\"#FFCA28\" d=\"M5 18.5L7.4 3.3c.1-.5.7-.6.9-.2l2.5 4.7z\"/><path fill=\"#FFA000\" d=\"M10.8 7.8L12.6 4.4c.2-.4.7-.4.9 0L19 18.5z\"/><path fill=\"#F57C00\" d=\"M5 18.5l6.4 3.6c.4.2.9.2 1.2 0L19 18.5 17.1 6.6c-.1-.5-.7-.7-1-.3z\"/></svg>"},
    {"n":"MongoDB","bg":"#0B1F14","how":"Document storage for app backends.","icon":"<svg viewBox=\"0 0 24 24\"><path fill=\"#47A248\" d=\"M12.2 2c1.6 2.3 4.6 5 4.6 9.3 0 4.4-2.5 7-4 8.2l-.3 2.5h-1l-.3-2.5c-1.5-1.2-4-3.8-4-8.2C7.2 7 10.6 4.3 12.2 2z\"/></svg>"},
    {"n":"MySQL","bg":"#00546B","how":"Relational data for PHP and Node projects.","icon":"<svg viewBox=\"0 0 24 24\"><text x=\"12\" y=\"16.6\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, sans-serif\" font-weight=\"800\" font-size=\"11\" letter-spacing=\"-.3\" fill=\"#fff\">SQL</text></svg>"},
    {"n":"Three.js","bg":"#000000","how":"3D on the web, like my model colourizer side project.","icon":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><path d=\"M4 20L8.5 3.5 20 15.5z\"/><path d=\"M6.3 11.8l7.9 3.7M11.4 7.5l-2.9 10.6\"/></svg>"},
    {"n":"GitHub","bg":"#181717","how":"Code, reviews and every side project.","icon":"<svg viewBox=\"0 0 24 24\"><path fill=\"#fff\" d=\"M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.95c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.73.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z\"/></svg>"},
    {"n":"Vercel","bg":"#0B0B0B","how":"Where most of my sites deploy, with a preview link for every branch.","icon":"<svg viewBox=\"0 0 24 24\"><path fill=\"#fff\" transform=\"translate(3.6 4) scale(.7)\" d=\"m12 1.608 12 20.784H0Z\"/></svg>"},
    {"n":"Figma","bg":"#1E1E1E","how":"Reading designs and checking details before I build.","icon":"<svg viewBox=\"0 0 24 24\"><path fill=\"#F24E1E\" d=\"M8.5 2H12v6.67H8.5a3.33 3.33 0 0 1 0-6.67z\"/><path fill=\"#FF7262\" d=\"M12 2h3.5a3.33 3.33 0 0 1 0 6.67H12z\"/><path fill=\"#A259FF\" d=\"M8.5 8.67H12v6.66H8.5a3.33 3.33 0 0 1 0-6.66z\"/><circle fill=\"#1ABCFE\" cx=\"15.5\" cy=\"12\" r=\"3.33\"/><path fill=\"#0ACF83\" d=\"M8.5 15.33H12v3.34a3.33 3.33 0 1 1-3.5-3.34z\"/></svg>"},
    {"n":"Claude","bg":"#D97757","how":"AI-assisted development: reviews, refactors and tricky bugs. I check what it writes.","icon":"<svg viewBox=\"0 0 24 24\"><path fill=\"#fff\" d=\"m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z\"/></svg>"}
  ];
  const giftStageEl = $('#giftStage'), beam = $('#beam'), stackTrack = $('#stackTrack'), stackHead = $('#stackHead'), gift = $('#gift'), lidG = $('#lid'), gGlow = $('#gGlowEl'), burst = $('#burst'), ring = $('#ring'), toolTip = $('#toolTip'), giftCap = $('#giftCap'), confetti = $('#confetti');
  let stTop = 0, stRange = 1, RX = 420, RY = 250, tipFor = -1;
  if (!hoverable) $('#giftCapV').textContent = 'Tap';
  // two rows of an arc that rises out of the box: a wide back row and a tighter front row
  const MOUTH = -70;
  const BUNCH = [[5, 6, 5, 1], [4, 5, 4, 3, 1]].map(rows => rows.flatMap((n, r) => Array.from({ length: n }, (_, k) => [r, k - (n - 1) / 2])));
  let BS = 104, BCY = -380;
  // an organic cloud of balloons (a sunflower spread inside an ellipse), all tied back to the box
  // the tools land in a neat, glassy grid above the box, like a home screen
  let TS = 1, BRX = 0, BRY = 0, COLS = 6, PX = 104, PY = 106, GTOP = -420, GIFT_LIFT = 0;
  const toolPos = i => { const n = TOOLS.length, rows = Math.ceil(n / COLS), r = Math.floor(i / COLS), inRow = r < rows - 1 ? COLS : n - COLS * (rows - 1), c = i % COLS;
    return [(c - (inRow - 1) / 2) * PX, GTOP + r * PY + PY / 2]; };
  const toolPosOld = i => { if (mobile) { const row = i < 4 ? 0 : i < 8 ? 1 : 2, inRow = row < 2 ? 4 : TOOLS.length - 8, k = row < 2 ? i % 4 : i - 8; return [(k - (inRow - 1) / 2) * Math.min(86, vw * .22), -210 - (2 - row) * 100]; }
    const a = (188 + 164 * i / (TOOLS.length - 1)) * Math.PI / 180; return [Math.cos(a) * RX, MOUTH + Math.sin(a) * RY]; };
  const toolEls = TOOLS.map((t, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'tool'; b.style.setProperty('--bg', t.bg); b.style.setProperty('--i', i);
    b.setAttribute('aria-label', `${t.n}: ${t.how}`);
    b.innerHTML = `<span class="ti">${t.icon}</span><span class="tn">${t.n.replace('Microsoft ', '')}</span>`;
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') showTip(i); });
    b.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') showTip(-1); });
    b.addEventListener('focus', () => showTip(i)); b.addEventListener('blur', () => showTip(-1));
    b.addEventListener('click', () => showTip(tipFor === i ? -1 : i));
    ring.appendChild(b); return b;
  });
  Array.from({ length: 14 }, (_, k) => { const el = document.createElement('i'); el.style.cssText = `--x0:${((k * 37) % 120) - 60}px;--x1:${((k * 71) % 260) - 130}px;--d:${(-k * .41).toFixed(2)}s;--s:${(.4 + (k * 29 % 10) / 14).toFixed(2)}`; confetti.appendChild(el); });
  const strSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); strSvg.setAttribute('class', 'strings'); strSvg.setAttribute('aria-hidden', 'true'); ring.before(strSvg);
  const strings = TOOLS.map(() => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); strSvg.appendChild(p); return p; });
  function showTip(i) {
    tipFor = i; toolEls.forEach((b, k) => b.classList.toggle('on', k === i)); ring.classList.toggle('hov', i >= 0);
    if (i < 0 || !toolEls[i].classList.contains('set')) { toolTip.classList.remove('in'); giftCap.classList.remove('hide'); ring.classList.toggle('hov', false); return; }
    const t = TOOLS[i];
    $('#ttN').textContent = t.n; $('#ttP').textContent = t.how; $('#ttC').textContent = TOOL_ROLE[t.n] || ''; $('#ttI').innerHTML = t.icon; toolTip.style.setProperty('--bg', t.bg);
    // sit right next to the hovered icon: outside edge first, flip inward if there's no room
    const [px, py] = toolPos(i), w = mobile ? 220 : 300, gap = mobile ? 40 : 58;
    let tx, ty = py;
    if (mobile) { tx = clamp(px, -vw / 2 + w / 2 + 12, vw / 2 - w / 2 - 12); ty = py < GTOP + PY ? py + gap + 60 : py - gap - 56; }
    else { const out = px >= 0 ? 1 : -1; tx = px + out * (gap + w / 2); if (Math.abs(tx) + w / 2 > vw / 2 - 16) tx = px - out * (gap + w / 2); }
    toolTip.style.left = tx.toFixed(0) + 'px'; toolTip.style.top = ty.toFixed(0) + 'px';
    toolTip.classList.add('in'); giftCap.classList.add('hide');
  }
  let giftTap = false, giftQ = 0, giftGo = false;
  const giftBtn = document.createElement('button'); giftBtn.type = 'button'; giftBtn.className = 'gift-tap'; giftBtn.innerHTML = '<i></i>Tap to unwrap'; $('#giftStage').parentElement.appendChild(giftBtn);
  const unwrap = () => { if (giftTap && !giftGo) { giftGo = true; giftBtn.classList.add('gone'); } };
  giftBtn.addEventListener('click', unwrap); $('#giftStage').addEventListener('click', unwrap);
  function layoutStack() {
    giftTap = true; $('#stack').classList.toggle('tap', giftTap);
    stTop = top(stackTrack); stRange = Math.max(1, stackTrack.offsetHeight - vh);
    RX = mobile ? vw * .44 : Math.min(vw * .42, 620); RY = mobile ? Math.min(vh * .46, 380) : Math.min(vh * .58, 480);
    COLS = mobile ? (vh < 720 ? 6 : 5) : 9; PX = mobile ? Math.min(74, (vw - 24) / COLS) : Math.min(112, (vw - 80) / 9); PY = mobile ? 84 : 116; BS = 1; BRX = COLS * PX / 2;
    // heading, icon rows and gift stack as one tight group: the gift sits right under the last row of icons
    const pinBox = $('#giftStage').parentElement.getBoundingClientRect(), headB = stackHead.getBoundingClientRect().bottom - pinBox.top;
    const giftTop = mobile ? 125 : 170, gapTop = mobile ? 18 : 30, gapMid = mobile ? 24 : 44, rows = Math.ceil(TOOLS.length / COLS);
    // short screens: tighten and shrink the icon grid so it always sits fully above the gift
    const room = pinBox.height - (mobile ? 120 : 150) - (headB + gapTop + gapMid + giftTop), basePY = PY;
    if (rows * PY > room) PY = Math.max(mobile ? 42 : 62, room / rows);
    TS = Math.min(1, PY / basePY); PX = Math.max(PX * TS, Math.min(PX, (vw - 24) / COLS) * TS);
    const gridH = rows * PY;
    const stageY = Math.min(pinBox.height - (mobile ? 120 : 150), headB + gapTop + gridH + gapMid + giftTop);
    $('#giftStage').style.top = stageY + 'px';
    GTOP = headB + gapTop - stageY; GIFT_LIFT = Math.max(0, stageY - (headB + gapTop + giftTop));

  }
  function frameStack(y) {
    // the unwrap plays on its own clock: about seven unhurried seconds, eased at both ends
    if (giftTap && giftGo) { if (!giftGo.t) giftGo = { t: performance.now() }; const u = reduce ? 1 : Math.min(1, (performance.now() - giftGo.t) / 7000); giftQ = u < 1 ? .5 - .5 * Math.cos(Math.PI * u) : 1; }
    if (giftTap && !giftGo) { const gb = gift.getBoundingClientRect(), pb = giftBtn.parentElement.getBoundingClientRect(); if (gb.height) giftBtn.style.top = (gb.bottom - pb.top + 18).toFixed(0) + 'px'; }
    const q = giftTap ? giftQ : clamp((y - stTop) / stRange), now = performance.now() / 1000;
    const rise = ss(range(q, 0, .05)), shake = range(q, .03, .17), open = ss(range(q, .16, .25)), drop = ss(range(q, .14, .28));
    giftStageEl.style.transform = `translate3d(0, ${(-(1 - drop) * GIFT_LIFT).toFixed(1)}px, 0)`;
    const amp = reduce ? 0 : shake * (1 - open) * 3.5, rot = Math.sin(now * 23) * amp, hop = Math.abs(Math.sin(now * 11.5)) * amp * 1.4;
    gift.style.transform = `translate3d(0, ${((1 - rise) * vh * .08 - hop).toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${(.9 + .1 * rise).toFixed(3)})`;
    lidG.style.transform = `translate(${(open * 90).toFixed(1)}px, ${(-open * 150 + Math.sin(open * Math.PI) * -40 + ss(range(q, .25, .38)) * 110).toFixed(1)}px) rotate(${(open * 28).toFixed(1)}deg)`;
    gGlow.setAttribute('opacity', open.toFixed(3)); burst.style.opacity = (open * .95).toFixed(3); burst.style.scale = (.55 + .45 * open).toFixed(3);
    $('#giftStage').classList.toggle('open', open > .6); beam.style.opacity = (open * .8).toFixed(3);
    const hk = 0; stackHead.style.opacity = (1 - hk).toFixed(3); stackHead.style.transform = `translate3d(0, ${(-hk * 40).toFixed(1)}px, 0)`;
    giftCap.style.opacity = 0;
    toolEls.forEach((el, i) => {
      const s0 = .27 + i * .028, f = ss(range(q, s0, s0 + .11)), [tx, ty] = toolPos(i);
      const cx = tx * .25, cy = ty - 60, sx = 0, sy = MOUTH, u = 1 - f;
      const x = u * u * sx + 2 * u * f * cx + f * f * tx, yy = u * u * sy + 2 * u * f * cy + f * f * ty;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${yy.toFixed(1)}px, 0) scale(${((.2 + .8 * f) * TS).toFixed(3)}) rotate(${(u * (tx < 0 ? -40 : 40)).toFixed(1)}deg)`;
      el.style.opacity = f > 0 ? Math.min(1, f * 5).toFixed(2) : 0; el.style.pointerEvents = f > .98 ? '' : 'none';
      const set = f > .98; if (el.classList.contains('set') !== set) { el.classList.toggle('set', set); if (!set && tipFor === i) showTip(-1); }
    });
  }

  const procLine = $('#procLine'), procFg = $('#procFg'), procBg = $('#procBg'); let pNodes = [], pLen = 0, pTop = 0;
  PROC.forEach(([b, s, c], i) => { const n = document.createElement('div'); n.className = 'pnode' + (i % 2 ? ' up' : ''); n.style.setProperty('--c', c); n.innerHTML = `<span class="dot"></span><b>${b}</b><span>${s}</span>`; procLine.appendChild(n); pNodes.push(n); });
  function layoutProc() {
    pTop = top(procLine);
    if (mobile) return;
    const w = procLine.clientWidth, h = procLine.clientHeight, mid = h * .5, amp = h * .16, n = PROC.length;
    const pts = PROC.map((_, i) => [w * (.04 + .92 * i / (n - 1)), mid + (i % 2 ? -amp : amp)]);
    let d = `M 0 ${mid}`; let prev = [0, mid];
    pts.forEach(p => { const mx = (prev[0] + p[0]) / 2; d += ` C ${mx} ${prev[1]}, ${mx} ${p[1]}, ${p[0]} ${p[1]}`; prev = p; });
    d += ` C ${w} ${prev[1]}, ${w} ${mid}, ${w + 20} ${mid}`;
    procBg.setAttribute('d', d); procFg.setAttribute('d', d); $('#procSvg').setAttribute('viewBox', `0 0 ${w} ${h}`);
    pLen = procFg.getTotalLength(); procFg.style.strokeDasharray = pLen; procFg.style.strokeDashoffset = pLen;
    pNodes.forEach((nd, i) => { nd.style.left = pts[i][0] + 'px'; nd.style.top = (pts[i][1] - 13) + 'px'; if (i % 2) nd.style.top = (pts[i][1] + 13) + 'px'; });
  }
  function frameProc(y) {
    const q = clamp((y + vh * .8 - pTop) / (procLine.offsetHeight + vh * .35));
    if (!mobile && pLen) procFg.style.strokeDashoffset = (pLen * (1 - q)).toFixed(1);
    pNodes.forEach((n, i) => n.classList.toggle('in', mobile ? n.getBoundingClientRect().top < vh * .85 : q > (i + .3) / PROC.length));
  }

  /* ---------- highlights that paint as they enter ---------- */
  const lateHl = ['#journeyHl', '#workHl', '#brandHl', '#stackHl', '#llHl', '#procHl', '#notesHl', '#lifeHl'].map(s => $(s));
  const helloRq = $('#helloRq'); helloRq.style.animation = 'none';
  const cloudsFoot = $$('#cloudsFoot img'), cloudsFootEl = $('#cloudsFoot');
  let dockY = 0;
  const dock = $('.bar .nav');
  const navLinks = $$('.bar .nav a[data-go]'), navInd = $('#navInd'); let navOn = null, navTops = [];
  function frameMisc(y) {
    if (!navTops.length) navTops = navLinks.map(a => top($('#' + a.dataset.go)));
    let cur = null; navLinks.forEach((a, k) => { if (a.offsetParent && navTops[k] <= y + vh * .5) cur = a; });
    if (y < vh * .5) cur = navLinks.find(a => a.dataset.go === 'top') || null;
    if (navOn && navOn === cur && navInd.offsetWidth !== navOn.offsetWidth) { navInd.style.width = navOn.offsetWidth + 'px'; navInd.style.transform = `translateX(${navOn.offsetLeft}px)`; }
    if (cur !== navOn) { navOn = cur; navLinks.forEach(a => a.classList.toggle('on', a === cur)); navInd.classList.toggle('on', !!cur); if (cur) { navInd.style.width = cur.offsetWidth + 'px'; navInd.style.transform = `translateX(${cur.offsetLeft}px)`; } }
    const inMap = y > jTop - vh * .4 && y < jTop + jRange + vh * .3, bx = boxTrack.getBoundingClientRect(), pinned = (bx.top < vh * .3 && bx.bottom > vh * .7) || (y > stTop - vh * .2 && y < stTop + stRange) || (y > rvTop - vh * .2 && y < rvTop + rvRange) || (y > bTop - vh * .2 && y < bTop + bRange);
    if (y > dockY + 3 && y > vh * .5) { if (dock.dataset.dn !== '1') dock.dataset.dn = 1; } else if (y < dockY - 3 && dock.dataset.dn) dock.dataset.dn = '';
    if (dock.classList.contains('away')) dock.classList.remove('away'); dockY = y; // the nav always stays on screen
    lateHl.forEach(h => { if (!h.classList.contains('on') && h.getBoundingClientRect().top < vh * .78) h.classList.add('on'); });
    const hr = helloRq.getBoundingClientRect();
    if (hr.top < vh * .8 && !helloRq.dataset.done) { helloRq.dataset.done = 1; helloRq.classList.add('painted'); }
    const fr = cloudsFootEl.getBoundingClientRect(), fq = clamp(1 - fr.top / vh), fk = fq.toFixed(3);
    if (fk !== frameMisc.fk) { frameMisc.fk = fk; cloudsFoot.forEach(im => im.style.transform = `translate3d(0, ${(-(fq) * vh * +im.dataset.sp).toFixed(1)}px, 0)` + (im.dataset.f ? ' scaleX(-1)' : '')); }
  }
  const st = document.createElement('style'); st.textContent = '#helloRq::before{animation:none}#helloRq.painted::before{animation:paint 1s var(--ease) .1s forwards}'; document.head.appendChild(st);

  /* ---------- copy email ---------- */
  $('#copy').addEventListener('click', e => {
    const b = e.currentTarget, text = $('#mailText').textContent;
    const done = () => { b.classList.add('ok'); b.title = 'Copied'; setTimeout(() => { b.classList.remove('ok'); b.title = 'Copy email'; }, 1800); };
    try { navigator.clipboard.writeText(text).then(done, () => selectMail()); } catch (_) { selectMail(); }
  });
  function selectMail() { const r = document.createRange(); r.selectNodeContents($('#mailText')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }

  /* ---------- LastLook: a line that reveals itself ---------- */
  const llRevTrack = $('#llRevTrack'), llRevEl = $('#llRev');
  let llTop = 0, llRange = 1, rvTop = 0, rvRange = 1, llLit = -1;
  const llWords = [];
  (function split(node) { [...node.childNodes].forEach(n => { if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(tok => { if (!tok) return; if (/^\s+$/.test(tok)) { f.appendChild(document.createTextNode(tok)); return; } const w = document.createElement('span'); w.className = 'w'; w.textContent = tok; llWords.push(w); f.appendChild(w); }); n.replaceWith(f); } else if (n.classList && n.classList.contains('w')) llWords.push(n); else split(n); }); })(llRevEl);
  const llMarks = $$('.hl', llRevEl).map(el => ({ el, last: llWords.indexOf($$('.w', el).pop()) }));
  function layoutLL() { const sec = $('#lastlook'); llTop = top(sec); llRange = Math.max(1, sec.offsetHeight - vh); rvTop = top(llRevTrack); rvRange = Math.max(1, llRevTrack.offsetHeight - vh); }
  const llRoles = $('#llRoles');
  function frameLL(y) {
    if (!llRoles.classList.contains('in') && llRoles.getBoundingClientRect().top < vh * .82) llRoles.classList.add('in');
    const p = playIn(llRevEl, 'll', 2600), lit = tour.llLit != null ? tour.llLit : p * llWords.length * 1.05;
    if (Math.abs(lit - llLit) < .05) return; llLit = lit;
    const b1 = DIMW(); llWords.forEach((w, i) => { w.style.opacity = (b1 + (1 - b1) * clamp(lit - i)).toFixed(3); });
    llMarks.forEach(m => m.el.classList.toggle('on', lit >= m.last + 1));
  }

  const lookEyes = $$('#llRev .oo s');
  addEventListener('pointermove', e => {
    const r = llRevEl.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return;
    lookEyes.forEach(b => { const p = b.parentElement.getBoundingClientRect(), dx = e.clientX - (p.left + p.width / 2), dy = e.clientY - (p.top + p.height / 2), a = Math.atan2(dy, dx), m = Math.min(1, Math.hypot(dx, dy) / 260) * p.width * .2;
      b.style.setProperty('--ex', (Math.cos(a) * m).toFixed(1) + 'px'); b.style.setProperty('--ey', (Math.sin(a) * m * 1.2).toFixed(1) + 'px'); });
  }, { passive: true });

  /* ---------- the notes wall ---------- */
  const NOTE_COLORS = ['#FFE98A', '#FFD1C4', '#CFE7FF', '#D9CCFF', '#C9EBD2', '#FFE0B8'];
  const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const hashStr = str => { let h = 2166136261; for (const ch of String(str)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  function avatarSVG(seed) {
    let a = hashStr(seed || 'x'); const r = () => ((a = Math.imul(a ^ (a >>> 15), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909), (a >>> 0) / 4294967296));
    const bg = ['#FFD23F', '#9FD3FF', '#FFB4A0', '#BDEBC0', '#D9CCFF', '#FFC98A'][Math.floor(r() * 6)], skin = ['#F6D2B4', '#E4AE84', '#C98B62', '#8D5A3B', '#FBE3CF'][Math.floor(r() * 5)];
    const hairC = ['#1B1B1F', '#5A3A22', '#A0703F', '#E0B35A', '#C44A2C', '#6B7A99'][Math.floor(r() * 6)], hs = Math.floor(r() * 4), ey = r() > .5, mouth = Math.floor(r() * 3);
    const hair = [`<path d="M18 30c0-10 6-17 14-17s14 7 14 17c-4-5-9-7-14-7s-10 2-14 7z" fill="${hairC}"/>`, `<path d="M17 32c-1-12 6-20 15-20s16 8 15 20l-3-6c-6 1-18 1-24 0z" fill="${hairC}"/><path d="M17 32c0 8 1 16 3 20h-4c-2-6-2-14 1-20zM47 32c0 8-1 16-3 20h4c2-6 2-14-1-20z" fill="${hairC}"/>`,
      `<path d="M19 26c2-8 8-12 13-12s11 4 13 12H19z" fill="${hairC}"/><path d="M17 26h30v4H17z" fill="${hairC}"/>`, `<circle cx="32" cy="13" r="6" fill="${hairC}"/><path d="M19 29c1-9 7-14 13-14s12 5 13 14c-5-3-8-4-13-4s-8 1-13 4z" fill="${hairC}"/>`][hs];
    const eyes = ey ? '<circle cx="27" cy="33" r="2.2" fill="#1B1B1F"/><circle cx="37" cy="33" r="2.2" fill="#1B1B1F"/>' : '<path d="M24.5 33.5q2.5-2.5 5 0M34.5 33.5q2.5-2.5 5 0" stroke="#1B1B1F" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
    const m = ['<path d="M28 40q4 4 8 0" stroke="#1B1B1F" stroke-width="1.8" fill="none" stroke-linecap="round"/>', '<ellipse cx="32" cy="41" rx="3.2" ry="2.4" fill="#1B1B1F"/>', '<path d="M27 40q5 5 10 0z" fill="#fff" stroke="#1B1B1F" stroke-width="1.4" stroke-linejoin="round"/>'][mouth];
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="${bg}"/><path d="M14 64c2-11 9-16 18-16s16 5 18 16z" fill="${['#13233A', '#FF6B4A', '#2A7BD1', '#2E9E6B', '#7B5CD6'][Math.floor(r() * 5)]}"/><rect x="28" y="42" width="8" height="8" fill="${skin}"/><ellipse cx="32" cy="33" rx="13" ry="14" fill="${skin}"/>${hair}${eyes}<circle cx="24" cy="38" r="2.4" fill="#FF8A7A" opacity=".45"/><circle cx="40" cy="38" r="2.4" fill="#FF8A7A" opacity=".45"/>${m}</svg>`;
  }
  const safePhoto = p => typeof p === 'string' && (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p) || /^v2\/[a-z0-9/_-]+\.webp$/.test(p)) ? p : '';
  const faceHTML = n => { const p = safePhoto(n.photo); return p ? `<img src="${p}" alt="">` : avatarSVG(n.avatar || n.name); };
  const fmtDate = t => { try { return new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }); } catch (_) { return ''; } };
  const nwRows = [$('#nwRow1'), $('#nwRow2')];
  let wallNotes = [], localNotes = [], freshId = null;
  try { localNotes = JSON.parse(localStorage.getItem('jc-notes') || '[]').filter(n => n && n.note); } catch (_) {}
  // company logos come from Simple Icons (free, open source), loaded only when someone types a company
  const SI = 'https://cdn.jsdelivr.net/npm/simple-icons@13';
  const coSlug = t => String(t).replace(/\+/g, 'plus').replace(/^\./, 'dot-').replace(/\./g, 'dot').replace(/&/g, 'and').replace(/ß/g, 'ss').replace(/[łŀ]/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const okBrand = b => b && /^[a-z0-9]{1,60}$/.test(b.s) && /^[0-9A-Fa-f]{6}$/.test(b.h) ? { s: b.s, h: b.h } : null;
  const logoHTML = (name, b, cls = 'co') => { b = okBrand(b); const ch = esc((String(name).trim()[0] || '?').toUpperCase());
    return b ? `<i class="${cls}" style="--bh:#${b.h}"><img src="${SI}/icons/${b.s}.svg" alt="" loading="lazy" onerror="this.replaceWith(document.createTextNode('${ch}'))"></i>` : `<i class="${cls} mono">${ch}</i>`; };
  const workHTML = n => { const co = String(n.company || '').trim(), ro = String(n.role || '').trim(); if (!co && !ro) return '';
    return `<small class="nw-work">${co ? logoHTML(co, n.brand) : ''}<span>${esc(ro)}${ro && co ? ' · ' : ''}${co ? `<em>${esc(co)}</em>` : ''}</span></small>`; };
  // keep the wall readable: no keyboard mashing, no one-word or number-only notes (the server applies the same rules)
  const KROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm', 'poiuytrewq', 'lkjhgfdsa', 'mnbvcxz'];
  const junkWord = w => { const L = w.replace(/[^A-Za-z]/g, ''); if (L.length >= 4 && KROWS.some(r => r.includes(L.toLowerCase()))) return true; if (L.length < 6) return false; let flips = 0;
    for (let i = 1; i < L.length; i++) if ((L[i] === L[i].toUpperCase()) !== (L[i - 1] === L[i - 1].toUpperCase())) flips++;
    const vowels = (L.match(/[aeiouy]/gi) || []).length / L.length, run = Math.max(0, ...(L.match(/[^aeiou]+/gi) || []).map(r => r.length));
    return (flips >= 4 && L.length >= 8) || (vowels < .25 && run >= 7 && L.length >= 8); };
  const junkText = t => String(t || '').split(/\s+/).some(junkWord);
// a note has to read like something a person meant: not interjections ("uh uh ah ah"), not the same words over and over, and with a couple of real words in it
const FILLER = new Set(['uh', 'uhh', 'uhm', 'um', 'umm', 'ah', 'aah', 'ahh', 'oh', 'ohh', 'eh', 'hm', 'hmm', 'hmmm', 'mm', 'mmm', 'huh', 'ha', 'haha', 'hahaha', 'hehe', 'heh', 'lol', 'lmao', 'blah', 'bla', 'la', 'na', 'nah', 'ya', 'yay', 'woo', 'yeah', 'yep', 'nope', 'test', 'testing', 'asdf', 'abc', 'xyz', 'zzz', 'ok', 'okay', 'hi', 'hey', 'hello', 'wow', 'yo']);
const FAKE_NAME = /^(test(ing|er|user)?\d*|asdf\w*|qwerty\w*|admin|user\d*|abc|xyz|demo|sample|fake|null|none|na|n\/a|name|anonymous|anon|xxx+|aaa+|hello|hi|hey|me|no ?one|nobody|someone|god)$/i;
const fakeName = v => FAKE_NAME.test(String(v || '').trim());
function nonsense(t) {
  const w = String(t || '').toLowerCase().match(/[\p{L}\p{M}']+/gu) || [], n = w.length;
  if (n < 2 || new Set(w).size < 2) return true;
  const uniq = new Set(w).size, fill = w.filter(x => FILLER.has(x) || /^(.)\1+$/.test(x)).length;
  const cnt = {}; w.forEach(x => { cnt[x] = (cnt[x] || 0) + 1; });
  if (fill / n >= .5) return true;                                             // uh uh ah ah
  const stutter = w.filter(x => /(\p{L}{2,3})\1/u.test(x.replace(/(\p{L})\1+/gu, '$1')) || /^(\p{L})\1$/u.test(x)).length;   // ththath, aa (a stretched "sooo" is fine)
  if (stutter >= 2 || (n >= 3 && stutter / n >= .25)) return true;
  if (n >= 4 && uniq / n < .6) return true;                                    // the same few words again and again
  if (Math.max(...Object.values(cnt)) >= 3 && Math.max(...Object.values(cnt)) / n >= .3) return true;
  if (n >= 4) { const bg = {}; for (let i = 0; i < n - 1; i++) { const k = w[i] + ' ' + w[i + 1]; bg[k] = (bg[k] || 0) + 1; } if (Math.max(...Object.values(bg)) >= 2 && uniq / n < .75) return true; }
  return w.filter(x => x.length >= 3 && !FILLER.has(x) && (/[aeiouy]/.test(x) || !/[a-z]/.test(x))).length < 2;  // at least two real words
}

// (same rules as the server) an email has to look like a real person's: proper shape, a real-looking name and domain, no throwaway or placeholder services, no common typos
const FAKE_DOMAINS = ['example.com', 'example.org', 'example.net', 'test.com', 'test.test', 'test.in', 'fake.com', 'fakemail.com', 'noemail.com', 'none.com', 'abc.com', 'asdf.com', 'xyz.com', 'domain.com', 'email.test', 'mailinator.com', 'guerrillamail.com', 'guerrillamail.net', 'sharklasers.com', '10minutemail.com', 'tempmail.com', 'temp-mail.org', 'tempmail.net', 'yopmail.com', 'trashmail.com', 'throwawaymail.com', 'getnada.com', 'maildrop.cc', 'dispostable.com', 'fakeinbox.com', 'mailnesia.com', 'mintemail.com', 'moakt.com', 'emailondeck.com', 'spamgourmet.com', 'mohmal.com', 'burnermail.io'];
const TYPO_DOMAINS = ['gmial.com', 'gamil.com', 'gmai.com', 'gmail.co', 'gmail.cm', 'gmaill.com', 'gmal.com', 'gnail.com', 'gmail.con', 'hotmial.com', 'hotmal.com', 'yaho.com', 'yahooo.com', 'yahoo.co', 'outlok.com', 'outlook.co'];
const FAKE_LOCALS = ['test', 'testing', 'fake', 'asdf', 'qwerty', 'abc', 'abcd', 'xyz', 'noreply', 'no-reply', 'nobody', 'none', 'null', 'email', 'example', 'user', 'admin', 'name', 'sample', 'demo', 'spam', 'trash'];
function emailOk(e) {
  e = String(e || '').trim().toLowerCase();
  const m = /^([a-z0-9][a-z0-9._%+-]{0,63})@((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24})$/.exec(e);
  if (!m || e.length > 120) return false;
  const [, local, domain] = m;
  if (/\.\.|\.$|^\./.test(local) || /[._%+-]{2,}/.test(local)) return false;
  if (FAKE_DOMAINS.includes(domain) || TYPO_DOMAINS.includes(domain)) return false;
  if (FAKE_LOCALS.includes(local.replace(/[0-9._-]+$/, ''))) return false;
  if ((local.match(/[a-z]/g) || []).length < 2) return false;                    // 12345@…, a@…
  if (/^(.)\1{3,}/.test(local) || /(.)\1{4,}/.test(local)) return false;
  if (/lihwak/.test(e) || /(.)\1{3,}/.test(domain)) return false;
  if (domain.split('.').slice(0, -1).some(p => p.length >= 6 && ((p.match(/[aeiou]/g) || []).length / p.length) < .2)) return false;        // aaaaa@, hellooooo@
  if (junkText(local.replace(/[0-9._%+-]+/g, ' ')) || domain.split('.').slice(0, -1).some(p => junkWord(p))) return false;  // keyboard mashing
  return true;
}

  const noteShort = t => { t = String(t || '').trim(); return t.length < 8 || t.split(/\s+/).filter(w => /\p{L}/u.test(w)).length < 2; };
  // notes taken down by hand (the server hides the same ones)
  const NOTE_BLOCK = ['lihwak', 'testing the functionality and and validation', 'ai slop', 'uh uh', 'this isss a aa hit', 'fufufafa'];
  const NOTE_HIDE = new Set(['269cd466-01aa-4799-8fd2-332bbde695b7', '7cb1429f-e7a9-41a0-8811-1780bc24e614', 'ec1b7760-f475-42fe-8dae-42d8b914c7d9']);
  const noteBlocked = n => { if (n.id && NOTE_HIDE.has(n.id)) return true; const t = [n.note, n.name, n.company, n.role].join(' ').toLowerCase(); return NOTE_BLOCK.some(w => t.includes(w)); };
  // one Tamil note on the wall, shown in English (the original was cut off at the 200-character limit)
  const NOTE_EN = [['படைப்பாற்றல், நேர்த்தியான', 'This portfolio is the finest expression of creativity, elegant design and meticulous craftsmanship. Its unique artistry and flawless creation are beautifully reflected in it.']];
  const noteEn = n => { const t = String(n.note || '').replace(/^["“\s]+/, ''), hit = NOTE_EN.find(([k]) => t.startsWith(k)); return hit ? { ...n, note: hit[1] } : n; };
  const badWords = /\b(fuck|shit|bitch|asshole|bastard|cunt|dick|pussy|slut|whore|nigger|faggot|retard|madarchod|bhenchod|chutiya|gandu|harami|randi|bsdk|mc\b|bc\b|lund|lauda)\b/i;
  const noteOk = n => !noteBlocked(n) && /\p{L}/u.test(String(n.note || '')) && !badWords.test([n.note, n.name, n.company, n.role].join(' '));
  function noteCard(n, k) {
    if (n.ghost) return `<button type="button" class="nw-card nw-ghost" data-open style="--r:${k % 2 ? 1.5 : -1.5}deg"><div><p>Your note could be here.</p><span>Write one ↗</span></div></button>`;
    const c = n._c || NOTE_COLORS[hashStr(n.id || n.name) % NOTE_COLORS.length];
    return `<figure class="nw-card${n.id === freshId ? ' fresh' : ''}" data-read tabindex="0" role="button" aria-label="Read the note from ${esc(n.name)}" style="--nc:${c};--r:${((hashStr(n.id || n.name) % 7) - 3) * .8}deg;margin:0"><p>${esc(n.note)}</p><figcaption class="nw-by"><span class="av">${faceHTML(n)}</span><span><b>${esc(n.name)}</b>${workHTML(n) || `<small>${n.local ? 'Saved on this device' : esc(fmtDate(n.at))}</small>`}</span></figcaption></figure>`;
  }
  function renderWall() {
    const seen = new Set(), all = [...localNotes.map(n => ({ ...n, local: !wallNotes.some(w => w.id === n.id) })), ...wallNotes].filter(n => { const key = n.id; if (seen.has(key)) return false; seen.add(key); return true; })
      .filter(noteOk).map(noteEn).sort((a, b) => (b.at || 0) - (a.at || 0));
    window.__wallAll = () => all; const list = all.slice(0, 40); while (list.length < 10) list.push({ ghost: true });
    const rows = [[], []]; list.forEach((n, i) => rows[i % 2].push(n));
    // there is always a blank note to write on, first in the top row and halfway along the bottom one
    if (!rows[0].some(n => n.ghost)) rows[0].unshift({ ghost: true });
    if (!rows[1].some(n => n.ghost)) rows[1].splice(Math.ceil(rows[1].length / 2), 0, { ghost: true });
    // colours: each note keeps a colour from its id, nudged so no two neighbours match (the row loops, so the last also differs from the first)
    rows.forEach(row => { const L = NOTE_COLORS.length; let prev = -1;
      row.forEach((n, i) => { if (n.ghost) { prev = -1; return; } let c = hashStr(n.id || n.name) % L; if (c === prev) c = (c + 1) % L; n._ci = c; n._c = NOTE_COLORS[c]; prev = c; });
      const ns = row.filter(n => !n.ghost), f = ns[0], l = ns[ns.length - 1];
      if (ns.length > 2 && f._ci === l._ci) { l._ci = (l._ci + 1) % L; if (l._ci === ns[ns.length - 2]._ci) l._ci = (l._ci + 1) % L; l._c = NOTE_COLORS[l._ci]; } });
    rows.forEach((r, k) => { const html = r.map((n, i) => noteCard(n, i + k)).join(''); nwRows[k].innerHTML = html + html; nwRows[k].style.setProperty('--dur', Math.max(40, r.length * 11) + 's'); });
    requestAnimationFrame(() => $$('.nw-card[data-read] > p', $('#notes')).forEach(p => p.parentNode.classList.toggle('clip', p.scrollHeight > p.clientHeight + 2)));
    $$('.nw-track > .nw-card', $('#notes')).forEach((c, i) => { if (i >= 0 && c.closest('.nw-track') && [...c.parentNode.children].indexOf(c) >= c.parentNode.children.length / 2) c.setAttribute('aria-hidden', 'true'); });
  }
  renderWall();
  // shared storage: the artifact's database when this viewer may write, otherwise this device only
  let noteDb = null, noteUid = null, noteCanWrite = false;
  (async () => {
    if (!(window.claude && window.claude.use)) return;
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    if (!db) return; noteDb = db;
    try { noteUid = user ? await user.id() : null; const cw = user ? await user.can('data.write') : null; noteCanWrite = !!noteUid && cw !== false; } catch (_) {}
    db.collection('notes').orderBy('at', 'desc').limit(60).onSnapshot(snap => { wallNotes = snap.docs.map(d => ({ id: d.id, ...d.data() })).filter(n => n && typeof n.note === 'string'); renderWall(); }, () => {});
  })();
  // on the live site: the shared wall lives at /api/notes, so every browser and device sees the same notes
  let noteApi = false;
  const loadWall = async () => {
    try { const r = await fetch('/api/notes', { cache: 'no-store' }); if (!r.ok) return; const d = await r.json(); if (!d || !Array.isArray(d.notes)) return;
      noteApi = true; wallNotes = d.notes.filter(n => n && typeof n.note === 'string'); renderWall(); } catch (_) {}
  };
  if (!(window.claude && window.claude.use) && location.protocol.startsWith('http')) {
    loadWall(); setInterval(() => { if (!document.hidden) loadWall(); }, 30000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) loadWall(); });
  }
  const nwModal = $('#nwModal'), nwForm = $('#nwForm'), nwAv = $('#nwAv'), nwErr = $('#nwErr'), nwFine = $('#nwFine');
  document.body.appendChild(nwModal); // lifted out of the section so no stacking context can clip it
  let nwSeed = Math.random().toString(36).slice(2, 9), nwPhoto = '';
  const drawAv = () => { nwAv.innerHTML = nwPhoto ? `<img src="${nwPhoto}" alt="">` : avatarSVG(nwSeed); $('#nwClear').hidden = !nwPhoto; };
  function openNotes() { $('#nwDone').hidden = true; nwForm.classList.remove('done'); drawAv(); nwErr.textContent = ''; nwFine.textContent = noteCanWrite || noteApi ? 'Your email stays private. Your name, photo and note go up on the wall.' : 'Your email stays private. Notes save on this device; the live public wall needs server storage connected on Vercel.'; nwModal.classList.add('open'); lenis && lenis.stop(); document.documentElement.style.overflow = 'hidden'; setTimeout(() => $('#nwName').focus(), 200); }
  function closeNotes() { nwModal.classList.remove('open'); lenis && lenis.start(); document.documentElement.style.overflow = ''; $('#nwOpen').focus({ preventScroll: true }); }
  $('#nwOpen').addEventListener('click', openNotes);
  $('#notes').addEventListener('click', e => { if (e.target.closest('[data-open]')) openNotes(); const c = e.target.closest('[data-read]'); if (c) readNote(c); });
  $('#notes').addEventListener('keydown', e => { const c = e.target.closest('[data-read]'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); readNote(c); } });
  // tap a note to read all of it: the same card, bigger and never cut off
  const nwRead = document.createElement('div'); nwRead.className = 'nw-read'; nwRead.setAttribute('role', 'dialog'); nwRead.setAttribute('aria-modal', 'true'); nwRead.setAttribute('aria-label', 'Note'); document.body.appendChild(nwRead);
  let readFrom = null;
  function readNote(c) { readFrom = c; nwRead.innerHTML = `<div class="nw-rd" style="${c.getAttribute('style').replace(/margin:0/, '')}">${c.innerHTML}<button type="button" class="nw-rd-x" aria-label="Close">&times;</button></div>`;
    nwRead.classList.add('open'); lenis && lenis.stop(); $('.nw-rd-x', nwRead).focus({ preventScroll: true }); }
  function closeRead() { if (!nwRead.classList.contains('open')) return; nwRead.classList.remove('open'); lenis && lenis.start(); readFrom && readFrom.focus({ preventScroll: true }); }
  nwRead.addEventListener('click', e => { if (e.target === nwRead || e.target.closest('.nw-rd-x')) closeRead(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeRead(); });

  // view all notes: every note at once, pinned in a grid, scrolling on as you go
  (() => {
    const btn = $('#nwView'); if (!btn) return;
    const m = document.createElement('div'); m.className = 'nw-all'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'nwAllT'); m.setAttribute('aria-hidden', 'true'); m.dataset.lenisPrevent = '';
    m.innerHTML = '<div class="nw-all-h"><div><h3 id="nwAllT">The wall</h3><small id="nwAllN"></small></div><button type="button" class="nw-all-x" aria-label="Close">&times;</button></div><div class="nw-all-body"><div class="nw-all-grid"></div><div class="nw-all-more"></div></div>';
    document.body.appendChild(m);
    const body = $('.nw-all-body', m), grid = $('.nw-all-grid', m), more = $('.nw-all-more', m), CH = 24; let list = [], shown = 0, io = null;
    const fill = () => { const cols = Math.max(1, getComputedStyle(grid).gridTemplateColumns.split(' ').length), L = NOTE_COLORS.length;
      const part = list.slice(shown, shown + CH); grid.insertAdjacentHTML('beforeend', part.map((n, j) => { const i = shown + j; return noteCard({ ...n, _c: NOTE_COLORS[(i + Math.floor(i / cols)) % L] }, i); }).join('')); shown += part.length;
      $$('.nw-card[data-read] > p', grid).forEach(p => p.parentNode.classList.toggle('clip', p.scrollHeight > p.clientHeight + 2)); };
    let last = null;
    const open = () => { list = (window.__wallAll ? window.__wallAll() : []); grid.innerHTML = ''; shown = 0; $('#nwAllN').textContent = list.length + (list.length === 1 ? ' note' : ' notes') + ' pinned'; fill(); body.scrollTop = 0;
      last = document.activeElement; m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); document.documentElement.style.overflow = 'hidden'; setTimeout(() => $('.nw-all-x', m).focus({ preventScroll: true }), 80);
      if (window.IntersectionObserver) { io = new IntersectionObserver(es => { if (es[0].isIntersecting && shown < list.length) fill(); }, { root: body, rootMargin: '400px' }); io.observe(more); } };
    const close = () => { if (!m.classList.contains('open')) return; m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); io && io.disconnect(); lenis && lenis.start(); document.documentElement.style.overflow = ''; last && last.focus && last.focus({ preventScroll: true }); };
    btn.addEventListener('click', open);
    m.addEventListener('click', e => { if (e.target.closest('.nw-all-x')) { close(); return; } const c = e.target.closest('[data-read]'); if (c) { readNote(c); return; } if (!e.target.closest('.nw-card, .nw-all-h')) close(); });
    m.addEventListener('keydown', e => { const c = e.target.closest('[data-read]'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); readNote(c); } });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !nwRead.classList.contains('open')) close(); }, true);
  })();
  $('#nwClose').addEventListener('click', closeNotes);
  $('#nwHome').addEventListener('click', () => { closeNotes(); if (lenis) lenis.scrollTo(0, { duration: reduce ? 0 : 1.6 }); else scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
  nwModal.addEventListener('click', e => { if (e.target === nwModal) closeNotes(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && nwModal.classList.contains('open')) closeNotes(); });
  $('#nwShuffle').addEventListener('click', () => { nwPhoto = ''; nwSeed = Math.random().toString(36).slice(2, 9); drawAv(); });
  $('#nwClear').addEventListener('click', () => { nwPhoto = ''; $('#nwPhoto').value = ''; drawAv(); });
  $('#nwNote').addEventListener('input', e => { $('#nwCount').textContent = `${e.target.value.length} / 200`; });
  // where do you work: suggestions with logos, exact matches pick up the brand automatically
  const nwCo = $('#nwCo'), nwSug = $('#nwSug'), nwLg = $('#nwLg');
  let coList = null, coLoading = null, coBrand = null, sugAt = -1, sugItems = [];
  const loadCo = () => coLoading || (coLoading = fetch(`${SI}/_data/simple-icons.json`).then(r => r.json()).then(d => { coList = (d.icons || d).map(x => ({ t: x.title, s: x.slug || coSlug(x.title), h: x.hex, a: [].concat((x.aliases && x.aliases.aka) || []) })); }).catch(() => { coList = []; }));
  function setBrand(b) { coBrand = b; nwLg.innerHTML = b ? logoHTML(b.t, b, 'co').replace(/^<i class="co"/, '<i class="co"') : ''; nwLg.classList.toggle('on', !!b); nwCo.parentElement.classList.toggle('has', !!b); }
  function closeSug() { nwSug.hidden = true; nwCo.setAttribute('aria-expanded', 'false'); sugAt = -1; }
  function showSug() {
    const q = nwCo.value.trim().toLowerCase(); if (!coList || q.length < 1) { closeSug(); return; }
    const starts = [], has = [];
    for (const x of coList) { const t = x.t.toLowerCase(); if (t.startsWith(q) || x.a.some(a => a.toLowerCase().startsWith(q))) starts.push(x); else if (q.length > 2 && t.includes(q)) has.push(x); if (starts.length > 6) break; }
    sugItems = [...starts, ...has].slice(0, 6); sugAt = -1;
    if (!sugItems.length) { closeSug(); return; }
    nwSug.innerHTML = sugItems.map((x, i) => `<li role="option" id="nwSug${i}" data-i="${i}">${logoHTML(x.t, x)}<span>${esc(x.t)}</span></li>`).join('');
    nwSug.hidden = false; nwCo.setAttribute('aria-expanded', 'true');
  }
  function pickSug(i) { const x = sugItems[i]; if (!x) return; nwCo.value = x.t; setBrand(x); closeSug(); $('#nwRole').focus(); }
  nwCo.addEventListener('focus', () => { loadCo().then(() => { if (document.activeElement === nwCo) showSug(); }); });
  nwCo.addEventListener('input', () => { const v = nwCo.value.trim().toLowerCase(); const exact = coList && coList.find(x => x.t.toLowerCase() === v); setBrand(exact || null); if (coList) showSug(); else loadCo().then(showSug); });
  nwCo.addEventListener('keydown', e => { if (nwSug.hidden) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sugAt = (sugAt + (e.key === 'ArrowDown' ? 1 : -1) + sugItems.length) % sugItems.length; $$('li', nwSug).forEach((li, i) => li.classList.toggle('on', i === sugAt)); nwCo.setAttribute('aria-activedescendant', 'nwSug' + sugAt); }
    else if (e.key === 'Enter' && sugAt >= 0) { e.preventDefault(); pickSug(sugAt); }
    else if (e.key === 'Escape') { e.stopPropagation(); closeSug(); } });
  nwSug.addEventListener('mousedown', e => { const li = e.target.closest('li'); if (li) { e.preventDefault(); pickSug(+li.dataset.i); } });
  nwCo.addEventListener('blur', () => setTimeout(closeSug, 120));
  $('#nwPhoto').addEventListener('change', e => {
    const f = e.target.files && e.target.files[0]; if (!f || !/^image\//.test(f.type)) return;
    const url = URL.createObjectURL(f), im = new Image();
    im.onload = () => { const S = 160, cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d'), m = Math.min(im.width, im.height);
      g.drawImage(im, (im.width - m) / 2, (im.height - m) / 2, m, m, 0, 0, S, S); nwPhoto = cv.toDataURL('image/jpeg', .82); URL.revokeObjectURL(url); drawAv(); };
    im.onerror = () => { URL.revokeObjectURL(url); nwErr.textContent = 'That image didn’t load. Try another one.'; };
    im.src = url;
  });
  nwForm.addEventListener('submit', async e => {
    e.preventDefault();
    const name = $('#nwName').value.trim(), email = $('#nwEmail').value.trim(), note = $('#nwNote').value.trim();
    if (!name) { nwErr.textContent = 'Add your name.'; $('#nwName').focus(); return; }
    if (!emailOk(email)) { nwErr.textContent = 'That doesn’t look like a real email. Use your own address.'; $('#nwEmail').focus(); return; }
    if (!note) { nwErr.textContent = 'Write a little something.'; $('#nwNote').focus(); return; }
    const badWords = /\b(fuck|shit|bitch|asshole|bastard|cunt|dick|pussy|slut|whore|nigger|faggot|retard|madarchod|bhenchod|chutiya|gandu|harami|randi|bsdk|mc\b|bc\b|lund|lauda)\b/i;
    const allText = [name, note, $('#nwCo').value, $('#nwRole').value].join(' ');
    if (badWords.test(allText)) { nwErr.textContent = 'Please keep it respectful.'; $('#nwNote').focus(); return; }
    if (junkText(note)) { nwErr.textContent = 'That doesn\'t look like a real note. Try again?'; $('#nwNote').focus(); return; }
    const go = $('#nwGo'); go.disabled = true; nwErr.textContent = '';
    const company = $('#nwCo').value.trim().slice(0, 40), role = $('#nwRole').value.trim().slice(0, 40);
    // no logo picked? still try to recognise the company by name, alias or its Simple Icons slug
    if (company && !coBrand) { await loadCo(); const q = company.toLowerCase(), qs = coSlug(company);
      coBrand = (coList || []).find(x => x.t.toLowerCase() === q || x.s === qs || x.a.some(a => a.toLowerCase() === q)) || null;
      if (!coBrand) { const hit = (coList || []).filter(x => x.t.toLowerCase().startsWith(q)); if (q.length > 2 && hit.length === 1) coBrand = hit[0]; } }
    const brand = okBrand(coBrand);
    const body = { name: name.slice(0, 40), note: note.slice(0, 200), photo: nwPhoto, avatar: nwSeed, at: Date.now(), ...(company && { company }), ...(role && { role }), ...(company && brand && { brand }) };
    let saved = false;
    if (noteDb && noteCanWrite) {
      try { await noteDb.doc('notes/' + noteUid).set(body); try { await noteDb.doc('contacts/' + noteUid).set({ name: body.name, email, at: body.at }); } catch (_) {} freshId = noteUid; saved = true; }
      catch (err) { if (err && err.code === 'quota_exceeded') { nwErr.textContent = 'The wall is full right now. Try again later.'; go.disabled = false; return; } noteCanWrite = false; }
    }
    if (!saved && location.protocol.startsWith('http')) {
      try {
        const r = await fetch('/api/notes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, email }) });
        const d = await r.json().catch(() => ({}));
        if (r.status === 429) { nwErr.textContent = 'You’ve pinned a few already. Try again in an hour.'; go.disabled = false; return; }
        if (r.status === 400) { nwErr.textContent = d.error === 'email' ? 'That doesn’t look like a real email. Use your own address.' : 'That doesn’t look like a real note. Try again.'; go.disabled = false; return; }
        if (r.ok && d && d.note) { wallNotes = [d.note, ...wallNotes.filter(n => n.id !== d.note.id)]; freshId = d.note.id; saved = true; noteApi = true; }
        else { nwErr.textContent = 'Couldn’t save to the live wall (' + (d.error || ('http ' + r.status)) + '). Try again.'; go.disabled = false; return; }
      } catch (_) { nwErr.textContent = 'Couldn’t reach the live wall. Check connection and try again.'; go.disabled = false; return; }
    }
    // keep a copy on this device too
    if (saved) { const id = freshId; localNotes = [{ id, ...body }, ...localNotes.filter(n => n.id !== id)].slice(0, 5); try { localStorage.setItem('jc-notes', JSON.stringify(localNotes)); } catch (_) {} }
    if (!saved) { const id = 'local-' + body.at; localNotes = [{ id, ...body }, ...localNotes].slice(0, 5); freshId = id; try { localStorage.setItem('jc-notes', JSON.stringify(localNotes)); } catch (_) {} }
    renderWall(); go.disabled = false; nwForm.reset(); setBrand(null); nwPhoto = ''; $('#nwCount').textContent = '0 / 200';
    window.__sfx && window.__sfx('pin'); $('#nwDoneT').textContent = 'Pinned, ' + name.split(/\s+/)[0] + '.'; nwForm.classList.add('done'); $('#nwDone').hidden = false; setTimeout(() => $('.nw-follow', nwForm).focus({ preventScroll: true }), 120);
  });

  /* ---------- sound effects (small clips from ElevenLabs, loaded after the first tap) ---------- */
  (() => {
    const NAMES = { click: 1, hover: .35, close: .6, pin: .6, bell: .55, toggle: .65 }, WAV = { click: 1, hover: 1, close: 1, toggle: 1 };
    let ctx = null, master = null, bufs = {}, loading = false, last = {}, muted = false;
    try { muted = localStorage.getItem('ms-sfx') === '0'; } catch (_) {}
    const btn = $('#sfxBtn');
    const paint = () => { if (!btn) return; btn.setAttribute('aria-pressed', String(!muted)); btn.setAttribute('aria-label', muted ? 'Sound effects off' : 'Sound effects on'); };
    const load = () => { if (loading) return; loading = true;
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 1; master.connect(ctx.destination); } catch (_) { return; }
      Object.keys(NAMES).forEach(n => fetch(`/v2/sfx/${n}.${WAV[n] ? 'wav' : 'mp3'}`).then(r => r.arrayBuffer()).then(b => new Promise((ok, no) => ctx.decodeAudioData(b, ok, no))).then(buf => { bufs[n] = buf; }).catch(() => {})); };
    const play = (n, opts = {}) => { if (muted || document.hidden || !ctx || !bufs[n]) return; const now = performance.now(), gap = n === 'hover' ? 130 : 45; if (last[n] && now - last[n] < gap) return; last[n] = now;
      if (ctx.state === 'suspended') ctx.resume();
      const src = ctx.createBufferSource(), g = ctx.createGain(); src.buffer = bufs[n]; src.playbackRate.value = n === 'click' || n === 'hover' ? .97 + Math.random() * .06 : 1; g.gain.value = (NAMES[n] || .5) * (opts.v || 1);
      src.connect(g); g.connect(master); src.start(); };
    window.__sfx = play;
    const unlock = () => { load(); if (ctx && ctx.state === 'suspended') ctx.resume(); };
    addEventListener('pointerdown', unlock, { capture: true, once: false, passive: true }); addEventListener('keydown', unlock, { capture: true, passive: true });
    if (btn) btn.addEventListener('click', e => { e.stopPropagation(); muted = !muted; try { localStorage.setItem('ms-sfx', muted ? '0' : '1'); } catch (_) {} paint(); if (!muted) { unlock(); setTimeout(() => play('click'), 60); } });
    paint();
    const CLOSE = '.cs-close, .nw-x, .nw-rd-x, .wop-x, .nw-all-x, #s-x, .sheet .x, .bk-x';
    const TAP = 'a, button, summary, [role="button"], label[for]';
    document.addEventListener('click', e => { const t = e.target; if (!t.closest || t.closest('#sfxBtn, [data-nosound]')) return;
      if (t.closest(CLOSE)) play('close'); else if (t.closest('.theme-btn')) play('toggle'); else if (t.closest(TAP)) play('click'); }, true);
    // hovering the portfolio: map pins and the cards in the box
    let lastEl = null;
    document.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const el = e.target.closest && e.target.closest('.pin:not(.ph-pin), .wk'); if (el && el !== lastEl) play('hover'); lastEl = el || null; }, true);
  })();

  /* ---------- custom cursor (mouse only) ---------- */
  (() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ball = document.createElement('div'); ball.className = 'cc-ball off'; ball.setAttribute('aria-hidden', 'true'); ball.appendChild(document.createElement('i')); const word = document.createElement('b'); ball.appendChild(word); document.body.appendChild(ball);
    const CLICK = 'a, button, summary, select, label, [role="button"], [data-read], [data-open], [data-case], .pin, .hot, .wk';
    const TEXT = 'input, textarea, select, [contenteditable="true"], iframe';
    // a short word on the few big targets where it isn't obvious what a click does (checked once per element, never while moving)
    const WORDS = [['.cs-close, .nw-x, .nw-rd-x, .wop-x, .nw-all-x, #s-x, .sheet .x, .bk-x', 'Close'], ['#jcNext', 'Next'], ['#jcPrev', 'Prev'], ['.nw-card[data-read]', 'Read'], ['.nw-ghost, #nwOpen', 'Write'], ['.pin, .ph-pin', 'Open'], ['[data-case], .wk, .jc-more, #nwView', 'View'], ['.sticky', 'Drag'], ['.theme-btn', 'Theme'], ['a[data-book]', 'Book']];
    let x = 0, y = 0, rx = 0, ry = 0, on = false, raf = 0;
    const loop = () => { rx += (x - rx) * (still ? 1 : .28); ry += (y - ry) * (still ? 1 : .28);
      ball.style.transform = `translate3d(${rx}px, ${ry}px, 0)`; raf = Math.abs(x - rx) + Math.abs(y - ry) > .2 ? requestAnimationFrame(loop) : 0; };
    const show = v => ball.classList.toggle('off', !v);
    addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; x = e.clientX; y = e.clientY;
      if (!on) { on = true; rx = x; ry = y; root.classList.add('cc'); show(true); } if (!raf) raf = requestAnimationFrame(loop); }, { passive: true });
    document.addEventListener('pointerover', e => { if (!on || e.pointerType !== 'mouse') return; const t = e.target;
      if (t.closest && t.closest(TEXT)) { show(false); return; } show(true); let hit = t.closest && WORDS.find(([q]) => t.closest(q)); let txt = hit ? hit[1] : '';
      if (!hit && t.closest) { const b = t.closest('button, a'); if (b) { const lab = (b.getAttribute('aria-label') || b.textContent || '').trim(); if (/^(next|continue)/i.test(lab)) txt = 'Next'; else if (/^(prev|back|previous)/i.test(lab)) txt = 'Prev'; } if (txt) hit = true; }
      word.textContent = txt; ball.classList.toggle('lbl', !!hit); ball.classList.toggle('link', !hit && !!(t.closest && t.closest(CLICK))); }, true);
    document.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') ball.classList.add('down'); }, true);
    addEventListener('pointerup', () => ball.classList.remove('down'), true);
    root.addEventListener('mouseleave', () => show(false)); root.addEventListener('mouseenter', () => on && show(true));
  })();

  /* ---------- browsers without text-wrap: pretty: glue the last two words of each line of copy ---------- */
  if (!(window.CSS && CSS.supports && CSS.supports('text-wrap', 'pretty'))) {
    const glue = root => root.querySelectorAll('p, li, figcaption, blockquote, small, h1, h2, h3, h4, h5').forEach(el => {
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let last = null; for (let n; (n = w.nextNode());) if (n.textContent.trim()) last = n;
      if (last && /\S \S+\s*$/.test(last.textContent)) last.textContent = last.textContent.replace(/ (\S+\s*)$/, '\u00A0$1'); });
    glue(document); new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && glue(n)))).observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- visitors: counted once per browser ---------- */
  (() => {
    const el = document.getElementById('vc'); if (!el || !location.protocol.startsWith('http') || (window.claude && window.claude.use)) return;
    const MIN = 100; let counted = false; try { counted = !!localStorage.getItem('jc-counted'); } catch (_) {}
    let show = n => { if (!(n >= MIN)) return; const b = el.querySelector('b'), t0 = performance.now(), D = reduce ? 0 : 1200;
      el.classList.add('in'); const tick = now => { const k = D ? Math.min(1, (now - t0) / D) : 1, e = 1 - Math.pow(1 - k, 3); const v = Math.round(n * e); b.textContent = innerWidth < 860 && v >= 1000 ? (Math.floor(v / 100) / 10).toFixed(1).replace(/\.0$/, '') + 'k' : v.toLocaleString('en-IN'); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); };
    // sits just left of the theme button (and of the music pill while it's showing), centred on the same row
    const tb = document.getElementById('themeBtn'), np = document.getElementById('np');
    const GAP = 16;
    const place = () => { if (innerWidth < 860) { el.style.height = el.style.right = el.style.top = ''; el.classList.remove('tight'); return; }   // phones: a pill just above the nav (CSS)
      const c = getComputedStyle(tb); let edge = parseFloat(c.right) + tb.offsetWidth;  // resting layout, not mid-animation
      if (np && !np.hidden && np.offsetWidth) { np.style.right = Math.round(edge + GAP) + 'px'; edge += GAP + np.offsetWidth; }
      el.style.height = tb.offsetHeight + 'px'; el.style.right = Math.round(edge + GAP) + 'px'; el.style.top = c.top;
      // if it would run into the avatar on the left, show just the number
      const logo = document.querySelector('.bar .logo'), lr = logo && logo.offsetWidth ? logo.getBoundingClientRect().right + 8 : 0;
      el.classList.remove('tight'); if (lr && el.getBoundingClientRect().left < lr) el.classList.add('tight'); };
    addEventListener('resize', place); addEventListener('themechange', () => setTimeout(place, 50));
    // the count is for the landing view only: gone on phones at the first scroll, on laptops once the hero is behind you
    const hero = document.getElementById('top');
    const away = () => { const want = innerWidth < 860 ? scrollY > 24 : !!hero && hero.getBoundingClientRect().bottom < innerHeight * .85; if (want !== el.classList.contains('away')) el.classList.toggle('away', want); };
    addEventListener('scroll', away, { passive: true }); addEventListener('resize', away); away();
    if (np) new MutationObserver(place).observe(np, { attributes: true, attributeFilter: ['hidden', 'class'] });
    if (document.fonts) document.fonts.ready.then(place);
    const show0 = show; show = n => { place(); show0(n); };
    setTimeout(async () => { try {
      const r = await fetch('/api/visits', { method: counted ? 'GET' : 'POST', cache: 'no-store' }); if (!r.ok) return; const d = await r.json();
      if (!counted) try { localStorage.setItem('jc-counted', '1'); } catch (_) {}
      show(d && d.count); } catch (_) {} }, 1800);
  })();

  /* ---------- birds around the heading: a loose flock that wanders, flaps and glides ---------- */
  (() => {
    const box = $('#skyBirds'), copy = $('#heroCopy'); if (!box || reduce) return;
    const B = Array.from({ length: mobile ? 1 : 2 }, (_, i) => {
      const el = document.createElement('div'); el.className = 'sb'; const sz = (mobile ? 18 : 22) + Math.random() * 14; el.style.width = sz + 'px'; el.style.setProperty('--fl', (.32 + Math.random() * .26).toFixed(2) + 's');
      el.innerHTML = '<svg viewBox="0 0 24 12"><path class="w" d="M1 7Q6 1 12 7Q18 1 23 7"/></svg>'; box.appendChild(el);
      return { el, x: Math.random() * vw * .6, y: vh * (.05 + Math.random() * .3), a: Math.random() * Math.PI * 2, v: 34 + Math.random() * 26, t: Math.random() * 10, g: 0 };
    });
    let last = performance.now();
    (function fly(now) {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      if (Y() < vh && !box.parentElement.classList.contains('still')) {
        const r = copy.getBoundingClientRect(), L = Math.max(0, r.left - 60), R = Math.min(vw, r.right + vw * .12), T = Math.max(20, r.top - vh * .14), Bo = Math.min(vh * .62, r.bottom + vh * .06);
        const cx = B.reduce((s, b) => s + b.x, 0) / B.length, cy = B.reduce((s, b) => s + b.y, 0) / B.length;
        B.forEach(b => {
          b.t += dt; let tx = Math.cos(b.a), ty = Math.sin(b.a);
          b.a += (Math.sin(b.t * .7 + b.v) * .9 + Math.sin(b.t * 1.9) * .4) * dt;
          const want = (dx, dy) => { const da = Math.atan2(dy, dx) - b.a; b.a += Math.atan2(Math.sin(da), Math.cos(da)) * dt * 1.4; };
          if (b.x < L || b.x > R || b.y < T || b.y > Bo) want((L + R) / 2 - b.x, (T + Bo) / 2 - b.y);
          else if (Math.hypot(cx - b.x, cy - b.y) > 90) want(cx - b.x, cy - b.y);
          if (b.g > 0) b.g -= dt; else if (Math.random() < dt * .4) b.g = 1.6 + Math.random() * 2;
          const sp = b.v * (b.g > 0 ? .85 : 1); b.x += Math.cos(b.a) * sp * dt; b.y += Math.sin(b.a) * sp * dt * .55;
          b.el.classList.toggle('glide', b.g > 0);
          const flip = Math.cos(b.a) < 0 ? -1 : 1, tilt = Math.sin(b.a) * 14 * flip;
          b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) scaleX(${flip}) rotate(${tilt.toFixed(1)}deg)`;
        });
      }
      requestAnimationFrame(fly);
    })(last);
  })();

  /* ---------- music on the hill: soft generative lo-fi, made live in the browser ---------- */
  (() => {
    const radio = $('#radio'), pinR = $('#radioPin'), lbl = $('.rpl', pinR);
    if (!radio || !pinR) return;
    let played = false, ac = null, out = null, bus = null, drums = null, on = false, timer = 0, nextBeat = 0, beat = 0, stopT = 0, crackle = null, noise = null;
    const BPM = 78, SPB = 60 / BPM, SW = .6;
    const CH = [[50, 53, 57, 60, 64], [43, 53, 57, 59, 64], [48, 52, 55, 59, 62], [45, 52, 55, 60, 64]], ROOT = [38, 31, 36, 33];
    const PENT = [69, 72, 74, 76, 79, 81, 84];
    const hz = m => 440 * Math.pow(2, (m - 69) / 12);
    function build() {
      const AC = window.AudioContext || window.webkitAudioContext; try { ac = new AC({ latencyHint: 'playback' }); } catch (_) { ac = new AC(); }
      out = ac.createGain(); out.gain.value = 0;
      const tape = ac.createBiquadFilter(); tape.type = 'lowpass'; tape.frequency.value = 3400; tape.Q.value = .3;
      const verb = ac.createConvolver(), len = ac.sampleRate * 1.6, ir = ac.createBuffer(2, len, ac.sampleRate);
      for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
      verb.buffer = ir; const wet = ac.createGain(); wet.gain.value = .28;
      bus = ac.createGain(); bus.connect(tape); bus.connect(verb); verb.connect(wet); wet.connect(tape);
      drums = ac.createGain(); drums.gain.value = .9; drums.connect(tape);
      tape.connect(out); out.connect(ac.destination);
      noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const nd = noise.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    }
    // a soft electric piano: sine with a touch of FM and a slow warble
    function keys(m, t, dur, vol) {
      const o = ac.createOscillator(), mo = ac.createOscillator(), mg = ac.createGain(), g = ac.createGain(), trem = ac.createOscillator(), tg = ac.createGain();
      o.frequency.value = hz(m); mo.frequency.value = hz(m) * 2; mg.gain.value = hz(m) * .35; mo.connect(mg); mg.connect(o.frequency);
      trem.frequency.value = 4.2; tg.gain.value = vol * .18; trem.connect(tg); tg.connect(g.gain);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(vol * .45, t + .9); g.gain.linearRampToValueAtTime(0, t + dur);
      o.connect(g); g.connect(bus); [o, mo, trem].forEach(x => { x.start(t); x.stop(t + dur + .05); });
    }
    function bass(m, t, dur) { const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(); o.type = 'triangle'; o.frequency.value = hz(m); f.type = 'lowpass'; f.frequency.value = 420;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.2, t + .02); g.gain.exponentialRampToValueAtTime(.08, t + dur * .8); g.gain.linearRampToValueAtTime(0, t + dur); o.connect(f); f.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + .05); }
    function bell(m, t) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = hz(m); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.04, t + .01); g.gain.exponentialRampToValueAtTime(.0008, t + 2.4); o.connect(g); g.connect(bus); o.start(t); o.stop(t + 2.5); }
    function kick(t) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(42, t + .14); g.gain.setValueAtTime(.55, t); g.gain.exponentialRampToValueAtTime(.001, t + .38); o.connect(g); g.connect(drums); o.start(t); o.stop(t + .4); }
    function hit(t, { f = 1800, type = 'bandpass', q = .8, vol = .2, dec = .18 } = {}) { const n = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = noise; fl.type = type; fl.frequency.value = f; fl.Q.value = q;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dec); n.connect(fl); fl.connect(g); g.connect(drums); n.start(t, Math.random() * .5); n.stop(t + dec + .02); }
    function snare(t) { hit(t, { f: 1700, q: .7, vol: .22, dec: .22 }); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 185; g.gain.setValueAtTime(.08, t); g.gain.exponentialRampToValueAtTime(.001, t + .1); o.connect(g); g.connect(drums); o.start(t); o.stop(t + .12); }
    function schedule() {
      if (nextBeat < ac.currentTime + .05) nextBeat = ac.currentTime + .08;
      while (nextBeat < ac.currentTime + 2.5) {
        const t = nextBeat, bi = beat % 4, bar = Math.floor(beat / 4), c = bar % 4, ch = CH[c];
        if (bi === 0) { ch.forEach((m, i) => keys(m, t + i * .012, SPB * 3.6, .05)); bass(ROOT[c], t, SPB * 1.4); }
        if (bi === 2) { if (Math.random() < .7) ch.slice(1).forEach((m, i) => keys(m, t + SPB * SW + i * .01, SPB * 1.2, .032)); bass(ROOT[c] + 7, t + SPB * SW, SPB * .9); }
        if (bi === 0 || (bi === 2 && Math.random() < .5)) kick(t); if (bi === 1 && Math.random() < .35) kick(t + SPB * SW);
        if (bi === 1 || bi === 3) snare(t + .012);
        hit(t, { f: 7800, type: 'highpass', q: .4, vol: .07, dec: .05 }); hit(t + SPB * SW, { f: 7800, type: 'highpass', q: .4, vol: Math.random() < .5 ? .035 : .055, dec: .04 });
        if (Math.random() < .3) bell(PENT[Math.floor(Math.random() * PENT.length)], t + (Math.random() < .5 ? 0 : SPB * SW));
        nextBeat += SPB; beat++;
      }
    }
    function start() {
      if (!ac) build(); if (ac.state === 'suspended') ac.resume();
      clearTimeout(stopT); on = true; played = true; nextBeat = Math.max(nextBeat, ac.currentTime + .1);
      const now = ac.currentTime; out.gain.cancelScheduledValues(now); out.gain.setValueAtTime(out.gain.value, now); out.gain.linearRampToValueAtTime(.6, now + 2);
      schedule(); clearInterval(timer); timer = setInterval(schedule, 300);
      ui();
    }
    function stop() {
      on = false; const now = ac.currentTime; out.gain.cancelScheduledValues(now); out.gain.setValueAtTime(out.gain.value, now); out.gain.linearRampToValueAtTime(0, now + 1.4);
      stopT = setTimeout(() => { clearInterval(timer); ac.suspend(); nextBeat = 0; }, 1500);
      ui();
    }
    function ui() {
      radio.classList.toggle('on', on); pinR.classList.toggle('on', on); pinR.setAttribute('aria-pressed', on); lbl.textContent = on ? 'Now playing' : 'Play some music';
    }
    const toggle = e => { e && e.stopPropagation(); on ? stop() : start(); };
    ui();
    pinR.addEventListener('click', toggle); radio.addEventListener('click', toggle);
  })();


  /* ---------- keycaps: they work on your keyboard too ---------- */
  const keysMat = $('#keysMat');
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea/i.test(document.activeElement.tagName)) return;
    const r = keysMat.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
    const k = $(`.key[data-k="${e.key.toLowerCase()}"]`, keysMat); if (!k) return;
    k.classList.add('down'); setTimeout(() => { k.classList.remove('down'); k.target ? window.open(k.href, '_blank', 'noopener') : (location.href = k.href); }, 170);
  });

  /* ---------- nav ---------- */
  $$('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); unfocus(); const id = a.dataset.go; goTo(id === 'top' ? 0 : id === 'work' ? top($('#boxTrack')) : top($('#' + id)) + (id === 'journey' ? 4 : 0)); }));

  /* ---------- loop ---------- */
  function layout() {
    vw = innerWidth; vh = innerHeight; mobile = vw < 860;
    navTops = []; navOn = undefined;
    layoutValley(); layoutStory(); layoutJourney(); layoutBrand(); layoutStack(); layoutLL(); layoutProc(); boxScale();
  }
  let last = performance.now();
  // fold a finished scene down to one screen, keeping what's on screen exactly where it is
  function fold(k, el, ref, extra) {
    if (DONE[k] || el.getBoundingClientRect().bottom > vh + 2) return;
    const y = Y(), before = top(ref);
    el.style.height = '100vh'; el.style.height = '100svh'; if (extra) extra();
    DONE[k] = 1; const delta = before - top(ref);
    if (lenis) lenis.scrollTo(y - delta, { immediate: true, force: true }); else scrollTo(0, y - delta);
    layout();
  }
  function frame(t) {
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    if (lenis) lenis.raf(t);
    let y = Y();
    fold('v', valley, $('#journey'), () => { story.style.marginTop = '0px'; });
    fold('s', story, $('#journey'));
    if (!jCar) fold('j', jTrack, $('#work'));
    if (boxOpen) fold('box', boxTrack, $('#brand'));
    if (!giftTap) fold('st', stackTrack, $('#process'));
    fold('ll', llRevTrack, llRoles);
    y = Y();
    if (y < vTop + vRange + vh) frameValley(dt, DONE.v ? 0 : y);
    if (y > sTop - vh && y < sTop + sRange + vh) frameStory(DONE.s ? 1e9 : held('s', y, sTop - vh));
    if (y > jTop - vh && y < jTop + jRange + vh) frameJourney(dt, y);
    if (y > jTop + jRange - vh) frameWork(dt);
    if (brandSec.getBoundingClientRect().bottom > 0 && brandSec.getBoundingClientRect().top < vh) frameBrand(dt);
    if (y > stTop - vh && y < stTop + Math.max(stRange, vh) + vh) frameStack(DONE.st ? 1e9 : held('st', y, stTop - vh));
    if (y > llTop - vh && y < llTop + llRange + vh) frameLL(DONE.ll ? 1e9 : held('ll', y, llTop - vh));
    if (y > pTop - vh * 1.2) frameProc(held('p', y, pTop - vh * 1.2));
    frameMisc(y);
    requestAnimationFrame(frame);
  }
  let lt = 0;
  const ro = new ResizeObserver(() => { cancelAnimationFrame(lt); lt = requestAnimationFrame(layout); });
  ro.observe(document.body);
  addEventListener('load', layout);
  document.fonts && document.fonts.ready.then(layout);
  layout(); requestAnimationFrame(frame);
})();

// === Script Block 3 ===
/* dark mode: remembered per viewer, revealed as a soft circle of night spreading from the switch */
(() => {
  const root = document.documentElement, btn = document.getElementById('themeBtn');
  const label = () => btn.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  const set = t => { root.dataset.theme = t; label(); try { localStorage.setItem('ms-theme', t); } catch (_) {} dispatchEvent(new Event('themechange')); };
  label();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    const r = btn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    if (reduce) { set(next); return; }
    if (!document.startViewTransition) { root.classList.add('theme-fade'); set(next); setTimeout(() => root.classList.remove('theme-fade'), 1000); return; }
    const vt = document.startViewTransition(() => set(next));
    vt.ready.then(() => root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] }, { duration: 1500, easing: 'cubic-bezier(.65, 0, .35, 1)', pseudoElement: '::view-transition-new(root)' }));
  });
})();
// ---------- 404: room 404 doesn't exist ----------
const LOST_DOORS = [['401', 'Unauthorized', '🧹', 'Staff only. Even I don’t have the key.'],
  ['402', 'Payment required', '🍫', 'The minibar. ₹400 for a chocolate? I’ll pass.'],
  ['403', 'Forbidden', '🙈', 'My first-ever wireframes. Nobody sees these.'],
  ['405', 'Method not allowed', '🧱', 'You tried to push. It’s a pull door. Painted on a wall.']];
function lostHTML(home) {
  const door = ([n, c, e, t], i) => `<button type="button" class="lo-door" data-i="${i}" aria-label="Room ${n}, knock"><span class="lo-in"><span class="e">${e}</span><b>${n} · ${c}</b><small>${t}</small></span><span class="lo-leaf"><span class="pl">${n}</span><i class="kn"></i>${i === 2 ? '<em class="dnd">Do not<br>disturb</em>' : ''}</span></button>`;
  const lamp = '<span class="lo-lamp" aria-hidden="true"><i></i></span>';
  return `<div class="lo-top"><span class="lo-brand">Manthan Sawant</span><button type="button" class="lo-lights" id="loLights" aria-pressed="false"><span>💡</span><b>Lights off</b></button></div>
  <header class="lo-hd"><p class="lo-k">Error 404 · Hotel Valley, 4th floor</p>
    <h1>Room <span class="lo-n"><i>4</i><i>0</i><i>4</i></span> doesn’t exist.</h1>
    <p class="lo-sub">You took a wrong turn somewhere in the valley. Knock on a few doors, or ring the bell at the desk for help.</p>
    <a class="lo-home" href="/">← Back to home</a></header>
  <div class="lo-hall" id="loHall">
    <div class="lo-row">${lamp}${door(LOST_DOORS[0], 0)}${lamp}${door(LOST_DOORS[1], 1)}${lamp}${door(LOST_DOORS[2], 2)}${lamp}
      <div class="lo-gap"><span class="lo-ghost" aria-hidden="true"></span><p class="lo-note">Room 404<br>checked out.<br><small>No forwarding address.</small></p></div>${lamp}${door(LOST_DOORS[3], 3)}${lamp}</div>
    <div class="lo-carpet" aria-hidden="true"></div>
    <div class="lo-dark" aria-hidden="true"></div>
  </div>
  <p class="lo-count" id="loCount">Doors knocked: 0 of 4</p>
  <div class="lo-desk">
    <div class="lo-boy" id="loBoy" aria-hidden="true"><i class="cap"></i><i class="face"></i><i class="body"></i></div>
    <p class="lo-say" id="loSay">Need a hand? Ring the bell.</p>
    <button type="button" class="lo-bell" id="loBell" aria-label="Ring the front desk bell"><i class="dome"></i><i class="lo-bb"></i><i class="base"></i></button>
  </div>
  ${home}`;
}
function initLost(root) {
  const $l = s => root.querySelector(s), $$l = s => [...root.querySelectorAll(s)];
  const hall = $l('#loHall'), say = $l('#loSay'), count = $l('#loCount'), boy = $l('#loBoy'), lights = $l('#loLights'), go = $l('.lo-go');
  const seen = new Set();
  let ac = null;
  const ding = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const t = ac.currentTime;
    [[2093, .32], [3140, .12]].forEach(([f, v]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + 1.6); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 1.7); }); } catch (_) {} };
  const knock = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const t0 = ac.currentTime;
    [0, .16].forEach(d => { const t = t0 + d, o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(70, t + .08); g.gain.setValueAtTime(.5, t); g.gain.exponentialRampToValueAtTime(.001, t + .12); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .14); }); } catch (_) {} };
  $$l('.lo-door').forEach(d => d.addEventListener('click', () => {
    if (d.classList.contains('open')) { d.classList.remove('open'); return; }
    if (d.classList.contains('knock')) return;
    d.classList.add('knock'); knock();
    setTimeout(() => { d.classList.remove('knock'); d.classList.add('open'); seen.add(d.dataset.i);
      count.textContent = seen.size < 4 ? `Doors knocked: ${seen.size} of 4` : 'Every door tried. Room 404 really is gone.';
      if (seen.size === 4) { count.classList.add('all'); say.textContent = 'Told you. Ring the bell, I’ll walk you home.'; } }, 420);
  }));
  const lines = ['Ding! Coming, coming…', 'Lost? Happens to the best of us.', 'The valley is this way. Follow me →', 'Okay, okay, I heard you! 😅'];
  let rings = 0;
  $l('#loBell').addEventListener('click', e => { const b = e.currentTarget; b.classList.remove('ring'); void b.offsetWidth; b.classList.add('ring'); ding();
    say.textContent = lines[Math.min(rings, lines.length - 1)]; rings++; boy.classList.add('on'); if (rings > 1 && go) go.classList.add('glow'); });
  // the lights: on by day, off at night (with a flashlight)
  const setDark = on => { hall.classList.toggle('off', on); root.classList.toggle('lo-off', on); lights.setAttribute('aria-pressed', on); lights.querySelector('b').textContent = on ? 'Lights on' : 'Lights off'; };
  setDark(document.documentElement.dataset.theme === 'dark');
  lights.addEventListener('click', () => setDark(!hall.classList.contains('off')));
  const aim = e => { const r = hall.getBoundingClientRect(); hall.style.setProperty('--mx', (e.clientX - r.left) + 'px'); hall.style.setProperty('--my', (e.clientY - r.top) + 'px'); };
  hall.addEventListener('pointermove', aim); hall.addEventListener('pointerdown', aim);
}

(() => {
  const hide = () => { const el = document.getElementById('lost'); if (!el) return; el.classList.remove('open'); document.documentElement.style.overflow = ''; history.replaceState(null, '', location.pathname + location.search); };
  const show = () => {
    let el = document.getElementById('lost');
    if (!el) { el = document.createElement('div'); el.className = 'lost'; el.id = 'lost'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Page not found'); el.setAttribute('data-lenis-prevent', '');
      el.innerHTML = lostHTML('<button type="button" class="lo-go">Take me home →</button>'); document.body.appendChild(el); initLost(el);
      el.querySelectorAll('.lo-go, .lo-home').forEach(b => b.addEventListener('click', e => { e.preventDefault(); hide(); scrollTo(0, 0); })); }
    el.scrollTop = 0; document.documentElement.style.overflow = 'hidden'; requestAnimationFrame(() => el.classList.add('open'));
  };
  window.showLost = show;
  const check = () => { const h = decodeURIComponent(location.hash.slice(1)); if (h && (h === '404' || !document.getElementById(h))) show(); };
  check(); addEventListener('hashchange', check);
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.querySelector('.lost.open')) hide(); });
})();
(() => { const r = document.documentElement; let on = null; const f = () => { const v = scrollY > 60; if (v !== on) { on = v; r.classList.toggle('scrolled', v); } }; addEventListener('scroll', f, { passive: true }); f(); })();
(() => { if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('offscreen', !e.isIntersecting)), { rootMargin: '120px 0px' });
  document.querySelectorAll('#top, #story, #journey, #work, #brand, #lastlook, #stack, #process, #life, #notes, #hello').forEach(el => io.observe(el)); })();
