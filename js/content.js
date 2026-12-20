/* CONTENT FILE: edit phone, email, address, teachers, classes, gallery and FAQ here. Photo paths point to the images/ folder. */
/* ===== EDIT HERE: centre details & content ===== */
const C = {
  name: "Victoria's Day & Night Care Centre",
  addr: "34 Van Eck Street, Sasolburg, South Africa, 1947",
  tel: "074 533 3010",
  telI: "+27745333010",
  wa: "27745333010",
  mail: "victoriasdayandnightcare@gmail.com",
  hrs: "Open 24 hours",
};
const IMG = {
  g: "images/group-photo.jpg",
  c: "images/computer-class.jpg",
  l: "images/logo.png",
};
const PEOPLE = [
  {
    name: "Kentse Moholo",
    role: "Administrator",
    img: "images/teacher-kentse-moholo.jpg",
  },
  {
    name: "Mirinda",
    role: "Teacher · Bubbles class",
    img: "images/teacher-mirinda.jpg",
  },
  {
    name: "Suzette",
    role: "Teacher · Lion class",
    img: "images/teacher-suzette.jpg",
  },
  {
    name: "Luvanè",
    role: "Teacher · Panda class",
    img: "images/teacher-luvane.jpg",
  },
  {
    name: "Tanya",
    role: "Teacher · Llama class",
    img: "images/teacher-tanya.jpg",
  },
  {
    name: "Lizzy",
    role: "Teacher · Bear class",
    img: "images/teacher-lizzy.jpg",
  },
];
Object.assign(IMG, {
  v: "images/video-poster.jpg",
  s: "images/football.jpg",
  e: "images/table-activity.jpg",
  a: "images/colouring.jpg",
  t: "images/circle-time.jpg",
  u: "images/uniforms.jpg",
  w: "images/pool.jpg",
  b: "images/ball-play.jpg",
});
const TBC = '<span class="ph">To be confirmed by the centre</span>';
const AGES = [
  ["Babies", "👶", "var(--pk)"],
  ["Toddlers", "🧸", "var(--sky)"],
  ["Preschoolers", "🎨", "var(--gr)"],
  ["School-readiness", "🎒", "var(--pu)"],
];
const CLASSES = [
  [
    "Computer Skills",
    "💻",
    IMG.c,
    "Children using laptops in class",
    "center 60%",
  ],
  [
    "Sports & Outdoor Play",
    "⚽",
    IMG.s,
    "A child kicking a football while classmates watch",
    "center",
  ],
  [
    "Early Learning",
    "🔤",
    IMG.e,
    "Children doing a table activity",
    "center 40%",
  ],
  [
    "Arts & Crafts",
    "🖍️",
    IMG.a,
    "A teacher helping children with colouring pages",
    "center 40%",
  ],
  [
    "Water Play",
    "💦",
    IMG.w,
    "Children and teachers at the centre pool",
    "center",
  ],
  [
    "Circle Time & Social Play",
    "📚",
    IMG.t,
    "A teacher with children around a table",
    "center 30%",
  ],
];
const GAL = [
  {
    t: "img",
    src: IMG.g,
    cap: "Our little ones with their teachers",
    cat: "Centre",
  },
  { t: "img", src: IMG.u, cap: "Proud in our uniforms", cat: "Centre" },
  { t: "img", src: IMG.c, cap: "Computer class", cat: "Learning" },
  { t: "img", src: IMG.e, cap: "Table activities", cat: "Learning" },
  { t: "img", src: IMG.a, cap: "Colouring with our teacher", cat: "Learning" },
  { t: "img", src: IMG.t, cap: "Circle time", cat: "Learning" },
  { t: "img", src: IMG.s, cap: "Football fun", cat: "Play" },
  { t: "img", src: IMG.w, cap: "Pool time", cat: "Play" },
  { t: "img", src: IMG.b, cap: "Splashing with a ball", cat: "Play" },
  {
    t: "vid",
    src: "media/victorias-video.mp4",
    poster: IMG.v,
    cap: "A look around Victoria's",
    cat: "Videos",
  },
];
const FAQ = [
  [
    "How do I enrol my child?",
    "Send an enquiry on the Enrol page or call us. [Enrolment steps to be confirmed by the centre.]",
  ],
  [
    "What are your operating hours?",
    "We are open 24 hours, as a day and night care centre. [Any booking rules for night care to be confirmed.]",
  ],
  ["What should I bring?", "[Packing list to be confirmed by the centre.]"],
  [
    "What does a typical day look like?",
    "[Daily programme to be confirmed by the centre.]",
  ],
  [
    "How can I contact the centre?",
    "Call " + C.tel + ", WhatsApp us, or email " + C.mail + ".",
  ],
  [
    "Do you accept children of all ages?",
    "[Age groups and capacity to be confirmed by the centre.]",
  ],
];
const NAV = [
    ["/", "Home"],
    ["/about", "About"],
    ["/classes", "Classes"],
  ],
  MORE = [
    ["/ages", "Age Groups"],
    ["/teachers", "Teachers"],
    ["/gallery", "Gallery"],
    ["/reviews", "Reviews"],
  ],
  NAV2 = [
    ["/faq", "FAQ"],
    ["/contact", "Contact"],
  ];
/* ======================================== */
