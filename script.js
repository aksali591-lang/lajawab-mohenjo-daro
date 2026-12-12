// پنهنجو انسٽاگرام لنڪ هتي لکو، مثال: "https://instagram.com/yourname"
const INSTAGRAM_URL = "";

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

// 1) لوڊنگ اسڪرين
window.addEventListener("load", () => $("#loader").classList.add("done"));

// 2) روشن / اونداهو انداز (پسند محفوظ رهي ٿي)
const root = document.documentElement;
try { root.dataset.theme = localStorage.getItem("theme") || "light"; } catch (e) {}
$("#theme").onclick = () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
};

// 3) موبائيل مينيو: لنڪ دٻائڻ کان پوءِ بند ٿئي
$$(".nav-link").forEach((a) => a.addEventListener("click", () => {
  const menu = $("#menu");
  if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));

// 4) ڳولا
$("#q").addEventListener("input", (e) => {
  const word = e.target.value.trim();
  const box = $("#results");
  box.innerHTML = "";
  if (word.length < 2) return;
  const hits = $$("main h2, main h3, main p").filter((el) => el.textContent.includes(word)).slice(0, 6);
  if (!hits.length) box.textContent = "ڪجهه نه مليو";
  hits.forEach((el) => {
    const link = document.createElement("a");
    link.href = "#";
    link.textContent = el.textContent.slice(0, 45);
    link.onclick = (ev) => {
      ev.preventDefault();
      box.innerHTML = "";
      el.scrollIntoView({ block: "center" });
      el.classList.add("found", "show");
      setTimeout(() => el.classList.remove("found"), 2000);
    };
    box.appendChild(link);
  });
});

// 5) اسڪرول تي ظاهر ٿيڻ
if ("IntersectionObserver" in window) {
  root.classList.add("js");
  const watch = new IntersectionObserver((items) => {
    items.forEach((i) => { if (i.isIntersecting) i.target.classList.add("show"); });
  });
  $$(".reveal").forEach((el) => watch.observe(el));
}

// 6) مٿي وڃڻ وارو بٽڻ
window.addEventListener("scroll", () => {
  $("#top").style.display = window.scrollY > 500 ? "block" : "none";
});
$("#top").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

// 7) گيلري لائيٽ باڪس
const items = $$(".g-item");
const lightbox = $("#lightbox");
let current = 0;
function openImage(n) {
  current = (n + items.length) % items.length;
  const img = items[current].querySelector("img");
  const big = lightbox.querySelector("img");
  big.onerror = () => { big.onerror = null; big.src = img.src; }; // وڏي نه ملي ته ننڍي
  big.src = img.src.replace("/500px-", "/960px-");
  lightbox.querySelector("figcaption").textContent = items[current].dataset.cap;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeImage() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
  items[current].focus();
}
items.forEach((btn, n) => (btn.onclick = () => { openImage(n); lightbox.querySelector("button").focus(); }));
lightbox.onclick = (e) => {
  const act = e.target.dataset.act;
  if (act === "prev") openImage(current - 1);
  else if (act === "next") openImage(current + 1);
  else if (act === "close" || e.target === lightbox) closeImage();
};
document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeImage();
  if (e.key === "ArrowLeft") openImage(current + 1); // RTL ۾ کاٻو = اڳيون
  if (e.key === "ArrowRight") openImage(current - 1);
});

// 8) رابطي فارم جي جاچ
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  let ok = true;
  $$("#form .form-control").forEach((field) => {
    field.value = field.value.trim();
    const valid = field.checkValidity();
    field.classList.toggle("is-invalid", !valid);
    if (!valid) ok = false;
  });
  $("#done").textContent = ok ? "فارم صحيح آهي. هي رڳو نمونو آهي، پيغام ڪيڏانهن به موڪليو نه ويو." : "";
  if (ok) e.target.reset();
});

// 9) انسٽاگرام ۽ پروفائيل تصوير
if (INSTAGRAM_URL) {
  $("#insta").href = INSTAGRAM_URL;
  $("#insta").hidden = false;
}
const photo = $("#photo");
function placeholder() {
  photo.onerror = null;
  photo.src = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="170" height="170"><rect width="170" height="170" fill="#ecd9b4"/><text x="85" y="90" text-anchor="middle" font-size="18" fill="#35190f">تصوير هتي ايندي</text></svg>');
}
photo.onerror = placeholder;
if (photo.complete && !photo.naturalWidth) placeholder();
