// Mostra il menù del giorno. Le date sono calcolate in UTC per evitare
// problemi con il cambio dell'ora legale.

const DAY_MS = 86400000;
const GIORNI = ["Domenica", "Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato"];
const MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio",
  "agosto", "settembre", "ottobre", "novembre", "dicembre"];

function parseISO(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
  return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : null;
}

function toISO(t) {
  return new Date(t).toISOString().slice(0, 10);
}

function today() {
  const d = new Date();
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
}

// Sposta la data al giorno feriale più vicino nella direzione indicata (+1 / -1).
function toWeekday(t, dir) {
  let wd = new Date(t).getUTCDay();
  while (wd === 0 || wd === 6) {
    t += dir * DAY_MS;
    wd = new Date(t).getUTCDay();
  }
  return t;
}

function esc(s) {
  return s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// "**" nel testo (piatto vegano) non viene mostrato
function dish(s) {
  return esc(s.replace(/\*\*/g, ""));
}

const START = parseISO(MENU_START);
let current;

function render() {
  const d = new Date(current);
  const wd = d.getUTCDay(); // 1..5
  const title = document.getElementById("date");
  const week = document.getElementById("week");
  const out = document.getElementById("menu");

  title.textContent = `${GIORNI[wd]} ${d.getUTCDate()} ${MESI[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  document.getElementById("today").hidden = current === toWeekday(today(), 1);

  const days = Math.round((current - START) / DAY_MS);
  if (days < 0) {
    week.textContent = "";
    out.innerHTML = '<p class="empty">Il menù autunno/inverno inizia il 26/10/2026.</p>';
    return;
  }

  const w = Math.floor(days / 7) % MENU.length;
  const m = MENU[w][wd - 1];
  week.textContent = `${w + 1}ª settimana`;

  const sec = (label, items) =>
    `<section><h2>${label}</h2><ul>${[].concat(items).map(i => `<li>${dish(i)}</li>`).join("")}</ul></section>`;

  out.innerHTML =
    sec("Primo", m.primo) +
    sec("Primo light", m.primoLight) +
    sec("Secondi", m.secondi) +
    sec("Secondo green", m.green) +
    sec("Piatto freddo", m.freddo) +
    sec("Contorno", m.contorno) +
    sec("Contorno light", m.contornoLight);
}

function go(t) {
  current = t;
  history.replaceState(null, "", "#" + toISO(t));
  render();
}

document.getElementById("prev").onclick = () => go(toWeekday(current - DAY_MS, -1));
document.getElementById("next").onclick = () => go(toWeekday(current + DAY_MS, 1));
document.getElementById("today").onclick = () => go(toWeekday(today(), 1));

// Si può aprire un giorno preciso con index.html#2026-12-10
const fromHash = parseISO(location.hash.slice(1));
current = toWeekday(fromHash ?? today(), 1);
render();
