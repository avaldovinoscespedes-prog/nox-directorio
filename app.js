// Datos de ejemplo. Editá esta lista para agregar o corregir locales.
const venues = [
  {name:"Wynwood", category:"Discoteca", zone:"Asunción", music:"Fiesta · comercial", description:"Local de ejemplo; confirmar información oficial."},
  {name:"Morgan Warehouse", category:"Discoteca", zone:"Asunción", music:"Electrónica · eventos", description:"Local de ejemplo; confirmar información oficial."},
  {name:"Velvet", category:"Discoteca", zone:"Asunción", music:"Fiesta · baile", description:"Local de ejemplo; confirmar información oficial."},
  {name:"Space", category:"Discoteca", zone:"Paseo Carmelitas, Asunción", music:"Fiesta · eventos", description:"Local de ejemplo; confirmar información oficial."},
  {name:"ODO", category:"Discoteca", zone:"Asunción", music:"Fiesta · eventos", description:"Local de ejemplo; confirmar información oficial."},
  {name:"McCarthy's", category:"Pub", zone:"Asunción", music:"Pub · noche", description:"Local de ejemplo; confirmar información oficial."},
  {name:"Britannia Pub", category:"Pub", zone:"Asunción", music:"Pub · bar", description:"Local de ejemplo; confirmar información oficial."},
  {name:"Toc Toc Disco Pub", category:"Disco pub", zone:"Asunción", music:"Fiesta · comercial", description:"Local de ejemplo; confirmar información oficial."},
  {name:"Cover Singing Bar", category:"Bar musical", zone:"Asunción", music:"Música · karaoke", description:"Local de ejemplo; confirmar información oficial."},
  {name:"Club Condesa", category:"Discoteca", zone:"Asunción", music:"Fiesta · eventos", description:"Local de ejemplo; confirmar información oficial."}
];
let activeCategory = "Todos";
const searchInput = document.querySelector("#search");
const grid = document.querySelector("#venue-grid");
const count = document.querySelector("#result-count");
const empty = document.querySelector("#empty");

function render() {
  const q = searchInput.value.trim().toLocaleLowerCase("es");
  const filtered = venues.filter(v => {
    const text = `${v.name} ${v.category} ${v.zone} ${v.music}`.toLocaleLowerCase("es");
    return text.includes(q) && (activeCategory === "Todos" || v.category === activeCategory);
  });
  count.textContent = `${filtered.length} ${filtered.length === 1 ? "local" : "locales"}`;
  grid.innerHTML = filtered.map(v => `
    <article class="venue-card">
      <div class="card-top"><span class="venue-symbol">✦</span><span class="category">${escapeHTML(v.category)}</span></div>
      <h3>${escapeHTML(v.name)}</h3>
      <div class="venue-meta">${escapeHTML(v.zone)}<br>${escapeHTML(v.music)}</div>
      <div class="card-bottom"><span>Perfil informativo próximamente</span><span class="arrow">↗</span></div>
    </article>`).join("");
  empty.classList.toggle("hidden", filtered.length !== 0);
  grid.classList.toggle("hidden", filtered.length === 0);
}
function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
searchInput.addEventListener("input", render);
document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
  activeCategory = btn.dataset.category;
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b === btn));
  render();
}));
document.querySelector("#clear").addEventListener("click", () => {
  searchInput.value = ""; activeCategory = "Todos";
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b.dataset.category === "Todos"));
  render(); searchInput.focus();
});
document.addEventListener("keydown", e => {
  if (e.key === "/" && !["INPUT","TEXTAREA"].includes(document.activeElement.tagName)) {
    e.preventDefault(); searchInput.focus();
  }
});
render();
