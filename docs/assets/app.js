/* ============================================================
   ChosenGen — site config, products, header/footer, enquiry bag
   Edit CONFIG and PRODUCTS below to update the store.
   ============================================================ */

const CONFIG = {
  whatsapp: "4915216842158",           // country code + number, no "+" or spaces
  phoneDisplay: "+49 1521 6842158",
  email: "Shop.chosengen@gmail.com",
  instagram: "https://www.instagram.com/chosengen.store/",
  instagramHandle: "@chosengen.store",
  currency: "₹",
};

/* Prices — update them here. */
const PRODUCTS = [
  {
    id: "joy-to-the-world",
    name: "Joy to the World Tee",
    colour: "Midnight Navy",
    swatch: "#1b2a5c",
    collection: "christmas",
    price: 649,
    badge: "New",
    folder: "navy",
    images: [3, 2, 6, 5, 7, 4, 1],
    hover: 6,
    verse: "Psalm 98:4",
    blurb:
      "Script “Joy to the World” on the chest and a hand-drawn evergreen with a gold star across the back. A Christmas tee made to carry the good news.",
  },
  {
    id: "signed-sealed-santad",
    name: "Signed, Sealed, Santa’d Tee",
    colour: "Forest Green",
    swatch: "#14452f",
    collection: "christmas",
    price: 649,
    badge: "New",
    folder: "green",
    images: [1, 2, 10, 5, 4, 6, 7, 9, 11, 8, 3],
    hover: 10,
    verse: "Luke 2:10",
    blurb:
      "A reindeer stamp on the chest and a full sheet of festive postage stamps on the back. Send a little joy wherever you go.",
  },
  {
    id: "season-of-joy",
    name: "Season of Joy Tee",
    colour: "Holly Red",
    swatch: "#9b1c1f",
    collection: "christmas",
    price: 649,
    badge: "New",
    folder: "red",
    images: [2, 3, 4, 5, 6, 7, 8, 1],
    hover: 4,
    verse: "Isaiah 9:6",
    blurb:
      "“Season of Joy” across the chest and a “Driving Home for Christmas” player card on the back. Hit play on the most wonderful time of the year.",
  },
  {
    id: "he-left-the-99",
    name: "He Left the 99 Tee",
    colour: "Coffee Brown",
    swatch: "#3e2419",
    collection: "faith",
    price: 649,
    badge: "Bestseller",
    folder: "coffee",
    images: [3, 5, 4, 6, 7, 1, 2],
    hover: 4,
    verse: "Luke 15:1–7",
    blurb:
      "“He left the 99 to find me.” The shepherd carries the one home on the back, with a quiet Luke 15 script on the chest. For everyone who has been found.",
  },
  {
    id: "you-are-chosen",
    name: "You Are Chosen Tee",
    colour: "Ivory",
    swatch: "#eadfc8",
    collection: "faith",
    price: 649,
    badge: "Signature",
    folder: "ivory",
    images: [4, 1, 5, 3, 2],
    hover: 5,
    verse: "1 Peter 2:9",
    blurb:
      "Our signature piece. “CHOSEN” on the chest and a bold “You Are Chosen” statement on the back. “But ye are a chosen generation…” — the verse our name comes from.",
  },
];

const COLLECTIONS = {
  christmas: { name: "Christmas Collection", short: "Christmas" },
  faith: { name: "Faith Essentials", short: "Faith" },
};

const SIZES = ["S", "M", "L", "XL", "XXL"];

/* ---------- helpers ---------- */
const img = (p, n) => `img/${p.folder}/${n}.jpg`;
const money = (n) => CONFIG.currency + n.toLocaleString("en-IN");
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function waLink(text) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
}
function mailLink(subject, body) {
  return `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/* ---------- enquiry bag (per-browser, localStorage) ---------- */
const BAG_KEY = "chosengen_bag_v1";
function loadBag() {
  try {
    const raw = localStorage.getItem(BAG_KEY);
    const v = raw ? JSON.parse(raw) : [];
    return Array.isArray(v) ? v.filter((i) => byId(i.id)) : [];
  } catch (e) {
    return [];
  }
}
let BAG = loadBag();
function saveBag() {
  try {
    localStorage.setItem(BAG_KEY, JSON.stringify(BAG));
  } catch (e) {}
  renderBag();
}
function addToBag(id, size, qty) {
  const ex = BAG.find((i) => i.id === id && i.size === size);
  if (ex) ex.qty += qty;
  else BAG.push({ id, size, qty });
  saveBag();
  openBag();
}
function bagCount() {
  return BAG.reduce((n, i) => n + i.qty, 0);
}
function bagTotal() {
  return BAG.reduce((n, i) => n + byId(i.id).price * i.qty, 0);
}
function bagMessage() {
  const lines = BAG.map((i, k) => {
    const p = byId(i.id);
    return `${k + 1}. ${p.name} (${p.colour}) — Size ${i.size} × ${i.qty} — ${money(p.price * i.qty)}`;
  });
  return (
    `Hi ChosenGen! I'd like to order:\n\n${lines.join("\n")}\n\nTotal: ${money(bagTotal())}\n\n` +
    `Name:\nDelivery address:\nPincode:`
  );
}

/* ---------- header / footer ---------- */
function headerHTML(active) {
  const nav = [
    ["shop.html", "Shop"],
    ["shop.html?c=christmas", "Christmas"],
    ["shop.html?c=faith", "Faith"],
    ["about.html", "Our Story"],
    ["contact.html", "Contact"],
  ];
  const links = nav
    .map(([h, t]) => `<a href="${h}" class="${active === h ? "is-active" : ""}">${t}</a>`)
    .join("");
  return `
  <div class="announce" role="region" aria-label="Announcement">
    <div class="announce__track">
      <span>25% of profits go to charity</span><span>✝</span>
      <span>Christmas Collection out now</span><span>✝</span>
      <span>Order via WhatsApp or email</span><span>✝</span>
      <span>Made in India</span><span>✝</span>
      <span>25% of profits go to charity</span><span>✝</span>
      <span>Christmas Collection out now</span><span>✝</span>
      <span>Order via WhatsApp or email</span><span>✝</span>
      <span>Made in India</span><span>✝</span>
    </div>
  </div>
  <header class="hdr">
    <div class="hdr__inner">
      <button class="hdr__burger" aria-label="Open menu" data-menu-open><span></span><span></span></button>
      <nav class="hdr__nav hdr__nav--left" aria-label="Main">${links}</nav>
      <a href="index.html" class="hdr__logo" aria-label="ChosenGen home">
        <img src="img/logo-black.png" alt="ChosenGen" class="logo-dark">
        <img src="img/logo.png" alt="" class="logo-light" aria-hidden="true">
      </a>
      <div class="hdr__actions">
        <a href="${CONFIG.instagram}" target="_blank" rel="noopener" class="hdr__icon" aria-label="Instagram">${ICONS.ig}</a>
        <button class="hdr__bag" data-bag-open aria-label="Open bag">Bag <span class="bag-count">(0)</span></button>
      </div>
    </div>
  </header>
  <div class="menu" data-menu aria-hidden="true">
    <div class="menu__top">
      <img src="img/logo-black.png" alt="ChosenGen" class="menu__logo">
      <button class="x" data-menu-close aria-label="Close menu">${ICONS.x}</button>
    </div>
    <nav class="menu__nav">${nav.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</nav>
    <div class="menu__foot">
      <a href="${waLink("Hi ChosenGen!")}" target="_blank" rel="noopener" class="clink" aria-label="WhatsApp ${CONFIG.phoneDisplay}">${ICONS.wa}<span>${CONFIG.phoneDisplay}</span></a>
      <a href="mailto:${CONFIG.email}" class="clink" aria-label="Email ${CONFIG.email}">${ICONS.mail}<span>${CONFIG.email}</span></a>
      <a href="${CONFIG.instagram}" target="_blank" rel="noopener" class="clink" aria-label="Instagram ${CONFIG.instagramHandle}">${ICONS.ig}<span>${CONFIG.instagramHandle}</span></a>
    </div>
  </div>
  <aside class="bag" data-bag aria-hidden="true" aria-label="Your bag">
    <div class="bag__panel">
      <div class="bag__head"><h2>Your Bag</h2><button class="x" data-bag-close aria-label="Close bag">${ICONS.x}</button></div>
      <div class="bag__items" data-bag-items></div>
      <div class="bag__foot" data-bag-foot></div>
    </div>
  </aside>
  <div class="scrim" data-scrim></div>`;
}

function footerHTML() {
  return `
  <section class="mission-strip">
    <p class="eyebrow">His Love, Our Mission</p>
    <p class="mission-strip__big">Every tee gives back. <em>25%</em> of our profits go to charity.</p>
    <a href="about.html" class="link-u">Read our story</a>
  </section>
  <footer class="ftr">
    <div class="ftr__grid">
      <div class="ftr__brand">
        <img src="img/logo.png" alt="ChosenGen" class="ftr__logo">
        <p>Not just a tee. A purpose. A greater mission.</p>
        <p class="ftr__verse">“She was always doing good and helping the poor.”<br>— Acts 9:36</p>
      </div>
      <div>
        <h4>Shop</h4>
        <a href="shop.html">All Tees</a>
        <a href="shop.html?c=christmas">Christmas Collection</a>
        <a href="shop.html?c=faith">Faith Essentials</a>
      </div>
      <div>
        <h4>ChosenGen</h4>
        <a href="about.html">Our Story</a>
        <a href="about.html#founders">Founders</a>
        <a href="contact.html">Contact</a>
        <a href="contact.html#how-to-order">How to Order</a>
      </div>
      <div>
        <h4>Get in touch</h4>
        <a href="${waLink("Hi ChosenGen!")}" target="_blank" rel="noopener" class="clink" aria-label="WhatsApp ${CONFIG.phoneDisplay}">${ICONS.wa}<span>${CONFIG.phoneDisplay}</span></a>
        <a href="mailto:${CONFIG.email}" class="clink" aria-label="Email ${CONFIG.email}">${ICONS.mail}<span>${CONFIG.email}</span></a>
        <a href="${CONFIG.instagram}" target="_blank" rel="noopener" class="clink" aria-label="Instagram ${CONFIG.instagramHandle}">${ICONS.ig}<span>${CONFIG.instagramHandle}</span></a>
      </div>
    </div>
    <div class="ftr__base">
      <span>© ${new Date().getFullYear()} ChosenGen</span>
      <span>India · Philippines · UAE</span>
    </div>
  </footer>
  <a class="wa-float" href="${waLink("Hi ChosenGen! I have a question.")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${ICONS.wa}</a>`;
}

const ICONS = {
  x: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 5l14 14M19 5L5 19"/></svg>`,
  ig: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
  wa: `<svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor"><path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.6L3 29l7-2.1c1.8 1 3.9 1.5 6 1.5 7 0 12.7-5.6 12.7-12.7S23 3 16 3zm0 23.1c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.2 1.2-4-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6C5.3 9.7 10.1 5 16 5s10.7 4.7 10.7 10.6S21.9 26.1 16 26.1zm5.9-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2s0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5s0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.8 1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.6.2 2.2.1.7-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="18" height="14"/><path d="M3 6l9 7 9-7"/></svg>`,
};

/* ---------- bag render ---------- */
function renderBag() {
  document.querySelectorAll(".bag-count").forEach((el) => (el.textContent = `(${bagCount()})`));
  const box = document.querySelector("[data-bag-items]");
  const foot = document.querySelector("[data-bag-foot]");
  if (!box) return;
  if (!BAG.length) {
    box.innerHTML = `<div class="bag__empty"><p>Your bag is empty.</p><a href="shop.html" class="btn btn--dark">Shop the collection</a></div>`;
    foot.innerHTML = "";
    return;
  }
  box.innerHTML = BAG.map((i, k) => {
    const p = byId(i.id);
    return `<div class="bag__item">
      <a href="product.html?id=${p.id}"><img src="${img(p, p.images[0])}" alt="${esc(p.name)}"></a>
      <div class="bag__meta">
        <a href="product.html?id=${p.id}" class="bag__name">${esc(p.name)}</a>
        <span>${esc(p.colour)} · Size ${i.size}</span>
        <div class="qty qty--sm">
          <button data-q="${k}" data-d="-1" aria-label="Decrease">−</button><span>${i.qty}</span><button data-q="${k}" data-d="1" aria-label="Increase">+</button>
        </div>
      </div>
      <div class="bag__right"><span>${money(p.price * i.qty)}</span><button class="link-u" data-rm="${k}">Remove</button></div>
    </div>`;
  }).join("");
  foot.innerHTML = `
    <div class="bag__total"><span>Estimated total</span><span>${money(bagTotal())}</span></div>
    <p class="bag__note">No online payment yet — send us your order and we’ll confirm availability, shipping and payment details personally.</p>
    <a class="btn btn--wa" target="_blank" rel="noopener" href="${waLink(bagMessage())}">${ICONS.wa} Order on WhatsApp</a>
    <a class="btn btn--line" href="${mailLink("ChosenGen order enquiry", bagMessage())}">${ICONS.mail} Order by Email</a>`;
}

function openBag() {
  document.body.classList.add("bag-open");
  document.querySelector("[data-bag]").setAttribute("aria-hidden", "false");
}
function closeAll() {
  document.body.classList.remove("bag-open", "menu-open");
  document.querySelector("[data-bag]")?.setAttribute("aria-hidden", "true");
  document.querySelector("[data-menu]")?.setAttribute("aria-hidden", "true");
}

/* ---------- product card ---------- */
function cardHTML(p) {
  return `<a class="card" href="product.html?id=${p.id}">
    <div class="card__media">
      <img src="${img(p, p.images[0])}" alt="${esc(p.name)} in ${esc(p.colour)}" loading="lazy">
      <img src="${img(p, p.hover)}" alt="" aria-hidden="true" loading="lazy" class="card__hover">
      ${p.badge ? `<span class="card__badge">${p.badge}</span>` : ""}
    </div>
    <div class="card__info">
      <div><h3>${esc(p.name)}</h3><span class="card__colour"><i style="background:${p.swatch}"></i>${esc(p.colour)}</span></div>
      <span class="card__price">${money(p.price)}</span>
    </div>
  </a>`;
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page || "";
  const hdr = document.getElementById("site-header");
  const ftr = document.getElementById("site-footer");
  if (hdr) hdr.outerHTML = headerHTML(page);
  if (ftr) ftr.outerHTML = footerHTML();
  renderBag();

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-bag-open],[data-bag-close],[data-menu-open],[data-menu-close],[data-scrim],[data-q],[data-rm]");
    if (!t) return;
    if (t.matches("[data-bag-open]")) openBag();
    else if (t.matches("[data-menu-open]")) {
      document.body.classList.add("menu-open");
      document.querySelector("[data-menu]").setAttribute("aria-hidden", "false");
    } else if (t.matches("[data-bag-close],[data-menu-close],[data-scrim]")) closeAll();
    else if (t.matches("[data-q]")) {
      const i = BAG[+t.dataset.q];
      i.qty += +t.dataset.d;
      if (i.qty < 1) BAG.splice(+t.dataset.q, 1);
      saveBag();
    } else if (t.matches("[data-rm]")) {
      BAG.splice(+t.dataset.rm, 1);
      saveBag();
    }
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeAll());

  // transparent header over hero on home page
  if (document.body.classList.contains("has-hero")) {
    const onScroll = () => document.body.classList.toggle("scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (typeof window.pageInit === "function") window.pageInit();

  // reveal on scroll
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((es) => es.forEach((x) => x.isIntersecting && (x.target.classList.add("in"), io.unobserve(x.target))), { rootMargin: "0px 0px -8% 0px" })
    : null;
  document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
});
