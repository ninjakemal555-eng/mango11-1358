export type Lang = "de" | "en";

export interface Word {
  id: string;
  bg: string;
  de: string;
  dePron: string;
  en: string;
  enPron: string;
}

export interface Deck {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  words: Word[];
}

function w(
  id: string,
  bg: string,
  de: string,
  dePron: string,
  en: string,
  enPron: string,
): Word {
  return { id, bg, de, dePron, en, enPron };
}

export const decks: Deck[] = [
  {
    id: "pozdravi",
    title: "Поздрави и учтивост",
    subtitle: "Първите думи, с които започваш всеки разговор",
    icon: "👋",
    words: [
      w("p1", "Здравей", "Hallo", "хало", "Hello", "хелоу"),
      w("p2", "Добро утро", "Guten Morgen", "гутен морген", "Good morning", "гуд морнинг"),
      w("p3", "Добър ден", "Guten Tag", "гутен таг", "Good afternoon", "гуд афтернун"),
      w("p4", "Добър вечер", "Guten Abend", "гутен абенд", "Good evening", "гуд ивнинг"),
      w("p5", "Довиждане", "Auf Wiedersehen", "ауф видерзеен", "Goodbye", "гудбай"),
      w("p6", "Благодаря", "Danke", "данке", "Thank you", "тенк ю"),
      w("p7", "Моля", "Bitte", "бите", "Please", "плийз"),
      w("p8", "Извинете", "Entschuldigung", "ентшулдигунг", "Excuse me", "екскюз ми"),
      w("p9", "Да / Не", "Ja / Nein", "я / найн", "Yes / No", "йес / ноу"),
      w("p10", "Как си?", "Wie geht es dir?", "ви гейт ес дир", "How are you?", "хау ар ю"),
      w("p11", "Приятно ми е", "Freut mich", "фройт мих", "Nice to meet you", "найс ту мийт ю"),
      w("p12", "Не разбирам", "Ich verstehe nicht", "их фершщее нихт", "I don't understand", "ай доунт ъндерстенд"),
    ],
  },
  {
    id: "chisla",
    title: "Числа 1–20",
    subtitle: "Цени, часове, телефони — числата ти трябват веднага",
    icon: "🔢",
    words: [
      w("n1", "едно", "eins", "айнс", "one", "уан"),
      w("n2", "две", "zwei", "цвай", "two", "ту"),
      w("n3", "три", "drei", "драй", "three", "трии"),
      w("n4", "четири", "vier", "фир", "four", "фор"),
      w("n5", "пет", "fünf", "фюнф", "five", "файв"),
      w("n6", "шест", "sechs", "зекс", "six", "сикс"),
      w("n7", "седем", "sieben", "зибен", "seven", "севън"),
      w("n8", "осем", "acht", "ахт", "eight", "ейт"),
      w("n9", "девет", "neun", "нойн", "nine", "найн"),
      w("n10", "десет", "zehn", "цейн", "ten", "тен"),
      w("n11", "петнадесет", "fünfzehn", "фюнфцейн", "fifteen", "фифтийн"),
      w("n12", "двадесет", "zwanzig", "цванцих", "twenty", "туенти"),
    ],
  },
  {
    id: "cvetove",
    title: "Цветове",
    subtitle: "Полезно в магазина и при описание на неща",
    icon: "🎨",
    words: [
      w("c1", "червен", "rot", "рот", "red", "ред"),
      w("c2", "син", "blau", "блау", "blue", "блу"),
      w("c3", "зелен", "grün", "грюн", "green", "грийн"),
      w("c4", "жълт", "gelb", "гелб", "yellow", "йелоу"),
      w("c5", "черен", "schwarz", "шварц", "black", "блек"),
      w("c6", "бял", "weiß", "вайс", "white", "уайт"),
      w("c7", "сив", "grau", "грау", "grey", "грей"),
      w("c8", "кафяв", "braun", "браун", "brown", "браун"),
      w("c9", "оранжев", "orange", "оранжe", "orange", "ориндж"),
      w("c10", "розов", "rosa", "роза", "pink", "пинк"),
      w("c11", "лилав", "lila", "лила", "purple", "пърпъл"),
      w("c12", "светъл / тъмен", "hell / dunkel", "хел / дункел", "light / dark", "лайт / дарк"),
    ],
  },
  {
    id: "semeystvo",
    title: "Семейство и хора",
    subtitle: "За да говориш за себе си и близките си",
    icon: "👨‍👩‍👧",
    words: [
      w("f1", "майка", "die Mutter", "ди мутер", "mother", "мадър"),
      w("f2", "баща", "der Vater", "дер фатер", "father", "фадър"),
      w("f3", "син", "der Sohn", "дер зон", "son", "сън"),
      w("f4", "дъщеря", "die Tochter", "ди тохтер", "daughter", "дотър"),
      w("f5", "брат", "der Bruder", "дер брудер", "brother", "брадър"),
      w("f6", "сестра", "die Schwester", "ди швестер", "sister", "систър"),
      w("f7", "съпруга", "die Frau", "ди фрау", "wife", "уайф"),
      w("f8", "съпруг", "der Mann", "дер ман", "husband", "хъзбънд"),
      w("f9", "дете", "das Kind", "дас кинд", "child", "чайлд"),
      w("f10", "приятел", "der Freund", "дер фройнд", "friend", "френд"),
      w("f11", "баба", "die Oma", "ди ома", "grandmother", "гренмадър"),
      w("f12", "дядо", "der Opa", "дер опа", "grandfather", "гренфадър"),
    ],
  },
  {
    id: "hrana",
    title: "Храна и напитки",
    subtitle: "Ресторант, кафене, супермаркет",
    icon: "🍽️",
    words: [
      w("h1", "хляб", "das Brot", "дас брот", "bread", "бред"),
      w("h2", "вода", "das Wasser", "дас васер", "water", "уотър"),
      w("h3", "мляко", "die Milch", "ди милх", "milk", "милк"),
      w("h4", "кафе", "der Kaffee", "дер кафе", "coffee", "кофи"),
      w("h5", "чай", "der Tee", "дер тее", "tea", "тий"),
      w("h6", "месо", "das Fleisch", "дас флайш", "meat", "мийт"),
      w("h7", "сирене", "der Käse", "дер кезе", "cheese", "чийз"),
      w("h8", "яйце", "das Ei", "дас ай", "egg", "ег"),
      w("h9", "ябълка", "der Apfel", "дер апфел", "apple", "епъл"),
      w("h10", "зеленчуци", "das Gemüse", "дас гемюзе", "vegetables", "веджтъбълс"),
      w("h11", "сметката, моля", "die Rechnung, bitte", "ди рехнунг, бите", "the bill, please", "дъ бил плийз"),
      w("h12", "вкусно", "lecker", "лекер", "tasty", "тейсти"),
    ],
  },
  {
    id: "magazin",
    title: "В магазина",
    subtitle: "Пазаруване, цени, размери",
    icon: "🛒",
    words: [
      w("m1", "магазин", "das Geschäft", "дас гешефт", "shop", "шоп"),
      w("m2", "цена", "der Preis", "дер прайс", "price", "прайс"),
      w("m3", "пари", "das Geld", "дас гелд", "money", "мъни"),
      w("m4", "евтино", "billig", "билих", "cheap", "чийп"),
      w("m5", "скъпо", "teuer", "тойер", "expensive", "икспенсив"),
      w("m6", "Колко струва?", "Wie viel kostet das?", "ви фийл костет дас", "How much is it?", "хау мач из ит"),
      w("m7", "размер", "die Größe", "ди грьосе", "size", "сайз"),
      w("m8", "тениска", "das T-Shirt", "дас ти-шърт", "T-shirt", "тий-шърт"),
      w("m9", "отворено / затворено", "offen / geschlossen", "офен / гешлосен", "open / closed", "оупън / клоузд"),
      w("m10", "каса", "die Kasse", "ди касе", "checkout", "чекаут"),
      w("m11", "с карта", "mit Karte", "мит карте", "by card", "бай кард"),
      w("m12", "Търся...", "Ich suche...", "их зухе", "I'm looking for...", "айм лукинг фор"),
    ],
  },
  {
    id: "patuvane",
    title: "Пътуване и транспорт",
    subtitle: "Гара, летище, посоки",
    icon: "🚆",
    words: [
      w("t1", "влак", "der Zug", "дер цуг", "train", "трейн"),
      w("t2", "автобус", "der Bus", "дер бус", "bus", "бъс"),
      w("t3", "самолет", "das Flugzeug", "дас флугцойг", "plane", "плейн"),
      w("t4", "кола", "das Auto", "дас ауто", "car", "кар"),
      w("t5", "гара", "der Bahnhof", "дер банхоф", "train station", "трейн стейшън"),
      w("t6", "билет", "die Fahrkarte", "ди фаркарте", "ticket", "тикет"),
      w("t7", "ляво / дясно", "links / rechts", "линкс / рехтс", "left / right", "лефт / райт"),
      w("t8", "направо", "geradeaus", "герадеаус", "straight ahead", "стрейт ахед"),
      w("t9", "къде е...?", "Wo ist...?", "во ист", "where is...?", "уеър из"),
      w("t10", "хотел", "das Hotel", "дас хотел", "hotel", "хоутел"),
      w("t11", "багаж", "das Gepäck", "дас гепек", "luggage", "лъгидж"),
      w("t12", "закъснение", "die Verspätung", "ди фершпетунг", "delay", "дилей"),
    ],
  },
  {
    id: "vreme",
    title: "Дни, месеци, време",
    subtitle: "Уговорки, график, прогноза",
    icon: "🗓️",
    words: [
      w("d1", "днес", "heute", "хойте", "today", "тудей"),
      w("d2", "утре", "morgen", "морген", "tomorrow", "тумороу"),
      w("d3", "вчера", "gestern", "гестерн", "yesterday", "йестърдей"),
      w("d4", "понеделник", "Montag", "монтаг", "Monday", "мъндей"),
      w("d5", "петък", "Freitag", "фрайтаг", "Friday", "фрайдей"),
      w("d6", "събота", "Samstag", "замстаг", "Saturday", "сатърдей"),
      w("d7", "седмица", "die Woche", "ди вохе", "week", "уийк"),
      w("d8", "месец", "der Monat", "дер монат", "month", "мънт"),
      w("d9", "година", "das Jahr", "дас яр", "year", "йиър"),
      w("d10", "час", "die Stunde", "ди щунде", "hour", "аур"),
      w("d11", "Колко е часът?", "Wie spät ist es?", "ви шпет ист ес", "What time is it?", "уот тайм из ит"),
      w("d12", "дъжд / сняг", "der Regen / der Schnee", "дер реген / дер шнее", "rain / snow", "рейн / сноу"),
    ],
  },
  {
    id: "dom",
    title: "Дом и вещи",
    subtitle: "Наем, мебели, всекидневие",
    icon: "🏠",
    words: [
      w("k1", "къща", "das Haus", "дас хаус", "house", "хаус"),
      w("k2", "апартамент", "die Wohnung", "ди вонунг", "apartment", "апартмънт"),
      w("k3", "стая", "das Zimmer", "дас цимер", "room", "рум"),
      w("k4", "кухня", "die Küche", "ди кюхе", "kitchen", "кичън"),
      w("k5", "врата", "die Tür", "ди тюр", "door", "дор"),
      w("k6", "прозорец", "das Fenster", "дас фенстер", "window", "уиндоу"),
      w("k7", "маса", "der Tisch", "дер тиш", "table", "тейбъл"),
      w("k8", "стол", "der Stuhl", "дер щул", "chair", "чеър"),
      w("k9", "легло", "das Bett", "дас бет", "bed", "бед"),
      w("k10", "ключ", "der Schlüssel", "дер шлюсел", "key", "кий"),
      w("k11", "наем", "die Miete", "ди мите", "rent", "рент"),
      w("k12", "телефон", "das Handy", "дас ханди", "phone", "фоун"),
    ],
  },
  {
    id: "telo",
    title: "Тяло и здраве",
    subtitle: "При лекар или в аптека",
    icon: "🩺",
    words: [
      w("b1", "глава", "der Kopf", "дер копф", "head", "хед"),
      w("b2", "ръка", "die Hand", "ди ханд", "hand", "хенд"),
      w("b3", "крак", "das Bein", "дас байн", "leg", "лег"),
      w("b4", "око", "das Auge", "дас ауге", "eye", "ай"),
      w("b5", "зъб", "der Zahn", "дер цан", "tooth", "тут"),
      w("b6", "боли ме", "es tut weh", "ес тут ве", "it hurts", "ит хъртс"),
      w("b7", "лекар", "der Arzt", "дер арцт", "doctor", "доктър"),
      w("b8", "аптека", "die Apotheke", "ди апотеке", "pharmacy", "фармъси"),
      w("b9", "лекарство", "das Medikament", "дас медикамент", "medicine", "медсън"),
      w("b10", "болница", "das Krankenhaus", "дас кранкенхаус", "hospital", "хоспитъл"),
      w("b11", "температура", "das Fieber", "дас фибер", "fever", "фийвър"),
      w("b12", "помощ!", "Hilfe!", "хилфе", "help!", "хелп"),
    ],
  },
  {
    id: "rabota",
    title: "Работа и професии",
    subtitle: "Интервю, колеги, документи",
    icon: "💼",
    words: [
      w("r1", "работа", "die Arbeit", "ди арбайт", "work", "уърк"),
      w("r2", "колега", "der Kollege", "дер колеге", "colleague", "колийг"),
      w("r3", "шеф", "der Chef", "дер шеф", "boss", "бос"),
      w("r4", "заплата", "das Gehalt", "дас гехалт", "salary", "селъри"),
      w("r5", "договор", "der Vertrag", "дер фертраг", "contract", "контракт"),
      w("r6", "среща", "das Treffen", "дас трефен", "meeting", "мийтинг"),
      w("r7", "офис", "das Büro", "дас бюро", "office", "офис"),
      w("r8", "опит", "die Erfahrung", "ди ерфарунг", "experience", "икспириънс"),
      w("r9", "шофьор", "der Fahrer", "дер фарер", "driver", "драйвър"),
      w("r10", "продавач", "der Verkäufer", "дер феркойфер", "salesperson", "сейлспърсън"),
      w("r11", "отпуска", "der Urlaub", "дер урлауб", "vacation", "вейкейшън"),
      w("r12", "Търся работа", "Ich suche Arbeit", "их зухе арбайт", "I'm looking for a job", "айм лукинг фор ъ джоб"),
    ],
  },
  {
    id: "glagoli",
    title: "Основни глаголи",
    subtitle: "50% от всяко изречение",
    icon: "⚡",
    words: [
      w("g1", "съм", "sein", "зайн", "to be", "ту би"),
      w("g2", "имам", "haben", "хабен", "to have", "ту хев"),
      w("g3", "правя", "machen", "махен", "to do / make", "ту ду / мейк"),
      w("g4", "отивам", "gehen", "геен", "to go", "ту гоу"),
      w("g5", "искам", "wollen", "волен", "to want", "ту уонт"),
      w("g6", "мога", "können", "кьонен", "can", "кен"),
      w("g7", "говоря", "sprechen", "шпрехен", "to speak", "ту спийк"),
      w("g8", "разбирам", "verstehen", "фершщеен", "to understand", "ту ъндерстенд"),
      w("g9", "уча", "lernen", "лернен", "to learn", "ту лърн"),
      w("g10", "работя", "arbeiten", "арбайтен", "to work", "ту уърк"),
      w("g11", "живея", "wohnen", "вонен", "to live", "ту лив"),
      w("g12", "ям / пия", "essen / trinken", "есен / тринкен", "to eat / drink", "ту ийт / дринк"),
    ],
  },
];

export const langLabels: Record<Lang, { name: string; flag: string; short: string }> = {
  de: { name: "Немски", flag: "🇩🇪", short: "DE" },
  en: { name: "Английски", flag: "🇬🇧", short: "EN" },
};

export function translation(word: Word, lang: Lang): string {
  return lang === "de" ? word.de : word.en;
}

export function pronunciation(word: Word, lang: Lang): string {
  return lang === "de" ? word.dePron : word.enPron;
}

export function findDeck(id: string | undefined): Deck | undefined {
  return decks.find((deck) => deck.id === id);
}

export const allWords: Word[] = decks.flatMap((deck) => deck.words);

export function isLang(value: string | undefined): value is Lang {
  return value === "de" || value === "en";
}
