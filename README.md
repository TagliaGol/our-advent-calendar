# Il nostro calendario dell'Avvento ❤️

Sito statico composto da `index.html`, `style.css` e `script.js`.

## Pubblicazione su GitHub / Netlify
1. Carica i tre file nella cartella principale della repository.
2. Fai commit delle modifiche.
3. In Netlify collega la repository GitHub (o lascia che il deploy esistente si aggiorni).
4. Non serve un comando di build: è un sito statico.

## Personalizzare le 24 caselline
Apri `script.js` e modifica l'array `memories`. Ogni giorno può avere:
- `title`: titolo della sorpresa
- `message`: dedica
- `photo`: URL di una foto (facoltativo)
- `songUrl`: link a una canzone (facoltativo)

Esempio:
`{ title: "Il nostro ricordo", message: "La dedica...", photo: "URL_DELLA_FOTO", songUrl: "URL_DELLA_Canzone" }`

La copertina usa la foto `IMG_5350.JPG` dalla repository pubblica GitHub.
Le caselle si sbloccano in base alla data italiana (`Europe/Rome`): il 3 dicembre risultano aperte le prime tre.
