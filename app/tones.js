// Irish's part of the engine's tone tools (from the Thai course), which stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Irish builds its words, one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels.
//   { key, title, note, words: [[Irish, pronunciation, meaning], ...] }   (pronunciation from app/lang.js)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'my', title: 'My softens the first letter', note: 'After my, your and his, an h slips in behind the first letter.',
      words: [W('cara', 'a friend'), W('mo chara', 'my friend'), W('teach', 'a house'), W('do theach', 'your house'), W('mála', 'a bag'), W('mo mhála', 'my bag')] },
    { key: 'in', title: 'In puts a letter in front', note: 'After in, a new letter covers the old one: c is said g, and g is said ng.',
      words: [W('Corcaigh', 'Cork'), W('i gCorcaigh', 'in Cork'), W('Gaillimh', 'Galway'), W('i nGaillimh', 'in Galway'), W('Béarla', 'English'), W('i mBéarla', 'in English')] },
    { key: 'at', title: 'Having something: at me', note: 'There is no word for to have. The thing is at you.',
      words: [W('agam', 'at me: I have'), W('agat', 'at you: you have'), W('aige', 'at him: he has'), W('aici', 'at her: she has'), W('againn', 'at us: we have'), W('acu', 'at them: they have')] },
    { key: 'on', title: 'Feelings: on me', note: 'Hunger, joy and sorrow are on you.',
      words: [W('orm', 'on me'), W('ort', 'on you'), W('air', 'on him'), W('uirthi', 'on her'), W('orainn', 'on us'), W('orthu', 'on them')] },
    { key: 'with', title: 'Liking: with me', note: 'Good with me is I like.',
      words: [W('liom', 'with me'), W('leat', 'with you'), W('leis', 'with him'), W('léi', 'with her'), W('linn', 'with us'), W('leo', 'with them')] },
    { key: 'yes', title: 'Yes and no are the verb', note: 'The answer repeats the verb of the question.',
      words: [W('an bhfuil?', 'is it?'), W('tá', 'yes, it is'), W('níl', 'no, it isn’t'), W('ar mhaith leat?', 'would you like?'), W('ba mhaith', 'yes, I would'), W('níor mhaith', 'no, I wouldn’t')] },
    { key: 'now', title: 'Doing it now', note: 'Tá mé ag, I am at, and the verb.',
      words: [W('ag ithe', 'eating'), W('ag ól', 'drinking'), W('ag obair', 'working'), W('ag teacht', 'coming'), W('ag dul', 'going'), W('ag caint', 'talking')] },
    { key: 'past', title: 'Yesterday', note: 'In the past the first letter softens. The most common verbs have a shape of their own.',
      words: [W('tóg', 'take'), W('thóg mé', 'I took'), W('chuaigh mé', 'I went'), W('tháinig mé', 'I came'), W('chonaic mé', 'I saw'), W('rinne mé', 'I did')] },
    { key: 'future', title: 'Tomorrow', note: 'The ending faidh or fidh is will.',
      words: [W('tógfaidh mé', 'I will take'), W('fanfaidh mé', 'I will wait'), W('cuirfidh mé', 'I will put'), W('beidh mé', 'I will be'), W('tiocfaidh mé', 'I will come'), W('rachaidh mé', 'I will go')] },
    { key: 'is', title: 'Two words for is', note: 'Is tells what something is; tá tells how or where it is.',
      words: [W('is múinteoir mé', 'I am a teacher'), W('is cara é', 'he is a friend'), W('tá mé anseo', 'I am here'), W('tá mé go maith', 'I am well'), W('tá sé fuar', 'it is cold')] },
    { key: 'people', title: 'People have their own numbers', note: 'For two to ten people there are special words.',
      words: [W('beirt', 'two people'), W('triúr', 'three people'), W('ceathrar', 'four people'), W('cúigear', 'five people'), W('dhá bhád', 'two boats'), W('trí bhád', 'three boats')] },
    { key: 'more', title: 'Better and best', note: 'Níos is more, is is the most.',
      words: [W('mór', 'big'), W('níos mó', 'bigger'), W('is mó', 'biggest'), W('maith', 'good'), W('níos fearr', 'better'), W('is fearr', 'best')] },
  ];
  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'fada-1', kind: 'fada', title: 'fear or féar', words: [W('fear', 'a man'), W('féar', 'grass')] },
    { key: 'fada-2', kind: 'fada', title: 'sean or Seán', words: [W('sean', 'old'), W('Seán', 'Seán, a man’s name')] },
    { key: 'fada-3', kind: 'fada', title: 'cead or céad', words: [W('cead', 'permission'), W('céad', 'a hundred')] },
    { key: 'fada-4', kind: 'fada', title: 'ait or áit', words: [W('ait', 'odd, strange'), W('áit', 'a place')] },
    { key: 'fada-5', kind: 'fada', title: 'gol or gól', words: [W('gol', 'crying'), W('gól', 'a goal')] },
    { key: 'fada-6', kind: 'fada', title: 'briste or bríste', words: [W('briste', 'broken'), W('bríste', 'trousers')] },
    { key: 'slen-1', kind: 'slen', title: 'bád or báid', words: [W('bád', 'a boat'), W('báid', 'boats')] },
    { key: 'slen-2', kind: 'slen', title: 'cat or cait', words: [W('cat', 'a cat'), W('cait', 'cats')] },
    { key: 'slen-3', kind: 'slen', title: 'bó or beo', words: [W('bó', 'a cow'), W('beo', 'alive')] },
    { key: 'slen-4', kind: 'slen', title: 'dó or deo', words: [W('dó', 'to him'), W('deo', 'forever')] },
    { key: 'slen-5', kind: 'slen', title: 'só or seo', words: [W('só', 'comfort'), W('seo', 'this')] },
    { key: 'slen-6', kind: 'slen', title: 'capall or capaill', words: [W('capall', 'a horse'), W('capaill', 'horses')] },
    { key: 'soft-1', kind: 'soft', title: 'teach or theach', words: [W('teach', 'a house'), W('theach', 'house (after my)')] },
    { key: 'soft-2', kind: 'soft', title: 'cara or chara', words: [W('cara', 'a friend'), W('chara', 'friend (after my)')] },
    { key: 'soft-3', kind: 'soft', title: 'bád or bhád', words: [W('bád', 'a boat'), W('bhád', 'boat (after my)')] },
    { key: 'soft-4', kind: 'soft', title: 'mála or mhála', words: [W('mála', 'a bag'), W('mhála', 'bag (after my)')] },
    { key: 'soft-5', kind: 'soft', title: 'póca or phóca', words: [W('póca', 'a pocket'), W('phóca', 'pocket (after my)')] },
  ];
  const KINDS = { fada: 'with a long mark or without', slen: 'broad or slender', soft: 'with a softened first letter or without' };

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
