# Nel paese dei Maya · 2026–27

App di viaggio (PWA): programma giorno per giorno, mappa, alloggi, lista prenotazioni, trasferimenti, budget e info pratiche. Funziona anche offline.

## Pubblicare su GitHub Pages
1. Su github.com: **New repository** → nome `maya-2027` → Public → Create.
2. **Add file → Upload files**: trascina TUTTO il contenuto di questa cartella (anche `icons`, `fonts` e `.nojekyll`) → Commit.
3. **Settings → Pages** → Source: *Deploy from a branch* → `main` / `/ (root)` → Save.
4. Dopo 1–2 minuti l'app è su `https://TUO-NOME-UTENTE.github.io/maya-2027/`.

## Installare sul telefono
- **iPhone (Safari):** apri l'indirizzo → Condividi → *Aggiungi a Home*.
- **Android (Chrome):** menu ⋮ → *Installa app*.

Apri l'app una volta con la rete: poi funziona anche offline.

## Aggiornare
Testi in `data.js`. Dopo una modifica cambia `maya-v2` in `maya-v3` in `sw.js`, così il telefono scarica la versione nuova.
Con `?oggi=2027-01-13` in fondo all'indirizzo vedi la schermata «Oggi» come in quel giorno.
