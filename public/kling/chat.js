/* =====================================================================
   Chatten för Kling Redovisning: alla inställningar och texter i en fil.
   Det här är den enda filen du ändrar. Kör sedan `node bygg.js` i repots rot.
   - Text står inom "citattecken". Varje rad slutar med ett kommatecken.
   - Vill du ta bort en text helt skriver du "" (två citattecken).
   - Allt efter // är en förklaring och påverkar ingenting.
   - widget.js i samma mapp är själva chatten. Den rör du aldrig.
   Skapad 2026-12-16 av Smartsvar.
   ===================================================================== */
window.SMARTSVAR = {

  /* ---------- ElevenLabs ---------- */
  name: "Kling Redovisning",                    // Namnet överst i chatten
  agentID: "agent_5801m9zfhasyfkwazn4b6ct7fy2n", // ElevenLabs: agentens id (textagent)

  /* ---------- Texter ---------- */
  launcherText: "Fråga oss",                    // Texten på chattknappen
  headline: "Redovisning och lön sedan 2012",   // Den stora rubriken överst i chatten (från sajtens startsida)
  tagline: "Auktoriserad redovisningsbyrå i Borlänge", // Den lilla raden under rubriken
  greeting: "Hej och välkommen till Kling Redovisning! Jag är byråns AI-assistent. Fråga om våra tjänster, vem du ska kontakta eller hur det går till att bli kund.",
  placeholder: "Skriv din fråga…",              // Texten i skrivrutan
  suggestions: [                                // Startfrågorna, högst 3
    "Kan ni ta mitt aktiebolag som kund?",
    "Hjälper ni till att starta aktiebolag?",
    "Vem ska jag prata med om löner?",
  ],
  startStyle: "chips",                           // "chips" = pratbubblor, "list" = lista med pilar
  teaser: "Funderar du på ny redovisningsbyrå? Fråga mig.", // Popupen bredvid knappen ("" = ingen popup)
  teaserDelay: 4000,                            // När popupen visas, i millisekunder
  footnote: "",                                 // Liten text längst ned ("" = "Drivs av Smartsvar")
  phone: "070-736 63 35",                       // Visas om ett svar inte kommer fram

  /* ---------- Färger och form ---------- */
  colors: {
    primary: "#1E2941",                         // Sajtens mörkblå (header, rubriker)
    accent: "#848DA6",                          // Sajtens knappfärg, blågrå
    dark: "",                                   // Fet text och länkar ("" = räknas fram)
    tone: "#E9D9C1",                            // Tonen i bakgrunden och startfrågorna: sajtens varma beige
  },
  font: "classic",
  fonts: {
    heading: "Cormorant Upright",               // Samma rubriktypsnitt som klingredovisning.se
    body: "Open Sans",                          // Samma brödtext som sajten
    weight: 700,                                // Rubrikens vikt
  },
  shape: "sharp",                               // Sajtens knappar har raka hörn

  /* ---------- Symbolen (i rubriken, bredvid svaren och på knappen) ---------- */
  symbol: "image",                              // "image" = bilden, "icon" = ikonen, "monogram" = bokstäverna
  mark: "https://media2.klingredovisning.se/2021/02/cropped-kr-ikon-192x192.png", // Sajtens runda kr-symbol
  wordmark: "https://klingredovisning.se/wp-content/uploads/2021/01/krab-logga-menu3.png", // Sajtens breda logga, ersätter symbolen och namnet i headern
  logoBg: "#1E2941",                            // Färgen bakom bilden
  icon: "",
  monogram: "KR",

  /* ---------- Medan assistenten tänker ---------- */
  thinking: "text",
  language: "sv",

  /* ---------- Placering ---------- */
  offsetBottom: 24,
  offsetRight: 24,
  zIndex: 999998,                               // Över sajtens meny (99999), under kakrutan (999999) så att knappen inte täcker "Jag accepterar alla"

  /* ---------- Småtexter i chatten ---------- */
  texts: {
    ai: "AI-assistent",
    reset: "Börja om",
    minimize: "Minimera",
    send: "Skicka",
    retry: "Försök igen",
    failed: "Svaret kom inte fram.",
    today: "Idag",
    poweredBy: "Drivs av",
    thinking: "",
  },

  /* ---------- Avancerat (behövs sällan) ---------- */
  css: "",
  iconSvg: "",
  thinkingSvg: "",
};
