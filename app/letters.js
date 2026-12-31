// Irish sounds and spelling, for the Sounds tab: the long vowels, broad and slender consonants, a letter and an h,
// and what happens at the front of a word.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Irish voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "long", title: "Sounds 1 · The long vowels",
        items: [
          S("aa", "vowel", "á", "lá", "aw", "The fada, the long mark, makes a vowel long and keeps it clear: á is aw, as in law", ex("Slán!", "Goodbye!")),
          S("ee", "vowel", "é", "sé", "ay", "É is ay, as in say", ex("Cé?", "Who?")),
          S("ii", "vowel", "í", "sí", "ee", "Í is ee, as in see", ex("Tír.", "A country.")),
          S("oo", "vowel", "ó", "bó", "oh", "Ó is oh, held steady", ex("Mór.", "Big.")),
          S("uu", "vowel", "ú", "tú", "oo", "Ú is oo, as in moon", ex("Cúig.", "Five.")),
          S("ao", "vowel", "ao, aoi", "saor", "ee, ay", "Ao is ee in the west and ay in the south. Aoi is always ee. This course writes ay for ao", ex("A naoi.", "Nine."), ["ao", "aoi"]),
          S("ia", "vowel", "ia", "bia", "ee-uh", "Two sounds in one breath, as in fear", ex("Dia duit!", "Hello!")),
          S("ua", "vowel", "ua", "rua", "oo-uh", "As in poor", ex("Fuar.", "Cold.")),
        ],
      },
      {
        key: "broad", title: "Sounds 2 · Broad and slender",
        items: [
          S("slender-s", "cons", "s + e, i", "sicín", "sh", "The great secret of Irish spelling: every consonant has two sounds. Next to e or i it is slender, and slender s is sh", ex("Sin é!", "That's it!"), ["si", "se"]),
          S("broad-s", "cons", "s + a, o, u", "solas", "s", "Next to a, o or u a consonant is broad, and s is plain s", ex("Slán!", "Goodbye!"), ["sl", "so", "sa"]),
          S("slender-t", "cons", "t + e, i", "tirim", "ch", "Slender t is close to ch, said very lightly", ex("Tá sé te.", "It's warm."), ["te", "ti"]),
          S("slender-d", "cons", "d + e, i", "deich", "j", "Slender d is close to j", ex("Dia duit!", "Hello!"), ["di", "de"]),
          S("helper", "spell", "the helping vowel", "fear", "1 of 2", "Many vowels are only there to show if the consonant is broad or slender. In fear, a man, you say one a: far. The e tells you about the f", ex("Ceart go leor.", "All right."), ["ea", "eo"]),
        ],
      },
      {
        key: "h", title: "Sounds 3 · A letter and an h",
        items: [
          S("bh", "cons", "bh, mh", "bhí", "v, w", "An h after a letter softens it. Bh and mh are v next to e and i, and w next to a, o and u. Many speakers say v there too, and so do the two voices here, most of the time", ex("Oíche mhaith!", "Good night!"), ["mh", "bh"]),
          S("ch", "cons", "ch", "loch", "kh", "The ch of Scottish loch. Next to e and i it is lighter, like a strong h in huge", ex("Fiche.", "Twenty.")),
          S("dh", "cons", "dh, gh", "dhá", "gh, y", "Next to e and i this is y. Next to a, o and u it is a g that doesn't quite close, far back in the throat", ex("Dhá chéad.", "Two hundred."), ["Dh", "dh", "gh"]),
          S("th", "cons", "th, sh", "thú", "h", "Th and sh are just h", ex("Go raibh maith agat!", "Thank you!"), ["th"]),
          S("fh", "cons", "fh", "fhios", "(silent)", "Fh is not said at all", ex("Níl a fhios agam.", "I don't know.")),
        ],
      },
      {
        key: "front", title: "Sounds 4 · What happens at the front of a word",
        items: [
          S("ecl-b", "spell", "mb, gc, dt", "mbus", "m, g, d", "After some small words, a new letter comes in front and the old one falls silent. Bus, a bus; ar an mbus, on the bus: um-US", ex("Ar an mbus.", "By bus."), ["mb"]),
          S("bhf", "spell", "bhf", "bhfuil", "w, v", "F gets bhf: cá bhfuil, where is, is kaw will", ex("An bhfuil uisce agat?", "Do you have water?")),
          S("ts", "spell", "ts", "tsráid", "t", "T in front of s swallows the s: sráid, a street; an tsráid, the street", ex("An tseachtain seo chugainn.", "Next week.")),
        ],
      },
      {
        key: "tricky", title: "Sounds 5 · A few more",
        items: [
          S("adh", "spell", "-adh, -aidh", "samhradh", "uh, ee", "At the end of a word, adh is only uh, and aidh and igh are ee or ig", ex("Tiocfaidh mé.", "I will come."), ["aidh", "adh"]),
          S("epen", "spell", "rg, rm, lb", "gorm", "1 more", "Between r or l and some letters, a tiny vowel slips in: gorm, blue, is GUR-um, and dearg, red, JAR-ug", ex("Dearg.", "Red.")),
          S("amh", "spell", "abh, amh", "samhradh", "ow", "Inside a word, abh and amh are often ow, as in now", ex("Samhradh.", "Summer.")),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
