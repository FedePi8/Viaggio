# Nel paese dei Maya · Im Land der Maya · In the land of the Maya — 2026–27

App di viaggio (PWA) · Reise-App · Travel app — IT / DE / EN

## 1. Pubblicare su GitHub Pages
1. github.com → **New repository** → `maya-2027` → **Public** → Create.
2. **Add file → Upload files**: carica TUTTO il contenuto di questa cartella (anche `icons`, `fonts`, `vendor`, `.nojekyll`) → Commit.
   *(Se `.nojekyll` non si vede, non è un problema.)*
3. **Settings → Pages** → Source: *Deploy from a branch* → Branch `main`, cartella `/ (root)` → Save.
4. Dopo 1–2 minuti compare l'indirizzo `https://TUO-UTENTE.github.io/maya-2027/` — aprilo dal telefono.

## 2. Installare sul telefono
- **iPhone:** apri l'indirizzo in **Safari** (non Chrome) → Condividi □↑ → *Aggiungi a Home*.
- **Android:** apri in **Chrome** → compare il banner «Installa» nella schermata Oggi, oppure menu ⋮ → *Installa app*.

## Se non si lascia installare
- Apri l'indirizzo **https://…github.io/…** — non il file index.html dello zip e non un'anteprima.
- Aspetta che GitHub Pages abbia finito (Settings → Pages mostra «Your site is live»), poi ricarica la pagina due volte.
- Verifica che nel repository ci siano `index.html`, `manifest.json`, `sw.js` e le cartelle `icons`, `fonts`, `vendor` direttamente nella radice (non dentro un'altra cartella).
- Nel repository il nome della cartella/indirizzo cambia il percorso: l'app usa percorsi relativi, quindi funziona in qualsiasi sottocartella.

## Mappa
Mappa vera OpenStreetMap con percorso e tappe numerate. Le zone che guardi con la rete restano salvate per l'offline; senza rete restano confini e percorso. Il tasto ◎ mostra la tua posizione (GPS).

## Aggiornare
I contenuti sono in `data.js`. Dopo ogni modifica cambia `maya-v4` in `maya-v5` in `sw.js`.
