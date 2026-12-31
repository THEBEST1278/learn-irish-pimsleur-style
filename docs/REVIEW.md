# Checking the Irish: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches the standard Irish of the schools, *tú* to one person and *sibh* to several. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*Oíche mhaith* → *EE-hyuh wah*). It is a list, `SAID`, in [app/lang.js](../app/lang.js): correct the word there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Sounds tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| the guide | It leans towards Connacht (*mhaith* wah), with *ao* as ay. Which words would a learner get wrong? |
| words the guide now writes as the computer voices say them | *féin* fayn, *uaim* OO-im, *chuaigh* KHOO-ee, *inniu* in-YOO, *caint* kighntch, *bain* ban, *tabhairt* tohrtch, *ceann* kyan, *gaoth* gwee, *gabh* gahv, *aghaidh* igh: a good model for a learner? |
| *beidh*, *raibh* | The guide has bay and rev, the voices are closer to *by* and *rahv*. Which would you teach? |
| broad *bh* and *mh* | The guide writes w (*mhór* wohr), the voices mostly say v: is w still the one to teach? |
| `how-are-you`, `how-west` | *Conas atá tú?* as the main one: a fair choice? |
| `my-name` | *{Seán|Aoife} is ainm dom* |
| `sorry`, `excuse-me` | *Tá brón orm*, *Gabh mo leithscéal*: used as the notes say? |
| `cash`, `atm` | *Airgead tirim*, *meaisín bainc* |
| `takeaway` | *Le tabhairt liom* |
| `need-help`, `need-doctor`, `taxi` | *Tá … uaim* for I need: natural, or *teastaíonn … uaim*? |
| `allergic` | *Tá ailléirge agam le cnónna* |
| `miss-you` | *Airím uaim thú* |
| `at-home` | *Déan tú féin compordach* |
| the faith unit | *Le cúnamh Dé*, *Go mbeannaí Dia duit*, *Tá mé ag guí ar do shon*: what believers say today? |
| `story-over` | *Sin é mo scéal, agus má tá bréag ann, bíodh* |
| Tricky sounds | Can you hear broad and slender in every pair in the two computer voices? |
| `sean` (song) | The Irish words to Frère Jacques were written for this course: is there a version children really sing? |
| `oro`, `poc`, `oiche` | The words as they are usually sung? |
| `salm` | Psalm 23 is in our own simple words, not from one printed Bible. |
