
const spotifySearch = (title, artist) =>
  `https://open.spotify.com/search/${encodeURIComponent(title + " " + artist)}`;

const memories = [
  {
    title: "Il nostro inizio ❤️",
    message: "Ogni bella storia ha un inizio. La nostra è la mia preferita.",
    photo: "925F476F-F371-46BC-93FD-3E50B3B1D2B9.jpg",
    songUrl: spotifySearch("The Night We Met", "Lord Huron")
  },
  {
    title: "Sempre te ❤️",
    message: "Se dovessi scegliere ancora, sceglierei sempre te. ❤️",
    photo: "IMG_1410.jpg",
    songUrl: spotifySearch("Stella Nera", "DJ Shocca")
  },
  {
    title: "Il tuo sorriso",
    message: "Il tuo sorriso è una delle mie cose preferite.",
    photo: "IMG_5357.JPG",
    songUrl: spotifySearch("Sun Is Shining", "Axwell Ingrosso")
  },
  {
    title: "Un po' di energia",
    message: "Con te anche i momenti più semplici diventano indimenticabili.",
    photo: "IMG_3160.JPG",
    songUrl: spotifySearch("Jump Around", "House of Pain")
  },
  {
    title: "Vita",
    message: "Con te anche il niente diventa qualcosa di speciale.",
    photo: "8E0B3774-C6B2-4157-8EB6-644D3AFC9C5A.JPG",
    songUrl: spotifySearch("Vita", "Gianni Morandi Lucio Dalla")
  },
  {
    title: "Il mio pensiero felice",
    message: "Sei il mio pensiero felice.",
    photo: "IMG_1068.jpg",
    songUrl: spotifySearch("Sono io", "MACE")
  },
  {
    title: "Le tue stranezze",
    message: "Amo anche le tue piccole stranezze.",
    photo: "IMG_5354.JPG",
    songUrl: spotifySearch("Ti penso sempre", "Chiello")
  },
  {
    title: "Momenti nostri",
    message: "Vorrei poter fermare certi momenti con te.",
    photo: "IMG_0170.JPG",
    songUrl: spotifySearch("Lumiere", "MACE")
  },
  {
    title: "Il mio posto sicuro",
    message: "Sei il mio posto sicuro.",
    photo: "IMG_6756.jpg",
    songUrl: spotifySearch("Talking to the Moon", "Bruno Mars")
  },
  {
    title: "La nostra storia",
    message: "Non cambierei la nostra storia con nessun'altra.",
    photo: "IMG_3030.JPG",
    songUrl: spotifySearch("Quanto forte ti pensavo", "Madame")
  },
  {
    title: "La mia persona",
    message: "Grazie per essere la mia persona.",
    photo: "IMG_1013.jpg",
    songUrl: spotifySearch("Capo Horn", "Bresh Tedua")
  },
  {
    title: "Ogni giorno",
    message: "Mi fai innamorare anche nelle giornate più normali.",
    photo: "IMG_0912.JPG",
    songUrl: spotifySearch("On Melancholy Hill", "Gorillaz")
  },
  {
    title: "Semplicemente tu",
    message: "Tu, con tutti i tuoi pregi e difetti: sempre tu.",
    photo: "d5e598c3-e5be-4af3-8afe-0a533955ca19.JPG",
    songUrl: spotifySearch("Acqua", "MACE")
  },
  {
    title: "Il mio sorriso",
    message: "Il mio sorriso preferito nasce spesso da te.",
    photo: "IMG_9556.jpg",
    songUrl: spotifySearch("Conchiglie", "Andrea Laszlo De Simone")
  },
  {
    title: "Quello che abbiamo",
    message: "Quello che abbiamo è una delle cose più belle che ho.",
    photo: "IMG_6763.jpg",
    songUrl: spotifySearch("Come foglie", "Malika Ayane")
  },
  {
    title: "Ancora ricordi",
    message: "Se c'è una certezza, è che voglio ancora tanti ricordi con te.",
    photo: "Foto del 21-11-26 alle 06.15 2.JPG",
    songUrl: spotifySearch("Orange County", "Gorillaz")
  },
  {
    title: "Oggi e domani",
    message: "Sei il mio oggi e una parte di tutti i miei domani.",
    photo: "IMG_8204.jpg",
    songUrl: spotifySearch("Blueface", "Vaz Te Disme Izi Tedua")
  },
  {
    title: "Tutto quello che verrà",
    message: "Non vedo l'ora di vivere tutto quello che ci aspetta.",
    photo: "IMG_5348.JPG",
    songUrl: spotifySearch("Sundress", "A$AP Rocky")
  },
  {
    title: "Casa",
    message: "Casa, per me, ha un po' il tuo nome.",
    photo: "IMG_6507.jpg",
    songUrl: spotifySearch("Ci pensero domani", "Pooh")
  },
  {
    title: "Speciale",
    message: "Sei molto più speciale di quanto immagini.",
    photo: "IMG_1427.jpg",
    songUrl: spotifySearch("L'amore e L'amore va", "Nigiotti Olly")
  },
  {
    title: "Altre mille avventure",
    message: "Altre mille avventure, risate e momenti solo nostri.",
    photo: "IMG_9453.jpg",
    songUrl: spotifySearch("Sweet Disposition", "The Temper Trap")
  },
  {
    title: "Il regalo più bello",
    message: "Il regalo più bello è averti nella mia vita.",
    photo: "IMG_6757.jpg",
    songUrl: spotifySearch("Angel", "Kid Cudi")
  },
  {
    title: "Ancora tu ❤️",
    message: "E se potessi scegliere ancora, sceglierei sempre te.",
    photo: "IMG_8233.jpg",
    songUrl: spotifySearch("She's Looking for Me", "Kid Cudi")
  },
  {
    title: "Buon Natale, amore mio ❤️",
    message: "Buon Natale, amore mio. Ti sceglierei altre mille volte. ❤️",
    photo: "IMG_7861.jpg",
    songUrl: spotifySearch("Willing to Trust", "Kid Cudi")
  }
];

const calendar = document.getElementById("calendar-grid");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");

const modal = document.getElementById("memory-modal");
const modalDay = document.getElementById("modal-day");
const modalTitle = document.getElementById("memory-title");
const modalMessage = document.getElementById("memory-message");
const photoWrap = document.getElementById("memory-photo-wrap");
const modalPhoto = document.getElementById("memory-photo");
const songLink = document.getElementById("song-link");

function getItalianDate() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Rome",
    year: "numeric",
    month: "numeric",
    day: "numeric"
  }).formatToParts(new Date());

  const date = {};

  parts.forEach(part => {
    if (part.type !== "literal") {
      date[part.type] = Number(part.value);
    }
  });

  return date;
}

function unlockedCount() {
  const { month, day } = getItalianDate();

  if (month < 12) return 0;
  if (month > 12) return 24;

  return Math.min(day, 24);
}

function renderCalendar() {
  const unlocked = unlockedCount();

  calendar.innerHTML = "";

  memories.forEach((memory, index) => {
    const day = index + 1;
    const isUnlocked = day <= unlocked;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "door";
    button.disabled = !isUnlocked;

    button.setAttribute(
      "aria-label",
      isUnlocked
        ? `Apri il giorno ${day}`
        : `Giorno ${day}, non ancora disponibile`
    );

    const number = document.createElement("span");
    number.className = "door-number";
    number.textContent = day;

    const icon = document.createElement("span");
    icon.className = "door-icon";
    icon.textContent = isUnlocked ? "✦" : "✧";

    const label = document.createElement("span");
    label.className = "door-label";
    label.textContent = isUnlocked ? "Apri il ricordo" : "In arrivo";

    button.append(number, icon, label);

    if (isUnlocked) {
      button.addEventListener("click", () => openMemory(day));
    }

    calendar.appendChild(button);
  });

  progressText.textContent = `${unlocked} / 24`;
  progressFill.style.width = `${(unlocked / 24) * 100}%`;
}

function openMemory(day) {
  if (day > unlockedCount()) return;

  const memory = memories[day - 1];

  modalDay.textContent = `GIORNO ${day}`;
  modalTitle.textContent = memory.title;
  modalMessage.textContent = memory.message;

  if (memory.photo) {
    modalPhoto.src = memory.photo;
    photoWrap.hidden = false;
  } else {
    modalPhoto.removeAttribute("src");
    photoWrap.hidden = true;
  }

  if (memory.songUrl) {
    songLink.href = memory.songUrl;
    songLink.hidden = false;
  } else {
    songLink.removeAttribute("href");
    songLink.hidden = true;
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeMemory() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

modal.querySelectorAll("[data-close]").forEach(element => {
  element.addEventListener("click", closeMemory);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeMemory();
  }
});

let lastUnlocked = unlockedCount();

renderCalendar();

setInterval(() => {
  const currentUnlocked = unlockedCount();

  if (currentUnlocked !== lastUnlocked) {
    lastUnlocked = currentUnlocked;
    renderCalendar();
  }
}, 30000);
