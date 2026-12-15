/* =====================================================================
   Chatten för Brukshälsan Varberg: alla inställningar och texter i en fil.
   Det här är den enda filen du ändrar. Spara och pusha, så syns det på sajten.
   - Text står inom "citattecken". Varje rad slutar med ett kommatecken.
   - Vill du ta bort en text helt skriver du "" (två citattecken).
   - Allt efter // är en förklaring och påverkar ingenting.
   - widget.js i samma mapp är själva chatten. Den rör du aldrig.
   Skapad 2026-12-15 av Smartsvar.
   ===================================================================== */
window.SMARTSVAR = {

  /* ---------- ElevenLabs ---------- */
  name: "Brukshälsan",                              // Namnet överst i chatten
  agentID: "agent_7101m9wfbamkf7dbvvm3f0xz2c35", // ElevenLabs: agentens id (textagent). Används i stället för Voiceflows projectID.

  /* ---------- Texter ---------- */
  launcherText: "Fråga oss",                // Texten på chattknappen
  headline: "Din plats för återhämtning",              // Den stora rubriken överst i chatten
  tagline: "Fotvård, massage och hudvård i Varberg", // Den lilla raden under rubriken ("" = ingen)
  greeting: "Hej och välkommen till Brukshälsan! Jag är vår AI-assistent. Fråga om behandlingar, priser, friskvård eller bokning.", // Öppningstexten ovanför startfrågorna
  placeholder: "Skriv din fråga…",              // Texten i skrivrutan
  suggestions: [                                // Startfrågorna, högst 3
    "Vad kostar medicinsk fotvård?",
    "Kan jag använda friskvårdsbidrag?",
    "Jag vill boka en massage",
  ],
  startStyle: "list",                           // "chips" = pratbubblor, "list" = lista med pilar
  teaser: "Undrar du vilken behandling som passar dig? Fråga mig.", // Popupen bredvid knappen ("" = ingen popup)
  teaserDelay: 4000,                            // När popupen visas, i millisekunder (4000 = 4 s)
  footnote: "",                                 // Liten text längst ned ("" = "Drivs av Smartsvar")
  phone: "073-772 88 11",                         // Telefonnummer som visas om ett svar inte kommer fram

  /* ---------- Färger och form ---------- */
  colors: {
    primary: "#2C3330",                         // Besökarens bubblor och symbolen (sajtens mörka grön-grå)
    accent: "#8C3333",                          // Chattknappen och skicka-knappen (tegelröd, från sajtens färger)
    dark: "",                                   // Fet text och länkar ("" = räknas fram)
  },
  font: "modern",                               // "modern", "technical", "classic" eller "elegant"
  fonts: {
    heading: "Quattrocento",                    // Samma rubriktypsnitt som brukshalsanvarberg.se
    body: "Quattrocento Sans",                  // Samma brödtext som sajten
    weight: 700,                                // Rubrikens vikt
  },
  shape: "sharp",                                // "soft" = runda hörn, "sharp" = skarpa hörn

  /* ---------- Symbolen (i rubriken, bredvid svaren och på knappen) ---------- */
  symbol: "monogram",                           // "image" = bilden, "icon" = ikonen, "monogram" = bokstäverna
  mark: "",                                     // Kvadratisk symbol saknas på sajten
  wordmark: "https://brukshalsanvarberg.se/wp-content/uploads/2025/12/Brukshalsan-logga-liggande.png", // Den breda loggan uppe till vänster i headern
  logoBg: "#2C3330",                            // Färgen bakom bilden
  icon: "",                                     // bolt, book, leaf, tree, home, food, heart eller chat
  monogram: "B",                                // 1 eller 2 bokstäver

  /* ---------- Medan boten tänker ---------- */
  thinking: "text",                              // "text" = ordet Tänker, "art" = egen animation (längst ned)
  language: "sv",                               // Språket tills besökaren har skrivit något

  /* ---------- Placering ---------- */
  offsetBottom: 24,                             // Avstånd från nederkanten, i pixlar
  offsetRight: 24,                              // Avstånd från högerkanten, i pixlar
  zIndex: 2147483000,                           // Höj om något på sajten hamnar ovanpå chatten

  /* ---------- Småtexter i chatten ---------- */
  texts: {
    ai: "AI-assistent",                         // Står i popupen, så att besökaren vet att det är en AI
    reset: "Börja om",
    minimize: "Minimera",
    send: "Skicka",
    retry: "Försök igen",
    failed: "Svaret kom inte fram.",
    today: "Idag",
    poweredBy: "Drivs av",
    thinking: "",                               // Medan boten tänker ("" = "Tänker" på besökarens språk)
  },

  /* ---------- Avancerat (behövs sällan) ---------- */
  css: "",
  iconSvg: "",                                  // Egen ikon som SVG (när symbol är "icon")
  thinkingSvg: "", // Egen animation medan assistenten tänker (används när thinking är "art")
};
