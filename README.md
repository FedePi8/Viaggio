# Nel paese dei Maya · app di viaggio (IT / DE / EN)

Tutti i file stanno in UNA sola cartella, senza sottocartelle: si caricano anche dal telefono.

## Pubblicare (GitHub Pages)
1. Nel repository `maya-2027` cancella i file vecchi (o crea un repository nuovo, **Public**).
2. **Add file → Upload files** → seleziona TUTTI i file dello zip (sono 21) → **Commit changes**.
3. **Settings → Pages** → *Deploy from a branch* → `main` / `/ (root)` → Save.
4. Aspetta «Your site is live» e apri sul telefono `https://TUO-UTENTE.github.io/maya-2027/`.

## Installare
- **Android – Chrome:** menu ⋮ → **Installa app** (oppure «Aggiungi a schermata Home» → Installa).
- **iPhone – Safari:** Condividi □↑ → **Aggiungi a Home**.

## Se non si installa
Apri l'app → scheda **Info** → **Verifica installazione**: ogni voce deve avere ✓ (tranne l'ultima, che diventa ✓ dopo l'installazione).
- ✗ su Icona o Manifest → i file non sono nella radice del repository: ricaricali.
- ✗ su https → stai aprendo il file dello zip e non l'indirizzo github.io.

Dopo ogni modifica a `data.js` cambia `maya-v6` in `maya-v7` in `sw.js`.
