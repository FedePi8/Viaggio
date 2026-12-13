# Nel paese dei Maya · app di viaggio (IT / DE / EN)

Tutti i file stanno in UNA sola cartella: caricali tutti insieme nella radice del repository.

## Aggiornare il sito su GitHub
1. Nel repository: **Add file → Upload files** → seleziona TUTTI i file dello zip → **Commit changes**
   (i file con lo stesso nome vengono sostituiti; le vecchie cartelle `icons`, `fonts`, `vendor` possono restare).
2. Attendi «Your site is live» in Settings → Pages, poi apri l'app sul telefono con la rete e ricarica due volte.

## Installare
- Android – Chrome: menu ⋮ → **Installa app**. iPhone – Safari: Condividi → **Aggiungi a Home**.
- Se non va: Info → **Verifica installazione** mostra quale file manca.

## Usare l'app in due (condivisione)
1. Telefono 1: Info → Condivisione → «GitHub › crea token» → spunta solo **gist**, scadenza 90 giorni → **Generate token** → copia il codice `ghp_…` → incollalo nell'app → **Attiva**.
2. Telefono 1: «Invia all'altro telefono» (WhatsApp) oppure «Copia codice».
3. Telefono 2: Info → Condivisione → incolla il codice → **Collega questo telefono**.
   Su iPhone incolla il codice DENTRO l'app installata (non aprire il link in Safari).
Spese, note, spunte, valigia, dettagli prenotazioni e promemoria si sincronizzano da soli (anche dopo essere stati offline).
Il token dà accesso solo ai tuoi gist: non condividere il codice con altri. Per revocarlo: github.com → Settings → Developer settings → Tokens.

## Promemoria nel calendario
Utility → Promemoria → **Aggiungi al calendario**: il telefono avvisa 10 minuti prima, anche ad app chiusa.

Dopo ogni modifica a `data.js` cambia `maya-v8` in `maya-v9` in `sw.js`.
