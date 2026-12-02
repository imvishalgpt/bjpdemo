import { CONFIG } from "../config.js";

// WhatsApp number from config
const wa = document.querySelector('a[href^="https://wa.me/"]');
if (wa) wa.href = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}`;

// animated counters
const counters = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  counters.unobserve(e.target);
  const n = +e.target.dataset.n; let c = 0; const st = Math.max(1, Math.ceil(n / 60));
  const t = setInterval(() => { c = Math.min(n, c + st); e.target.textContent = c.toLocaleString() + "+"; if (c >= n) clearInterval(t); }, 25);
}), { threshold: .5 });
document.querySelectorAll("[data-n]").forEach(el => counters.observe(el));

// scroll reveal
const reveal = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll(".rv").forEach((el, i) => { el.style.transitionDelay = (i % 3) * 80 + "ms"; reveal.observe(el); });

// mobile menu
const menu = document.getElementById("menu");
document.getElementById("burger").addEventListener("click", () => menu.classList.toggle("open"));
menu.addEventListener("click", e => { if (e.target.tagName === "A") menu.classList.remove("open"); });

// gallery lightbox
const lb = document.getElementById("lb"), lbi = lb.querySelector("img");
document.querySelectorAll(".gal img").forEach(img => img.addEventListener("click", () => { lbi.src = img.src; lb.classList.add("on"); }));
lb.addEventListener("click", () => lb.classList.remove("on"));
document.addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("on"); });

