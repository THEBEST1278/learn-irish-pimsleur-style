// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Irish, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["oscailte", null, "Open"],
    ["dúnta inniu", null, "Closed today"],
    ["bealach amach", null, "Exit"],
    ["leithreas", null, "Toilet"],
    ["cógaslann", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Aoife introduces herself", kind: "An introduction", lines: [
    ["Dia duit! Aoife is ainm dom.", null, "Hello! My name is Aoife."],
    ["tá mé i mo chónaí i nGaillimh.", null, "I live in Galway."],
    ["tá mé tríocha bliain d'aois, agus is múinteoir mé.", null, "I'm thirty, and I'm a teacher."],
    ["tá mé pósta, agus tá beirt pháistí agam.", null, "I'm married and I have two children."],
    ["is maith liom ceol.", null, "I like music."],
  ], questions: [
    ["How old is Aoife?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["haigh! tá brón orm, tá mé déanach.", null, "Hi! Sorry, I'm late."],
    ["tá sé ag cur báistí go trom.", null, "It's raining a lot."],
    ["tá mé ar an mbus.", null, "I'm on the bus."],
    ["beidh mé sa chaife i gceann deich nóiméad.", null, "I'll be at the café in ten minutes."],
    ["tá an-ocras orm! feicfidh mé tú!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["téigh go dtí an margadh, le do thoil.", null, "Please go to the market."],
    ["tá arán, bainne agus uibheacha uainn.", null, "We need bread, milk and eggs."],
    ["agus cileagram trátaí.", null, "And a kilo of tomatoes."],
    ["ná ceannaigh iasc: tá sé ródhaor.", null, "Don't buy fish: it's too expensive."],
    ["go raibh maith agat! feicfidh mé tú um thráthnóna.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Cork", kind: "A message", lines: [
    ["haigh! tá mé i gCorcaigh anois.", null, "Hi! I'm in Cork now."],
    ["seo é mo chéad uair anseo, agus tá sé go hálainn.", null, "This is my first time here, and it's very beautiful."],
    ["chuaigh mé go dtí an músaem inné.", null, "Yesterday I went to the museum."],
    ["tá an bia an-bhlasta, agus tá sé saor.", null, "The food is very good, and it's cheap."],
    ["beidh sé ag cur báistí amárach, mar sin tá mé ag fanacht san óstán.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["airím uaim thú!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["Dia duit, a stór! conas atá tú inniu?", null, "Hello, my dear! How are you today?"],
    ["deir Mam go bhfuil fiabhras ort.", null, "Your mum says you have a fever."],
    ["ól tae agus codail go leor.", null, "Drink tea and sleep a lot."],
    ["ná téigh ag obair amárach.", null, "Don't go to work tomorrow."],
    ["tá mé ag guí ar do shon.", null, "I'm praying for you."],
    ["go dtaga biseach ort go luath! go mbeannaí Dia duit!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["lá amháin chuaigh Niamh go dtí an margadh.", null, "One day Niamh went to the market."],
    ["go tobann dúirt sí: \"cá bhfuil mo sparán?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["bhí imní uirthi.", null, "She was very worried."],
    ["dúirt fear: \"an é seo do sparán?\"", null, "A man said: “Is this your wallet?”"],
    ["\"is é! go raibh maith agat!\" a dúirt Niamh.", null, "“Yes! Thank you!” said Niamh."],
    ["sa deireadh bhí áthas uirthi. \"buíochas le Dia!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Niamh go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
