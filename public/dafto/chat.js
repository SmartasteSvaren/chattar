/* =====================================================================
   Chatten för Daftö Resort: alla inställningar och texter i en fil.
   Det här är den enda filen du ändrar. Spara och pusha, så syns det på sajten.
   - Text står inom "citattecken". Varje rad slutar med ett kommatecken.
   - Vill du ta bort en text helt skriver du "" (två citattecken).
   - Allt efter // är en förklaring och påverkar ingenting.
   - widget.js i samma mapp är själva chatten. Den rör du aldrig.
   Skapad 2026-12-15.
   ===================================================================== */
window.SMARTSVAR = {

  /* ---------- ElevenLabs ---------- */
  name: "Styrman",                              // Namnet överst i chatten
  agentID: "agent_6801m9wbe88jfqp9z1fpht1kf01e", // ElevenLabs: agentens id (textagent). Används i stället för Voiceflows projectID.

  /* ---------- Texter ---------- */
  launcherText: "Fråga Styrman",                // Texten på chattknappen
  headline: "Låt äventyret börja",              // Den stora rubriken överst i chatten
  tagline: "Camping, stugor och hotell i Strömstad", // Den lilla raden under rubriken ("" = ingen)
  greeting: "Hej! Jag är Styrman, Daftös AI-assistent. Fråga om boende, Daftöland eller din vistelse, så svarar jag direkt.", // Öppningstexten ovanför startfrågorna
  placeholder: "Skriv din fråga…",              // Texten i skrivrutan
  suggestions: [                                // Startfrågorna, högst 3
    "Vilka boenden finns?",
    "När öppnar Daftöland?",
    "Får vi ta med hunden?",
  ],
  startStyle: "list",                           // "chips" = pratbubblor, "list" = lista med pilar
  teaser: "Planerar du semester på Daftö? Fråga mig om boende och Daftöland.", // Popupen bredvid knappen ("" = ingen popup)
  teaserDelay: 4000,                            // När popupen visas, i millisekunder (4000 = 4 s)
  footnote: "",                                 // Liten text längst ned ("" = "Drivs av Smartsvar")
  phone: "0526-260 40",                         // Telefonnummer som visas om ett svar inte kommer fram

  /* ---------- Färger och form ---------- */
  colors: {
    primary: "#003D6A",                         // Besökarens bubblor och symbolen (Daftös marinblå)
    accent: "#BE9F56",                          // Chattknappen och skicka-knappen (Daftös guld)
    dark: "",                                   // Fet text och länkar ("" = räknas fram)
  },
  font: "modern",                               // "modern", "technical", "classic" eller "elegant"
  fonts: {
    heading: "Oswald",                          // Eget Google Font för rubriker (smal och kraftig, som rubrikerna på dafto.se)
    body: "Nunito Sans",                        // Eget Google Font för brödtext (nära Avenir, som dafto.se använder)
    weight: 600,                                // Rubrikens vikt
  },
  shape: "soft",                                // "soft" = runda hörn, "sharp" = skarpa hörn

  /* ---------- Symbolen (i rubriken, bredvid svaren och på knappen) ---------- */
  symbol: "image",                              // "image" = bilden, "icon" = ikonen, "monogram" = bokstäverna
  mark: "https://cm4-production-assets.s3.amazonaws.com/1767961590049-dafto-icon.png", // Daftös skeppsikon
  wordmark: "",                                 // Den breda loggan uppe till vänster i headern, i stället för namnet ("" = ingen)
  logoBg: "#003D6A",                            // Färgen bakom bilden
  icon: "",                                     // bolt, book, leaf, tree, home, food, heart eller chat
  monogram: "D",                                // 1 eller 2 bokstäver

  /* ---------- Medan boten tänker ---------- */
  thinking: "art",                              // "text" = ordet Tänker, "art" = egen animation (längst ned)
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
  css: String.raw`.hl{text-transform:uppercase;letter-spacing:.01em}.name{text-transform:uppercase;letter-spacing:.04em}`, // Egen CSS inne i chatten: versaler i rubrikerna, som på dafto.se
  iconSvg: "",                                  // Egen ikon som SVG (när symbol är "icon")
  thinkingSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"><circle cx=\"16\" cy=\"16\" r=\"8\"/><path d=\"M16 3v26M3 16h26M6.8 6.8l18.4 18.4M25.2 6.8 6.8 25.2\"/><animateTransform attributeName=\"transform\" type=\"rotate\" values=\"-40 16 16;40 16 16;-40 16 16\" keyTimes=\"0;.5;1\" calcMode=\"spline\" keySplines=\".4 0 .2 1;.4 0 .2 1\" dur=\"2.6s\" repeatCount=\"indefinite\"/></g><circle cx=\"16\" cy=\"16\" r=\"2.4\" fill=\"currentColor\"/></svg>", // En ratt som vrids fram och tillbaka medan Styrman tänker
};
