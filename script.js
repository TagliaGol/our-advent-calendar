
// Calendario dell'Avvento: sblocco a mezzanotte italiana.
const TIME_ZONE = "Europe/Rome";

const memories = [
  {
  title: "Sempre te ❤️",
  message: "Se dovessi scegliere ancora, sceglierei sempre te. ❤️",
  photo: "https://raw.githubusercontent.com/TagliaGol/our-advent-calendar/main/925F476F-F371-46BC-93FD-3E50B3B1D2B9.jpg"
},
{
  title: "Il tuo sorriso",
  message: "Il tuo sorriso è una delle mie cose preferite.",
  photo: "https://raw.githubusercontent.com/TagliaGol/our-advent-calendar/main/IMG_1410.jpg"
},
{
  title: "La parte più bella",
  message: "Sei la parte più bella delle mie giornate.",
  photo: "https://raw.githubusercontent.com/TagliaGol/our-advent-calendar/main/IMG_5357.JPG"
},
  {
  title: "Il tuo sorriso",
  message: "Non mi stancherei mai dei tuoi abbracci.",
  photo: "https://raw.githubusercontent.com/TagliaGol/our-advent-calendar/main/IMG_3160.JPG"
},
{
  title: "Insieme",
  message: "Con te anche il niente diventa qualcosa di speciale.",
  photo: "https://raw.githubusercontent.com/TagliaGol/our-advent-calendar/main/8E0B3774-C6B2-4157-8EB6-644D3AFC9C5A.JPG"
},
{
  title: "Il mio pensiero felice",
  message: "Sei il mio pensiero felice.",
  photo: "https://raw.githubusercontent.com/TagliaGol/our-advent-calendar/main/IMG_1068.jpg"
},
{
  title: "Le tue stranezze",
  message: "Amo anche le tue piccole stranezze.",
  photo: "https://raw.githubusercontent.com/TagliaGol/our-advent-calendar/main/IMG_5354.JPG"
},
{
  title: "Momenti nostri",
  message: "Vorrei poter fermare certi momenti con te.",
  photo: "https://raw.githubusercontent.com/TagliaGol/our-advent-calendar/main/IMG_0170.JPG"
},
  { title: "Ovunque", message: "Ovunque, purché insieme." },
  { title: "Il mio posto sicuro", message: "Sei il mio posto sicuro." },
  { title: "La nostra storia", message: "Non cambierei la nostra storia con nessun'altra." },
  { title: "La mia persona", message: "Grazie per essere la mia persona." },
  { title: "Ogni giorno", message: "Mi fai innamorare anche nelle giornate più normali." },
  { title: "Semplicemente tu", message: "Tu, con tutti i tuoi pregi e difetti: sempre tu." },
  { title: "Il mio sorriso", message: "Il mio sorriso preferito nasce spesso da te." },
  { title: "Quello che abbiamo", message: "Quello che abbiamo è una delle cose più belle che ho." },
  { title: "Ancora ricordi", message: "Se c'è una certezza, è che voglio ancora tanti ricordi con te." },
  { title: "Oggi e domani", message: "Sei il mio oggi e una parte di tutti i miei domani." },
  { title: "Tutto quello che verrà", message: "Non vedo l'ora di vivere tutto quello che ci aspetta." },
  { title: "Casa", message: "Casa, per me, ha un po' il tuo nome." },
  { title: "Speciale", message: "Sei molto più speciale di quanto immagini." },
  { title: "Altre mille avventure", message: "Altre mille avventure, risate e momenti solo nostri." },
  { title: "Il regalo più bello", message: "Il regalo più bello è averti nella mia vita." },
  { title: "Buon Natale, amore mio ❤️", message: "Buon Natale, amore mio. Ti sceglierei altre mille volte. ❤️" }
];

function italianDateParts() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).formatToParts(new Date());

  return Object.fromEntries(
    parts
      .filter(part => part.type !== "literal")
      .map(part => [part.type, Number(part.value)])
  );
}

function unlockedCount() {
  const { day, month } = italianDateParts();

  if (month < 12) return 0;
  if (month > 12) return 24;

  return Math.max(0, Math.min(24, day));
}

const grid = document.getElementById("calendar-grid");
const modal = document.getElementById("memory-modal");

function renderCalendar() {
  const count = unlockedCount();
  grid.innerHTML = "";

  memories.forEach((memory, index) => {
    const day = index + 1;
    const isOpen = day <= count;

    const button = document.createElement("button");
    button.className = "door";
    button.type = "button";
    button.disabled = !isOpen;

    button.setAttribute(
      "aria-label",
      isOpen
        ? `Apri il giorno ${day}`
        : `Giorno ${day}, ancora bloccato`
    );

    button.innerHTML = `
      <span class="door-icon">${isOpen ? "✦" : "🔒"}</span>
      <span class="door-number">${String(day).padStart(2, "0")}</span>
      <span class="door-label">${isOpen ? "Apri il ricordo" : "In attesa"}</span>
    `;

    if (isOpen) {
      button.addEventListener("click", () => openMemory(day));
    }

    grid.appendChild(button);
  });

  document.getElementById("progress-text").textContent = `${count} / 24`;
  document.getElementById("progress-fill").style.width =
    `${(count / 24) * 100}%`;
}

function openMemory(day) {
  const memory = memories[day - 1];
  if (!memory || day > unlockedCount()) return;

  document.getElementById("modal-day").textContent =
    `GIORNO ${String(day).padStart(2, "0")}`;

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

modal.querySelectorAll("[data-close]").forEach(element => {
  element.addEventListener("click", closeMemory);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMemory();
});

renderCalendar();

// Controlla ogni 30 secondi se è cambiato il giorno in Italia.
setInterval(() => {
  const currentCount = unlockedCount();
  const displayedCount = Number(
    document.getElementById("progress-text").textContent.split(" ")[0]
  );

  if (currentCount !== displayedCount) {
    renderCalendar();
  }
}, 30_000);
