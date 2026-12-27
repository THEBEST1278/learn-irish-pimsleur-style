// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Irish), en (meaning), gloss: [English, Irish] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "sean",
    title: "A Sheáin, a chara",
    titleEn: "Brother John",
    artist: "Traditional · a children’s round",
    source: yt("Frère Jacques as Gaeilge"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "You already know the tune: Frère Jacques, Are you sleeping, Brother John? The easiest place to start.",
    sections: [
      { name: "Song", lines: [
        { th: "a Sheáin, a chara", en: "John, my friend", gloss: [["John", "Sheáin"], ["friend", "chara"]] },
        { th: "an bhfuil tú i do chodladh?", en: "are you asleep?", gloss: [["are", "bhfuil"], ["you", "tú"], ["asleep", "chodladh"]] },
        { th: "éist leis an gclog", en: "listen to the bell", gloss: [["listen", "éist"], ["the bell", "gclog"]] },
        { th: "ding, deng, dong", en: "ding, dang, dong", gloss: [["ding", "ding"], ["dang", "deng"], ["dong", "dong"]] },
      ] },
    ],
    words: [
      { id: "song-asleep", en: "are you asleep?", th: "An bhfuil tú i do chodladh?" },
      { id: "song-listen", en: "listen!", th: "Éist!" },
      { id: "song-bell", en: "a bell", th: "Clog." },
    ],
  },
  {
    id: "oro",
    title: "Óró, sé do bheatha abhaile",
    titleEn: "Oh, welcome home",
    artist: "Traditional · words by Patrick Pearse",
    source: yt("Óró sé do bheatha abhaile"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The marching song every Irish child learns. Granuaile is Grace O’Malley, the pirate queen of Connacht, coming home over the sea.",
    sections: [
      { name: "Chorus", lines: [
        { th: "óró, sé do bheatha abhaile", en: "oh, welcome home", gloss: [["oh", "óró"], ["welcome", "bheatha"], ["home", "abhaile"]] },
        { th: "anois ar theacht an tsamhraidh", en: "now that the summer is coming", gloss: [["now", "anois"], ["coming", "theacht"], ["the summer", "tsamhraidh"]] },
      ] },
      { name: "Verse", lines: [
        { th: "tá Gráinne Mhaol ag teacht thar sáile", en: "Granuaile is coming over the sea", gloss: [["Granuaile", "Gráinne Mhaol"], ["is", "tá"], ["coming", "teacht"], ["over", "thar"], ["the sea", "sáile"]] },
        { th: "óglaigh armtha léi mar gharda", en: "with armed young men as her guard", gloss: [["armed", "armtha"], ["young men", "óglaigh"], ["as", "mar"], ["her", "léi"], ["guard", "gharda"]] },
      ] },
    ],
    words: [
      { id: "song-welcome-home", en: "welcome home!", th: "Sé do bheatha abhaile!" },
      { id: "song-summer-coming", en: "summer is coming", th: "Tá an samhradh ag teacht." },
      { id: "song-sea", en: "over the sea", th: "Thar sáile." },
    ],
  },
  {
    id: "poc",
    title: "An Poc ar Buile",
    titleEn: "The mad billy goat",
    artist: "Traditional · a comic song",
    source: yt("An poc ar buile"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "A man goes out for a walk and meets a goat gone mad. The chorus is the whole joke, and a whole pub can sing it.",
    sections: [
      { name: "Chorus", lines: [
        { th: "ailliliú, puilliliú", en: "a shout of wonder", gloss: [["a shout of wonder", "ailliliú, puilliliú"]] },
        { th: "tá an poc ar buile", en: "the billy goat is mad", gloss: [["the billy goat", "poc"], ["is", "tá"], ["mad", "buile"]] },
      ] },
    ],
    words: [
      { id: "song-mad", en: "he’s mad, furious", th: "Tá sé ar buile." },
      { id: "song-goat", en: "a billy goat", th: "Poc." },
    ],
  },
  {
    id: "oiche",
    title: "Oíche chiúin",
    titleEn: "Silent Night",
    artist: "Franz Gruber · 1818",
    source: yt("Oíche chiúin"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Silent Night. On Christmas Eve many Irish houses put a candle in the window, to show Mary and Joseph that they are welcome.",
    sections: [
      { name: "First lines", lines: [
        { th: "oíche chiúin, oíche Mhic Dé", en: "silent night, night of the Son of God", gloss: [["silent", "chiúin"], ["night", "oíche"], ["the Son", "Mhic"], ["of God", "Dé"]] },
        { th: "cách ina suan, dís araon", en: "everyone asleep, the two together", gloss: [["everyone", "cách"], ["asleep", "suan"], ["the two", "dís"], ["together", "araon"]] },
      ] },
    ],
    words: [
      { id: "song-silent-night", en: "a silent night", th: "Oíche chiúin." },
      { id: "song-son-of-god", en: "the Son of God", th: "Mac Dé." },
    ],
  },
  {
    id: "salm",
    title: "Is é an Tiarna m’aoire",
    titleEn: "Psalm 23",
    artist: "Psalm 23",
    source: yt("Is é an Tiarna m’aoire salm 23"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The Lord is my shepherd, in simple Irish. Read slowly, and let each phrase rest.",
    sections: [
      { name: "Verses 1 and 2", lines: [
        { th: "is é an Tiarna m'aoire", en: "the Lord is my shepherd", gloss: [["the Lord", "Tiarna"], ["is", "is"], ["my shepherd", "m'aoire"]] },
        { th: "ní bheidh aon ní de dhíth orm", en: "I shall lack nothing", gloss: [["shall not", "ní bheidh"], ["lack", "dhíth"], ["I", "orm"], ["nothing", "aon ní"]] },
        { th: "cuireann sé i mo luí mé i móinéir ghlasa", en: "he lays me down in green meadows", gloss: [["he", "sé"], ["lays", "cuireann"], ["down", "luí"], ["me", "mé"], ["in", "i"], ["green", "ghlasa"], ["meadows", "móinéir"]] },
        { th: "seolann sé mé go dtí uisce ciúin", en: "he leads me to quiet water", gloss: [["he", "sé"], ["leads", "seolann"], ["me", "mé"], ["to", "go dtí"], ["quiet", "ciúin"], ["water", "uisce"]] },
      ] },
    ],
    words: [
      { id: "song-lord", en: "the Lord", th: "An Tiarna." },
      { id: "song-shepherd", en: "a shepherd", th: "Aoire." },
      { id: "song-quiet", en: "quiet", th: "Ciúin." },
      { id: "song-lack", en: "I lack nothing", th: "Níl aon ní de dhíth orm." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
