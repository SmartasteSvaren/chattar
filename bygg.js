// Slår ihop varje kunds chat.js och widget.js till en enda fil, public/<kund>.js.
// Då räcker en rad på kundens sajt: <script src="https://<adress>/<kund>.js" defer></script>
// Kör "node bygg.js" efter varje ändring i en chat.js eller widget.js, och checka in resultatet.
const fs = require('fs'), path = require('path');
const pub = path.join(__dirname, 'public');
let n = 0;
for (const kund of fs.readdirSync(pub)) {
  const dir = path.join(pub, kund);
  if (!fs.statSync(dir).isDirectory()) continue;
  const chat = path.join(dir, 'chat.js'), widget = path.join(dir, 'widget.js');
  if (!fs.existsSync(chat) || !fs.existsSync(widget)) continue;
  const ut = '/* ' + kund + ': byggd av bygg.js från ' + kund + '/chat.js och ' + kund + '/widget.js. Ändra inte den här filen för hand. */\n' +
    fs.readFileSync(chat, 'utf8').trimEnd() + '\n' + fs.readFileSync(widget, 'utf8');
  fs.writeFileSync(path.join(pub, kund + '.js'), ut);
  console.log(kund + '.js', ut.length, 'tecken'); n++;
}
if (!n) { console.error('Hittade inga kunder i public/'); process.exit(1); }
