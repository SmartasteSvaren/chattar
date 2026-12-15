# chattar

Smartsvars kundchattar. Cloudflare publicerar mappen `public/`.

- En mapp per kund: `public/<kund>/` med `chat.js` (kundens inställningar), `widget.js` (chatten, version 4.1) och `index.html` (testsida).
- Ändra bara `chat.js` för en kund. `widget.js` är samma fil hos alla, men varje kund har sin egen kopia så att en ändring aldrig påverkar alla på en gång.
- main är skyddad: allt går via pull request.

En rad på kundens sajt, före `</body>`:

```html
<script src="https://<adress>/<kund>.js" defer></script>
```

`public/<kund>.js` byggs av `node bygg.js`, som slår ihop kundens `chat.js` och `widget.js`. Kör det efter varje ändring och checka in resultatet. Ändra aldrig `<kund>.js` för hand.
