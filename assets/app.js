/* Marma — catalogue, panier et commande (paiement à la livraison).
   Pour modifier un prix, un produit ou les frais de livraison : changer CONFIG et PRODUCTS ci-dessous. */
{
const CONFIG = {
  whatsapp: "212601865499",          // numéro au format international, sans + ni espaces
  currency: "MAD",
  shipping: { casablanca: 30, autres: 45, offertDes: 500 }, // frais en MAD ; livraison offerte à partir de ce montant
};

const SAVON = { weight: "100 g", note: "Saponifié à froid, cure de 4 semaines minimum." };
const SAVON_USAGE = "Faire mousser entre les mains humides, masser le visage ou le corps puis rincer. Laisser sécher sur un porte-savon ajouré entre deux utilisations.";
const BOUGIE_USAGE = "Première combustion : 2 h, jusqu'à ce que toute la surface soit fondue. Recouper la mèche à 5 mm avant chaque allumage. Ne jamais laisser brûler sans surveillance.";

const PRODUCTS = [
  { id: "savon-argan", cat: "savons", name: "Savon Douceur d'Argan", price: 65, img: "images/savon-argan.jpg",
    desc: "Un pain onctueux et nourrissant, riche en huile d'argan, pour les peaux qui tiraillent.",
    specs: { "Poids": SAVON.weight, "Type de peau": "Sèche, sensible, mature", "Ingrédients clés": "Huile d'argan, huile d'olive", "Conseils": SAVON_USAGE } },
  { id: "savon-nigelle", cat: "savons", name: "Savon Purifiant à la Nigelle", price: 65, img: "images/savon-nigelle.jpg",
    desc: "L'huile de nigelle pour une peau nette et équilibrée, sans dessécher.",
    specs: { "Poids": SAVON.weight, "Type de peau": "Mixte à grasse, à imperfections", "Ingrédients clés": "Huile de nigelle, huile d'olive", "Conseils": SAVON_USAGE } },
  { id: "savon-oranger", cat: "savons", name: "Savon Olive & Fleur d'Oranger", price: 60, img: "images/savon-oranger.jpg",
    desc: "La douceur d'un savon à l'olive, parfumé d'eau de fleur d'oranger. Pour toute la famille.",
    specs: { "Poids": SAVON.weight, "Type de peau": "Tous types, même délicates", "Ingrédients clés": "Huile d'olive, eau de fleur d'oranger", "Conseils": SAVON_USAGE } },
  { id: "bougie-ambre", cat: "bougies", name: "Bougie Ambre & Bois de Cèdre", price: 160, img: "images/bougie-ambre.jpg",
    desc: "Chaude et enveloppante : ambre doux et bois de cèdre.",
    specs: { "Poids": "180 g", "Combustion": "≈ 40 heures", "Cire": "Soja et cire d'abeille", "Mèche": "Coton naturel", "Conseils": BOUGIE_USAGE } },
  { id: "bougie-menthe", cat: "bougies", name: "Bougie Thé à la Menthe & Verveine", price: 160, img: "images/bougie-menthe.jpg",
    desc: "L'accueil marocain en bougie : thé à la menthe et verveine.",
    specs: { "Poids": "180 g", "Combustion": "≈ 40 heures", "Cire": "Soja et cire d'abeille", "Mèche": "Coton naturel", "Conseils": BOUGIE_USAGE } },
  { id: "bougie-oranger", cat: "bougies", name: "Bougie Fleur d'Oranger", price: 160, img: "images/bougie-oranger.jpg",
    desc: "Lumineuse et florale, comme un patio au printemps.",
    specs: { "Poids": "180 g", "Combustion": "≈ 40 heures", "Cire": "Soja et cire d'abeille", "Mèche": "Coton naturel", "Conseils": BOUGIE_USAGE } },
  { id: "duo-oranger", cat: "coffrets", name: "Coffret Duo Fleur d'Oranger", price: 205, imgs: ["images/savon-oranger.jpg", "images/bougie-oranger.jpg"], badge: "Idéal mariages",
    desc: "Savon Olive & Fleur d'Oranger + Bougie Fleur d'Oranger, dans un coffret kraft noué de lin.",
    specs: { "Contenu": "1 savon 100 g + 1 bougie 180 g", "Parfum": "Fleur d'oranger", "Présentation": "Coffret kraft, ruban de lin, carte message offerte" } },
  { id: "duo-ambre", cat: "coffrets", name: "Coffret Duo Argan & Ambre", price: 205, imgs: ["images/savon-argan.jpg", "images/bougie-ambre.jpg"], badge: "Best-seller",
    desc: "Savon Douceur d'Argan + Bougie Ambre & Bois de Cèdre : le duo cocooning de l'hiver.",
    specs: { "Contenu": "1 savon 100 g + 1 bougie 180 g", "Parfum": "Ambre, bois de cèdre", "Présentation": "Coffret kraft, ruban de lin, carte message offerte" } },
  { id: "duo-menthe", cat: "coffrets", name: "Coffret Duo Fraîcheur Menthe", price: 205, imgs: ["images/savon-nigelle.jpg", "images/bougie-menthe.jpg"],
    desc: "Savon Purifiant à la Nigelle + Bougie Thé à la Menthe & Verveine, pour un rituel tonique.",
    specs: { "Contenu": "1 savon 100 g + 1 bougie 180 g", "Parfum": "Menthe, verveine", "Présentation": "Coffret kraft, ruban de lin, carte message offerte" } },
];
const CATS = {
  savons: { label: "Savons saponifiés à froid", intro: "100 g · fabriqués à la main à Casablanca" },
  bougies: { label: "Bougies parfumées naturelles", intro: "180 g · ≈ 40 h · cire de soja et d'abeille, mèche coton" },
  coffrets: { label: "Coffrets Duo & cadeaux", intro: "Un savon et une bougie autour d'un même parfum" },
};

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const mad = n => n.toLocaleString("fr-FR") + " " + CONFIG.currency;
const byId = id => PRODUCTS.find(p => p.id === id);
const thumb = p => p.img || p.imgs[0];

/* Panier conservé dans le navigateur */
let cart = {};
try { cart = JSON.parse(localStorage.getItem("marma-cart") || "{}") || {}; } catch (e) { cart = {}; }
for (const id of Object.keys(cart)) if (!byId(id) || !(cart[id] > 0)) delete cart[id];
const save = () => { try { localStorage.setItem("marma-cart", JSON.stringify(cart)); } catch (e) {} };
const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
const subtotal = () => Object.entries(cart).reduce((a, [id, q]) => a + byId(id).price * q, 0);
const shippingFor = (city, sub) => sub === 0 || sub >= CONFIG.shipping.offertDes ? 0 : city === "casablanca" ? CONFIG.shipping.casablanca : CONFIG.shipping.autres;

function add(id, q = 1) {
  cart[id] = (cart[id] || 0) + q;
  if (cart[id] <= 0) delete cart[id];
  save(); renderCart();
}

/* Apparition au défilement */
document.documentElement.classList.add("js");
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }, { rootMargin: "0px 0px -8% 0px" }) : null;
function reveal(root = document) {
  const els = root.querySelectorAll("main h2, main .lead, .pledge, .card, main .arch, .step, .offer, .founder, .quote, .panel, .contact-list > div");
  els.forEach((el, i) => {
    if (el.classList.contains("rv") || el.closest(".hero")) return;
    el.classList.add("rv");
    const sib = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
    el.style.setProperty("--d", Math.min(sib, 4) * 0.1 + "s");
    if (io) io.observe(el); else el.classList.add("in");
  });
}

/* Cartes produit */
function card(p) {
  const pic = p.imgs
    ? `<div class="ph duo">${p.imgs.map(s => `<img src="${s}" alt="" loading="lazy">`).join("")}${p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ""}</div>`
    : `<div class="ph"><img src="${p.img}" alt="${esc(p.name)}" loading="lazy">${p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ""}</div>`;
  const s = p.specs;
  const meta = p.cat === "savons" ? [s["Poids"], s["Type de peau"]] : p.cat === "bougies" ? [s["Poids"], s["Combustion"], "Soja & abeille"] : ["Savon + bougie", s["Parfum"]];
  return `<article class="card" id="${p.id}">${pic}<div class="body">
    <h3>${esc(p.name)}</h3>
    <div class="meta">${meta.map(m => `<span>${esc(m)}</span>`).join("")}</div>
    <p class="desc">${esc(p.desc)}</p>
    <details><summary>Détails du produit</summary><dl>${Object.entries(s).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl></details>
    <div class="buy"><span class="price">${mad(p.price)}</span><button class="btn small" data-add="${p.id}" type="button">Ajouter au panier</button></div>
  </div></article>`;
}

/* Page boutique : filtres + catégories */
const shop = $("#shop");
if (shop) {
  const filters = $("#filters");
  const keys = Object.keys(CATS);
  const fromHash = () => keys.includes(location.hash.slice(1)) ? location.hash.slice(1) : "tout";
  filters.innerHTML = [["tout", "Tout", PRODUCTS.length], ...keys.map(k => [k, k === "savons" ? "Savons" : k === "bougies" ? "Bougies" : "Coffrets", PRODUCTS.filter(p => p.cat === k).length])]
    .map(([k, l, n]) => `<button class="chip" type="button" data-f="${k}" aria-pressed="false">${l}<span class="c">${n}</span></button>`).join("");
  const draw = f => {
    shop.innerHTML = keys.filter(k => f === "tout" || f === k).map(k =>
      `<div class="cat-title" id="cat-${k}"><h2>${CATS[k].label}</h2><p>${CATS[k].intro}</p></div><div class="grid">${PRODUCTS.filter(p => p.cat === k).map(card).join("")}</div>`).join("");
    for (const b of filters.children) b.setAttribute("aria-pressed", b.dataset.f === f);
    reveal(shop);
  };
  filters.addEventListener("click", e => {
    const b = e.target.closest("[data-f]"); if (!b) return;
    const f = b.dataset.f;
    history.replaceState(null, "", f === "tout" ? location.pathname : "#" + f);
    draw(f);
  });
  window.addEventListener("hashchange", () => draw(fromHash()));
  draw(fromHash());
}
const featured = $("#featured");
if (featured) featured.innerHTML = PRODUCTS.filter(p => p.cat === "coffrets").map(card).join("");

document.addEventListener("click", e => {
  const b = e.target.closest("[data-add]"); if (!b) return;
  add(b.dataset.add);
  toast(byId(b.dataset.add).name + " ajouté au panier");
  const cb = $("#cart-btn"); cb.classList.remove("bump"); void cb.offsetWidth; cb.classList.add("bump");
});

/* Tiroir du panier */
const drawer = $("#drawer"), scrim = $("#scrim");
function openCart(open) {
  drawer.classList.toggle("open", open); scrim.hidden = !open;
  drawer.setAttribute("aria-hidden", !open);
  if (open) $("#cart-close").focus();
}
$("#cart-btn").addEventListener("click", () => openCart(true));
$("#cart-close").addEventListener("click", () => openCart(false));
scrim.addEventListener("click", () => openCart(false));
document.addEventListener("keydown", e => { if (e.key === "Escape" && drawer.classList.contains("open")) openCart(false); });

function lines() {
  return Object.entries(cart).map(([id, q]) => { const p = byId(id); return `<div class="line">
    <img src="${thumb(p)}" alt="">
    <div><h4>${esc(p.name)}</h4><div class="u">${mad(p.price)} l'unité</div>
      <div class="qty"><button type="button" data-q="${id}" data-d="-1" aria-label="Retirer un">−</button><span>${q}</span><button type="button" data-q="${id}" data-d="1" aria-label="Ajouter un">+</button></div></div>
    <div style="text-align:right"><div class="price">${mad(p.price * q)}</div><button class="rm" type="button" data-rm="${id}">Retirer</button></div>
  </div>`; }).join("");
}
function renderCart() {
  const n = count(), sub = subtotal();
  $("#cart-n").textContent = n;
  $("#cart-btn").setAttribute("aria-label", `Panier, ${n} article${n > 1 ? "s" : ""}`);
  $("#cart-items").innerHTML = n ? lines() : `<div class="empty"><p>Votre panier est vide.</p><a class="btn small" href="boutique.html">Découvrir la collection</a></div>`;
  $("#cart-foot").hidden = !n;
  $("#cart-sub").textContent = mad(sub);
  const left = CONFIG.shipping.offertDes - sub;
  $("#cart-ship").textContent = left > 0 ? `Plus que ${mad(left)} pour la livraison offerte` : "Livraison offerte";
  if (checkout) renderRecap();
}
document.addEventListener("click", e => {
  const q = e.target.closest("[data-q]"); if (q) add(q.dataset.q, +q.dataset.d);
  const r = e.target.closest("[data-rm]"); if (r) { delete cart[r.dataset.rm]; save(); renderCart(); }
});

let tt;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200);
}

/* Menu mobile */
const menu = $("#menu-btn");
menu.addEventListener("click", () => { const o = $("#nav").classList.toggle("open"); menu.setAttribute("aria-expanded", o); });

/* Page commande : paiement à la livraison, envoi par WhatsApp */
const checkout = $("#checkout");
function renderRecap() {
  const city = $("#c-city").value, sub = subtotal(), ship = shippingFor(city, sub);
  $("#recap-items").innerHTML = count() ? lines() : `<div class="empty"><p>Votre panier est vide.</p><a class="btn small" href="boutique.html">Découvrir la collection</a></div>`;
  $("#r-sub").textContent = mad(sub);
  $("#r-ship").textContent = sub === 0 ? "—" : ship === 0 ? "Offerte" : mad(ship);
  $("#r-total").textContent = mad(sub + ship);
  $("#c-submit").disabled = !count();
}
if (checkout) {
  const fields = ["c-name", "c-phone", "c-city", "c-address", "c-note"];
  try { const d = JSON.parse(localStorage.getItem("marma-client") || "{}"); for (const f of fields) if (d[f] && f !== "c-note") $("#" + f).value = d[f]; } catch (e) {}
  $("#c-city").addEventListener("change", renderRecap);
  checkout.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    const need = { "c-name": v => v.length >= 2, "c-phone": v => /^(\+?212|0)\s*[5-7](\s*\d){8}$/.test(v), "c-city": v => !!v, "c-address": v => v.length >= 6 };
    for (const [id, test] of Object.entries(need)) {
      const el = $("#" + id), good = test(el.value.trim());
      el.setAttribute("aria-invalid", !good); $("#" + id + "-err").hidden = good;
      if (!good && ok) { el.focus(); ok = false; }
    }
    if (!ok || !count()) return;
    const v = id => $("#" + id).value.trim();
    try { localStorage.setItem("marma-client", JSON.stringify(Object.fromEntries(fields.map(f => [f, v(f)])))); } catch (e) {}
    const city = v("c-city"), sub = subtotal(), ship = shippingFor(city, sub);
    const ref = "MA-" + Date.now().toString(36).toUpperCase().slice(-6);
    const msg = [
      `Bonjour Marma, je souhaite passer commande (réf. ${ref}) :`, "",
      ...Object.entries(cart).map(([id, q]) => `• ${q} × ${byId(id).name} — ${mad(byId(id).price * q)}`), "",
      `Sous-total : ${mad(sub)}`, `Livraison : ${ship ? mad(ship) : "offerte"}`, `Total à payer à la livraison : ${mad(sub + ship)}`, "",
      `Nom : ${v("c-name")}`, `Téléphone : ${v("c-phone")}`,
      `Ville : ${$("#c-city").selectedOptions[0].text}`, `Adresse : ${v("c-address")}`,
      v("c-note") ? `Remarque : ${v("c-note")}` : "", "Paiement : à la livraison (espèces)",
    ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
    const link = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    $("#c-ref").textContent = ref;
    $("#c-wa").href = link;
    $("#c-copy-txt").value = msg;
    $("#c-done").hidden = false;
    $("#c-done").scrollIntoView({ behavior: "smooth", block: "center" });
  });
  $("#c-wa").addEventListener("click", () => { cart = {}; save(); setTimeout(renderCart, 300); });
  $("#c-copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($("#c-copy-txt").value); toast("Récapitulatif copié"); }
    catch (e) { const t = $("#c-copy-txt"); t.hidden = false; t.select(); toast("Sélectionné : copiez avec Ctrl+C"); }
  });
}

/* Formulaire Pro et Contact : préparation d'un message WhatsApp */
for (const f of document.querySelectorAll("form[data-wa]")) {
  f.addEventListener("submit", e => {
    e.preventDefault();
    const req = [...f.querySelectorAll("[required]")];
    const bad = req.find(el => !el.value.trim());
    for (const el of req) el.setAttribute("aria-invalid", !el.value.trim());
    if (bad) { bad.focus(); return; }
    const parts = [f.dataset.wa, ""];
    for (const el of f.querySelectorAll("input,select,textarea")) {
      const val = el.tagName === "SELECT" ? el.selectedOptions[0].text : el.value.trim();
      if (val) parts.push(`${f.querySelector(`label[for="${el.id}"]`).textContent.replace(/\s*\*$/, "")} : ${val}`);
    }
    const out = f.querySelector(".ok");
    out.querySelector("a").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(parts.join("\n"))}`;
    out.hidden = false;
  });
}

renderCart();
reveal();
document.getElementById("year").textContent = new Date().getFullYear();
}
