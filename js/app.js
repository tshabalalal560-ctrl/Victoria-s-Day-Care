/* APP FILE: page layouts, animations and forms. Page text lives inside each page in the PAGES list. */

const $ = (s, e = document) => e.querySelector(s),
  $$ = (s, e = document) => [...e.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
gsap.registerPlugin(ScrollTrigger);
const WA = (m) => `https://wa.me/${C.wa}?text=${encodeURIComponent(m)}`;
$("#nav").innerHTML =
  NAV.map((n) => `<a href="#${n[0]}">${n[1]}</a>`).join("") +
  `<div class="dd"><button aria-haspopup="true">More ▾</button><ul>${MORE.map((n) => `<li><a href="#${n[0]}">${n[1]}</a></li>`).join("")}</ul></div>` +
  NAV2.map((n) => `<a href="#${n[0]}">${n[1]}</a>`).join("") +
  `<a class="btn" href="#/enrol" style="color:#fff;margin-left:8px;padding:10px 22px">Enrol</a>`;
$(".dd>button").onclick = (e) =>
  e.target.parentElement.classList.toggle("open");
$("#bg").onclick = () => {
  const o = $("#nav").classList.toggle("open");
  $("#bg").setAttribute("aria-expanded", o);
  $("#bg").textContent = o ? "✕ Close" : "☰ Menu";
};
const deco = `<div class="cloud" style="width:140px;height:44px;top:14%;animation-duration:60s"></div><div class="cloud" style="width:100px;height:32px;top:32%;animation-duration:85s;animation-delay:-30s"></div><div class="star" style="top:20%;left:8%;font-size:34px">★</div><div class="star" style="top:60%;left:3%;font-size:22px;animation-delay:-1s">★</div><div class="star" style="top:12%;right:6%;font-size:28px;animation-delay:-2s">★</div><div class="dot bob" style="width:60px;height:60px;background:var(--pk);bottom:10%;left:6%;opacity:.7"></div><div class="dot bob" style="width:36px;height:36px;background:var(--or);top:40%;right:3%;opacity:.7;animation-delay:-1s"></div>`;
const NOHEAD = 1;
const _h = 0;
const ageCardsOld = () =>
  `<div class="ages">${AGES.map((a) => `<div class="age" data-r style="background:${a[2]}"><div class="ci">${a[1]}</div><h3>${a[0]}</h3><small>[Age range to be confirmed]</small><a class="btn y" href="#/enrol">Choose</a></div>`).join("")}</div>`;
const clsCards = (n) =>
  `<div class="cls">${CLASSES.slice(0, n)
    .map(
      (c) =>
        `<article class="cl" data-r><div class="im" style="background:${["#ffe08a", "#bfe8ff", "#c9f2c7", "#ffd0e4", "#ddd0ff", "#ffd9b8"][CLASSES.indexOf(c)]}">${c[2] ? `<img loading="lazy" src="${c[2]}" alt="${c[3]}" style="object-position:${c[4]}">` : c[1]}${c[2] ? "" : "<em>Photo to be added</em>"}</div><div class="bd"><div class="ag">Age: [to be confirmed]</div><h3>${c[0]}</h3><p>[Class description to be confirmed by the centre.]</p><br><a class="btn b" href="#/enrol" style="padding:10px 22px">Details</a></div></article>`,
    )
    .join("")}</div>`;
const contactCards = () =>
  `<div class="cc">${[
    ["Address", C.addr, "var(--sky)"],
    [
      "Phone & Email",
      `<a href="tel:${C.telI}">${C.tel}</a><br><a href="mailto:${C.mail}" style="word-break:break-all">${C.mail}</a>`,
      "var(--or)",
    ],
    ["Open Hours", "24 hours<br>Day &amp; night care", "var(--gr)"],
    ["Class Sessions", TBC, "var(--pu)"],
  ]
    .map(
      (c) =>
        `<div class="ct" data-r style="--c:${c[2]}"><h3>${c[0]}</h3><p>${c[1]}</p></div>`,
    )
    .join("")}</div>`;
const ICO = [
    `<svg viewBox='0 0 120 120' fill='none' stroke='#111' stroke-width='4' stroke-linecap='round'><path d='M62 72q34-12 42 10-6 22-42 14z' fill='#7fc3d6' stroke='none'/><circle cx='66' cy='98' r='9' fill='#7fc3d6' stroke='none'/><circle cx='52' cy='52' r='30'/><path d='M36 58q16 18 32 0'/><circle cx='42' cy='46' r='3' fill='#111'/><path d='M52 22q-8-10 2-14'/></svg>`,
    `<svg viewBox='0 0 120 120' fill='none' stroke='#111' stroke-width='4' stroke-linejoin='round'><path d='M30 80q40 26 78 0l-6-34-32 12z' fill='#ff8552' stroke='none'/><path d='M14 22h30l12 32H22z'/><path d='M44 22l10-8h16'/><circle cx='34' cy='88' r='11' fill='#fff'/><circle cx='78' cy='88' r='11' fill='#fff'/></svg>`,
    `<svg viewBox='0 0 120 120' fill='none' stroke='#111' stroke-width='4' stroke-linejoin='round'><circle cx='96' cy='66' r='12' fill='#7dc77a' stroke='none'/><circle cx='96' cy='94' r='12' fill='#7dc77a' stroke='none'/><rect x='30' y='30' width='44' height='28' rx='5' fill='#fff'/><rect x='38' y='38' width='28' height='10'/><rect x='26' y='62' width='52' height='36' rx='5' fill='#fff'/><path d='M52 30V16M46 16h12M40 98v8M64 98v8'/></svg>`,
    `<svg viewBox='0 0 120 120' fill='none' stroke='#111' stroke-width='4' stroke-linejoin='round'><rect x='62' y='46' width='42' height='42' rx='4' fill='#efd03a' stroke='none'/><rect x='72' y='80' width='40' height='32' rx='4' fill='#efd03a' stroke='none'/><rect x='26' y='14' width='34' height='34' fill='#fff'/><rect x='10' y='56' width='34' height='34' fill='#fff'/><rect x='46' y='52' width='34' height='34' fill='#fff'/><g stroke='none' fill='#111' font-size='24' font-weight='700' text-anchor='middle'><text x='43' y='40'>A</text><text x='27' y='82'>B</text><text x='63' y='78'>C</text></g></svg>`,
  ],
  AC = ["#7fc3d6", "#ff8552", "#7dc77a", "#efd03a"];
const ageCards = () =>
  `<div class='ag2'>${AGES.map((a, i) => `<div class='it' data-r>${ICO[i]}<h3 style='color:${AC[i]}'>${a[0]}</h3><p>[Age range to be confirmed]</p><a class='pill' style='background:${AC[i]};border-color:${AC[i]}' href='#/enrol'>Choose</a></div>`).join("")}</div>`;
const HOMETOP = () =>
  `<section class='hero2'><div class='hbg'><img src='${IMG.g}' alt='Children and teachers at Victoria&#39;s Day and Night Care under a balloon arch'></div><div class='hov'></div><div class='w hg'><div><p class='kick' data-h>Welcome to Victoria&rsquo;s Day &amp; Night Care</p><h1 class='disp' data-hero>Little Steps Today, Bright Futures Tomorrow!</h1><p class='hsub' data-h>At Victoria's Day &amp; Night Care Centre, we provide a loving, caring and stimulating environment where children can learn, grow, play and discover their potential.</p><div data-h><a class='pill' href='#/about'>Discover Our Centre &#9786;</a><a class='pill gh' href='#/contact'>Contact Us</a></div></div><aside class='ocard' data-h><h4>Call us now</h4><a class='tl' href='tel:${C.telI}'>${C.tel}</a><hr><h4>Open hours</h4><p>Open 24 hours</p><a class='pill w' href='#/enrol'>Enquire About Enrolment &#9998;</a></aside></div></section><section class='sec dood'><div class='w' style='text-align:center'><p class='kick2' data-r>Caring for every age</p><h2 class='disp k' data-r>Welcome to Victoria&rsquo;s Day &amp; Night Care</h2><svg viewBox='0 0 130 30' width='130' fill='none' stroke='#7fc3d6' stroke-width='5' stroke-linecap='round' style='display:block;margin:0 auto'><path d='M5 24c12 0 16-10 10-16s-12 4-4 14 22 4 28-4c-4-8-14-8-12 0s16 6 28 2 22-6 30-6'/></svg>${ageCards()}</div></section><div style='background:#fff;line-height:0'><svg viewBox='0 0 1440 160' preserveAspectRatio='none' style='display:block;width:100%;height:130px'><path d='M0 160V95C320 80 700 8 1100 0c150-3 260 14 340 22V160z' fill='#ff8552'/></svg></div><section class='abo'><div class='w abg'><div data-r><h2 class='disp'>A Little About Us</h2><p>[Centre introduction to be written by Victoria&rsquo;s.] We are a day and night care centre in Sasolburg, open 24 hours, with the tagline &ldquo;We are the future of tomorrow.&rdquo;</p><p>[More about our story, our team and our approach to be added by the centre.]</p><a class='pill w' href='#/about'>Know More &#9432;</a></div><div class='circ' data-r><img loading='lazy' src='${IMG.c}' alt='Children learning on laptops in a colourful classroom'></div></div></section>`;
const SQ = (c) =>
  `<svg class='sq' viewBox='0 0 130 30' width='110' fill='none' stroke='${c}' stroke-width='5' stroke-linecap='round'><path d='M5 24c12 0 16-10 10-16s-12 4-4 14 22 4 28-4c-4-8-14-8-12 0s16 6 28 2 22-6 30-6'/></svg>`;
const WU = (c) =>
    `<svg viewBox='0 0 1440 120' preserveAspectRatio='none' style='display:block;width:100%;height:110px'><path d='M0 120V70C260 20 520 10 780 50s460 40 660-10V120z' fill='${c}'/></svg>`,
  WD = (c) =>
    `<svg viewBox='0 0 1440 120' preserveAspectRatio='none' style='display:block;width:100%;height:110px'><path d='M0 0V50C260 100 520 110 780 70s460-40 660 10V0z' fill='${c}'/></svg>`;
const CARD = () =>
  `<aside class='ocard sm' data-h><h4>Call us now</h4><a class='tl' href='tel:${C.telI}'>${C.tel}</a><hr><h4>Open hours</h4><p>Open 24 hours</p><a class='pill w' href='#/enrol'>Enquire &#9998;</a></aside>`;
const head = (t, s) =>
  `<section class='ph2'><div class='hbg'><img src='${t.length % 2 ? IMG.c : IMG.g}' alt=''></div><div class='hov'></div><div class='w hg2'><div><h1 class='disp' data-h>${t}</h1>${SQ("#fff")}</div>${CARD()}</div><svg class='bw' viewBox='0 0 1440 120' preserveAspectRatio='none'><path d='M0 120V60C200 20 420 10 700 50s520 50 740 0V120z' fill='#fff'/></svg></section>`;
const APEX = "images/apex-it-logo.png";
const FOOT = () =>
  `<div style='background:#fff;line-height:0'>${WD("#efd03a")}</div><footer class='ft'><div class='fphoto'><img src='${IMG.g}' alt=''></div><div class='w'><a class='flogo disp' href='#/'><img src='${IMG.l}' alt='Victoria&#39;s logo'>Victoria&rsquo;s</a>${SQ("#fff")}<div class='fgr'><div><h4>Quick Links</h4><ul>${[
    ["/classes", "Classes"],
    ["/ages", "Age Groups"],
    ["/faq", "FAQ"],
    ["/enrol", "Enrol"],
  ]
    .map((n) => `<li><a href='#${n[0]}'>&bull; ${n[1]}</a></li>`)
    .join("")}</ul></div><div><h4>Our Centre</h4><ul>${[
    ["/about", "About"],
    ["/teachers", "Teachers"],
    ["/gallery", "Gallery"],
    ["/reviews", "Reviews"],
  ]
    .map((n) => `<li><a href='#${n[0]}'>&bull; ${n[1]}</a></li>`)
    .join(
      "",
    )}</ul></div><div><h4>Contact</h4><ul><li><a href='tel:${C.telI}'>${C.tel}</a></li><li><a href='mailto:${C.mail}' style='word-break:break-all'>${C.mail}</a></li><li><a href='${WA("Hello Victoria's!")}' target='_blank' rel='noopener'>WhatsApp us</a></li></ul></div><div><h4>Find Us</h4><ul><li>${C.addr}</li><li>Open 24 hours</li></ul></div></div></div><div class='fbar'><div class='w'><span>Copyright &copy; ${new Date().getFullYear()} ${C.name}</span><span>We are the future of tomorrow.</span><a class='by' href='https://apex-it-serviceswebsite.vercel.app/' target='_blank' rel='noopener'><img src='${APEX}' alt='Apex IT Services logo'><span>Made by Apex IT Services</span></a></div></div></footer>`;
const CLSTOP = () =>
  `<section class='sec dood tc'><div class='w'><p class='kick2' data-r>Best childcare techniques</p><h2 class='disp k' data-r>Activities for children of any age</h2>${SQ("#7fc3d6")}${ageCards()}</div></section><div style='background:#fff;line-height:0'>${WU("#ff8552")}</div><section style='background:#ff8552;color:#fff'><div class='w add'><div data-r><h2 class='disp'>Additional Activities</h2><p style='font-weight:600'>[Description of additional activities to be confirmed by the centre.]</p></div><div>${[
    ["🎨", "Enrichment programmes"],
    ["☀️", "Holiday programmes"],
    ["🏫", "Before &amp; after school care"],
  ]
    .map(
      (a) =>
        `<div class='itm' data-r><i>${a[0]}</i><div><h3>${a[1]}</h3><p style='font-weight:600'>[To be confirmed by the centre.]</p></div></div>`,
    )
    .join(
      "",
    )}</div></div></section><div style='background:#fff;line-height:0'>${WD("#ff8552")}</div><div class='w tc' style='padding-top:30px'><p class='kick3' data-r>Our classes</p><h2 class='disp k2' data-r>Choose a class for your children</h2>${SQ("#ff8552")}</div>`;
const PAGES = {
  "/": () => {
    const o = PAGES["/old"]();
    return (
      HOMETOP() +
      o.slice(
        o.indexOf(
          '<section class="sec"><div class="w"><div style="text-align:center;margin-bottom:40px">',
        ),
      )
    );
  },
  "/old":
    () => `<section class="hero">${deco}<div class="w g2"><div><span class="tag" data-h>Welcome to Victoria’s Day &amp; Night Care</span><h1 data-hero>Little Steps Today, <span class="c1">Bright</span> <span class="c2">Futures</span> <span class="c3">Tomorrow!</span></h1><p data-h style="margin:20px 0;font-size:19px;max-width:560px">At Victoria's Day &amp; Night Care Centre, we provide a loving, caring and stimulating environment where children can learn, grow, play and discover their potential.</p><div data-h style="display:flex;gap:14px;flex-wrap:wrap"><a class="btn" href="#/about">Discover Our Centre</a><a class="btn b" href="#/contact">Contact Us</a><a class="btn g" href="#/enrol">Enquire About Enrolment</a></div><div class="cards" data-h><a class="info" href="tel:${C.telI}"><small>Call us now</small><b>${C.tel}</b></a><div class="info"><small>Open hours</small><b>24 hours</b></div></div></div><div data-h><div class="blob bob"><img src="${IMG.g}" alt="Children and teachers at Victoria's Day & Night Care under a balloon arch"></div></div></div></section>
<section class="sec" style="background:var(--cream)"><div class="w" style="text-align:center"><span class="tag" data-r>Caring for every age</span><h2 data-r>Welcome to Victoria’s</h2><br>${ageCards()}</div></section>
<section class="sec" style="background:#fff3c4"><div class="w two"><div><span class="tag" data-r>About us</span><h2 data-r>A Little About Us</h2><p data-r>[Centre introduction to be written by Victoria’s.] We are a day and night care centre in Sasolburg, open 24 hours, with the tagline “We are the future of tomorrow.”</p><br><a class="btn" data-r href="#/about">Know More</a></div><div data-r><img loading="lazy" src="${IMG.c}" alt="Children learning on laptops in a colourful classroom" style="border-radius:40px 90px 40px 90px;border:8px solid #fff;box-shadow:12px 12px 0 var(--sky)"></div></div></section>
<section class="sec"><div class="w"><div style="text-align:center;margin-bottom:40px"><span class="tag" data-r>Our classes</span><h2 data-r>Choose a Class for Your Children</h2></div>${clsCards(6)}</div></section>
<section class="sec" style="background:#ffe4f0"><div class="w" style="text-align:center"><span class="tag" data-r>Satisfied parents</span><h2 data-r>Parents Testimonials</h2><p data-r>Real reviews will appear here once parents give permission.</p><br><a class="btn" data-r href="#/reviews">Read More</a></div></section>
<section class="sec"><div class="w"><div style="text-align:center;margin-bottom:34px"><span class="tag" data-r>Contact us</span><h2 data-r>Our Address &amp; Contact Details</h2></div>${contactCards()}<p style="text-align:center;margin-top:30px"><a class="btn" href="#/contact">Message Us</a></p></div></section>`,
  "/about": () =>
    head("About Victoria’s", "Our story") +
    `<section class="sec"><div class="w two"><div data-r><h2>Welcome, parents!</h2><p>[Our story and welcome message to be written by the centre.] Victoria’s Day &amp; Night Care Centre is at ${C.addr} and is open 24 hours.</p></div><div data-r><img loading="lazy" src="${IMG.g}" alt="Children and teachers outdoors" style="border-radius:50px;border:8px solid #fff;box-shadow:12px 12px 0 var(--pk)"></div></div></section><section class="sec" style="background:#e3f5ff"><div class="w cc">${[
      ["Our Vision", "🌈"],
      ["Our Mission", "🚀"],
      ["Our Values", "💛"],
      ["Our Approach", "🧩"],
    ]
      .map(
        (v, i) =>
          `<div class="ct" data-r style="--c:${AGES[i][2]}"><div style="font-size:48px">${v[1]}</div><h3>${v[0]}</h3><p>${TBC}</p></div>`,
      )
      .join(
        "",
      )}</div></section><section class="sec"><div class="w two"><div data-r><img loading="lazy" src="${IMG.c}" alt="Children using computers in the learning room" style="border-radius:50px;border:8px solid #fff;box-shadow:-12px 12px 0 var(--sun)"></div><div data-r><span class="tag">Our learning environment</span><h2>Bright, colourful spaces</h2><p>Children learn in cheerful classrooms and play outdoors under shaded areas. [Description of facilities to be confirmed by the centre.]</p><br><a class="btn" href="#/contact">Visit Us</a></div></div></section>`,
  "/classes": () =>
    head("Classes", "") +
    CLSTOP() +
    `<section class="sec"><div class="w"><p data-r style="text-align:center;max-width:680px;margin:0 auto 40px">Programmes below are examples; the centre must confirm which it offers. Photos are marked where real centre photography has been used.</p>${clsCards(6)}</div></section>`,
  "/ages": () =>
    head("Age Groups", "For every little one") +
    `<section class="sec"><div class="w">${ageCards()}<p data-r style="text-align:center;margin-top:30px">Names and age ranges are editable placeholders until the centre confirms its arrangements.</p></div></section>`,
  "/gallery": () =>
    head("Our Gallery", "Moments to treasure") +
    `<section class="sec"><div class="w"><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:30px" id="gf">${["All", "Centre", "Learning", "Videos"].map((c, i) => `<button class="btn ${i ? "b" : ""}" data-c="${c}" style="padding:8px 20px;font-size:15px">${c}</button>`).join("")}</div><div class="gal" id="gl">${GAL.map((g, i) => `<button class="gi" data-i="${i}" data-c="${g.cat}" aria-label="Open: ${g.cap}">${g.t === "img" ? `<img loading="lazy" src="${g.src}" alt="${g.cap}">` : `<div class="vph"><div><div class="play">▶</div>Video placeholder</div></div>`}<span class="ov">${g.cap}</span></button>`).join("")}</div><p style="text-align:center;margin-top:20px">Photos show children; the centre should confirm parental permission before publishing. To add media, edit the GAL list in the page data.</p></div></section>`,
  "/reviews": () =>
    head("Parent Reviews", "Satisfied parents") +
    `<section class="sec"><div class="w rev">${[1, 2, 3].map(() => `<div class="rv" data-r><div class="q">“</div><p>[Parent review placeholder: to be replaced with a genuine review, with the parent’s permission.]</p><br><b class="f">[Parent name]</b></div>`).join("")}</div></section>`,
  "/teachers": () =>
    head("Teachers", "") +
    `<section class='sec dood tc'><div class='w'><p class='kick2' style='color:#7dc77a'>Our caring team</p><h2 class='disp k'>Our Teachers</h2>${SQ("#7dc77a")}<div class='tg'>${["#ffd9b8", "#c9f2c7", "#ddd0ff"].map((c, i) => `<div class='tm' data-r style='--c:${c}'><div class='av'>🙂</div><h3 style='color:${AC[i]}'>[Teacher name]</h3><p>Teacher / Educator<br><span class='ph'>Role to be confirmed</span></p></div>`).join("")}</div><p style='margin-top:30px'>Photos and names will be added with each teacher&rsquo;s permission.</p></div></section><div style='background:#fff;line-height:0'>${WU("#7dc77a")}</div><section style='background:#7dc77a'><div class='w stat2'>${["Teachers", "Children", "Years caring", "[Your fact]"].map((l) => `<div data-r><b>[#]</b>${l}</div>`).join("")}</div></section><div style='background:#fff;line-height:0'>${WD("#7dc77a")}</div>`,
  "/faq": () =>
    head("FAQ", "") +
    `<section class="sec dood"><div class="w faq2"><div data-r><div class="circ2"><img src="${IMG.c}" alt="Children learning at the centre"></div></div><div><p class="kick3" data-r>What parents ask</p><h2 class="disp k2" data-r>General Questions</h2>${SQ("#ff8552")}<div class="faq" style="max-width:none">${FAQ.map((f) => `<details data-r><summary>${f[0]}</summary><div class="a">${f[1]}</div></details>`).join("")}<p style="text-align:center;margin-top:30px"><a class="btn" href="#/contact">Ask Us Something</a></p></div></div></div></section>`,
  "/contact": () =>
    head("Contact Us", "Say hello") +
    `<section class="sec"><div class="w">${contactCards()}<div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center;margin:36px 0"><a class="btn" href="tel:${C.telI}">📞 Call</a><a class="btn b" href="mailto:${C.mail}">✉️ Email</a><a class="btn wa" href="${WA("Hello Victoria's, I have an enquiry.")}" target="_blank" rel="noopener">WhatsApp</a><a class="btn y" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("34 Van Eck Street, Sasolburg, 1947")}" target="_blank" rel="noopener">📍 Open in Google Maps</a></div><div class="two" style="align-items:start"><div data-r><h2>Send a message</h2><p>Fill in the form, then choose how to send it.</p></div>${form(
      "cf",
      [
        ["name", "Parent’s name", "text", 1],
        ["phone", "Phone number", "tel", 1],
        ["email", "Email address", "email", 1],
        ["age", "Child’s age", "text", 0],
      ],
      "Your message",
      1,
    )}</div></div></section>`,
  "/enrol": () =>
    head("Enrolment Enquiry", "Join our family") +
    `<section class="sec"><div class="w two" style="align-items:start"><div data-r><h2>Enquire about a place</h2><p>This is an enquiry only, not a registration or confirmed admission. We ask only what we need to reply, so please do not send sensitive details about your child here.</p><br><p>Your details go only to the centre, by the email or WhatsApp message you choose to send.</p></div>${form(
      "ef",
      [
        ["name", "Parent / guardian name", "text", 1],
        ["phone", "Phone number", "tel", 1],
        ["email", "Email address", "email", 1],
        ["age", "Child’s age", "text", 1],
      ],
      "Additional information",
      0,
      1,
    )}</div></section>`,
};
const TCARD = (n, i, pl) => {
  const q = PEOPLE[i];
  return `<div class='tm' data-r><div class='av' style='overflow:hidden;background:#fff'><img loading='lazy' src='${q.img}' alt='${q.name}, ${q.role}' style='width:100%;height:100%;object-fit:cover'></div><h3 style='color:${AC[i % 4]}'>${q.name}</h3><p>${q.role}</p><a class='pill' style='background:${AC[i % 4]};border-color:${AC[i % 4]};font-size:15px;padding:8px 26px' href='#/teacher?i=${i}'>${pl}</a></div>`;
};
Object.assign(PAGES, {
  "/": () =>
    HOMETOP() +
    `<section class='sec dood tc' style='padding-top:40px'><div class='w'><p class='kick3'>Our classes</p><h2 class='disp k2'>Choose a class for your children</h2>${SQ("#ff8552")}<div style='margin-top:40px;text-align:left'>${clsCards(6)}</div><p style='margin-top:36px'><a class='btn' href='#/classes'>All classes</a></p></div></section><section class='sec dood tc' style='padding-top:10px'><div class='w'><p class='kick3'>Take a tour</p><h2 class='disp k2'>Life at Victoria&rsquo;s</h2>${SQ("#ff8552")}<button class='vbox' id='vh' aria-label='Play the centre video'><img loading='lazy' src='${IMG.v}' alt='The centre building and garden'><span class='play'>&#9654;</span></button></div></section><div style='background:#fff;line-height:0'>${WU("#7fc3d6")}</div><section style='background:#7fc3d6;color:#fff;padding:20px 0 50px'><div class='w tc'><p class='kick3' style='color:#fff'>Satisfied parents</p><h2 class='disp k2' style='color:#fff'>Parents Testimonials</h2>${SQ("#fff")}<div class='rvc' style='margin-top:100px'><div data-r style='--c:#ffd0e4'><div class='av'>💬</div><p>[Parent review to be added, with the parent&rsquo;s permission.]</p><b class='disp' style='font-size:16px;color:#ff8552'>[Parent name]</b></div></div><p style='margin-top:30px'><a class='pill w' href='#/reviews'>Read More</a></p></div></section><div style='background:#fff;line-height:0'>${WD("#7fc3d6")}</div><section class='sec tc'><div class='w'><p class='kick3'>Contact us</p><h2 class='disp k2'>Our Address &amp; Contact Details</h2>${SQ("#ff8552")}<div style='margin-top:36px'>${contactCards()}</div><p style='margin-top:30px'><a class='btn' href='#/contact'>Message Us</a></p></div></section>`,
  "/about": () =>
    head("About Us", "") +
    `<section class='sec dood'><div class='w two'><div data-r><p class='kick3'>Welcome, parents</p><h2 class='disp k2'>Our Story</h2>${SQ("#ff8552")}<p>[Our story and a welcome message to be written by the centre.] Victoria&rsquo;s Day &amp; Night Care Centre is at ${C.addr} and is open 24 hours.</p><br><a class='btn' href='#/contact'>Visit us</a></div><div data-r><div class='circ2' style='max-width:480px'><img loading='lazy' src='${IMG.g}' alt='Children and teachers outdoors'></div></div></div></section><section class='sec dood'><div class='w two'><div data-r><div class='circ2' style='max-width:380px;border-color:#7fc3d6;background:#bfe8ff;display:grid;place-items:center;font-size:140px'>🙂</div></div><div data-r><p class='kick3' style='color:#7fc3d6'>Headmistress</p><h2 class='disp k2'>A Message From Our Headmistress</h2>${SQ("#ff8552")}<p>[Welcome message from the headmistress to be written by the centre.]</p><br><b class='disp' style='font-size:20px;color:#ff8552'>[Headmistress&rsquo;s name]</b><br><span class='ph'>Photo and name to be added with permission</span></div></div></section><div style='background:#fff;line-height:0'>${WU("#ff8552")}</div><section style='background:#ff8552;color:#fff;padding:20px 0'><div class='w two'><div data-r><h2 class='disp' style='color:#fff;font-size:clamp(32px,4.6vw,60px)'>Our Vision</h2><p style='font-weight:600'>[Vision to be confirmed by the centre.]</p></div><div data-r><h2 class='disp' style='color:#fff;font-size:clamp(32px,4.6vw,60px)'>Our Mission</h2><p style='font-weight:600'>[Mission to be confirmed by the centre.]</p></div></div></section><div style='background:#fff;line-height:0'>${WD("#ff8552")}</div><section class='sec tc' style='padding-top:30px'><div class='w'><p class='kick2'>What we stand for</p><h2 class='disp k'>Our Values</h2>${SQ("#7fc3d6")}<div class='vals'>${[
      ["💛", "Love &amp; care"],
      ["🛡️", "Safety"],
      ["🌱", "Growth"],
      ["🤝", "Respect"],
    ]
      .map(
        (v, i) =>
          `<div data-r style='--c:${["#ffd0e4", "#bfe8ff", "#c9f2c7", "#fff1a8"][i]}'><div class='av'>${v[0]}</div><h3 style='color:${AC[i]}'>${v[1]}</h3><p class='ph'>Description to be confirmed</p></div>`,
      )
      .join(
        "",
      )}</div></div></section><div style='background:#fff;line-height:0'>${WU("#7dc77a")}</div><section style='background:#7dc77a;color:#fff;padding:20px 0 40px'><div class='w two'><div data-r><div class='circ2' style='border-color:#fff'><img loading='lazy' src='${IMG.c}' alt='Children using laptops in class'></div></div><div data-r><h2 class='disp' style='color:#fff;font-size:clamp(32px,4.6vw,60px)'>Our Learning Environment</h2><p style='font-weight:600'>Bright, colourful classrooms and shaded outdoor play areas. [Facilities description to be confirmed.]</p><br><a class='pill w' href='#/classes'>See our classes</a></div></div></section><div style='background:#fff;line-height:0'>${WD("#7dc77a")}</div>`,
  "/ages": () =>
    head("Age Groups", "") +
    `<section class='sec dood tc'><div class='w'><p class='kick2'>Caring for every age</p><h2 class='disp k'>Find the right group</h2>${SQ("#7fc3d6")}${ageCards()}<p style='margin-top:30px'>Names and age ranges are placeholders until the centre confirms its arrangements.</p></div></section>`,
  "/teachers": () =>
    head("Teachers", "") +
    `<section class='sec dood tc'><div class='w'><p class='kick2' style='color:#7dc77a'>Our caring team</p><h2 class='disp k'>Our Teachers</h2>${SQ("#7dc77a")}<div class='tg'>${[0, 1, 2].map((i) => TCARD("[Teacher name]", i, "Profile")).join("")}</div></div></section><div style='background:#fff;line-height:0'>${WU("#7dc77a")}</div><section style='background:#7dc77a;position:relative;overflow:hidden'><div class='fphoto' style='opacity:.22'><img src='${IMG.c}' alt=''></div><div class='w tc' style='position:relative;padding-top:10px'><p class='kick3' style='color:#fff'>Numbers to fill in</p><div class='stat2'>${["Teachers", "Children", "Years caring", "[Your fact]"].map((l) => `<div data-r><b>[#]</b>${l}</div>`).join("")}</div></div></section><div style='background:#fff;line-height:0'>${WD("#7dc77a")}</div><section class='sec dood tc' style='padding-top:30px'><div class='w'><div class='tg'>${[3, 4, 5].map((i) => TCARD("[Teacher name]", i, "Profile")).join("")}</div><p style='margin-top:30px'>The team at Victoria&rsquo;s Day &amp; Night Care.</p></div></section>`,
  "/gallery": () =>
    head("Gallery", "") +
    `<section class='sec dood tc'><div class='w'><p class='kick3'>Moments to treasure</p><h2 class='disp k2'>Our Gallery</h2>${SQ("#ff8552")}<div style='display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:30px 0' id='gf'>${["All", "Centre", "Learning", "Play", "Videos"].map((c, i) => `<button class='btn ${i ? "b" : ""}' data-c='${c}' style='padding:8px 24px;font-size:15px'>${c}</button>`).join("")}</div><div class='gal' id='gl' style='text-align:left'>${GAL.map((g, i) => `<button class='gi' data-i='${i}' data-c='${g.cat}' aria-label='Open: ${g.cap}'>${g.t === "img" ? `<img loading='lazy' src='${g.src}' alt='${g.cap}'>` : `<div style='position:relative'><img loading='lazy' src='${g.poster}' alt='${g.cap}'><span class='play' style='position:absolute;inset:0;margin:auto'>&#9654;</span></div>`}<span class='ov'>${g.cap}</span></button>`).join("")}</div><p style='margin-top:20px'>Photos show children; confirm parental permission before sharing. To add media, edit the GAL list.</p></div></section>`,
  "/reviews": () =>
    head("Reviews", "") +
    `<section class='sec dood tc'><div class='w'><p class='kick2'>Satisfied parents</p><h2 class='disp k'>Parents Testimonials</h2>${SQ("#7fc3d6")}<div class='rvc' style='margin-top:100px'>${[0, 1, 2].map((i) => `<div data-r style='--c:${["#ffd0e4", "#bfe8ff", "#c9f2c7"][i]}'><div class='av'>💬</div><p>[Parent review placeholder: replace with a genuine review, with the parent&rsquo;s permission.]</p><b class='disp' style='font-size:16px;color:${AC[i]}'>[Parent name]</b></div>`).join("")}</div></div></section>`,
  "/contact": () =>
    head("Contact", "") +
    `<section class='sec dood tc'><div class='w'><p class='kick3'>Contact us</p><h2 class='disp k2'>Our Address &amp; Contact Details</h2>${SQ("#ff8552")}<div style='margin-top:36px'>${contactCards()}</div><div style='display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:30px'><a class='btn' href='tel:${C.telI}'>Call</a><a class='btn b' href='mailto:${C.mail}'>Email</a><a class='btn wa' href='${WA("Hello Victorias, I have an enquiry.")}' target='_blank' rel='noopener'>WhatsApp</a><a class='btn y' href='https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("34 Van Eck Street, Sasolburg, 1947")}' target='_blank' rel='noopener'>Open in Google Maps</a></div></div></section><div style='background:#fff;line-height:0'>${WU("#7fc3d6")}</div><section style='background:#7fc3d6;padding:20px 0 60px'><div class='w two' style='align-items:start'><div data-r style='color:#fff'><h2 class='disp' style='color:#fff;font-size:clamp(32px,4.6vw,60px)'>Send a message</h2><p style='font-weight:600'>Fill in the form, then choose how to send it. No server is connected yet, so nothing is sent until you tap WhatsApp or Email.</p></div>${form(
      "cf",
      [
        ["name", "Parent&rsquo;s name", "text", 1],
        ["phone", "Phone number", "tel", 1],
        ["email", "Email address", "email", 1],
        ["age", "Child&rsquo;s age", "text", 0],
      ],
      "Your message",
      1,
    )}</div></section><div style='background:#fff;line-height:0'>${WD("#7fc3d6")}</div>`,
  "/enrol": () =>
    head("Enrol", "") +
    `<section class='sec dood'><div class='w two' style='align-items:start'><div data-r><div class='circ2' style='max-width:380px'><img loading='lazy' src='${IMG.g}' alt='Children and teachers at the centre'></div><p class='kick3' style='margin-top:30px'>Join our family</p><h2 class='disp k2'>Enquire About a Place</h2>${SQ("#ff8552")}<p>This is an enquiry only, not a registration or confirmed admission. Please do not send sensitive details about your child. Your details go only to the centre, by the email or WhatsApp message you choose to send.</p></div>${form(
      "ef",
      [
        ["name", "Parent / guardian name", "text", 1],
        ["phone", "Phone number", "tel", 1],
        ["email", "Email address", "email", 1],
        ["age", "Child&rsquo;s age", "text", 1],
      ],
      "Additional information",
      0,
      1,
    )}</div></section>`,
});
PAGES["/teacher"] = () => {
  const i = Math.min(
      5,
      Math.max(
        0,
        +new URLSearchParams(location.hash.split("?")[1] || "").get("i") || 0,
      ),
    ),
    bg = ["#ffd9b8", "#c9f2c7", "#ddd0ff", "#ffd0e4", "#bfe8ff", "#fff1a8"][i],
    others = [0, 1, 2, 3, 4, 5].filter((x) => x !== i).slice(0, 3);
  return (
    head("Teacher Profile", "") +
    `<section class='sec dood'><div class='w two'><div data-r><div class='circ2' style='max-width:440px;border-color:${AC[i % 4]}'><img src='${PEOPLE[i].img}' alt='${PEOPLE[i].name}'></div></div><div data-r><p class='kick3' style='color:${AC[i % 4]}'>${PEOPLE[i].role}</p><h2 class='disp k2'>${PEOPLE[i].name}</h2>${SQ("#ff8552")}<p>[Biography to be supplied by the centre, with the teacher&rsquo;s permission.]</p><br><p>[Qualifications and experience to be confirmed by the centre. None have been invented here.]</p><br><a class='btn' href='#/contact'>Contact the centre</a> <a class='btn b' href='#/teachers'>All teachers</a></div></div></section><div style='background:#fff;line-height:0'>${WU("#7dc77a")}</div><section style='background:#7dc77a;color:#fff;padding:20px 0 40px'><div class='w two'><div data-r><h2 class='disp' style='color:#fff;font-size:clamp(32px,4.6vw,60px);margin-bottom:26px'>Teach Skills</h2>${[1, 2, 3, 4].map((n) => `<div style='background:#fff;border-radius:99px;height:28px;margin-bottom:16px;overflow:hidden'><div style='width:60%;height:100%;background:repeating-linear-gradient(45deg,#efd03a 0 12px,#f6e27a 12px 24px);color:#5a4a00;font-weight:700;padding:0 16px;line-height:28px;font-size:14px'>[Skill ${n}]</div></div>`).join("")}<p style='font-weight:600'>Skills and levels to be added by the centre.</p></div><div data-r><div class='circ2' style='border-color:#fff'><img loading='lazy' src='${IMG.c}' alt='Children learning at the centre'></div></div></div></section><div style='background:#fff;line-height:0'>${WD("#7dc77a")}</div><section class='sec dood tc' style='padding-top:30px'><div class='w'><p class='kick2' style='color:#7dc77a'>Our caring team</p><h2 class='disp k'>Our Teachers</h2>${SQ("#7dc77a")}<div class='tg'>${others.map((x) => TCARD("[Teacher name]", x, "Profile")).join("")}</div></div></section>`
  );
};
function form(id, fs, ml, mreq, care) {
  return `<form id="${id}" novalidate data-r>${fs.map((f) => `<label>${f[1]}${f[3] ? " *" : ""}<input name="${f[0]}" type="${f[2]}" ${f[3] ? "required" : ""}><span class="er"></span></label>`).join("")}${care ? `<label>Preferred care *<select name="care"><option value="">Select…</option><option>Day care</option><option>Night care</option><option>Full 24-hour care</option><option>Not sure yet</option></select><span class="er"></span></label>` : ""}<label>${ml}${mreq ? " *" : ""}<textarea name="msg" rows="4" ${mreq ? "required" : ""}></textarea><span class="er"></span></label><button class="btn" type="submit">Prepare my enquiry</button><div class="res" role="status"></div></form>`;
}
function mountForm(id) {
  const f = $("#" + id);
  if (!f) return;
  f.onsubmit = (e) => {
    e.preventDefault();
    let bad = 0;
    $$("[required]", f).forEach((el) => {
      let m = "";
      const v = el.value.trim();
      if (!v) m = "Please fill this in.";
      else if (el.type === "email" && !/^\S+@\S+\.\S+$/.test(v))
        m = "Enter a valid email.";
      else if (el.type === "tel" && !/^[+\d][\d\s()-]{6,}$/.test(v))
        m = "Enter a valid phone number.";
      el.nextElementSibling.textContent = m;
      if (m) bad++;
    });
    if (bad) return;
    const t = `Enquiry from ${f.name.value}\nPhone: ${f.phone.value}\nEmail: ${f.email.value}\nChild's age: ${f.age.value}${f.care ? "\nCare: " + f.care.value : ""}\n\n${f.msg.value}`;
    const r = $(".res", f);
    r.style.display = "block";
    r.innerHTML = `<b>Almost there!</b> Nothing has been sent yet, because this website has no form server connected. Send your enquiry directly:<br><br><a class="btn wa" target="_blank" rel="noopener" href="${WA(t)}">WhatsApp it</a> <a class="btn b" href="mailto:${C.mail}?subject=${encodeURIComponent("Enquiry")}&body=${encodeURIComponent(t)}">Email it</a>`;
    if (!RM) gsap.from(r, { y: 20, opacity: 0 });
  };
}
let GI = 0;
function lb(i) {
  GI = (i + GAL.length) % GAL.length;
  const g = GAL[GI];
  $("#lbx").innerHTML =
    (g.t === "img"
      ? `<img src="${g.src}" alt="${g.cap}">`
      : g.src
        ? `<video controls playsinline preload="metadata" poster="${g.poster}" src="${g.src}" style="width:100%;max-width:900px;background:#000">Your browser cannot play this video.</video>`
        : `<div class="vph" style="border-radius:18px;max-width:640px;margin:0 auto"><div><div class="play">▶</div>No video file added yet.<br>When added, it plays here with play, pause, volume and full-screen controls.</div></div>`) +
    `<p class="f" style="margin-top:12px;font-size:20px;color:#fff">${g.cap}</p>`;
  $("#lb").style.display = "flex";
  if (!RM) gsap.from("#lbx", { scale: 0.9, opacity: 0, duration: 0.3 });
  $("#lb .x").focus();
}
$("#pv").onclick = () => lb(GI - 1);
$("#nx").onclick = () => lb(GI + 1);
const closeLB = () => {
  $("#lb").style.display = "none";
  $("#lbx").innerHTML = "";
};
$("#lb .x").onclick = closeLB;
$("#lb").onclick = (e) => {
  if (e.target.id === "lb") closeLB();
};
addEventListener("keydown", (e) => {
  if ($("#lb").style.display !== "flex") return;
  if (e.key === "Escape") closeLB();
  if (e.key === "ArrowLeft") lb(GI - 1);
  if (e.key === "ArrowRight") lb(GI + 1);
});
function anim() {
  if (RM) return;
  const h = $("[data-hero]");
  if (h) {
    const w = [];
    (function s(n) {
      n.childNodes.forEach((c) => {
        if (c.nodeType === 3) {
          const f = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((t) => {
            if (!t.trim()) {
              f.append(t);
              return;
            }
            const sp = document.createElement("span");
            sp.className = "wd";
            sp.innerHTML = `<i>${t}</i>`;
            f.append(sp);
          });
          c.replaceWith(f);
        } else if (c.nodeType === 1) s(c);
      });
    })(h);
    gsap.from("[data-hero] i", {
      y: 60,
      opacity: 0,
      rotate: 6,
      duration: 0.8,
      stagger: 0.1,
      ease: "back.out(2)",
    });
  }
  gsap.from("[data-h]", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.14,
    delay: 0.3,
    ease: "back.out(1.4)",
  });
  $$("[data-r]").forEach((e) =>
    gsap.from(e, {
      y: 60,
      opacity: 0,
      scale: 0.96,
      duration: 0.8,
      ease: "back.out(1.3)",
      scrollTrigger: { trigger: e, start: "top 90%", once: true },
    }),
  );
}
function mount(p) {
  if (p === "/") {
    const v = $("#vh");
    if (v) v.onclick = () => lb(GAL.findIndex((g) => g.t === "vid"));
  }
  if (p === "/contact") mountForm("cf");
  if (p === "/enrol") mountForm("ef");
  if (p === "/gallery") {
    $$(".gi").forEach((b) => (b.onclick = () => lb(+b.dataset.i)));
    $("#gf").onclick = (e) => {
      const c = e.target.dataset.c;
      if (!c) return;
      $$("#gf .btn").forEach((b) => b.classList.toggle("b", b !== e.target));
      $$(".gi").forEach(
        (g) =>
          (g.style.display =
            c === "All" || g.dataset.c === c ? "block" : "none"),
      );
    };
  }
}
function render(first) {
  const p0 = (location.hash.slice(1) || "/").split("?")[0],
    p = PAGES[p0] ? p0 : "/";
  const go = () => {
    ScrollTrigger.getAll().forEach((t) => t.kill());
    $("#app").innerHTML =
      PAGES[p]() +
      `<footer><div class="w fg"><div><a class="logo" href="#/" style="color:#fff"><img alt="Victoria's logo" src="${IMG.l}"></a><p style="margin-top:14px">We are the future of tomorrow.</p></div><div><h4>Quick Links</h4><ul>${[...NAV, ...MORE, ...NAV2, ["/enrol", "Enrol"]].map((n) => `<li><a href="#${n[0]}">${n[1]}</a></li>`).join("")}</ul></div><div><h4>Contact</h4><ul><li><a href="tel:${C.telI}">${C.tel}</a></li><li><a href="mailto:${C.mail}" style="word-break:break-all">${C.mail}</a></li><li><a href="${WA("Hello Victoria's!")}" target="_blank" rel="noopener">WhatsApp us</a></li></ul></div><div><h4>Find Us</h4><p>${C.addr}</p><p>Open 24 hours</p></div></div><div class="w" style="margin-top:40px;font-size:14px">© ${new Date().getFullYear()} ${C.name}</div></footer>`;
    $("footer").outerHTML = FOOT();
    scrollTo(0, 0);
    document.body.classList.toggle("home", p === "/");
    document.title =
      (p === "/"
        ? ""
        : ($$("a[href='#" + p + "']")[0] || { textContent: "Teacher profile" })
            .textContent + " | ") + "Victoria's Day & Night Care Centre";
    $$("nav>a").forEach((a) =>
      a.classList.toggle("on", a.getAttribute("href") === "#" + p),
    );
    $("#nav").classList.remove("open");
    $("#bg").textContent = "☰ Menu";
    $$(".dd").forEach((d) => d.classList.remove("open"));
    mount(p);
    anim();
    ScrollTrigger.refresh();
  };
  if (first || RM) {
    go();
    return;
  }
  gsap
    .timeline()
    .set("#veil", { clipPath: "circle(0% at 50% 50%)" })
    .to("#veil", {
      clipPath: "circle(150% at 50% 50%)",
      duration: 0.5,
      ease: "power2.in",
    })
    .add(go)
    .to("#veil", {
      clipPath: "circle(0% at 50% 50%)",
      duration: 0.5,
      ease: "power2.out",
    });
}
addEventListener(
  "scroll",
  () => $("header").classList.toggle("s", scrollY > 40),
  { passive: true },
);
addEventListener("hashchange", () => render());
render(true);
let ldDone = false;
const done = () => {
  if (ldDone) return;
  ldDone = true;
  const l = $("#load");
  if (!l) return;
  if (RM) {
    l.remove();
    return;
  }
  gsap
    .timeline()
    .to(".ld-in", { y: -30, opacity: 0, duration: 0.4 })
    .to(l, {
      yPercent: -100,
      duration: 0.9,
      ease: "power3.inOut",
      onComplete: () => l.remove(),
    });
};
$("#sk").onclick = done;
if (RM) done();
else {
  const o = { v: 0 };
  gsap.from(".ld-logo", {
    scale: 0.6,
    opacity: 0,
    duration: 0.8,
    ease: "back.out(1.7)",
  });
  gsap.from(".ld-t,.ld-s", {
    y: 20,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15,
    delay: 0.4,
  });
  gsap.to(o, {
    v: 100,
    duration: 2.4,
    ease: "power1.inOut",
    onUpdate: () => {
      $("#ldf").style.width = o.v + "%";
      $("#ldn").textContent = Math.round(o.v);
    },
    onComplete: () => setTimeout(done, 250),
  });
}
