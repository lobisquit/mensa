# Menù mensa – Thales Alenia Space, Gorgonzola

Sito statico che mostra il menù del giorno (rotazione di 4 settimane dal 26/10/2026).

- `menu.js` – i piatti (da aggiornare quando cambia il menù)
- `app.js` – calcolo del giorno e navigazione
- `index.html`, `style.css` – pagina e stile

Un giorno preciso si apre con `#AAAA-MM-GG` in fondo all'indirizzo, es. `.../#2026-12-10`.

## Pubblicazione su GitHub Pages

1. Crea un repository su GitHub (es. `mensa`) e carica questi file nella radice.
2. Vai su **Settings → Pages**.
3. In **Build and deployment** scegli *Source: Deploy from a branch*, branch `main`, cartella `/ (root)`, poi **Save**.
4. Dopo un minuto il sito è su `https://<tuo-utente>.github.io/mensa/`.
