// The historical canon behind Chronique.
// Two teachable axes mirror Galerie's painting → (artist, movement):
//   event vignette → (which event, which era)
// Every event carries an exact (or best-scholarly) year so the timeline and
// chronology features have real coordinates. Negative years are BCE.

export interface Era {
  id: string;
  name: string;
  period: string; // human-readable span, e.g. "1750–1850"
  startYear: number; // signed; negative = BCE
  endYear: number; // signed; use current-ish year for open eras
  color: string; // hex used for timeline bands and accents
  description: string; // short, shown on cards
  longDescription: string; // shown on the era page
}

export interface HistEvent {
  id: string;
  name: string; // the answer — never appears in the vignette
  era: string; // era id
  year: number; // signed; for spans, the defining year
  yearDisplay: string; // "14 July 1789", "c. 1754 BCE"
  region: string; // for global balance + plausible distractors
  glyph: string; // a single emoji used as the card's watermark
  vignette: string; // the stimulus — describes the scene without naming it
  significance: string; // why it mattered — revealed after answering
}

export const ERAS: Era[] = [
  {
    id: "ancient-civilizations",
    name: "Ancient Civilizations",
    period: "c. 3000–800 BCE",
    startYear: -3000,
    endYear: -800,
    color: "#c8923f",
    description:
      "The first cities, writing systems, law codes, and monumental states rise along the great river valleys.",
    longDescription:
      "Humanity's first civilizations took root where rivers made farming reliable — the Nile, the Tigris and Euphrates, the Indus, and the Yellow River. Surplus grain freed people to specialize, and with specialization came kings, priests, scribes, and standing armies. This is the age that invented the things we still live inside: writing, the wheel, bronze metallurgy, codified law, organized religion, and the city itself. Empires in Egypt and Mesopotamia traded and warred across the Bronze Age world until that interconnected system collapsed around 1200 BCE, scattering its survivors into a darker, simpler age.",
  },
  {
    id: "classical-antiquity",
    name: "Classical Antiquity",
    period: "c. 800 BCE–476 CE",
    startYear: -800,
    endYear: 476,
    color: "#9d7bb0",
    description:
      "Greece, Persia, Rome, and Han China forge the philosophy, politics, and empires that still shape the world.",
    longDescription:
      "Classical antiquity is the seedbed of the Western political and intellectual tradition — and, simultaneously, the age of the first true 'world empires' from the Mediterranean to East Asia. Greek city-states invented democracy, drama, and systematic philosophy; Persia built the largest empire the world had yet seen; Rome turned a single city into a Mediterranean superstate; and in parallel, the Qin and Han unified China. It is an age obsessed with citizenship, law, conquest, and reason. It closes with the slow unraveling of the Western Roman Empire in 476 CE, even as its eastern half and its ideas lived on for a thousand years more.",
  },
  {
    id: "middle-ages",
    name: "The Middle Ages",
    period: "c. 476–1400",
    startYear: 476,
    endYear: 1400,
    color: "#6f8f6a",
    description:
      "Faith, feudalism, and the rise of Islam reshape three continents between the fall of Rome and the Renaissance.",
    longDescription:
      "Far from a uniform 'dark age,' the medieval millennium was an era of explosive religious and political reinvention across the whole of Afro-Eurasia. Islam emerged in the 7th century and within a hundred years stretched from Spain to India, preserving and extending classical learning. In Europe, feudalism organized a fragmented, agrarian society around mutual obligation and the Church. The Mongols built history's largest contiguous land empire; the kingdoms of West Africa grew fabulously rich on gold; and a series of crusades and plagues bound — and battered — these worlds together. By 1400 the foundations of nation-states, universities, and global trade were all in place.",
  },
  {
    id: "renaissance-exploration",
    name: "Renaissance & Exploration",
    period: "c. 1400–1600",
    startYear: 1400,
    endYear: 1600,
    color: "#c98a4a",
    description:
      "Printing, rediscovered learning, ocean voyages, and religious upheaval crack open the medieval world.",
    longDescription:
      "Between 1400 and 1600 the European worldview was turned inside out. The rediscovery of classical texts and the invention of the printing press detonated an information revolution; humanism placed the individual at the center of inquiry. At the same time, ocean-going ships carried Europeans to the Americas, around Africa to Asia, and eventually around the globe — initiating a brutal, transformative collision of continents and the first truly global economy. The Protestant Reformation shattered the religious unity of Western Christendom, and the resulting wars of religion would scar Europe for over a century. The medieval order did not survive the century intact.",
  },
  {
    id: "early-modern",
    name: "The Early Modern Age",
    period: "c. 1600–1750",
    startYear: 1600,
    endYear: 1750,
    color: "#5f86a6",
    description:
      "Scientific revolution, absolute monarchs, and the first challenges to royal power remake states and minds.",
    longDescription:
      "The early modern age is defined by two revolutions in authority — over nature and over kings. The Scientific Revolution, from Galileo to Newton, replaced inherited dogma with observation and mathematical law, and in doing so created the modern idea of progress. Politically, the era swung between the towering absolutism of monarchs like Louis XIV and the first successful constitutional revolts against royal power, above all in England. European states consolidated into centralized, tax-hungry, war-making machines, while powerful empires — Qing China, Mughal India, Tokugawa Japan, the Ottomans — dominated their own vast spheres. The stage was being set for the age of revolutions.",
  },
  {
    id: "age-of-revolutions",
    name: "The Age of Revolutions",
    period: "c. 1750–1850",
    startYear: 1750,
    endYear: 1850,
    color: "#b0533f",
    description:
      "Enlightenment ideals and steam power ignite political revolutions and the birth of the industrial world.",
    longDescription:
      "In the span of a single lifetime, the Enlightenment conviction that society could be rebuilt on reason and natural rights toppled monarchies across the Atlantic world. The American and French revolutions exported the language of liberty and citizenship; Haiti's enslaved population turned that language against slavery itself; and Spain's American colonies broke away to found new republics. Running underneath the political earthquakes was an even deeper one: the Industrial Revolution, which harnessed coal and steam to multiply human productive power beyond anything in history. By 1850 the modern world's twin engines — democratic nationalism and industrial capitalism — were both running.",
  },
  {
    id: "industrial-imperial",
    name: "Industry & Empire",
    period: "c. 1850–1914",
    startYear: 1850,
    endYear: 1914,
    color: "#7a6a55",
    description:
      "Industrial powers race to modernize, build nations, and carve up the globe into competing empires.",
    longDescription:
      "The second half of the 19th century was an age of acceleration. Railways, telegraphs, and steamships shrank the planet; nations were forged or torn apart (Germany and Italy unified, the United States survived a civil war over slavery); and industrializing powers in Europe, North America, and a rapidly modernizing Japan scrambled to seize colonies across Africa and Asia. Darwin upended humanity's sense of its own origins, and mass politics, mass production, and mass armies all took shape. Beneath the confident progress, the rivalries and alliance systems were tightening into the configuration that would explode in 1914.",
  },
  {
    id: "world-wars",
    name: "The World Wars",
    period: "1914–1945",
    startYear: 1914,
    endYear: 1945,
    color: "#5b5f73",
    description:
      "Two industrialized total wars, revolution, and economic collapse define the most violent era in history.",
    longDescription:
      "Between 1914 and 1945 the industrial and national energies of the previous century turned on themselves with catastrophic force. The First World War shattered four empires and a generation; its unresolved grievances, compounded by the Great Depression, fed the rise of fascism and a second, even deadlier conflict. The era encompasses the Russian Revolution, the Holocaust, history's only wartime use of nuclear weapons, and the deaths of tens of millions. It also remade the global order — ending European supremacy, elevating the United States and Soviet Union to superpower status, and birthing the institutions and ideals meant to prevent it all from happening again.",
  },
  {
    id: "cold-war",
    name: "The Cold War",
    period: "1945–1991",
    startYear: 1945,
    endYear: 1991,
    color: "#4f7a73",
    description:
      "Two superpowers, decolonization, and the nuclear shadow divide the postwar world for half a century.",
    longDescription:
      "After 1945 the world organized itself around the rivalry between two nuclear-armed superpowers and the ideologies they championed — American capitalism and Soviet communism. Rather than fight each other directly, they competed through proxy wars, espionage, propaganda, and a race to the Moon. Simultaneously, the great European empires dissolved as dozens of new nations across Asia and Africa won independence and tried to chart a course between the blocs. The era's defining anxiety was the bomb; its defining drama, the contest for the loyalty of the decolonizing world. It ended, suddenly and largely peacefully, with the collapse of communism in Europe and the dissolution of the Soviet Union itself.",
  },
  {
    id: "contemporary",
    name: "The Contemporary World",
    period: "1991–present",
    startYear: 1991,
    endYear: 2025,
    color: "#9a6a8c",
    description:
      "Globalization, the internet, terrorism, and pandemic define a hyper-connected and turbulent new century.",
    longDescription:
      "With the Cold War over, the 1990s opened on hopes of a single, globalized, liberal-democratic world knit together by trade and a brand-new technology: the World Wide Web. The reality proved far more turbulent. The era has been shaped by accelerating globalization and its backlash, the transformation of daily life by the internet and the smartphone, a defining confrontation with transnational terrorism, the largest financial crisis since the Depression, popular uprisings from the Arab world onward, and a global pandemic that briefly halted the entire planet. It is the still-unfinished age we are living through and trying to understand.",
  },
];

export const EVENTS: HistEvent[] = [
  // ─────────────── ANCIENT CIVILIZATIONS ───────────────
  {
    id: "egypt-unification",
    name: "The Unification of Egypt",
    era: "ancient-civilizations",
    year: -3100,
    yearDisplay: "c. 3100 BCE",
    region: "Africa / Nile",
    glyph: "👑",
    vignette:
      "A single ruler binds the long, narrow kingdoms of the upper river and the marshy delta into one realm, donning a double crown to symbolize the union. He founds a capital at the hinge between the two lands and inaugurates a line of god-kings that will endure, with interruptions, for three thousand years.",
    significance:
      "The merger of Upper and Lower Egypt (traditionally credited to Narmer/Menes) created the first large territorial state in history and the world's most durable civilization — its pharaonic culture outlasted every empire that later conquered it.",
  },
  {
    id: "great-pyramid",
    name: "The Building of the Great Pyramid of Giza",
    era: "ancient-civilizations",
    year: -2560,
    yearDisplay: "c. 2560 BCE",
    region: "Africa / Nile",
    glyph: "🔺",
    vignette:
      "Tens of thousands of laborers haul over two million limestone blocks to raise a perfectly oriented mountain of stone as a king's tomb. For nearly four thousand years it will remain the tallest structure built by human hands, and the only one of the ancient world's seven wonders still standing today.",
    significance:
      "Built for the pharaoh Khufu, the Great Pyramid is the supreme monument of Egypt's Old Kingdom — a feat of organization, mathematics, and state power that testifies to how much surplus and authority the early Nile state could command.",
  },
  {
    id: "code-hammurabi",
    name: "The Code of Hammurabi",
    era: "ancient-civilizations",
    year: -1754,
    yearDisplay: "c. 1754 BCE",
    region: "Mesopotamia",
    glyph: "⚖️",
    vignette:
      "A Babylonian king has nearly three hundred laws carved onto a black stone pillar, crowned with a carving of himself receiving authority from a god. The laws set fixed punishments and prices for everyone from nobles to slaves, immortalizing the principle of an eye for an eye.",
    significance:
      "One of the earliest and most complete written legal codes, Hammurabi's stele established the revolutionary idea that laws should be public, fixed, and applied by the state rather than left to private vengeance — a cornerstone of legal history.",
  },
  {
    id: "olmec",
    name: "The Rise of the Olmec Civilization",
    era: "ancient-civilizations",
    year: -1200,
    yearDisplay: "c. 1200 BCE",
    region: "Mesoamerica",
    glyph: "🗿",
    vignette:
      "In the humid lowlands by the Gulf of Mexico, a people carve colossal helmeted heads from basalt boulders weighing many tons, build the first pyramids and plazas of the Americas, and develop early writing and a ritual ballgame. Later civilizations across the region will inherit their gods and symbols.",
    significance:
      "The Olmec were the 'mother culture' of Mesoamerica, pioneering the urban, religious, and artistic patterns that the Maya and Aztec would later build upon — proof that complex civilization arose independently in the Americas.",
  },
  {
    id: "battle-kadesh",
    name: "The Battle of Kadesh",
    era: "ancient-civilizations",
    year: -1274,
    yearDisplay: "1274 BCE",
    region: "Near East",
    glyph: "🐎",
    vignette:
      "Thousands of chariots clash in Syria as two Bronze Age superpowers — an Egyptian pharaoh and a Hittite king — fight one of the largest chariot battles ever recorded. Both sides claim victory, but years later they sign a treaty whose text survives on both clay and temple walls.",
    significance:
      "Kadesh produced the earliest surviving peace treaty in history, a document so foundational to diplomacy that a copy hangs at the United Nations. It marks the high-water mark of Bronze Age great-power politics.",
  },
  {
    id: "bronze-age-collapse",
    name: "The Late Bronze Age Collapse",
    era: "ancient-civilizations",
    year: -1177,
    yearDisplay: "c. 1177 BCE",
    region: "Eastern Mediterranean",
    glyph: "🔥",
    vignette:
      "Within a single generation, a web of glittering, interconnected kingdoms across the eastern Mediterranean burns and falls silent. Mysterious seafaring raiders, earthquakes, drought, and famine combine to topple palaces, erase whole writing systems, and plunge the region into centuries of poverty and illiteracy.",
    significance:
      "This systems collapse ended the first age of international civilization, destroying the Hittite Empire and crippling Egypt. It shows how a tightly connected world can unravel — and out of its ruins emerged new peoples like the Phoenicians and Israelites.",
  },

  // ─────────────── CLASSICAL ANTIQUITY ───────────────
  {
    id: "founding-rome",
    name: "The Founding of Rome",
    era: "classical-antiquity",
    year: -753,
    yearDisplay: "traditionally 753 BCE",
    region: "Italy",
    glyph: "🐺",
    vignette:
      "According to legend, twin brothers raised by a she-wolf quarrel over where to build a city on seven hills beside a river in central Italy. One kills the other and gives the new settlement his name. It begins as a small kingdom but will one day rule the entire Mediterranean.",
    significance:
      "Whatever its mythic origins, the city founded here grew into a republic and then an empire whose law, language, engineering, and politics became the foundation of Western civilization.",
  },
  {
    id: "cyrus-persia",
    name: "Cyrus the Great Founds the Persian Empire",
    era: "classical-antiquity",
    year: -550,
    yearDisplay: "550 BCE",
    region: "Persia / Near East",
    glyph: "🦁",
    vignette:
      "A king from a small realm on the Iranian plateau conquers the Medes, then Lydia, then Babylon, assembling the largest empire the world has yet seen — stretching from the Aegean to the Indus. Famous for tolerance, he frees captive peoples and lets them keep their gods and customs.",
    significance:
      "The Achaemenid Empire was the first true multinational superpower, pioneering imperial administration, roads, and a policy of religious tolerance. Cyrus's release of the exiled Jews from Babylon earned him praise even in the Hebrew Bible.",
  },
  {
    id: "marathon",
    name: "The Battle of Marathon",
    era: "classical-antiquity",
    year: -490,
    yearDisplay: "490 BCE",
    region: "Greece",
    glyph: "🏃",
    vignette:
      "A vastly outnumbered force of citizen-soldiers from a single Greek city charges across a coastal plain and routs the invading army of a mighty eastern empire. Legend says a runner carried news of the victory back to his city before collapsing — a feat that lends its name to a modern race.",
    significance:
      "Athens's improbable victory over Persia preserved the independence of the Greek city-states at a pivotal moment, allowing the flowering of Athenian democracy, philosophy, and drama that followed — the 'Golden Age' of classical Greece.",
  },
  {
    id: "alexander",
    name: "The Conquests of Alexander the Great",
    era: "classical-antiquity",
    year: -334,
    yearDisplay: "334–323 BCE",
    region: "Greece to India",
    glyph: "🗡️",
    vignette:
      "A young Macedonian king, tutored as a boy by a famous philosopher, crosses into Asia and in barely a decade smashes the great Persian Empire, marches as far as India, and never loses a battle. He dies of fever at thirty-two, and his generals carve his realm into rival kingdoms.",
    significance:
      "Alexander spread Greek language and culture across the Near East and Asia, inaugurating the Hellenistic Age. His conquests fused Greek and Eastern civilizations and reshaped the cultural map from Egypt to Afghanistan for centuries.",
  },
  {
    id: "qin-unification",
    name: "Qin Shi Huang Unifies China",
    era: "classical-antiquity",
    year: -221,
    yearDisplay: "221 BCE",
    region: "China",
    glyph: "🐉",
    vignette:
      "After centuries of warring states, one ruthless king conquers all his rivals and declares himself the First Emperor. He standardizes writing, coinage, and axle widths, links border walls into one great barrier, and is buried with an army of thousands of life-sized terracotta soldiers.",
    significance:
      "The Qin unification created China as a single political entity for the first time and established the centralized imperial model — and the very concept of 'China' — that would persist, through many dynasties, for over two thousand years.",
  },
  {
    id: "caesar-assassination",
    name: "The Assassination of Julius Caesar",
    era: "classical-antiquity",
    year: -44,
    yearDisplay: "15 March 44 BCE",
    region: "Rome",
    glyph: "🗡️",
    vignette:
      "Having made himself dictator for life, a victorious Roman general is surrounded by a group of senators on the floor of the senate and stabbed twenty-three times. They believe they are saving the republic; instead, they doom it, triggering the civil wars that will end it.",
    significance:
      "Caesar's murder failed to restore the Republic — it cleared the path for his heir Augustus to become Rome's first emperor, transforming the Roman Republic into an empire and ending five centuries of republican government.",
  },
  {
    id: "vesuvius",
    name: "The Eruption of Vesuvius and Destruction of Pompeii",
    era: "classical-antiquity",
    year: 79,
    yearDisplay: "79 CE",
    region: "Roman Italy",
    glyph: "🌋",
    vignette:
      "A mountain overlooking the Bay of Naples explodes without warning, burying two prosperous Roman towns under meters of ash and rock in a single day. The ash seals the cities — and their inhabitants — exactly as they were, preserving a complete snapshot of daily Roman life.",
    significance:
      "The catastrophe, recorded by an eyewitness, entombed Pompeii and Herculaneum so completely that their rediscovery centuries later gave the modern world its most vivid window into everyday life in the Roman Empire.",
  },
  {
    id: "fall-western-rome",
    name: "The Fall of the Western Roman Empire",
    era: "classical-antiquity",
    year: 476,
    yearDisplay: "476 CE",
    region: "Western Europe",
    glyph: "🏛️",
    vignette:
      "A Germanic commander deposes the last teenage emperor ruling from Italy and declines to name a replacement, sending the imperial regalia east instead. After centuries of decline, civil war, and barbarian migration, the western half of a thousand-year empire quietly ceases to exist.",
    significance:
      "The deposition of Romulus Augustulus is the conventional marker for the end of antiquity and the start of the Middle Ages in Europe, fragmenting the West into the patchwork of kingdoms from which modern Europe would emerge.",
  },

  // ─────────────── THE MIDDLE AGES ───────────────
  {
    id: "hijra",
    name: "The Hijra (Muhammad's Migration to Medina)",
    era: "middle-ages",
    year: 622,
    yearDisplay: "622 CE",
    region: "Arabia",
    glyph: "🕌",
    vignette:
      "Facing persecution in his home city, a prophet and his followers migrate to a northern oasis town, where he becomes the leader of a new community bound by faith rather than tribe. The year of this journey is chosen as year one of a new calendar still used by over a billion people.",
    significance:
      "The Hijra marks the founding of the first Muslim community and the beginning of the Islamic calendar. Within a century, the religion born here would spread across an empire reaching from Spain to Central Asia.",
  },
  {
    id: "charlemagne",
    name: "The Coronation of Charlemagne",
    era: "middle-ages",
    year: 800,
    yearDisplay: "25 December 800",
    region: "Western Europe",
    glyph: "👑",
    vignette:
      "On Christmas Day, a pope places a crown on the head of a Frankish king who has reunited much of Western Europe under his rule, proclaiming him emperor of a revived Roman authority. The act binds the new Western empire tightly to the Church.",
    significance:
      "Charlemagne's coronation created the political-religious framework of medieval Europe and what became the Holy Roman Empire — symbolically resurrecting the Western Roman Empire and tying European monarchy to papal blessing.",
  },
  {
    id: "hastings",
    name: "The Norman Conquest (Battle of Hastings)",
    era: "middle-ages",
    year: 1066,
    yearDisplay: "14 October 1066",
    region: "England",
    glyph: "🏹",
    vignette:
      "A duke from across the Channel lands an army to claim a contested throne and meets the reigning king on a hill near the south coast. The king is killed — by an arrow, legend says — and a foreign aristocracy and language are imposed on the conquered kingdom, an event later embroidered onto a famous tapestry.",
    significance:
      "William the Conqueror's victory permanently transformed England's language, law, aristocracy, and ties to continental Europe, fusing Anglo-Saxon and Norman-French culture into what would become English civilization.",
  },
  {
    id: "first-crusade",
    name: "The First Crusade Captures Jerusalem",
    era: "middle-ages",
    year: 1099,
    yearDisplay: "1099",
    region: "Levant",
    glyph: "✝️",
    vignette:
      "Answering a pope's call to reclaim the holy city, a ragtag army of European knights and pilgrims marches thousands of miles east, endures siege and starvation, and storms the walls of the sacred city in a notoriously bloody assault, founding short-lived Christian states in the region.",
    significance:
      "The First Crusade opened nearly two centuries of holy war between Christendom and Islam, reshaping trade, technology, and the relationship between religion and warfare in both Europe and the Middle East.",
  },
  {
    id: "magna-carta",
    name: "The Signing of Magna Carta",
    era: "middle-ages",
    year: 1215,
    yearDisplay: "15 June 1215",
    region: "England",
    glyph: "📜",
    vignette:
      "Rebellious barons corner an unpopular, defeated king in a riverside meadow and force him to seal a charter limiting his powers — guaranteeing that even the monarch is bound by law and that free men cannot be imprisoned without lawful judgment.",
    significance:
      "Though it began as a feudal peace deal, Magna Carta became the foundational symbol of the rule of law and constitutional government, directly influencing English liberties and later the American constitutional tradition.",
  },
  {
    id: "genghis-khan",
    name: "Genghis Khan Founds the Mongol Empire",
    era: "middle-ages",
    year: 1206,
    yearDisplay: "1206",
    region: "Central Asia",
    glyph: "🏇",
    vignette:
      "A council of nomadic chieftains on the steppe proclaims a unifier of the warring tribes as their universal ruler. From horseback, his disciplined armies will go on to conquer the largest contiguous land empire in history, stretching from the Pacific to the gates of Europe.",
    significance:
      "The Mongol Empire reconnected East and West, securing the Silk Road, spreading technologies and ideas (and the Black Death) across Eurasia, and reshaping China, Persia, and Russia for centuries.",
  },
  {
    id: "mansa-musa",
    name: "Mansa Musa's Pilgrimage to Mecca",
    era: "middle-ages",
    year: 1324,
    yearDisplay: "1324",
    region: "West Africa",
    glyph: "🐫",
    vignette:
      "The ruler of a vast, gold-rich West African empire crosses the Sahara on pilgrimage with a caravan of thousands, distributing so much gold along the way — especially in Cairo — that he disrupts its value for years. His fame reaches Europe, where mapmakers place him, enthroned and holding gold, on their charts.",
    significance:
      "Mansa Musa's legendary pilgrimage put the Mali Empire and its center of learning, Timbuktu, on the world map, showcasing the wealth and sophistication of medieval West Africa to the wider world.",
  },
  {
    id: "black-death",
    name: "The Black Death Sweeps Europe",
    era: "middle-ages",
    year: 1347,
    yearDisplay: "1347–1351",
    region: "Eurasia",
    glyph: "🐀",
    vignette:
      "Arriving on trading ships from the east, a plague spreads with terrifying speed through a continent's crowded towns, killing perhaps a third to half of its people in just a few years. Bodies pile faster than they can be buried, and survivors grope for explanations in sin, scapegoats, or the stars.",
    significance:
      "The deadliest pandemic in recorded history shattered medieval society — collapsing populations, raising the value of labor, weakening feudalism and the Church's authority, and helping clear the ground for the Renaissance.",
  },

  // ─────────────── RENAISSANCE & EXPLORATION ───────────────
  {
    id: "fall-constantinople",
    name: "The Fall of Constantinople",
    era: "renaissance-exploration",
    year: 1453,
    yearDisplay: "29 May 1453",
    region: "Eastern Mediterranean",
    glyph: "🏰",
    vignette:
      "After a seven-week siege, a young sultan's army — using enormous gunpowder cannons to batter the ancient triple walls — storms the last capital of a thousand-year Christian empire. The final emperor dies fighting, and the great cathedral at the city's heart becomes a mosque.",
    significance:
      "The Ottoman conquest extinguished the Byzantine Empire, the last remnant of Rome, and is often used to mark the end of the Middle Ages. Scholars fleeing west helped spark the Renaissance; the blocked land routes east spurred Europe's search for sea routes.",
  },
  {
    id: "gutenberg",
    name: "Gutenberg's Printing Press",
    era: "renaissance-exploration",
    year: 1455,
    yearDisplay: "c. 1455",
    region: "Germany",
    glyph: "📖",
    vignette:
      "In a Rhineland workshop, a goldsmith perfects a system of reusable metal type and an oil-based ink, printing a famous Bible mechanically rather than by hand. For the first time, books can be produced quickly and cheaply enough to spread to ordinary people.",
    significance:
      "Movable-type printing triggered an information revolution — making literacy, the spread of new ideas, the Reformation, and the Scientific Revolution possible. It is often called the most consequential invention of the second millennium.",
  },
  {
    id: "columbus",
    name: "Columbus Reaches the Americas",
    era: "renaissance-exploration",
    year: 1492,
    yearDisplay: "12 October 1492",
    region: "Atlantic / Caribbean",
    glyph: "⛵",
    vignette:
      "Sailing west across the open ocean in search of a sea route to Asia, a Genoese captain under Spanish flags makes landfall instead on a Caribbean island, convinced he has reached the Indies. He has, in fact, opened permanent contact between two halves of the world that had been separated for millennia.",
    significance:
      "The voyage initiated the Columbian Exchange and centuries of European colonization, conquest, and the transatlantic slave trade — reshaping the diet, demography, and destiny of every continent and inaugurating the modern global era.",
  },
  {
    id: "luther",
    name: "Luther's 95 Theses and the Reformation",
    era: "renaissance-exploration",
    year: 1517,
    yearDisplay: "31 October 1517",
    region: "Germany",
    glyph: "✝️",
    vignette:
      "A German monk, outraged that the Church is selling forgiveness of sins to fund a grand building project, publishes a list of ninety-five objections for debate. Thanks to the printing press, his protest spreads across Europe within weeks and ignites a religious revolution he never fully intended.",
    significance:
      "The Reformation permanently split Western Christianity, launched Protestantism, fueled more than a century of religious war, and accelerated the rise of literacy, individualism, and the modern nation-state.",
  },
  {
    id: "tenochtitlan",
    name: "The Fall of Tenochtitlan",
    era: "renaissance-exploration",
    year: 1521,
    yearDisplay: "1521",
    region: "Mesoamerica",
    glyph: "🦅",
    vignette:
      "A few hundred European adventurers, allied with tens of thousands of resentful local subjects and aided by devastating disease, besiege and destroy a magnificent island capital built on a lake — one of the largest cities in the world. Its emperor is captured and its empire dismantled.",
    significance:
      "Hernán Cortés's conquest of the Aztec Empire opened the Americas to Spanish colonization, demonstrated the catastrophic role of Old World disease in the conquest, and marked the violent birth of colonial Latin America.",
  },
  {
    id: "magellan",
    name: "The First Circumnavigation of the Globe",
    era: "renaissance-exploration",
    year: 1522,
    yearDisplay: "1519–1522",
    region: "Global / Oceans",
    glyph: "🌍",
    vignette:
      "An expedition of five ships sets out west to reach the spice islands and just keeps going. Its captain is killed in the Pacific, but three years later a single battered vessel with eighteen survivors limps home, having sailed all the way around the world for the first time.",
    significance:
      "The Magellan–Elcano voyage proved beyond doubt that the world was round and globally navigable, revealed its true vast scale, and demonstrated that all the oceans were connected — a milestone in the age of global exploration.",
  },
  {
    id: "spanish-armada",
    name: "The Defeat of the Spanish Armada",
    era: "renaissance-exploration",
    year: 1588,
    yearDisplay: "1588",
    region: "Western Europe",
    glyph: "⚓",
    vignette:
      "A vast invasion fleet sent by Europe's most powerful Catholic king to depose a Protestant island queen is harried by nimbler ships and fireships in the Channel, then scattered and wrecked by ferocious storms on the long retreat around the British Isles.",
    significance:
      "The failure of the invasion checked Spanish dominance, boosted English naval confidence and Protestant morale, and marked an early step toward England's rise as a maritime and, eventually, imperial power.",
  },

  // ─────────────── THE EARLY MODERN AGE ───────────────
  {
    id: "mayflower",
    name: "The Mayflower and Plymouth Colony",
    era: "early-modern",
    year: 1620,
    yearDisplay: "1620",
    region: "North America",
    glyph: "⛵",
    vignette:
      "A group of religious dissenters and other settlers cross a stormy Atlantic in a single small ship, blown off course from their intended destination. Before landing, the men sign a compact agreeing to govern themselves by majority rule — and endure a brutal first winter that kills half their number.",
    significance:
      "The Pilgrims' settlement and their self-governing compact became founding myths of the United States, symbolizing both religious liberty and the New England tradition of self-government.",
  },
  {
    id: "galileo-trial",
    name: "Galileo Before the Inquisition",
    era: "early-modern",
    year: 1633,
    yearDisplay: "1633",
    region: "Italy",
    glyph: "🔭",
    vignette:
      "An aging Italian astronomer who used a new telescope to argue that the Earth circles the Sun is summoned before a Church tribunal, threatened, and forced to recant his view publicly. He spends his final years under house arrest, though he is said to have muttered that the Earth moves all the same.",
    significance:
      "The trial became the iconic clash between scientific evidence and religious authority, a defining episode of the Scientific Revolution and a lasting symbol of the struggle for intellectual freedom.",
  },
  {
    id: "qing-beijing",
    name: "The Qing Conquest of Beijing",
    era: "early-modern",
    year: 1644,
    yearDisplay: "1644",
    region: "China",
    glyph: "🐉",
    vignette:
      "As a peasant rebellion topples the reigning Chinese dynasty and its last emperor hangs himself on a hill behind the palace, a frontier people from the northeast are invited through the Great Wall by a desperate general — and seize the capital and the throne for themselves.",
    significance:
      "The Manchu founding of the Qing dynasty began China's last imperial era, which would expand the empire to its greatest extent and rule for nearly three centuries until 1912.",
  },
  {
    id: "westphalia",
    name: "The Peace of Westphalia",
    era: "early-modern",
    year: 1648,
    yearDisplay: "1648",
    region: "Central Europe",
    glyph: "🕊️",
    vignette:
      "After thirty years of religious war that devastated the heart of the continent and killed millions, exhausted diplomats from dozens of powers sign a sprawling settlement recognizing that each ruler may determine the religion of his own realm — and that states are sovereign within their borders.",
    significance:
      "The Peace of Westphalia ended the Thirty Years' War and is traditionally credited with establishing the modern international system of sovereign nation-states, the principle that still organizes global politics today.",
  },
  {
    id: "charles-i-execution",
    name: "The Execution of Charles I",
    era: "early-modern",
    year: 1649,
    yearDisplay: "30 January 1649",
    region: "England",
    glyph: "👑",
    vignette:
      "After losing a civil war to his own Parliament, a king who insisted he ruled by divine right is tried for treason against his people and beheaded on a scaffold outside his own banqueting hall — the first reigning monarch in Europe to be publicly executed by his subjects.",
    significance:
      "The regicide and the brief republic that followed shattered the doctrine of the divine right of kings and established that even a monarch was accountable to law — a pivotal moment in the long rise of constitutional government.",
  },
  {
    id: "newton-principia",
    name: "Newton Publishes the Principia",
    era: "early-modern",
    year: 1687,
    yearDisplay: "1687",
    region: "England",
    glyph: "🍎",
    vignette:
      "An English mathematician publishes a dense Latin masterwork laying out three laws of motion and a single law of universal gravitation that governs both a falling apple and the orbit of the Moon. With mathematics, he shows the entire cosmos obeys the same precise, predictable rules.",
    significance:
      "Newton's Principia completed the Scientific Revolution, providing the framework of classical physics that dominated science for over two centuries and cementing the Enlightenment faith that nature is governed by discoverable laws.",
  },
  {
    id: "glorious-revolution",
    name: "The Glorious Revolution",
    era: "early-modern",
    year: 1688,
    yearDisplay: "1688",
    region: "England",
    glyph: "📜",
    vignette:
      "Fearing a Catholic dynasty, English political leaders invite a Dutch prince and his wife to take the throne. The reigning king flees abroad almost without a fight, and the new monarchs accept a bill of rights sharply limiting royal power in favor of Parliament.",
    significance:
      "This nearly bloodless transfer of power established parliamentary supremacy and constitutional monarchy in Britain, inspiring Enlightenment political theory and the later American and French revolutions.",
  },

  // ─────────────── THE AGE OF REVOLUTIONS ───────────────
  {
    id: "watt-steam",
    name: "Watt's Steam Engine and the Industrial Revolution",
    era: "age-of-revolutions",
    year: 1769,
    yearDisplay: "1769",
    region: "Britain",
    glyph: "⚙️",
    vignette:
      "A Scottish engineer patents a dramatically more efficient version of the steam engine, with a separate condenser that wastes far less fuel. Soon his engines are pumping mines, driving factory machinery, and freeing industry from rivers and muscle — powering a new mechanical age.",
    significance:
      "Watt's improved steam engine became the workhorse of the Industrial Revolution, transforming manufacturing, transport, and society more profoundly than any change since the invention of agriculture.",
  },
  {
    id: "us-independence",
    name: "The American Declaration of Independence",
    era: "age-of-revolutions",
    year: 1776,
    yearDisplay: "4 July 1776",
    region: "North America",
    glyph: "🦅",
    vignette:
      "Representatives of thirteen rebellious colonies adopt a document announcing their separation from a distant king and asserting that all men are created equal and entitled to life, liberty, and the pursuit of happiness. A long war for independence is already underway.",
    significance:
      "The Declaration founded the United States and gave the modern world its most influential statement of natural rights and popular sovereignty, inspiring democratic and anti-colonial movements for centuries afterward.",
  },
  {
    id: "bastille",
    name: "The Storming of the Bastille",
    era: "age-of-revolutions",
    year: 1789,
    yearDisplay: "14 July 1789",
    region: "France",
    glyph: "🏰",
    vignette:
      "A Parisian crowd, hunting for gunpowder and enraged at royal authority and bread prices, storms a medieval fortress-prison on the city's east side. It holds only a handful of prisoners, but its fall becomes the thunderclap of a revolution — and a date still celebrated as a nation's birthday.",
    significance:
      "The fall of the Bastille ignited the French Revolution, which abolished the monarchy, proclaimed the Rights of Man, and unleashed ideas of liberty, equality, and nationalism that reshaped Europe and the world.",
  },
  {
    id: "haiti",
    name: "Haitian Independence",
    era: "age-of-revolutions",
    year: 1804,
    yearDisplay: "1 January 1804",
    region: "Caribbean",
    glyph: "⛓️",
    vignette:
      "After more than a decade of revolt, the enslaved people of a wealthy French sugar colony defeat their masters and the armies sent to re-enslave them — including Napoleon's — and declare an independent nation, the first in the world born of a successful slave revolution.",
    significance:
      "The Haitian Revolution created the first Black-led republic and the first nation to permanently abolish slavery through revolt, terrifying slaveholding powers and inspiring abolitionists and the enslaved across the Americas.",
  },
  {
    id: "napoleon-emperor",
    name: "Napoleon Crowned Emperor",
    era: "age-of-revolutions",
    year: 1804,
    yearDisplay: "2 December 1804",
    region: "France",
    glyph: "👑",
    vignette:
      "A brilliant general who rose to power amid revolutionary chaos crowns himself emperor in a grand cathedral ceremony, famously taking the crown from the pope's hands to place it on his own head — declaring himself heir to both the Revolution and the Caesars.",
    significance:
      "Napoleon's empire spread revolutionary legal and administrative reforms (the Napoleonic Code) across Europe even as his wars convulsed the continent, leaving a contradictory legacy of modernization and conquest.",
  },
  {
    id: "waterloo",
    name: "The Battle of Waterloo",
    era: "age-of-revolutions",
    year: 1815,
    yearDisplay: "18 June 1815",
    region: "Belgium",
    glyph: "⚔️",
    vignette:
      "Returned from exile for one last gamble, a French emperor meets a coalition of British and Prussian armies on a muddy field south of Brussels. By nightfall his army is broken, and his name becomes a byword for final, irreversible defeat.",
    significance:
      "Waterloo ended Napoleon's career and the era of the French Revolutionary and Napoleonic Wars, ushering in a century of relative great-power peace in Europe maintained by the conservative Congress of Vienna order.",
  },
  {
    id: "latin-american-independence",
    name: "Latin American Wars of Independence",
    era: "age-of-revolutions",
    year: 1824,
    yearDisplay: "culminating 1824",
    region: "South America",
    glyph: "🇻🇪",
    vignette:
      "Inspired by revolutions abroad and exploiting the chaos of a European war, a generation of creole liberators leads armies across the Andes to free Spain's South American colonies. A decisive highland battle finally shatters royalist power on the continent.",
    significance:
      "The wars led by Simón Bolívar, José de San Martín, and others broke Spain's American empire and created the independent nations of Latin America — though the new republics struggled with instability and deep inequality.",
  },

  // ─────────────── INDUSTRY & EMPIRE ───────────────
  {
    id: "taiping",
    name: "The Taiping Rebellion",
    era: "industrial-imperial",
    year: 1850,
    yearDisplay: "1850–1864",
    region: "China",
    glyph: "🔥",
    vignette:
      "A failed examination candidate, convinced he is the younger brother of Jesus, raises a vast religious army that seizes much of southern China and establishes a rival 'Heavenly Kingdom.' The civil war to suppress it drags on for fourteen years and kills tens of millions.",
    significance:
      "One of the deadliest conflicts in human history, the Taiping Rebellion devastated China, fatally weakened the Qing dynasty, and stands as a stark example of the upheavals shaking 19th-century Asia.",
  },
  {
    id: "darwin",
    name: "Darwin Publishes On the Origin of Species",
    era: "industrial-imperial",
    year: 1859,
    yearDisplay: "1859",
    region: "Britain",
    glyph: "🐢",
    vignette:
      "An English naturalist, after decades of hesitation and observation from a famous voyage, finally publishes his theory that all living things descend with modification from common ancestors, shaped by a struggle for survival. The book sells out on its first day and provokes a storm.",
    significance:
      "The theory of evolution by natural selection unified the life sciences and transformed humanity's understanding of its own origins, becoming one of the most influential — and contested — ideas in modern history.",
  },
  {
    id: "us-civil-war",
    name: "The American Civil War",
    era: "industrial-imperial",
    year: 1861,
    yearDisplay: "1861–1865",
    region: "North America",
    glyph: "🇺🇸",
    vignette:
      "When eleven southern states secede over the future of slavery, the resulting four-year war becomes the bloodiest in the nation's history, fought with industrial weapons and railroads. It ends with the rebellion crushed, the union preserved, and millions of enslaved people freed.",
    significance:
      "The Civil War abolished slavery in the United States and settled whether the nation would remain united, but the unfinished work of equality and Reconstruction would shape American society for generations.",
  },
  {
    id: "meiji",
    name: "The Meiji Restoration",
    era: "industrial-imperial",
    year: 1868,
    yearDisplay: "1868",
    region: "Japan",
    glyph: "🌸",
    vignette:
      "Shaken by the arrival of foreign warships and the threat of colonization, reformers overthrow the centuries-old military government, restore the young emperor as the symbol of the nation, and launch a breakneck campaign to industrialize and modernize the country from the top down.",
    significance:
      "The Meiji Restoration transformed Japan from an isolated feudal society into a modern industrial and military power within a generation — the first non-Western nation to do so, soon a colonial power in its own right.",
  },
  {
    id: "german-unification",
    name: "The Unification of Germany",
    era: "industrial-imperial",
    year: 1871,
    yearDisplay: "1871",
    region: "Central Europe",
    glyph: "🦅",
    vignette:
      "After a series of wars engineered by a shrewd 'Iron' chancellor, a patchwork of German states is welded into a single empire, its new emperor proclaimed in a hall of mirrors in a defeated rival's palace. A powerful new nation now sits at the center of Europe.",
    significance:
      "German unification under Bismarck created a dominant industrial and military power that upended Europe's balance of power, helping to set the stage for the alliance rivalries that led to the First World War.",
  },
  {
    id: "scramble-africa",
    name: "The Berlin Conference and Scramble for Africa",
    era: "industrial-imperial",
    year: 1884,
    yearDisplay: "1884–1885",
    region: "Africa / Europe",
    glyph: "🗺️",
    vignette:
      "European diplomats gather around a map of a continent few of them have seen and draw borders across it, agreeing on rules for claiming territory — without a single African ruler present. Within decades almost the entire continent is carved into colonies.",
    significance:
      "The conference formalized the rapid colonial partition of Africa, imposing arbitrary borders and exploitative empires whose consequences — economic, political, and ethnic — still shape the continent today.",
  },
  {
    id: "wright-flight",
    name: "The Wright Brothers' First Flight",
    era: "industrial-imperial",
    year: 1903,
    yearDisplay: "17 December 1903",
    region: "North America",
    glyph: "✈️",
    vignette:
      "On a windy stretch of North Carolina dunes, two bicycle-maker brothers keep a fragile powered machine of wood, wire, and cloth aloft for twelve seconds — the first sustained, controlled flight of a heavier-than-air craft carrying a person.",
    significance:
      "Powered flight shrank the globe and transformed travel, commerce, and warfare within a single lifetime, launching the aviation age that would soon make the whole world neighbors — and the skies a new battlefield.",
  },

  // ─────────────── THE WORLD WARS ───────────────
  {
    id: "ww1-begins",
    name: "The Assassination at Sarajevo and Outbreak of WWI",
    era: "world-wars",
    year: 1914,
    yearDisplay: "1914",
    region: "Europe",
    glyph: "💥",
    vignette:
      "A teenage nationalist shoots an archduke and his wife on a city street in the Balkans. Within six weeks, a tangle of alliances and ultimatums drags the great powers of Europe into a war they expect to be over by Christmas — and which instead grinds on for four years in the trenches.",
    significance:
      "The First World War killed some 17 million people, toppled four empires, redrew the map of Europe and the Middle East, and so destabilized the postwar world that it planted the seeds of an even greater conflict.",
  },
  {
    id: "russian-revolution",
    name: "The Russian Revolution",
    era: "world-wars",
    year: 1917,
    yearDisplay: "1917",
    region: "Russia",
    glyph: "☭",
    vignette:
      "Amid catastrophic wartime losses and starvation, a centuries-old monarchy collapses, and later that year a disciplined revolutionary party seizes power in the capital, promising peace, land, and bread. They will build the world's first communist state.",
    significance:
      "The Bolshevik Revolution created the Soviet Union, introduced communism as a world-shaping force, and set up the ideological confrontation between communism and capitalism that would dominate the 20th century.",
  },
  {
    id: "wall-street-crash",
    name: "The Wall Street Crash and the Great Depression",
    era: "world-wars",
    year: 1929,
    yearDisplay: "October 1929",
    region: "Global",
    glyph: "📉",
    vignette:
      "After a decade of speculative boom, the New York stock market collapses over a few catastrophic days, wiping out fortunes and savings. Banks fail, factories close, and unemployment soars worldwide, ushering in the worst economic slump of the industrial age.",
    significance:
      "The Great Depression caused mass hardship across the globe, discredited unregulated capitalism, expanded the role of governments in economic life, and fueled the political extremism — especially in Germany — that led to the Second World War.",
  },
  {
    id: "hitler-chancellor",
    name: "Hitler Becomes Chancellor of Germany",
    era: "world-wars",
    year: 1933,
    yearDisplay: "30 January 1933",
    region: "Germany",
    glyph: "🦅",
    vignette:
      "Leveraging economic despair and the appeal of his ultranationalist party, the leader of a movement that blames the nation's humiliation on enemies within is appointed head of government — and within months dismantles democracy and establishes a one-party dictatorship.",
    significance:
      "The Nazi seizure of power led directly to the Second World War and the Holocaust, demonstrating with horrifying clarity how a democracy could be destroyed from within and turned toward genocide and conquest.",
  },
  {
    id: "ww2-begins",
    name: "The Invasion of Poland and Outbreak of WWII",
    era: "world-wars",
    year: 1939,
    yearDisplay: "1 September 1939",
    region: "Europe",
    glyph: "💥",
    vignette:
      "Having secretly agreed with the Soviet Union to divide Eastern Europe, German forces launch a lightning armored assault across their eastern neighbor's border. Two days later, bound by treaty, Britain and France declare war, and the most destructive conflict in history begins.",
    significance:
      "The Second World War would kill an estimated 70–85 million people, encompass the Holocaust and the only wartime use of atomic weapons, and end with the United States and Soviet Union as rival superpowers atop a transformed world order.",
  },
  {
    id: "pearl-harbor",
    name: "The Attack on Pearl Harbor",
    era: "world-wars",
    year: 1941,
    yearDisplay: "7 December 1941",
    region: "Pacific",
    glyph: "🛩️",
    vignette:
      "In a surprise dawn raid, carrier-launched aircraft bomb a Pacific naval base, crippling much of a battleship fleet at anchor. The attack is meant to buy time for conquest; instead it brings a sleeping industrial giant, full of fury, into the war.",
    significance:
      "The Japanese attack drew the United States into the Second World War, transforming it into a truly global conflict and ensuring the Allies the industrial might that would prove decisive.",
  },
  {
    id: "d-day",
    name: "The D-Day Normandy Landings",
    era: "world-wars",
    year: 1944,
    yearDisplay: "6 June 1944",
    region: "Western Europe",
    glyph: "⚓",
    vignette:
      "In the largest seaborne invasion ever attempted, over 150,000 Allied troops cross a stormy channel at dawn and storm five heavily defended beaches, gaining a foothold on the occupied coast after ferocious fighting and heavy losses.",
    significance:
      "The Normandy landings opened the long-awaited Western Front against Nazi Germany, beginning the liberation of Western Europe and hastening the end of the war in Europe within a year.",
  },
  {
    id: "hiroshima",
    name: "The Atomic Bombings and the End of WWII",
    era: "world-wars",
    year: 1945,
    yearDisplay: "August 1945",
    region: "Japan / Pacific",
    glyph: "☢️",
    vignette:
      "To force a final surrender, a single aircraft drops a single new weapon on a Japanese city, killing tens of thousands in an instant; days later a second city meets the same fate. The enemy surrenders, ending six years of global war and opening the nuclear age.",
    significance:
      "The bombings of Hiroshima and Nagasaki ended the Second World War and inaugurated the atomic era, in which the threat of nuclear annihilation would shadow all of international politics for the rest of the century.",
  },

  // ─────────────── THE COLD WAR ───────────────
  {
    id: "indian-independence",
    name: "Indian Independence and Partition",
    era: "cold-war",
    year: 1947,
    yearDisplay: "1947",
    region: "South Asia",
    glyph: "🇮🇳",
    vignette:
      "After decades of nonviolent struggle led by a figure in homespun cloth, the largest colony of the world's greatest empire wins its freedom at midnight. But independence comes with a hasty religious partition that triggers vast migrations and horrific communal violence.",
    significance:
      "The independence of India and Pakistan was the pivotal event of 20th-century decolonization, ending British rule over a fifth of humanity and inspiring liberation movements across Asia and Africa.",
  },
  {
    id: "prc-founded",
    name: "The Founding of the People's Republic of China",
    era: "cold-war",
    year: 1949,
    yearDisplay: "1 October 1949",
    region: "China",
    glyph: "🇨🇳",
    vignette:
      "After winning a long civil war against the nationalist government, which flees to an offshore island, a communist leader stands atop a great gate in the capital and proclaims that the Chinese people have stood up, founding a new revolutionary state.",
    significance:
      "Mao Zedong's victory brought the world's most populous nation into the communist camp, dramatically expanding the Cold War, and set China on a turbulent path that would eventually make it a global superpower.",
  },
  {
    id: "year-of-africa",
    name: "The Year of Africa",
    era: "cold-war",
    year: 1960,
    yearDisplay: "1960",
    region: "Africa",
    glyph: "🌍",
    vignette:
      "In a single remarkable year, seventeen African nations — most of them former French and British colonies — throw off imperial rule and raise their own flags at the United Nations, accelerating a continent-wide wave of independence.",
    significance:
      "1960 marked the high tide of African decolonization, transforming the map of the continent and the membership of the world's nations, and making the newly independent states a key arena of Cold War competition.",
  },
  {
    id: "cuban-missile-crisis",
    name: "The Cuban Missile Crisis",
    era: "cold-war",
    year: 1962,
    yearDisplay: "October 1962",
    region: "Caribbean",
    glyph: "🚀",
    vignette:
      "Spy planes reveal that one superpower is secretly installing nuclear missiles on an island ninety miles from its rival's coast. For thirteen tense days the world holds its breath at the brink of nuclear war, until a secret deal defuses the standoff.",
    significance:
      "The closest the world has come to nuclear war, the crisis chastened both superpowers, led to direct communication links and arms-control talks, and became the defining symbol of the dangers of the nuclear age.",
  },
  {
    id: "apollo-11",
    name: "The Apollo 11 Moon Landing",
    era: "cold-war",
    year: 1969,
    yearDisplay: "20 July 1969",
    region: "Space",
    glyph: "🚀",
    vignette:
      "Winning a superpower race to the heavens, a spacecraft carries three travelers to another world, and two of them descend to walk upon its dusty surface as hundreds of millions watch on live television, hearing words about one small step for a man.",
    significance:
      "The Moon landing was the triumphant climax of the Space Race, a stunning demonstration of technological capability and the most-watched event in history to that point — humanity's first steps on another world.",
  },
  {
    id: "iranian-revolution",
    name: "The Iranian Revolution",
    era: "cold-war",
    year: 1979,
    yearDisplay: "1979",
    region: "Middle East",
    glyph: "☪️",
    vignette:
      "Mass protests force a Western-backed monarch to flee his oil-rich nation, and an exiled cleric returns in triumph to establish an Islamic republic governed by religious law — overturning the assumption that modernization meant secularization.",
    significance:
      "The revolution created the modern world's first Islamic theocracy, reshaped Middle Eastern geopolitics, energized political Islam globally, and produced a lasting confrontation between Iran and the West.",
  },
  {
    id: "berlin-wall",
    name: "The Fall of the Berlin Wall",
    era: "cold-war",
    year: 1989,
    yearDisplay: "9 November 1989",
    region: "Europe",
    glyph: "🧱",
    vignette:
      "After weeks of mass protest and a confused government announcement, jubilant crowds swarm the heavily guarded barrier that has divided a city — and an ideological world — for nearly three decades, climbing atop it and hacking at it with hammers as the guards stand aside.",
    significance:
      "The fall of the Wall became the global symbol of the collapse of communism in Eastern Europe and the end of the Cold War's division of the continent, leading swiftly to German reunification.",
  },
  {
    id: "ussr-dissolution",
    name: "The Dissolution of the Soviet Union",
    era: "cold-war",
    year: 1991,
    yearDisplay: "December 1991",
    region: "Eurasia",
    glyph: "🚩",
    vignette:
      "After a failed hardliner coup and a wave of republics declaring independence, the red flag is lowered over the Kremlin for the last time and the world's first communist superpower formally ceases to exist, splintering into fifteen separate nations.",
    significance:
      "The collapse of the USSR ended the Cold War and the bipolar world order, left the United States as the sole superpower, and unleashed wrenching political and economic transformations across Eurasia.",
  },

  // ─────────────── THE CONTEMPORARY WORLD ───────────────
  {
    id: "maastricht",
    name: "The Maastricht Treaty and the European Union",
    era: "contemporary",
    year: 1993,
    yearDisplay: "1993",
    region: "Europe",
    glyph: "🇪🇺",
    vignette:
      "A treaty signed the year before takes effect, binding a dozen European nations into a closer political and monetary union. It creates a shared citizenship and lays the groundwork for a common currency to replace the franc, the mark, and the lira — and brings a new union formally into being.",
    significance:
      "The treaty formally established the European Union and the path to the euro, deepening the integration of a continent that had torn itself apart in two world wars into the world's largest single market.",
  },
  {
    id: "end-apartheid",
    name: "The End of Apartheid",
    era: "contemporary",
    year: 1994,
    yearDisplay: "1994",
    region: "Southern Africa",
    glyph: "🗳️",
    vignette:
      "After decades of brutal racial segregation and a long freedom struggle, a nation holds its first elections open to all races. Voters of every background wait in long, patient lines, and a man who spent twenty-seven years in prison is elected its first democratically chosen leader.",
    significance:
      "The peaceful dismantling of apartheid and the election of Nelson Mandela ended one of the 20th century's most notorious systems of racial oppression and became a global emblem of reconciliation over revenge.",
  },
  {
    id: "sept-11",
    name: "The September 11 Attacks",
    era: "contemporary",
    year: 2001,
    yearDisplay: "11 September 2001",
    region: "North America",
    glyph: "🏢",
    vignette:
      "On a clear morning, hijackers fly passenger jets into two iconic towers and a military headquarters, killing nearly three thousand people as the world watches live. The towers collapse, and a superpower is plunged into a new kind of war against a stateless enemy.",
    significance:
      "The deadliest terrorist attack in history triggered the global 'War on Terror,' the invasions of Afghanistan and Iraq, and a lasting transformation of security, surveillance, and geopolitics in the 21st century.",
  },
  {
    id: "iphone",
    name: "The Smartphone Revolution",
    era: "contemporary",
    year: 2007,
    yearDisplay: "2007",
    region: "Global",
    glyph: "📱",
    vignette:
      "A technology company unveils a sleek glass slab with no keyboard that combines a phone, a music player, and the internet in one pocket-sized touchscreen device. Within a decade, billions of people worldwide will carry one everywhere, reshaping how humanity communicates.",
    significance:
      "The launch of the iPhone inaugurated the smartphone era, putting a connected computer in nearly every pocket and transforming communication, commerce, media, politics, and daily life on a global scale.",
  },
  {
    id: "financial-crisis",
    name: "The Global Financial Crisis",
    era: "contemporary",
    year: 2008,
    yearDisplay: "2008",
    region: "Global",
    glyph: "📉",
    vignette:
      "A bubble in American housing and the complex financial bets built on it bursts, toppling a venerable investment bank and freezing credit worldwide. Governments scramble to bail out banks as economies tip into the deepest global recession since the 1930s.",
    significance:
      "The crisis erased trillions in wealth, caused mass unemployment and austerity, reshaped financial regulation, and fueled a wave of populist political movements across the developed world in the years that followed.",
  },
  {
    id: "arab-spring",
    name: "The Arab Spring",
    era: "contemporary",
    year: 2011,
    yearDisplay: "2011",
    region: "Middle East / North Africa",
    glyph: "✊",
    vignette:
      "After a desperate street vendor sets himself on fire, protests erupt and spread across the region with the help of social media, toppling long-entrenched dictators in several countries as crowds fill the squares demanding dignity and democracy.",
    significance:
      "The uprisings briefly raised hopes for democratization across the Arab world, but mostly gave way to renewed authoritarianism and devastating civil wars, notably in Syria, reshaping the region for a generation.",
  },
  {
    id: "covid",
    name: "The COVID-19 Pandemic",
    era: "contemporary",
    year: 2020,
    yearDisplay: "2020",
    region: "Global",
    glyph: "🦠",
    vignette:
      "A novel respiratory virus spreads from a single outbreak to every corner of the globe within months. Borders close, cities fall silent under lockdown, billions stay home, and the world races to develop vaccines at unprecedented speed as millions die.",
    significance:
      "The first true global pandemic of the modern interconnected era killed millions, upended economies and education, accelerated remote work and digital life, and tested the resilience of societies and governments worldwide.",
  },
];

// ─────────────── Helpers (mirror Galerie's artists.ts API) ───────────────

export function getEraById(id: string): Era | undefined {
  return ERAS.find((e) => e.id === id);
}

export function getEventsByEra(eraId: string): HistEvent[] {
  return EVENTS.filter((e) => e.era === eraId).sort((a, b) => a.year - b.year);
}

export function getEventById(id: string): HistEvent | undefined {
  return EVENTS.find((e) => e.id === id);
}

// Full span used by the timeline component.
export const TIMELINE_MIN = -3100;
export const TIMELINE_MAX = 2025;

// Format a signed year as a human label ("44 BCE", "1789").
export function formatYear(year: number): string {
  return year < 0 ? `${Math.abs(year)} BCE` : `${year} CE`;
}
