# chattar

Smartsvars kundchattar. Cloudflare publicerar mappen `public/`.

- En mapp per kund: `public/<kund>/` med `chat.js` (kundens inställningar), `widget.js` (chatten, version 4.1) och `index.html` (testsida).
- Ändra bara `chat.js` för en kund. `widget.js` är samma fil hos alla, men varje kund har sin egen kopia så att en ändring aldrig påverkar alla på en gång.
- main är skyddad: allt går via pull request.

Skriptrader på kundens sajt:

```html
<script src="https://<adress>/<kund>/chat.js"></script>
<script src="https://<adress>/<kund>/widget.js" defer></script>
```
