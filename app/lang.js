// The language this app teaches: Irish (Gaeilge). Everything the engine (app.js) needs to know about it is here.
//
// The pronunciation guide is a list, word by word, because Irish spelling cannot be turned into English letters by
// a few rules. The strong syllable is in capitals: Dia duit! JEE-uh dut, Oíche mhaith! EE-hyuh wah.
//   aw as in law, ay as in say, ee, oh, oo; uh the weak vowel; ow as in now; igh as in high;
//   kh the ch of loch, hy a light, slender ch (the h of huge); gh a g that does not quite close;
//   ch and j are the light, slender t and d; a small ʸ is a slender consonant at the end of a word.
(function () {
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();
  // How each word is said. A new word in the course needs a line here (tools/check_course.js names the missing ones).
  const SAID = {
    "stór": "stohr", "dúirt": "doorch", "deir": "jerʸ", "trom": "trum", "uainn": "OO-in", "codail": "KUD-il", "ceannaigh": "KYAN-ee",
    "uibheacha": "IV-uh-khuh", "an-ocras": "AHN-UK-russ",
    "a": "uh", "abhaile": "uh-WAL-yuh", "abhainn": "OW-in", "ach": "ahkh", "acu": "AH-kuh", "admháil": "AD-wawl", "aer": "ayr", "ag": "egʸ",
    "agaibh": "AH-giv", "againn": "AH-gin", "agam": "AH-gum", "agat": "AH-gut", "aghaidh": "igh", "agus": "AH-gus", "aice": "AK-uh", "aici": "EK-ee",
    "aifreann": "AF-run", "aige": "EG-uh", "ailliliú": "al-i-LOO", "ailléirge": "al-AYR-guh", "aimsir": "AM-shir", "ainm": "AN-im", "aintín": "AN-cheen",
    "air": "erʸ", "airde": "AWR-juh", "aire": "AR-uh", "airgead": "AR-i-gid", "airím": "AR-eem", "ais": "ash", "ait": "atch", "am": "ahm",
    "amach": "uh-MAHKH", "amháin": "uh-WAWN", "amárach": "uh-MAW-rukh", "an": "un", "an-bhlasta": "AHN-WLAHS-tuh", "an-chraic": "AHN-KHRAK",
    "an-daor": "AHN-DAYR", "an-fhuar": "AHN-OO-ur", "an-ghnóthach": "AHN-GHNOH-hukh", "an-mhaith": "AHN-WAH", "an-sean": "AHN-SHAN", "an-te": "AHN-CHEH",
    "an-tábhachtach": "AHN-TAW-wukh-tukh", "ann": "ahn", "anois": "uh-NISH", "anraith": "AHN-ruh", "anseo": "un-SHUH", "ansin": "un-SHIN",
    "anuraidh": "uh-NUR-ee", "aoife": "EE-fuh", "aoin": "een", "aoine": "EE-nuh", "aoire": "EE-ruh", "aois": "eesh", "aon": "ayn", "ar": "erʸ",
    "araon": "uh-RAYN", "ard": "awrd", "ardaigh": "AWR-dee", "armtha": "AR-um-huh", "arán": "uh-RAWN", "arís": "uh-REESH", "arú": "AH-roo", "as": "ahss",
    "athbhliain": "AH-vlee-in", "atá": "uh-TAW", "b'as": "bahss", "b'fhearr": "bar", "b'fhéidir": "BAY-jir", "ba": "buh", "baile": "BAL-yuh",
    "bain": "ban", "bainc": "bank", "bainisteoir": "BAN-ish-chohr", "bainne": "BAN-yuh", "banc": "bank", "beag": "byug", "beagán": "BYUH-gawn",
    "bealach": "BAL-ukh", "beatha": "BAH-huh", "beidh": "bay", "beirt": "bertch", "beo": "byoh", "beorach": "BYOH-rukh", "bhaile": "WAL-yuh",
    "bhainc": "wank", "bhainis": "WAN-ish", "bhainisteoir": "WAN-ish-chohr", "bhaint": "wantch", "bhean": "van", "bheatha": "VAH-huh", "bheidh": "vay",
    "bheirt": "vertch", "bheith": "veh", "bhfad": "wahd", "bhfuil": "will", "bhliain": "VLEE-in", "bholg": "WUL-ug", "bhróga": "WROH-guh",
    "bhuail": "WOO-il", "bhuel": "wel", "bhus": "wuss", "bhád": "wawd", "bhí": "vee", "bhíonn": "VEE-un", "bia": "BEE-uh", "biachlár": "BEE-uh-khlawr",
    "bialann": "BEE-uh-lun", "bille": "BIL-uh", "biseach": "BISH-ukh", "bliain": "BLEE-in", "bliana": "BLEE-uh-nuh", "blianta": "BLEE-un-tuh",
    "bog": "bug", "bord": "bohrd", "botún": "buh-TOON", "breá": "braw", "bricfeasta": "brik-FAS-tuh", "briste": "BRISH-chuh", "bráthair": "BRAW-hir",
    "bréag": "brayg", "brí": "bree", "bríste": "BREESH-chuh", "bróg": "brohg", "brón": "brohn", "brónach": "BROH-nukh", "bualadh": "BOO-uh-luh",
    "buartha": "BOOR-huh", "buile": "BWIL-uh", "bus": "buss", "buí": "bwee", "buíochas": "BWEE-khuss", "bád": "bawd", "báid": "bawdʸ",
    "báistí": "BAWSH-chee", "bán": "bawn", "béarla": "BAYR-luh", "bí": "bee", "bím": "beem", "bímid": "BEE-mij", "bíobla": "BEE-bluh",
    "bíodh": "BEE-ukh", "bíonn": "BEE-un", "bó": "boh", "bóthar": "BOH-hur", "cabhair": "KOW-ir", "cabhraigh": "KOW-ree", "cabhrú": "KOW-roo",
    "cad": "kahd", "caife": "KAF-ay", "caillte": "KAL-chuh", "cailín": "kal-EEN", "caint": "kighntch", "caisleán": "KASH-lawn", "cait": "katch",
    "canadh": "KAH-nuh", "caoga": "KAY-guh", "capaill": "KAH-pilʸ", "capall": "KAH-pul", "cara": "KAH-ruh", "carr": "kawr", "cas": "kahss",
    "casacht": "KAH-sukht", "cat": "kaht", "cathain": "ka-HIN", "cathair": "KAH-hir", "cead": "kyad", "ceann": "kyan", "ceart": "kyart",
    "ceathair": "KA-hir", "ceathrar": "KA-hrur", "ceathrú": "KA-hroo", "ceoil": "kyohlʸ", "ceol": "kyohl", "chaife": "KHAF-ay", "chaill": "khile",
    "chaithfidh": "KHAH-hee", "chaoi": "khwee", "chara": "KHAH-ruh", "chasacht": "KHAH-sukht", "chathair": "KHAH-hir", "cheapann": "HYAP-un",
    "cheart": "hyart", "chistin": "HYISH-chin", "chiúin": "HYOO-in", "chlog": "khlug", "chloisim": "KHLISH-im", "chlé": "khlay", "chodail": "KHUD-il",
    "chodladh": "KHULL-uh", "chomh": "khoh", "chomhartha": "KHOHR-huh", "chonaic": "KHUN-ik", "chuaigh": "KHOO-ee", "chuamar": "KHOO-uh-mur",
    "chugainn": "HUG-in", "chugam": "HUG-um", "chugat": "HUG-ut", "chun": "khun", "chéad": "hyayd", "chéadaoin": "HYAY-deen", "chéile": "HYAY-luh",
    "chógaslann": "KHOH-guss-lun", "chónaí": "KHOH-nee", "cileagram": "KIL-uh-grahm", "cill": "kilʸ", "cinn": "kin", "cinnte": "KIN-chuh",
    "ciúin": "KYOO-in", "clann": "klahn", "clog": "klug", "clé": "klay", "cnónna": "KNOH-nuh", "codladh": "KULL-uh", "coicís": "KUK-eesh",
    "coicíse": "KUK-eesh-uh", "coinnigh": "KIN-ee", "comh": "koh", "comhair": "KOH-ir", "comhghairdeas": "KOH-ghar-jiss", "comhrá": "KOH-raw",
    "compordach": "kum-POHR-dukh", "conamara": "kun-uh-MAR-uh", "conas": "KUN-us", "corcaigh": "KUR-kee", "craic": "krak", "creideamh": "KREJ-uv",
    "creidim": "KREJ-im", "cruinniú": "KRIN-yoo", "críochnaím": "KREEKH-neem", "críost": "kreest", "cuir": "kir", "cuireann": "KIR-un",
    "cuirfidh": "KIR-hee", "cuma": "KUM-uh", "cupán": "KUP-awn", "cur": "kur", "cá": "kaw", "cách": "kawkh", "cáis": "kawsh", "cáisc": "kawshk",
    "cárta": "KAWR-tuh", "cé": "kay", "céad": "kayd", "céadaoin": "KAY-deen", "céard": "kayrd", "céile": "KAY-luh", "cén": "kayn",
    "cócaireacht": "KOH-kuh-rukht", "cógas": "KOH-guss", "cógaslann": "KOH-guss-lun", "cónaí": "KOH-nee", "cúig": "KOO-ig", "cúigear": "KOO-ig-ur",
    "cúnamh": "KOO-nuv", "d'ainm": "DAN-im", "d'aois": "deesh", "d'ith": "jih", "d'uimhir": "DIV-ir", "daichead": "DAH-hyud", "daid": "dadʸ",
    "daideo": "DAJ-oh", "daoine": "DEE-nuh", "daor": "dayr", "dath": "dah", "dathanna": "DAH-huh-nuh", "de": "deh", "deacair": "JAK-ir",
    "dearbh": "JAR-uv", "dearg": "JAR-ug", "dearmad": "JAR-uh-mud", "deartháir": "JAR-hawr", "deas": "jass", "deich": "jehy", "deifir": "JEF-ir",
    "deireadh": "JER-uh", "deirfiúr": "JER-foor", "deise": "JESH-uh", "deng": "deng", "deo": "joh", "dhaideo": "GHAJ-oh", "dheachaigh": "YAH-khee",
    "dheartháir": "YAR-hawr", "dheirfiúr": "YER-foor", "dheirfiúracha": "YER-foor-uh-khuh", "dheis": "yesh", "dhiaidh": "YEE-uh", "dhá": "ghaw",
    "dhéag": "yayg", "dhéanamh": "YAY-nuv", "dhéanann": "YAY-nun", "dhéanfaidh": "YAYN-hee", "dhíth": "yee", "dia": "JEE-uh", "difriúil": "JIF-rool",
    "ding": "ding", "dinnéar": "jin-AYR", "do": "duh", "dochtúir": "dukh-TOOR", "dollair": "DOL-ir", "dom": "dum", "domhnach": "DOH-nukh",
    "domhnaigh": "DOH-nee", "don": "dun", "dona": "DUN-uh", "dong": "dong", "donn": "don", "droichead": "DRIH-ud", "dtaga": "DAH-guh",
    "dteaghlach": "JIGH-lukh", "dtiocfaidh": "JUK-ee", "dtí": "jee", "dtús": "doos", "dubh": "duv", "duine": "DIN-uh", "duit": "dut", "dul": "dull",
    "dáiríre": "daw-REE-ruh", "dé": "jay", "déag": "jayg", "déan": "jayn", "déanach": "JAY-nukh", "déanaí": "JAY-nee", "déanta": "JAYN-tuh",
    "déardaoin": "jayr-DEEN", "déarfá": "JAYR-haw", "dínn": "jeen", "díom": "JEE-um", "díreach": "JEE-rukh", "dís": "jeesh", "dó": "doh",
    "dóigh": "doh-ee", "dúisigh": "DOO-shee", "dún": "doon", "dúnta": "DOON-tuh", "ea": "ah", "eagla": "AHG-luh", "eile": "EL-uh", "eochair": "UKH-ir",
    "eoir": "ohr", "euro": "YOO-roh", "fada": "FAH-duh", "fadhb": "fighb", "fadó": "fah-DOH", "fan": "fahn", "fanacht": "FAHN-ukht",
    "fanfaidh": "FAHN-hee", "fanfaimid": "FAHN-hi-mij", "faoi": "fwee", "feadh": "fah", "fear": "far", "fearg": "FAR-ug", "fearr": "far",
    "feicfidh": "FEK-ee", "feirmeoir": "FER-im-ohr", "feoil": "fyohl", "feoilséantóir": "FYOHL-shayn-tohr", "fh": "h", "fhad": "ahd",
    "fheabhas": "OW-uss", "fheiceáil": "EK-awl", "fhios": "iss", "fhágann": "AW-gun", "fháil": "awl", "fhéile": "AY-luh", "fiabhras": "FEE-uv-russ",
    "fiche": "FIHY-uh", "fillte": "FIL-chuh", "fios": "fiss", "fir": "fir", "foghlaim": "FOW-lim", "foghlaimeoidh": "FOW-lim-oh-ee",
    "freisin": "FRESH-in", "fuar": "FOO-ur", "fáilte": "FAWL-chuh", "fáth": "faw", "féach": "FAY-ukh", "féachaint": "FAY-khintch", "féar": "fayr",
    "féidir": "FAY-jir", "féin": "fayn", "fíor": "feer", "fós": "fohss", "gabh": "gahv", "gach": "gahkh", "gaeilge": "GAYL-guh", "gaelach": "GAY-lukh",
    "gaeltacht": "GAYL-tukht", "gaillimh": "GAL-iv", "gairdeas": "GAR-jiss", "gan": "gahn", "gaoth": "gwee", "garda": "GAWR-duh", "gardaí": "GAWR-dee",
    "gcabhair": "GOW-ir", "gcabhróidh": "GOW-roh-ee", "gcaife": "GAF-ay", "gceann": "gyan", "gcearnóg": "GYAR-nohg", "gclog": "glug",
    "gcodladh": "GULL-uh", "gcorcaigh": "GUR-kee", "gcreideann": "GREJ-un", "gcéanna": "GAY-nuh", "gcónaí": "GOH-nee", "geallaim": "GYAL-im",
    "geansaí": "GAN-zee", "geimhreadh": "GEV-ruh", "ghaeilge": "GHAYL-guh", "ghaeltacht": "GHAYL-tukht", "gharda": "GHAWR-duh", "gheimhreadh": "YEV-ruh",
    "ghlacadh": "GHLAH-kuh", "ghlasa": "GHLAH-suh", "ghrian": "GHREE-un", "ghutháin": "GHUH-hawn", "ghuthán": "GHUH-hawn", "glan": "glahn",
    "glaoch": "glay-ukh", "glas": "glahss", "glasraí": "GLAHS-ree", "gnóthach": "GNOH-hukh", "go": "guh", "goideadh": "GUJ-uh", "gol": "gul",
    "gorm": "GUR-um", "graf": "grahf", "grian": "GREE-un", "grianghraf": "GREE-un-ghrahf", "grianghraif": "GREE-un-ghrif", "grá": "graw",
    "gráinne": "GRAWN-yuh", "guth": "guh", "guthán": "GUH-hawn", "guí": "gwee", "gá": "gaw", "gól": "gohl", "habair": "HAH-bir", "habhann": "HOW-un",
    "haigh": "high", "haoine": "HEE-nuh", "haon": "hayn", "heileo": "heh-LOH", "hiontach": "HEEN-tukh", "hocht": "hukht", "háine": "HAWN-yuh",
    "háit": "hawtch", "hálainn": "HAW-lin", "hé": "hay", "héirinn": "HAY-rin", "hí": "hee", "i": "ih", "iad": "EE-ud", "iasc": "EE-usk", "idir": "ID-ir",
    "im": "im", "imeacht": "IM-akht", "imní": "IM-nee", "imrím": "IM-reem", "imríonn": "im-REE-un", "in": "in", "ina": "IN-uh", "inis": "IN-ish",
    "inniu": "in-YOO", "inné": "in-YAY", "iníon": "in-EEN", "iontach": "EEN-tukh", "is": "iss", "isteach": "ish-CHAKH", "ithe": "IH-huh",
    "itheann": "IH-hun", "ithim": "IH-im", "labhair": "LOW-ir", "labhairt": "LOW-irtch", "lann": "lahn", "lascaine": "LAHSK-in-uh", "le": "leh",
    "leabhair": "LYOW-irʸ", "leabhar": "LYOW-ur", "leabharlann": "LYOW-ur-lun", "leadrán": "LAD-rawn", "leann": "lyan", "leat": "lat", "leath": "lah",
    "leathbhádóir": "LAH-waw-dohr", "leathchileagram": "LAH-hyil-uh-grahm", "leathuair": "LAH-hoor", "leigheas": "lyighss", "leis": "lesh",
    "leith": "leh", "leithreas": "LEH-riss", "leithscéal": "LESH-kayl", "leo": "lyoh", "leor": "lyohr", "liam": "LEE-um", "lig": "lig", "linn": "lin",
    "liom": "lum", "loch": "lukh", "londain": "LUN-din", "lorg": "LUR-ug", "luain": "LOO-in", "luath": "LOO-uh", "luí": "lee", "lá": "law",
    "láimhe": "LAW-vuh", "lámh": "lawv", "lán": "lawn", "léamh": "LAY-uv", "léan": "layn", "léarscáil": "LAYR-skawl", "léi": "lay", "léim": "LAY-im",
    "léinn": "layn", "léir": "layr", "lú": "loo", "m'aoire": "MEE-ruh", "m'eitilt": "METCH-iltch", "m'eochair": "MUKH-ir", "m'eochrach": "MUKH-rukh",
    "m'fhear": "mar", "mac": "mahk", "maidin": "MAH-jin", "maith": "mah", "mall": "mahl", "mam": "mahm", "mamó": "MAH-moh", "mar": "mar",
    "marbh": "MAR-uv", "margadh": "MAR-uh-guh", "mbaile": "MWAL-yuh", "mbealach": "MAL-ukh", "mbeannaí": "MAN-ee", "mbeidh": "may",
    "mbuailfimid": "MOO-il-hi-mij", "mbus": "muss", "mbéarla": "MAYR-luh", "meaisín": "MASH-een", "meiriceá": "MER-i-kaw",
    "meiriceánach": "MER-i-kaw-nukh", "mhaise": "WASH-uh", "mhaith": "wah", "mhalartú": "WAL-ur-too", "mham": "wahm", "mhaol": "wayl", "mhic": "vik",
    "mholfá": "WUL-uh-haw", "mhothaíonn": "WUH-hee-un", "mhurchú": "WUR-uh-khoo", "mhála": "WAW-luh", "mhéad": "vayd", "mhí": "vee",
    "mhícheart": "VEE-hyart", "mhíle": "VEE-luh", "mhór": "wohr", "mhúsaem": "woo-SAYM", "mil": "mil", "milseáin": "MIL-shawn", "mise": "MISH-uh",
    "mná": "mnaw", "mo": "muh", "muire": "MWIR-uh", "murchú": "MUR-uh-khoo", "má": "maw", "máirt": "mawrtch", "mála": "MAW-luh", "máthair": "MAW-hir",
    "mé": "may", "míle": "MEE-luh", "mó": "moh", "móinéir": "MOHN-yayr", "mór": "mohr", "múch": "mookh", "múin": "moon", "múinteoir": "MOON-chohr",
    "músaem": "moo-SAYM", "na": "nuh", "nach": "nahkh", "naoi": "nee", "ndia": "NEE-uh", "ngaeilge": "NGAYL-guh", "ngaillimh": "NGAL-iv",
    "ngeallann": "NYAL-un", "nglacfá": "NGLAHK-haw", "niamh": "NEE-uv", "nollaig": "NUL-ig", "nua": "NOO-uh", "ná": "naw", "ní": "nee", "níl": "neel",
    "níor": "neer", "níos": "NEE-uss", "nó": "noh", "nóiméad": "NOH-mayd", "nóna": "NOH-nuh", "obair": "UB-ir", "ocht": "ukht", "ochtó": "UKH-toh",
    "ocras": "UK-russ", "oibre": "IB-ruh", "oifig": "IF-ig", "oileán": "IL-awn", "oinniún": "IN-yoon", "olann": "UL-un", "olc": "ulk", "orainn": "UR-in",
    "orm": "UR-um", "ort": "urt", "orthu": "UR-huh", "os": "uss", "oscailte": "US-kul-chuh", "ospidéal": "US-pi-jayl", "otharcharr": "UH-hur-khar",
    "otharlann": "UH-hur-lun", "oíche": "EE-hyuh", "pasfhocal": "PAHSS-uk-ul", "peil": "pelʸ", "phas": "fahss", "phictiúrlann": "FIK-choor-lun",
    "phlean": "flan", "phost": "fusst", "pháistí": "FAWSH-tee", "phóca": "FOH-kuh", "pian": "PEE-un", "pictiúr": "PIK-choor",
    "pictiúrlann": "PIK-choor-lun", "piobar": "PIB-ur", "pionta": "PYUN-tuh", "planta": "PLAHN-tuh", "poc": "puk", "poitín": "putch-EEN", "poll": "pol",
    "port": "purt", "post": "pusst", "prátaí": "PRAW-tee", "puilliliú": "pwil-i-LOO", "pádraig": "PAW-drig", "páiste": "PAWSH-chuh",
    "páistí": "PAWSH-tee", "póca": "POH-kuh", "pósta": "POHSS-tuh", "rachaidh": "RAKH-ee", "rachaimid": "RAKH-i-mij", "raibh": "rev", "riamh": "REE-uv",
    "rinne": "RIN-yuh", "romhat": "ROH-ut", "rua": "ROO-uh", "rud": "rud", "rá": "raw", "réidh": "ray", "rí": "ree", "ríomh": "reev",
    "ríomhaire": "REE-vir-uh", "ró": "roh", "ródhaor": "ROH-ghayr", "rófhada": "ROH-ah-duh", "rómhór": "ROH-wohr", "sa": "suh", "salann": "SAH-lun",
    "samh": "sow", "samhradh": "SOW-ruh", "san": "sun", "saoire": "SEE-ruh", "saor": "sayr", "sathairn": "SAH-hirn", "satharn": "SAH-hurn",
    "scannáin": "SKAHN-awn", "scannán": "SKAHN-awn", "scríobh": "shkreev", "scáth": "skaw", "scéal": "shkayl", "scíth": "shkee", "sea": "shah",
    "seacht": "shakht", "seachtaine": "SHAKHT-in-uh", "seamróg": "SHAM-rohg", "sean": "shan", "seisiún": "SESH-oon", "seo": "shuh",
    "seoladh": "SHOH-luh", "seolann": "SHOH-lun", "seomra": "SHOHM-ruh", "seán": "shawn", "sheanmháthair": "HAN-waw-hir", "sheáin": "hyawn",
    "shin": "hin", "shon": "hun", "shona": "HUN-uh", "sibh": "shiv", "sicín": "SHIK-een", "sim": "sim", "sin": "shin", "siopa": "SHUP-uh",
    "siúcra": "SHOO-kruh", "siúl": "shool", "siúr": "shoor", "slaghdán": "SLIGH-dawn", "sláinte": "SLAWN-chuh", "slán": "slawn",
    "smaoineamh": "SMWEE-nuv", "sneachta": "SHNAKH-tuh", "snámh": "snawv", "solas": "SUL-uss", "sona": "SUN-uh", "sparán": "SPAR-awn", "sráid": "srawdʸ",
    "stad": "stahd", "stobhach": "STOW-ukh", "stoirm": "STIR-im", "stop": "stup", "stáisiúin": "STAW-shoonʸ", "stáisiún": "STAW-shoon", "suan": "SOO-un",
    "suigh": "sih", "sult": "sult", "suíochán": "SEE-khawn", "sáile": "SAWL-yuh", "sé": "shay", "séantóir": "SHAYN-tohr", "séipéal": "SHAY-payl",
    "sí": "shee", "sílim": "SHEEL-im", "síocháin": "SHEE-khawn", "síochána": "SHEE-khaw-nuh", "síos": "SHEE-uss", "só": "soh", "t-am": "tahm",
    "t-ardaitheoir": "TAWR-dee-hohr", "t-ardán": "TAWR-dawn", "t-uisce": "TISH-kuh", "t-óstán": "TOHSS-tawn", "tabhairt": "tohrtch",
    "tacsaí": "TAHK-see", "tae": "tay", "tagtha": "TAHK-uh", "taispeáin": "TASH-pawn", "taitneamh": "TATCH-nuv", "tapa": "TAH-puh",
    "tapúla": "TAH-poo-luh", "tar": "tar", "tart": "tart", "te": "cheh", "teach": "chahkh", "teacht": "chakht", "teachtaireacht": "CHAKHT-ir-ukht",
    "teaghlach": "CHIGH-lukh", "teas": "chass", "thaitin": "HAH-chin", "thaobh": "heev", "thar": "har", "tharla": "HAWR-luh", "theach": "hahkh",
    "theacht": "hyakht", "theaghlach": "HIGH-lukh", "thiarcais": "HEE-ur-kish", "thicéad": "HIK-ayd", "thinteán": "HIN-chawn", "thiocfaidh": "HYUK-ee",
    "thoil": "hull", "thosaigh": "HUSS-ee", "thosaíonn": "HUSS-ee-un", "thriail": "HREE-ul", "thriúr": "hroor", "thráthnóna": "hraw-NOH-nuh",
    "thuigim": "HIG-im", "thuismitheoirí": "HISH-mi-hohr-ee", "tháinig": "HAW-nig", "théann": "hayn", "théim": "haym", "thóg": "hohg",
    "thógann": "HOH-gun", "thú": "hoo", "tiarna": "CHEE-ur-nuh", "ticéad": "TIK-ayd", "tine": "CHIN-uh", "tinn": "chin", "tinneas": "CHIN-iss",
    "tinteán": "CHIN-chawn", "tiocfaidh": "CHUK-ee", "tiomáint": "CHIM-awntch", "tirim": "CHIR-im", "tobann": "TUB-un", "torthaí": "TUR-hee",
    "tosaím": "TUSS-eem", "traein": "trayn", "triúr": "troor", "trá": "traw", "trátaí": "TRAW-tee", "tráth": "traw", "tráthnóna": "traw-NOH-nuh",
    "trí": "tree", "tríocha": "TREE-uh-khuh", "tsamhraidh": "TOW-ree", "tseachtain": "CHAKHT-in", "tsráid": "trawdʸ", "tsóinseáil": "TOHN-shawl",
    "tuairim": "TOO-rim", "tuigim": "TIG-im", "tuilleadh": "TIL-uh", "tuirlingt": "TIR-lintch", "tuirse": "TIR-shuh", "turasóir": "TUR-uh-sohr",
    "tusa": "TUSS-uh", "tuáille": "too-AWL-yuh", "tá": "taw", "tábhachtach": "TAW-wukh-tukh", "tábhairne": "TAW-wur-nyuh", "táim": "tawm",
    "téigh": "chay", "téim": "chaym", "téimis": "CHAY-mish", "tír": "cheer", "tóg": "tohg", "tógfaidh": "TOHG-hee", "tú": "too", "uaim": "OO-im",
    "uaine": "OON-yuh", "uair": "OO-ur", "uaire": "OO-ir-uh", "ubh": "uv", "uimhir": "IV-ir", "uirthi": "ER-hee", "uisce": "ISH-kuh", "um": "um",
    "uncail": "UNK-il", "uí": "ee", "wifi": "WIGH-figh", "á": "aw", "áille": "AWL-yuh", "áiméan": "AW-mayn", "áine": "AWN-yuh", "áireamh": "AW-riv",
    "áirithint": "AW-ri-hintch", "áit": "awtch", "álainn": "AW-lin", "án": "awn", "ár": "awr", "áthas": "AW-hus", "é": "ay", "éasca": "AYSS-kuh",
    "éire": "AY-ruh", "éirinn": "AY-rin", "éis": "aysh", "éisc": "ayshk", "éist": "aysht", "éisteacht": "AYSH-chukht", "í": "ee", "ín": "een",
    "íoc": "EE-uk", "íosa": "EE-suh", "íseal": "EE-shul", "ó": "oh", "óg": "ohg", "óglaigh": "OHG-lee", "óir": "ohr", "ól": "ohl", "ón": "ohn",
    "óró": "OH-roh", "óstáin": "OHSS-tawnʸ", "óstán": "OHS-tawn",
  };
  function word(wd) {
    if (!/\p{L}/u.test(wd)) return wd;
    return SAID[lower(wd).replace(/’/g, "'")] || wd;
  }

  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/ga.py reads this list too.
  const NAMES = ['seán', 'aoife', 'liam', 'niamh', 'áine', 'uí', 'mhurchú', 'dia', 'muire', 'dé', 'gaeilge', 'gaeilgeoir', 'béarla', 'gaelach', 'meiriceá', 'meiriceánach', 'londain', 'éire', 'éirinn', 'gaillimh', 'corcaigh', 'conamara', 'luain', 'máirt', 'céadaoin', 'déardaoin', 'sathairn', 'satharn', 'domhnaigh', 'domhnach', 'íosa', 'críost', 'nollaig', 'cáisc', 'pádraig', 'bíobla', 'aifreann', 'mam', 'daid', 'mamó', 'daideo', 'gráinne', 'mhaol', 'mhic', 'tiarna'];
  const LET = 'A-Za-zÁÉÍÓÚáéíóú';
  const WORD = new RegExp(`[${LET}]+(?:['’][${LET}]+)?(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'ga',
    bcp47: 'ga-IE',
    name: 'Irish',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Colm and Orla, until native
    // recordings replace them).
    speakers: { male: 'Seán', female: 'Aoife' },
    testPhrase: 'Dia duit! Conas atá tú?',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-irish-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['bh']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Irish sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, w => word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+|[-'’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-ZÁÉÍÓÚ]/.test(w) && !NAMES.includes(bare) && !/^[A-ZÁÉÍÓÚ]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word: [{ ch, text, stressed }] (text in the guide).
    syllables(w) { return word(w).split('-').map((s, i, a) => ({ ch: a.length === 1 ? w : '', text: lower(s), stressed: a.length < 2 || s !== lower(s) })); },
    word,

    // Irish does not change for a man or a woman, speaking or spoken to. The forms below are kept for the
    // learner's own name in the lessons ({Seán|Aoife}).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
