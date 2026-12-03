// Calendario dell'Avvento: le caselle si sbloccano a mezzanotte italiana.
const TIME_ZONE = "Europe/Rome";

// Personalizzeremo insieme questi 24 contenuti: titolo, dedica, foto e canzone.
const memories = [
  { title: "Il nostro inizio", message: "Qui arriverà il primo pensiero che ho preparato per te." },
  { title: "Una cosa che amo di te", message: "Qui arriverà una delle tante cose che amo di te." },
  { title: "Un ricordo speciale", message: "Qui custodiremo un ricordo che mi fa sorridere ogni volta." },
  { title: "La tua risata", message: "Un piccolo pensiero dedicato a una delle cose più belle: sentirti ridere." },
  { title: "La nostra canzone", message: "Qui ci sarà una canzone che mi fa pensare a noi." },
  { title: "Un abbraccio", message: "Se potessi, adesso ti stringerei forte e non ti lascerei più." },
  { title: "Una giornata insieme", message: "Un ricordo di una giornata che vorrei rivivere." },
  { title: "I piccoli dettagli", message: "Sono le piccole cose che fai, spesso senza accorgertene, a renderti speciale." },
  { title: "Una promessa", message: "Una piccola promessa per il nostro futuro." },
  { title: "Il mio posto preferito", message: "Il mio posto preferito non è un luogo: è dove ci sei tu." },
  { title: "Una foto, mille ricordi", message: "Questa casellina conterrà una fotografia speciale." },
  { title: "Grazie", message: "Grazie per tutte le volte in cui rendi più bello anche un giorno normale." },
  { title: "Una cosa buffa", message: "Perché noi siamo anche risate, battute e momenti un po' assurdi." },
  { title: "Quello che vedo in te", message: "Oggi voglio ricordarti quanto sei importante per me." },
  { title: "Un appuntamento", message: "Oggi c'è un invito speciale da parte mia." },
  { title: "Il nostro mondo", message: "Mi piace il mondo che stiamo costruendo, un giorno alla volta." },
  { title: "Un altro ricordo", message: "Un altro pezzetto della nostra storia da custodire." },
  { title: "La cosa che sceglierei", message: "Tra tutte le possibilità, continuerei a scegliere noi." },
  { title: "Un desiderio", message: "Un desiderio che vorrei realizzare insieme a te." },
  { title: "Casa", message: "Casa, per me, è quella sensazione che provo quando sono con te." },
  { title: "Quasi Natale", message: "Manca poco a Natale, ma il mio regalo più bello è averti accanto." },
  { title: "Il conto alla rovescia", message: "Un altro giorno, un altro motivo per dirti che ti amo." },
  { title: "La vigilia", message: "Domani è Natale. Oggi voglio solo dirti quanto sono felice di condividerlo con te." },
  { title: "Buon Natale, amore mio", message: "Questa è l'ultima casellina, ma non l'ultimo giorno della nostra storia. Ti amo." }
];

function italianDateParts() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE, day: "2-digit", month: "2-digit", year: "numeric"
  }).formatToParts(new Date());
  return Object.fromEntries(parts.filter(p => p.type !== "literal").map(p => [p.type, Number(p.value)]));
}

function unlockedCount() {
  const { day, month } = italianDateParts();
  if (month < 12) return 0;
  if (month > 12) return 24;
  return Math.max(0, Math.min(24, day));
}

const grid = document.getElementById("calendar-grid");
const modal = document.getElementById("memory-modal");
const count = unlockedCount();

function renderCalendar() {
  grid.innerHTML = "";
  memories.forEach((memory, index) => {
    const day = index + 1;
    const isOpen = day <= count;
    const button = document.createElement("button");
    button.className = "door";
    button.type = "button";
    button.disabled = !isOpen;
    button.setAttribute("aria-label", isOpen ? `Apri il giorno ${day}` : `Giorno ${day}, ancora bloccato`);
    button.innerHTML = `<span class="door-icon">${isOpen ? "✦" : "🔒"}</span><span class="door-number">${String(day).padStart(2, "0")}</span><span class="door-label">${isOpen ? "Apri il ricordo" : "In attesa"}</span>`;
    if (isOpen) button.addEventListener("click", () => openMemory(day));
    grid.appendChild(button);
  });
  document.getElementById("progress-text").textContent = `${count} / 24`;
  document.getElementById("progress-fill").style.width = `${(count / 24) * 100}%`;
}

function openMemory(day) {
  const memory = memories[day - 1];
  document.getElementById("modal-day").textContent = `GIORNO ${String(day).padStart(2, "0")}`;
  document.getElementById("memory-title").textContent = memory.title;
  document.getElementById("memory-message").textContent = memory.message;

  const photoWrap = document.getElementById("memory-photo-wrap");
  const photo = document.getElementById("memory-photo");
  if (memory.photo) {
    photo.src = memory.photo;
    photoWrap.hidden = false;
  } else {
    photo.removeAttribute("src");
    photoWrap.hidden = true;
  }

  const song = document.getElementById("song-link");
  if (memory.songUrl) {
    song.href = memory.songUrl;
    song.hidden = false;
  } else {
    song.removeAttribute("href");
    song.hidden = true;
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeMemory() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeMemory));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeMemory(); });

renderCalendar();
// Se la pagina resta aperta durante la mezzanotte, aggiorna automaticamente le caselle.
setInterval(() => {
  const newCount = unlockedCount();
  if (newCount !== Number(document.getElementById("progress-text").textContent.split(" ")[0])) {
    location.reload();
  }
}, 30_000);
