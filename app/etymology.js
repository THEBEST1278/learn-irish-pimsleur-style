// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Irish, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "slán": { en: "goodbye", parts: [["slán", null, "safe, whole"]], note: "You wish that the other stays safe." },
  "fáilte": { en: "welcome", parts: [["fáilte", null, "joy"]] },
  "leithscéal": { en: "an excuse", parts: [["leath", null, "half"], ["scéal", null, "a story"]], note: "A half-story." },
  "uisce": { en: "water", parts: [["uisce beatha", null, "whiskey: the water of life"]], note: "The Highlanders and the Irish gave the word to English." },
  "sláinte": { en: "cheers, health", parts: [["slán", null, "safe, healthy"]] },
  "fiche": { en: "twenty", parts: [["fiche", null, "twenty (Latin viginti)"]] },
  "míle": { en: "a thousand", parts: [["mille", null, "thousand (Latin)"]] },
  "airgead": { en: "money", parts: [["airgead", null, "silver"]], note: "The metal and the money are one word. Latin argentum is a cousin." },
  "feoilséantóir": { en: "a vegetarian", parts: [["feoil", null, "meat"], ["séantóir", null, "someone who refuses"]] },
  "glasraí": { en: "vegetables", parts: [["glas", null, "green"]] },
  "leathchileagram": { en: "half a kilo", parts: [["leath", null, "half"], ["cileagram", null, "a kilo"]] },
  "leithreas": { en: "a toilet", parts: [["leith", null, "apart, to one side"]] },
  "pictiúrlann": { en: "a cinema", parts: [["pictiúr", null, "a picture"], ["lann", null, "a place for"]] },
  "leabharlann": { en: "a library", parts: [["leabhar", null, "a book"], ["lann", null, "a place for"]] },
  "cógaslann": { en: "a pharmacy", parts: [["cógas", null, "a medicine"], ["lann", null, "a place for"]] },
  "aerfort": { en: "an airport", parts: [["aer", null, "air"], ["port", null, "a port"]] },
  "ardaitheoir": { en: "a lift", parts: [["ardaigh", null, "to raise"], ["eoir", null, "(the one that does it)"]], note: "The raiser. Ard is high." },
  "bricfeasta": { en: "breakfast", parts: [["breakfast", null, "breakfast (English)"]] },
  "múinteoir": { en: "a teacher", parts: [["múin", null, "to teach"], ["eoir", null, "(the one who does it)"]] },
  "teaghlach": { en: "a family, a household", parts: [["teach", null, "a house"]] },
  "clann": { en: "a family, children", parts: [["planta", null, "a plant, a shoot (Latin)"]], note: "English took clan from it." },
  "deartháir": { en: "a brother", parts: [["dearbh", null, "true"], ["bráthair", null, "a brother"]], note: "A true brother. A bráthair is a monk." },
  "deirfiúr": { en: "a sister", parts: [["dearbh", null, "true"], ["siúr", null, "a sister"]], note: "A true sister. A siúr is a nun." },
  "céadaoin": { en: "Wednesday", parts: [["céad", null, "first"], ["aoin", null, "a fast"]], note: "The first fast of the week." },
  "déardaoin": { en: "Thursday", parts: [["dé", null, "a day"], ["idir", null, "between"], ["aoin", null, "a fast"]], note: "The day between two fasts." },
  "clog": { en: "a clock, a bell", parts: [["clog", null, "a bell"]], note: "English clock comes from the bells of Irish monks." },
  "leathuair": { en: "half an hour", parts: [["leath", null, "half"], ["uair", null, "an hour"]] },
  "tráthnóna": { en: "evening, afternoon", parts: [["tráth", null, "a time"], ["nóna", null, "the ninth hour (noon in English)"]] },
  "samhradh": { en: "summer", parts: [["samh", null, "summer (an old word)"]], note: "A cousin of English summer." },
  "sneachta": { en: "snow", parts: [["sneachta", null, "snow"]], note: "A cousin of English snow." },
  "grianghraf": { en: "a photo", parts: [["grian", null, "the sun"], ["graf", null, "writing, a drawing"]] },
  "guthán": { en: "a phone", parts: [["guth", null, "a voice"], ["án", null, "a little thing"]] },
  "ríomhaire": { en: "a computer", parts: [["ríomh", null, "to count"], ["aire", null, "(the one that does it)"]], note: "The counter." },
  "gardaí": { en: "the police", parts: [["garda", null, "a guard"]] },
  "comhghairdeas": { en: "congratulations", parts: [["comh", null, "together"], ["gairdeas", null, "joy"]] },
  "nollaig": { en: "Christmas", parts: [["natalicia", null, "a birthday feast (Latin)"]] },
  "cáisc": { en: "Easter", parts: [["pascha", null, "Easter (Latin)"]], note: "Old Irish had no p, and turned it into c." },
  "aifreann": { en: "Mass", parts: [["offerendum", null, "an offering (Latin)"]] },
  "tinteán": { en: "a fireside", parts: [["tine", null, "a fire"]] },
  "bróga": { en: "shoes", parts: [["bróg", null, "a shoe"]], note: "English brogue is this word." },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "lann", en: "a place for", words: [["pictiúrlann", null, "a cinema"], ["leabharlann", null, "a library"], ["cógaslann", null, "a pharmacy"], ["bialann", null, "a restaurant: a food place"], ["otharlann", null, "a sick bay"]] },
  { root: "leath", en: "half", words: [["leathuair", null, "half an hour"], ["leithscéal", null, "an excuse: a half-story"], ["leathchileagram", null, "half a kilo"], ["leathbhádóir", null, "a friend: the other man in the boat"]] },
  { root: "eoir, óir", en: "the one who does it", words: [["múinteoir", null, "a teacher"], ["turasóir", null, "a tourist"], ["bainisteoir", null, "a manager"], ["feirmeoir", null, "a farmer"], ["dochtúir", null, "a doctor"]] },
  { root: "án", en: "a little one", words: [["cupán", null, "a cup"], ["guthán", null, "a phone: a little voice"], ["arán", null, "bread"], ["sparán", null, "a purse"]] },
  { root: "óg, ín", en: "small and dear", words: [["seamróg", null, "shamrock: little clover"], ["sicín", null, "a chicken"], ["cailín", null, "a girl"], ["poitín", null, "home-made spirits: a little pot"]] },
  { root: "English cousins", en: "the same old words", words: [["máthair", null, "a mother"], ["bráthair", null, "a brother (a monk)"], ["trí", null, "three"], ["ocht", null, "eight"], ["mil", null, "honey (as in mildew)"], ["nua", null, "new"]] },
  { root: "words Irish gave English", en: "from Irish", words: [["uisce", null, "water: whiskey"], ["go leor", null, "enough: galore"], ["clann", null, "children: clan"], ["bróg", null, "a shoe: brogue"], ["seamróg", null, "shamrock"], ["poll", null, "a hole: perhaps pool"]] },
  { root: "place names", en: "on every road sign", words: [["baile", null, "a town: Bally-"], ["dún", null, "a fort: Dun-"], ["cill", null, "a church: Kil-"], ["dubh linn", null, "a black pool: Dublin"], ["inis", null, "an island: Inish-"], ["ard", null, "a height: Ard-"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
