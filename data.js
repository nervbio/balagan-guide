// Данные гида по режиму «Балаган безумия» (Midway of Madness), Dota 2, патч 7.42a.
// Источники фактов: midwaymadness.org, esports.ru, duelo.gg, dotacounterpick.com (статистика на 07.12.2026).
// Описания пересказаны своими словами. Чтобы обновить гид — правь этот файл.

window.GUIDE = {
  updated: "10.12.2026",
  statsSource: "dotacounterpick.com · 6,7 млн забегов",

  tiers: [
    { id: "S", title: "Имба — бери первым", color: "#e0526f" },
    { id: "A", title: "Сильные", color: "#e0a04a" },
    { id: "B", title: "Нормальные", color: "#8b7be0" },
    { id: "C", title: "Слабее среднего", color: "#7c8aa5" },
    { id: "D", title: "Лучше не брать", color: "#5d6577" },
    { id: "N", title: "Новые — статистики пока нет", color: "#4fb3a6" },
  ],

  // rating — отклонение винрейта от среднего героя (п.п.), по dotacounterpick
  heroes: [
    {
      id: "largo", name: "Largo", img: "largo", cost: 100, tier: "S", rating: 9.5,
      role: "Хилер-бард: лечит и держит команду",
      antiques: ["Force Boots", "Spell Prism", "Wand of the Brine"],
      exchange: ["Заклинания", "Ресурсы", "Выживание"],
      picks: { main: "Circlet of the Omniscience", flex: "Voodoo Staff" },
      tips: [
        "Сразу бери Stomping Metronome — ульта с 1 уровня, и каждый удар в такт бьёт Frogstomp по врагу.",
        "Держись рядом с саппортом и фронтом: твоя сила — в лечении всей пачки.",
        "Перед Кольяччи докупи всё в лавке и оставь золото на жизнь.",
      ],
      souvenirs: [
        { name: "Bottomless Gullet", skill: "Catchy Lick", text: "Если Catchy Lick добивает цель, навсегда даёт силу и щит от силы на 10 сек (от капитанов — больше)." },
        { name: "Frogling Flippers", skill: "Frogstomp", text: "Frogstomp наносит доп. урон за каждые 2 силы." },
        { name: "Stomping Metronome", skill: "Amphibian Rhapsody", text: "Ульта доступна с 1 уровня и +1 макс. уровень; попадание в такт кидает ослабленный Frogstomp в ближайшего врага." },
        { name: "Swan Song Score", skill: "Croak of Genius", text: "Враги, умершие под Croak of Genius, взрываются частью оставшегося урона." },
      ],
    },
    {
      id: "legion", name: "Legion Commander", img: "legion_commander", cost: 0, tier: "S", rating: 6.9,
      role: "Танк и урон по боссам — лучший бесплатный",
      antiques: ["Minotaur Horn", "Paladin Sword", "Giant's Ring"],
      exchange: ["Атака", "Выживание", "Мощь"],
      picks: { main: "Circlet of the Omniscience", flex: "Admiral's Cutlass" },
      tips: [
        "Commander's Warhorn — три бессмертных солдата на всю арену, огромная помощь против толп.",
        "Duel на капитанов и боссов: каждая победа копит урон.",
        "Лучший выбор, если шестерёнок ещё нет.",
      ],
      souvenirs: [
        { name: "Bronze Legion Emblem", skill: "Overwhelming Odds", text: "Пока рядом враги, раз в 3 сек мини-Overwhelming Odds бьёт случайного врага." },
        { name: "Commander's Warhorn", skill: "Gladiators, Unite!", text: "Ульта с 1 уровня (+1 макс. уровень) и призывает 3 неуязвимых солдат на арену." },
        { name: "Pyrebrand", skill: "Press the Attack", text: "Цель бафа жжёт врагов в радиусе 600 магическим уроном от своего реген-хп." },
        { name: "Stonehall Gauntlet", skill: "Moment of Courage", text: "25% шанс сработать без сброса счётчика." },
      ],
    },
    {
      id: "veno", name: "Venomancer", img: "venomancer", cost: 100, tier: "S", rating: 3.4,
      role: "Держит волны вардами",
      antiques: ["Spell Prism", "Timeless Relic", "Force Boots"],
      exchange: ["Заклинания", "Ресурсы", "Выживание"],
      picks: { main: "Ultimyr Hellchains", flex: "King's Pincer" },
      tips: [
        "Nesting Urn: ставь варды кучно (до 200 ед.) — они сливаются в одного большого.",
        "Miasma Fang превращает каждое убийство под Gale в взрыв яда — отлично для толп.",
      ],
      souvenirs: [
        { name: "Miasma Fang", skill: "Venomous Gale", text: "Раз в 5 сек смерть врага под Gale выпускает Poison Nova: урон и −15% маг. сопротивления." },
        { name: "Nesting Urn", skill: "Plague Ward", text: "Варды рядом сливаются в один большой: 85% суммарного хп и урона, длительность обновляется." },
        { name: "Serpent Locket", skill: "Snakekiss", text: "Атаки союзников по цели сразу наносят 40% оставшегося яда; снимает следующий дебафф." },
        { name: "Spiteblood Gland", skill: "Noxious Plague", text: "Ульта с 1 уровня; при потере 30% хп за 2 сек заражает атакующего, урон от заражённых −20%." },
      ],
    },
    {
      id: "sniper", name: "Sniper", img: "sniper", cost: 100, tier: "A", rating: 1.6,
      role: "Убийца капитанов и боссов",
      antiques: ["Ballista", "Elven Tunic", "Telescope"],
      exchange: ["Атака", "Мощь", "Выживание"],
      picks: { main: "Gatling Core", flex: "Frostburn Skull" },
      tips: [
        "Training Scope: каждый убитый капитан навсегда даёт ловкость и урон Assassinate.",
        "На Ballista копи заранее — один свиток стоит 1 800 золота.",
      ],
      souvenirs: [
        { name: "Drum Magazine", skill: "Take Aim", text: "Под Take Aim каждая атака даёт +50 скорости атаки до конца действия." },
        { name: "Flak Bombs", skill: "Shrapnel", text: "Враги, умершие в Shrapnel, взрываются: стан 1 сек и 50% полученного урона вокруг." },
        { name: "Sawed-off Barrel", skill: "Headshot", text: "Headshot можно кастовать: гарантированный хедшот по всем в конусе 600 (КД 10 сек)." },
        { name: "Training Scope", skill: "Assassinate", text: "Ульта с 1 уровня, бьёт конусом за целью; за капитана +3 ловкости и +50 урона навсегда." },
      ],
    },
    {
      id: "timber", name: "Timbersaw", img: "shredder", cost: 0, tier: "A", rating: 1.6,
      role: "Лучший фронт среди бесплатных",
      antiques: ["Minotaur Horn", "Giant's Ring", "Spell Prism"],
      exchange: ["Выживание", "Заклинания", "Мощь"],
      picks: { main: "Trample Claws", flex: "Frostburn Skull" },
      tips: [
        "Barbed Plate: каждые 10 стаков брони — летающая чакра с чистым уроном.",
        "Lifeline Chain спасает союзников: цепляйся к ним и давай щит.",
      ],
      souvenirs: [
        { name: "Barbed Plate", skill: "Reactive Armor", text: "Каждые 10 стаков — вращающаяся чакра с чистым уроном." },
        { name: "Lifeline Chain", skill: "Timber Chain", text: "Можно цепляться к союзникам: общий щит на 10 сек и полный стак брони союзнику." },
        { name: "Warped Saw", skill: "Chakram", text: "Ульта с 1 уровня (+1 макс.) и вторая изогнутая чакра." },
        { name: "Whirlwind Rig", skill: "Timber Chain", text: "Цепь запускает Whirling Death (40%) при зацепе и по прилёте." },
      ],
    },
    {
      id: "mirana", name: "Mirana", img: "mirana", cost: 100, tier: "A", rating: 1.5,
      role: "Урон по площади звёздами",
      antiques: ["Timeless Relic", "Spell Prism", "Ballista"],
      exchange: ["Заклинания", "Атака", "Мощь"],
      picks: { main: "Side Gunner", flex: "Keen Beacon" },
      tips: [
        "Starcaller's Sight делает Starstorm прицельным ливнем метеоров — главный источник урона.",
        "Sacred Arrow оставляй на добивание капитанов: с Moonlit Fletching она растёт.",
      ],
      souvenirs: [
        { name: "Moonlit Fletching", skill: "Sacred Arrow", text: "Каждый капитан или босс, убитый стрелой, навсегда даёт +3% урона стрелы." },
        { name: "Moonstrider Saddle", skill: "Leap", text: "В прыжке неуязвима к урону и дебаффам; при приземлении союзники получают бонусы Leap и 20% маг. резиста." },
        { name: "Starcaller's Sight", skill: "Starstorm", text: "Starstorm становится канальным по точке: метеор каждые 0,25 сек до 4 сек." },
        { name: "Sunburst Quiver", skill: "Solar Flare", text: "Ульта с 1 уровня; после каста атаки союзников получают часть маг. урона колчана." },
      ],
    },
    {
      id: "muerta", name: "Muerta", img: "muerta", cost: 100, tier: "A", rating: 0.4,
      role: "Урон с дистанции",
      antiques: ["Ballista", "Treads of Ermacor", "Slippers of the Abyss"],
      exchange: ["Атака", "Заклинания", "Мощь"],
      picks: { main: "Gatling Core", flex: "King's Pincer" },
      tips: [
        "Стреляй Dead Shot сквозь пачку, а не по одиночкам.",
        "Veilwalker's Shroud: ульта продлевается за убийства — играй агрессивно.",
      ],
      souvenirs: [
        { name: "Deadeye Flintlocks", skill: "Gunslinger", text: "Оба выстрела рикошетят как Dead Shot (25% урона)." },
        { name: "Restless Round", skill: "Dead Shot", text: "Попадание Dead Shot поднимает духа: до 4 сек кружит на месте удара и 1 раз бьёт уроном и сайленсом The Calling. По капитану — 2 духа. Нужна The Calling." },
        { name: "Revenant Charm", skill: "The Calling", text: "Кольцо превращается в неуязвимых духов-охотников: урон, сайленс, замедление." },
        { name: "Veilwalker's Shroud", skill: "Pierce the Veil", text: "Ульта с 1 уровня: +20% скорости, полёт; убийства продлевают действие." },
      ],
    },
    {
      id: "gyro", name: "Gyrocopter", img: "gyrocopter", cost: 0, tier: "B", rating: -0.1,
      role: "Чистит толпы",
      antiques: ["Treads of Ermacor", "Elven Tunic", "Ballista"],
      exchange: ["Атака", "Мощь", "Выживание"],
      picks: { main: "Nightsilver Glaive", flex: "Gatling Core" },
      tips: [
        "Wingman's Badge: каждый удар Call Down зовёт ведомого с ракетами.",
        "Rocket Rig можно отдать союзнику или поставить турелью на землю.",
      ],
      souvenirs: [
        { name: "Aviator's Radio", skill: "Homing Missile", text: "Попадание ракеты вызывает ослабленный Call Down по цели." },
        { name: "Napalm Array", skill: "Flak Cannon", text: "Первая атака Flak Cannon оставляет огненные следы на 4 сек." },
        { name: "Rocket Rig", skill: "Rocket Barrage", text: "+1 сек; можно повесить на союзника или поставить неуязвимую турель." },
        { name: "Wingman's Badge", skill: "Call Down", text: "Ульта с 1 уровня; каждый удар призывает ведомого с Rocket Barrage." },
      ],
    },
    {
      id: "marci", name: "Marci", img: "marci", cost: 100, tier: "B", rating: -0.1,
      role: "Боец ближнего боя, бережёт союзников",
      antiques: ["Paladin Sword", "Minotaur Horn", "Penta-Edged Sword"],
      exchange: ["Атака", "Выживание", "Мощь"],
      picks: { main: "Flightless Tachi", flex: "Admiral's Cutlass" },
      tips: [
        "Royal Escort Sash превращает Bodyguard в ауру на всех союзников рядом.",
        "Tempest Wraps: Unleash с 1 уровня и сокращает КД остальных скиллов.",
      ],
      souvenirs: [
        { name: "Porter's Gauntlets", skill: "Dispose", text: "Хватает врагов рядом с целью и может швырнуть их далеко с доп. уроном." },
        { name: "Royal Escort Sash", skill: "Bodyguard", text: "Bodyguard не нужна цель: аура на союзников в 400 ед., общий щит 175% от базового; союзники пополняют его уроном по капитанам." },
        { name: "Springstep Boots", skill: "Rebound", text: "После приземления — половинное комбо Fury; во время Unleash продлевает его на 3 сек." },
        { name: "Tempest Wraps", skill: "Unleash", text: "Ульта с 1 уровня; комбо даёт рывок скорости, импульсы режут КД на 2 сек." },
      ],
    },
    {
      id: "hoodwink", name: "Hoodwink", img: "hoodwink", cost: 0, tier: "B", rating: -0.3,
      role: "Урон и мобильность",
      antiques: ["Force Boots", "Prince's Knife", "Ballista"],
      exchange: ["Атака", "Заклинания", "Мощь"],
      picks: { main: "Keen Beacon", flex: "Frostburn Skull" },
      tips: [
        "Conifer Caltrops: Scurry сажает деревья, и каждое стреляет жёлудем.",
        "Squirrel Scope обнуляет КД Sharpshooter за убийство капитана.",
      ],
      souvenirs: [
        { name: "Bandit's Net", skill: "Bushwhack", text: "Сеть выращивает дерево-мину на 9 сек." },
        { name: "Conifer Caltrops", skill: "Scurry", text: "Пока активен Scurry — дерево сразу и каждые 400 ед. пути; дерево стреляет Acorn Shot во врага в 500 ед. (25% отскоков)." },
        { name: "Seed Repeater", skill: "Acorn Shot", text: "24% шанс атакой выпустить Acorn Shot." },
        { name: "Squirrel Scope", skill: "Sharpshooter", text: "Ульта с 1 уровня (+1 макс. уровень); убийство капитана сбрасывает КД и навсегда даёт +1% усиления заклинаний (до 5% за этап)." },
      ],
    },
    {
      id: "darkseer", name: "Dark Seer", img: "dark_seer", cost: 0, tier: "B", rating: -0.4,
      role: "Контроль и баффы",
      antiques: ["Minotaur Horn", "Force Boots", "Spell Prism"],
      exchange: ["Заклинания", "Выживание", "Ресурсы"],
      picks: { main: "Frostburn Skull", flex: "Skeletal Grimoire" },
      tips: [
        "Vacuum + Quantum Knuckles: стягивай толпу и бей с клива.",
        "Ion Shell с Kaleidoscope можно бросить на землю — замедляет врагов.",
      ],
      souvenirs: [
        { name: "Damathryx' Belt", skill: "Surge", text: "Ускоренные лечатся на 1 хп за каждые 10 ед. пути." },
        { name: "Ishkafel's Kaleidoscope", skill: "Ion Shell", text: "Можно кастовать на землю; враги в оболочках замедлены на 20%." },
        { name: "Pocket Mirror", skill: "Wall of Replica", text: "Ульта с 1 уровня; каждый каст создаёт иллюзию-стену на 12 сек." },
        { name: "Quantum Knuckles", skill: "Vacuum", text: "+3 интеллекта за каждого стянутого на 12 сек, атаки бьют по площади." },
      ],
    },
    {
      id: "troll", name: "Troll Warlord", img: "troll_warlord", cost: 100, tier: "B", rating: -0.6,
      role: "Урон с руки",
      antiques: ["Slippers of the Abyss", "Penta-Edged Sword", "Paladin Sword"],
      exchange: ["Атака", "Выживание", "Мощь"],
      picks: { main: "Flightless Tachi", flex: "Gatling Core" },
      tips: [
        "Стой на жирной цели, чтобы копить Fervor.",
        "Hypnotic Salts: Battle Trance продлевается за каждое убийство.",
      ],
      souvenirs: [
        { name: "Berserker's Kit", skill: "Whirling Axes", text: "Топоры всегда накладывают эффекты стойки (Maim / Ensnare) на 50%." },
        { name: "Hypnotic Salts", skill: "Battle Trance", text: "Ульта с 1 уровня; убийства продлевают её (капитаны и боссы — на 2 сек)." },
        { name: "Rage Band", skill: "Fervor", text: "При смене цели сохраняет половину стаков; смерть цели выпускает атаки по случайным врагам." },
        { name: "Trick Hatchets", skill: "Whirling Axes", text: "После смены стойки первая атака бросает топоры (КД 3 сек)." },
      ],
    },
    {
      id: "axe", name: "Axe", img: "axe", cost: 100, tier: "B", rating: -0.7,
      role: "Танк против толп",
      antiques: ["Minotaur Horn", "Havoc Hammer", "Giant's Ring"],
      exchange: ["Выживание", "Атака", "Мощь"],
      picks: { main: "Fishing Pole", flex: "Admiral's Cutlass" },
      tips: [
        "Raging Rotor: Counter Helix можно жать вручную — 5 раз за 2 сек дают летающее безумие.",
        "Bloody Banner: таунт тянется, пока в него попадают новые враги.",
      ],
      souvenirs: [
        { name: "Bloody Stew", skill: "Battle Hunger", text: "Лечение и вампиризм также лечат союзников в 600 ед. (50%)." },
        { name: "Executioner's Whetstone", skill: "Culling Blade", text: "Каждый убитый крип копит 20 чистого урона для удара по капитану или боссу." },
        { name: "Raging Rotor", skill: "Counter Helix", text: "Counter Helix можно активировать за 60 маны; 5 раз за 2 сек — Axe взлетает и 3 сек крутит Helix каждые 0,25 сек." },
        { name: "Bloody Banner", skill: "Berserker's Call", text: "Длится 7 сек, продлевается за новых врагов и даёт броню." },
      ],
    },
    {
      id: "kunkka", name: "Kunkka", img: "kunkka", cost: 0, tier: "C", rating: -1.3,
      role: "Фронтлайн с площадью",
      antiques: ["Havoc Hammer", "Paladin Sword", "Penta-Edged Sword"],
      exchange: ["Атака", "Заклинания", "Выживание"],
      picks: { main: "Rigwarl's Backplate", flex: "Staff of the Scion" },
      tips: [
        "Captain's Wheel: корабль при крушении вызывает серию Torrent.",
        "Sea Legs — Torrent каждые 300 ед. пути, просто бегай по толпе.",
      ],
      souvenirs: [
        { name: "Captain's Wheel", skill: "Ghostship", text: "Ульта с 1 уровня; при крушении 3 сек вызывает Torrent." },
        { name: "Claddish Cutlass", skill: "Tidebringer", text: "2 заряда; каждый задетый враг даёт скорость и урон." },
        { name: "Sea Legs", skill: "X Marks the Spot", text: "Каждые 300 ед. пути — Torrent под ногами." },
        { name: "Tiny Boat", skill: "Torrent", text: "Каст отправляет маленький Ghostship в точку Torrent." },
      ],
    },
    {
      id: "lina", name: "Lina", img: "lina", cost: 0, tier: "C", rating: -3.0,
      role: "Бёрст по боссам",
      antiques: ["Timeless Relic", "Spell Prism", "Devil's Will"],
      exchange: ["Заклинания", "Мощь", "Ресурсы"],
      picks: { main: "Keen Beacon", flex: "Grand Magus Staff" },
      tips: [
        "Splintered Bolt: Laguna с 1 уровня и бьёт ещё двоих жирных врагов.",
        "Devil's Will копи на поздний забег — 8 500 золота, но огромный урон.",
      ],
      souvenirs: [
        { name: "Brightest Core", skill: "Light Strike Array", text: "При срабатывании выпускает 5 огненных шаров в ближайших врагов." },
        { name: "Dragon Wings", skill: "Dragon Slave", text: "+100 дальности; альт-каст — неуязвимый полёт верхом на драконе." },
        { name: "Smoldering Soul", skill: "Slow Burn", text: "Атаки накладывают Slow Burn, сила растёт от стаков Fiery Soul." },
        { name: "Splintered Bolt", skill: "Laguna Blade", text: "+200 урона, ульта с 1 уровня и ещё 2 луча по жирным врагам." },
      ],
    },
    {
      id: "snapfire", name: "Snapfire", img: "snapfire", cost: 100, tier: "C", rating: -4.5,
      role: "Поддержка с хилом и площадью",
      antiques: ["Force Boots", "Spell Prism", "Telescope"],
      exchange: ["Заклинания", "Атака", "Мощь"],
      picks: { main: "Side Gunner", flex: "Keen Beacon" },
      tips: [
        "Autocannon: под ультой Scatterblast стреляет сам каждую секунду.",
        "Sugarsnaps делает печеньку лечилкой для союзника.",
      ],
      souvenirs: [
        { name: "Autocannon", skill: "Mortimer Kisses", text: "Ульта с 1 уровня; пока активна, Scatterblast бьёт ближайшего врага раз в 1 сек." },
        { name: "Dragon Shells", skill: "Scatterblast", text: "2 заряда; откидывает на 300 и поджигает магмой." },
        { name: "Spread Shooter", skill: "Lil' Shredder", text: "Атаки бьют ещё 2 врагов." },
        { name: "Sugarsnaps", skill: "Firesnap Cookie", text: "Печенька лечит цель на свой урон и даёт +40% скорости на 2 сек." },
      ],
    },
    {
      id: "techies", name: "Techies", img: "techies", cost: 100, tier: "D", rating: -4.6,
      role: "Минёр, медленно раскачивается",
      antiques: ["Force Boots", "Timeless Relic", "Spell Prism"],
      exchange: ["Заклинания", "Ресурсы", "Выживание"],
      picks: { main: "Keen Beacon", flex: "Grand Magus Staff" },
      tips: [
        "Минируй вход, пока в комнате тихо.",
        "Medic Spring: Blast Off! может везти союзников и лечить их.",
      ],
      souvenirs: [
        { name: "Bombastic Ordnance", skill: "Proximity Mines", text: "Ульта с 1 уровня; наступив на мину, Techies взлетает вперёд и раскидывает врагов." },
        { name: "Cluster Charge", skill: "Sticky Bomb", text: "При взрыве выпускает ещё 2 бомбы (по 50% урона)." },
        { name: "Medic Spring", skill: "Blast Off!", text: "Берёт союзников на борт; при приземлении лечит на 50% урона." },
        { name: "Spare Coil", skill: "Reactive Tazer", text: "Можно поставить катушку Теслы: бьёт ближайшего врага раз в сек." },
      ],
    },
    {
      id: "voidspirit", name: "Void Spirit", img: "void_spirit", cost: 100, tier: "D", rating: -4.7,
      role: "Мобильный маг, сложный в забеге",
      antiques: ["Trident", "Spell Prism", "Prince's Knife"],
      exchange: ["Заклинания", "Выживание", "Мощь"],
      picks: { main: "Nishai Totem", flex: "Admiral's Cutlass" },
      tips: [
        "Целься Astral Step так, чтобы приземлиться рядом с пачкой.",
        "Rift Aid Kit позволяет спасать союзников порталом.",
      ],
      souvenirs: [
        { name: "Aether Echoes", skill: "Aether Remnant", text: "Каждый телепорт оставляет остатки в начале и в конце (70% силы)." },
        { name: "Dimensional Blade", skill: "Astral Step", text: "Ульта с 1 уровня; следующая атака режет 700 ед. вперёд." },
        { name: "Reverberating Gloves", skill: "Resonant Pulse", text: "Пока есть щит — скорость атаки, равная 50% щита." },
        { name: "Rift Aid Kit", skill: "Dissimilate", text: "Берёт союзников, открывает порталы к дальним, лечит на выходе." },
      ],
    },
    {
      id: "kez", name: "Kez", img: "kez", cost: 100, tier: "D", rating: -6.6,
      role: "Ассасин, требует опыта",
      antiques: ["Paladin Sword", "Slippers of the Abyss", "Penta-Edged Sword"],
      exchange: ["Атака", "Выживание", "Мощь"],
      picks: { main: "Jaw of the Vile", flex: "Slyrak's Heart" },
      tips: [
        "Оставляй цель для Grappling Claw — это твой выход из драки.",
        "Kraw's Old Faithful: 100% вампиризм — включай после полученного урона.",
      ],
      souvenirs: [
        { name: "Adept's Talon", skill: "Shodo Sai", text: "Парирует любой тип урона; метки дают 50% вампиризма." },
        { name: "Kraw's Old Faithful", skill: "Grappling Claw", text: "Атаки со 100% вампиризмом и послеобразы, бьющие через 1 сек." },
        { name: "Resonant Uchigatana", skill: "Echo Slash", text: "Шире; каждый удар повторяется эхом с исходной позиции." },
        { name: "Shadowhawk's Charm", skill: "Raven's Veil", text: "Ульта с 1 уровня (+1 макс. уровень), баф ульты переходит и на союзников; метка режет КД самого долгого скилла и его пары на 3 сек и даёт 3 сек невидимости." },
      ],
    },
    {
      id: "cm", name: "Crystal Maiden", img: "crystal_maiden", cost: 0, tier: "D", rating: -7.0,
      role: "Мана и лечение для команды",
      antiques: ["Force Boots", "Telescope", "Spell Prism"],
      exchange: ["Заклинания", "Ресурсы", "Выживание"],
      picks: { main: "Frogling Bell", flex: "Keen Beacon" },
      tips: [
        "Frosty Locket: Crystal Nova на всю карту и даёт щит союзникам.",
        "Держи 500–800 золота на жизнь перед Кольяччи.",
      ],
      souvenirs: [
        { name: "Arctic Coat", skill: "Freezing Field", text: "Ульта с 1 уровня, ставится в точку на 800 ед. и ей можно управлять." },
        { name: "Chilling Cane", skill: "Arcane Aura", text: "Переключатель после Arcane Aura: заклинания стоят на 20% больше маны, но бьют на 20% сильнее." },
        { name: "Frosty Locket", skill: "Crystal Nova", text: "Глобальная дальность; союзники в зоне получают щит." },
        { name: "Miniature Igloo", skill: "Frostbite", text: "+1 сек, можно кидать на союзника для лечения; атакующие его замерзают." },
      ],
    },
    // ---------- Глава 2 (9 декабря): статистики ещё нет, тир «Новые» ----------
    {
      id: "invoker", name: "Invoker", img: "invoker", cost: 100, tier: "N", rating: 0, ch: 2,
      role: "Маг: метеоры, солнечные удары, огненные атаки",
      antiques: ["Timeless Relic", "Spell Prism", "Apex"],
      exchange: ["Заклинания", "Ресурсы", "Выживание"],
      picks: { main: "Grand Magus Staff", flex: "Skeletal Grimoire" },
      tips: [
        "Единственный герой с 5 личными сувенирами — Tarak's Triune Orb (3 метеора вместо одного) берите без раздумий.",
        "Gaster's Focusing Lens превращает Alacrity в огненные атаки насквозь — путь через атаку.",
        "Статистики пока нет: глава вышла 9 декабря.",
      ],
      souvenirs: [
        { name: "Tarak's Triune Orb", skill: "Chaos Meteor", text: "Chaos Meteor призывает ещё 2 метеора вместе с первым." },
        { name: "Sol Apex Mirror", skill: "Sun Strike", text: "2 заряда, радиус 200, падает через 0,5 сек; второй удар бьёт у Invoker. Всех в зонах меняет местами, враги получают 75% урона Chaos Meteor и горят 3 сек." },
        { name: "Gaster's Focusing Lens", skill: "Alacrity", text: "Alacrity на 3 сек дольше, атаки — огненные шары: летят 700 ед., бьют каждого врага на 100% урона атаки и поджигают на 20% урона Sun Strike в сек (3 сек)." },
        { name: "Sadron's Fourfold Splinter", skill: "Cold Snap", text: "Из цели вылетают сосульки: 100% урона заморозки и 50% урона и замедления Ice Wall. Если цель умерла — Cold Snap перескакивает на врага в 500 ед." },
        { name: "Buluphont's Aureal Halo", skill: "Deafening Blast", text: "Бьёт во все стороны; вместо обезоруживания — замешательство на 150% длительности: враги становятся дальниками (+100 скорости атаки, +25% урона) и бьют ближайшего союзника или себя." },
      ],
    },
    {
      id: "arc", name: "Arc Warden", img: "arc_warden", cost: 100, tier: "N", rating: 0, ch: 2,
      role: "Стрелок с двойником",
      antiques: ["Ballista", "Spell Prism", "Apex"],
      exchange: ["Атака", "Заклинания", "Ресурсы"],
      picks: { main: "Gatling Core", flex: "Nightsilver Glaive" },
      tips: [
        "Attunement Core: двойник с 1 уровня, без штрафов и живёт на 3 сек дольше — удваивает всё, включая сувениры.",
        "Double Bubble даёт 2 поля, и бонусы складываются — сильный путь через атаку.",
        "Статистики пока нет: глава вышла 9 декабря.",
      ],
      souvenirs: [
        { name: "Attunement Core", skill: "Tempest Double", text: "Ульта с 1 уровня (+1 макс. уровень); двойник без штрафов и живёт на 3 сек дольше." },
        { name: "Blastfire Wraith", skill: "Spark Wraith", text: "Spark Wraith становится пассивкой: каждые 3 атаки летит в ближайшего к цели врага на 100% урона." },
        { name: "Double Bubble", skill: "Magnetic Field", text: "2 заряда; бонус скорости атаки складывается, каждое поле даёт ещё +40 урона и +40 дальности атаки (ближникам — 25% дальности)." },
        { name: "Flux Capacitor", skill: "Flux", text: "Flux бьёт в 1,5 раза сильнее по всем врагам в зоне отброса; радиус отброса +75." },
      ],
    },
    {
      id: "dazzle", name: "Dazzle", img: "dazzle", cost: 100, tier: "N", rating: 0, ch: 2,
      role: "Лекарь: щиты и спасение от смерти",
      antiques: ["Wand of the Brine", "Arcanist's Armor", "Spell Prism"],
      exchange: ["Заклинания", "Выживание", "Ресурсы"],
      picks: { main: "Circlet of the Omniscience", flex: "Phoenix Ash" },
      tips: [
        "Dezun Charm: Shadow Wave вешает союзникам физический барьер — чем больше стаков Weave, тем толще.",
        "Hexbloom Orchid раскидывает Poison Touch по толпе — неплохой урон для саппорта.",
        "Статистики пока нет: глава вышла 9 декабря.",
      ],
      souvenirs: [
        { name: "Dezun Charm", skill: "Shadow Wave", text: "Лечение Shadow Wave даёт союзнику физический барьер: 10 × его стаки Weave, на 6 сек." },
        { name: "Gravedigger's Cloak", skill: "Shallow Grave", text: "Под Shallow Grave каждое убийство лечит на 1% макс. хп." },
        { name: "Hexbloom Orchid", skill: "Poison Touch", text: "Атаки по цели с Poison Touch: шанс 25% нанести +100 физ. урона, обновить Weave и раскидать Poison Touch на всех врагов в 450 ед." },
        { name: "Nothl Sigil", skill: "Nothl Projection", text: "Ульта с 1 уровня (+1 макс. уровень); душа получает +50 скорости атаки, её атаки лечат тело на 20% урона." },
      ],
    },
    {
      id: "sb", name: "Spirit Breaker", img: "spirit_breaker", cost: 100, tier: "N", rating: 0, ch: 2,
      role: "Рывки и баши по всей арене",
      antiques: ["Havoc Hammer", "Giant's Ring", "Paladin Sword"],
      exchange: ["Атака", "Выживание", "Мощь"],
      picks: { main: "Trample Claws", flex: "Admiral's Cutlass" },
      tips: [
        "Heavy Dice: каждый баш может повториться, цепочка бесконечна — главный сувенир героя.",
        "Frenzied Whistle сам перезапускает Charge на дальних врагов — следите за маной.",
        "Статистики пока нет: глава вышла 9 декабря.",
      ],
      souvenirs: [
        { name: "Heavy Dice", skill: "Greater Bash", text: "После баша шанс повторить его по той же цели — 60% шанса баша. Цепочка бесконечна." },
        { name: "Frenzied Whistle", skill: "Charge of Darkness", text: "После удара Charge сама летит в случайного врага в 2000+ ед. (или самого дальнего), пока хватает маны: до 2 доп. рывков, каждый +25 скорости." },
        { name: "Imperator's Regalia", skill: "Bulldoze", text: "Каждые 600 ед. под Bulldoze остаётся клон (до 30 сек); враг в 150 ед. от него вызывает баш 50% силы по всем в 400 ед." },
        { name: "Planeshifting Gauntlets", skill: "Nether Strike", text: "Ульта с 1 уровня (+1 макс. уровень); после неё 6 сек эфирности и +40 скорости атаки, атаковать можно." },
      ],
    },
    {
      id: "ursa", name: "Ursa", img: "ursa", cost: 100, tier: "N", rating: 0, ch: 2,
      role: "Ближний бой: рвёт капитанов",
      antiques: ["Slippers of the Abyss", "Penta-Edged Sword", "Elven Tunic"],
      exchange: ["Атака", "Выживание", "Мощь"],
      picks: { main: "Jaw of the Vile", flex: "Admiral's Cutlass" },
      tips: [
        "Rampage Paws: пока Enrage активен, Earthshock бьёт каждую секунду бесплатно.",
        "Dirty Claws делает Earthshock источником стаков Fury Swipes и вампиризма.",
        "Статистики пока нет: глава вышла 9 декабря.",
      ],
      souvenirs: [
        { name: "Rampage Paws", skill: "Enrage", text: "Ульта с 1 уровня (+1 макс. уровень); при Enrage — бесплатный Earthshock сразу и каждую секунду, пока он активен." },
        { name: "Dirty Claws", skill: "Earthshock", text: "Earthshock вешает 1 стак Fury Swipes и бьёт магией на бонус Fury Swipes цели; 30% вампиризма заклинаний." },
        { name: "Sharp Shredders", skill: "Overpower", text: "Под Overpower убийство обновляет длительность и даёт +1 атаку." },
        { name: "Bear Scout's Sash", skill: "Fury Swipes", text: "Fury Swipes можно активировать (50 маны, КД 20 сек): 3 неуязвимых медвежонка на 10 сек вешают Fury Swipes с 35% урона." },
      ],
    },
    {
      id: "oracle", name: "Oracle", img: "oracle", cost: 100, tier: "N", rating: 0, ch: 2,
      role: "Поддержка: спасение и усиление команды",
      antiques: ["Wand of the Brine", "Timeless Relic", "Arcanist's Armor"],
      exchange: ["Заклинания", "Ресурсы", "Выживание"],
      picks: { main: "Circlet of the Omniscience", flex: "Phoenix Ash" },
      tips: [
        "False Prophet's Manuscripts копит скорость и урон команде до конца этапа — чем раньше, тем лучше.",
        "Flameweaver's Spark добавляет Purifying Flames к каждому касту.",
        "Статистики пока нет: глава вышла 9 декабря.",
      ],
      souvenirs: [
        { name: "False Prophet's Manuscripts", skill: "False Promise", text: "False Promise с 1 уровня. Когда она кончается на герое или союзник воскресает — +15% скорости и +20% урона до конца этапа, складывается; Oracle получает в 1,5 раза больше." },
        { name: "Fatespinner's Threads", skill: "Fate's Edict", text: "Урон, срезанный Fate's Edict, отражается как 300% магического урона по всем врагам в 700 ед. от союзника." },
        { name: "Flameweaver's Spark", skill: "Purifying Flames", text: "Каждый каст другой способности Oracle добавляет Purifying Flames на 75% силы." },
        { name: "Wheel of Fortune", skill: "Fortune's End", text: "Fortune's End с шансом 30% критует на 400% по всем задетым." },
      ],
    },
    {
      id: "kotl", name: "Keeper of the Light", img: "keeper_of_the_light", cost: 100, tier: "N", rating: 0, ch: 2,
      role: "Маг: мана, свет и барьеры",
      antiques: ["Timeless Relic", "Spell Prism", "Telescope"],
      exchange: ["Заклинания", "Ресурсы", "Выживание"],
      picks: { main: "Staff of the Scion", flex: "Grand Magus Staff" },
      tips: [
        "Wizard's Staff: в Spirit Form жжёт всё вокруг, и каждый каст усиливает ауру на 50%.",
        "Prayer Beads — мана сразу двум союзникам.",
        "Статистики пока нет: глава вышла 9 декабря.",
      ],
      souvenirs: [
        { name: "Wizard's Staff", skill: "Spirit Form", text: "Ульта с 1 уровня (+1 макс. уровень). В Spirit Form — проход сквозь юнитов и 10 + 15% интеллекта маг. урона в сек в 250 ед.; каждый каст +50% урона и радиуса на 6 сек (складывается)." },
        { name: "Celestial Saddle", skill: "Illuminate", text: "Враги под Illuminate получают Solar Bind на 4 сек, союзники — +20% скорости на 4 сек." },
        { name: "Sanctified Shroud", skill: "Blinding Light", text: "Союзники в зоне получают барьер от любого урона на 75% урона Blinding Light, на 150% длительности дебаффа." },
        { name: "Prayer Beads", skill: "Chakra Magic", text: "Chakra Magic действует ещё на 1 героя." },
      ],
    },
    {
      id: "wr", name: "Windranger", img: "windrunner", cost: 100, tier: "N", rating: 0, ch: 2,
      role: "Стрелок: Focus Fire и уклонение",
      antiques: ["Ballista", "Watcher's Gaze", "Elven Tunic"],
      exchange: ["Атака", "Ресурсы", "Выживание"],
      picks: { main: "Flightless Tachi", flex: "Ball of Light" },
      tips: [
        "Scattering Prism: Focus Fire на себя стреляет по всем врагам вокруг — для толп.",
        "Behemoth's Sinew навсегда растит урон Powershot за каждого убитого капитана или босса.",
        "Статистики пока нет: глава вышла 9 декабря.",
      ],
      souvenirs: [
        { name: "Scattering Prism", skill: "Focus Fire", text: "Focus Fire можно применить на себя — Whirlwind: стрельба по случайным врагам в радиусе атаки +150 (одна цель не чаще раза в 4 выстрела, герои в приоритете); длится 75% Focus Fire." },
        { name: "Bladed Fletchettes", skill: "Windrun", text: "Windrun — глобальная аура на всех союзных героев; при уклонении от атаки летит ответная стрела на 70% урона атаки с эффектами." },
        { name: "Sunbreeze Twine", skill: "Shackleshot", text: "За каждую цель Shackleshot +20% усиления урона на 7 сек (крипы и деревья — 10% бонуса)." },
        { name: "Behemoth's Sinew", skill: "Powershot", text: "Элита, капитан или босс, умерший в течение 3 сек после Powershot, навсегда даёт +8 урона Powershot." },
      ],
    },
    {
      id: "mars", name: "Mars", img: "mars", cost: 100, tier: "N", rating: 0, ch: 2,
      role: "Танк: арена и отбрасывания",
      antiques: ["Giant's Ring", "Vermillion Robe", "Paladin Sword"],
      exchange: ["Выживание", "Мощь", "Атака"],
      picks: { main: "Trample Claws", flex: "Admiral's Cutlass" },
      tips: [
        "Legion Standard: 4 неуязвимых солдата рядом, пока активен Bulwark.",
        "Boomstick превращает Spear of Mars во взрыв на 150% урона.",
        "Статистики пока нет: глава вышла 9 декабря.",
      ],
      souvenirs: [
        { name: "Legion Standard", skill: "Bulwark", text: "Пока Bulwark активен, рядом 4 неуязвимых солдата: раз в сек бьют атакой Mars +75 урона, отбрасывают на 325 ед. и замедляют на 30% на 1 сек. Строй меняется при повторном Bulwark и кастах." },
        { name: "Boomstick", skill: "Spear of Mars", text: "В конце полёта копьё взрывается: 150% урона копья и отброс на 200 ед. в радиусе 600. Нанизанные разлетаются, лишние капитаны взрываются сами." },
        { name: "Colosseum", skill: "Arena of Blood", text: "Арена из 2 колец стен, у каждого свои копья; бонусы колец складываются." },
        { name: "Total Rebuke", skill: "God's Rebuke", text: "Mars прыгает в точку God's Rebuke и бьёт им вперёд и назад." },
      ],
    },
    {
      id: "dawn", name: "Dawnbreaker", img: "dawnbreaker", cost: 100, tier: "N", rating: 0, ch: 2,
      role: "Танк-лекарь с молотом",
      antiques: ["Paladin Sword", "Vermillion Robe", "Havoc Hammer"],
      exchange: ["Выживание", "Атака", "Мощь"],
      picks: { main: "Trample Claws", flex: "Admiral's Cutlass" },
      tips: [
        "Pulsar Explosion: приземление ульты выпускает 8 молотов и сразу даёт максимум Break of Dawn.",
        "Solar Battery превращает каждую атаку в заряженную Luminosity на 5 сек.",
        "Статистики пока нет: глава вышла 9 декабря.",
      ],
      souvenirs: [
        { name: "Pulsar Explosion", skill: "Solar Guardian", text: "Ульта с 1 уровня (+1 макс. уровень). При приземлении 8 молотов разлетаются во все стороны и возвращаются, оставляя горящий след; Break of Dawn на максимуме 8 сек." },
        { name: "Gleaming Hammer", skill: "Celestial Hammer", text: "Solar Guardian с 1 уровня. Молот лежит на земле 10 сек (или до Converge) и даёт ауру Solar Guardian: 50% радиуса, 40% урона и лечения." },
        { name: "Solar Battery", skill: "Luminosity", text: "Luminosity можно активировать (75 маны, КД 15 сек): 5 сек +100 скорости атаки, и каждая атака — заряженная." },
        { name: "Sunward Armor", skill: "Starbreaker", text: "Когда тебя бьют атакой или заклинанием на 100+ урона — шанс 17% ответить ударом Starbreaker. Заряженная атака Luminosity становится ударом Starbreaker." },
      ],
    },
    {
      id: "bex", name: "Bex & Bogg", img: "bex", cost: 0, tier: "N", rating: 0, ch: 2,
      role: "Новый герой Dota: призыв ужасов и безумие",
      antiques: ["Timeless Relic", "Spell Prism", "Arcanist's Armor"],
      exchange: ["Заклинания", "Ресурсы", "Выживание"],
      picks: { main: "Staff of the Scion", flex: "Skeletal Grimoire" },
      tips: [
        "Bloated Bilesac: Cosmic Horrors взрываются при смерти — урон и Madness по толпе.",
        "Engorger's Orb растит и продлевает The Howling Mass за каждое убийство.",
        "Статистики пока нет: герой вышел 9 декабря.",
      ],
      souvenirs: [
        { name: "Bloated Bilesac", skill: "Cosmic Horrors", text: "Ужасы взрываются при смерти: 100% урона удара и Madness всем в радиусе удара, замедление 100% на 0,2 сек. Малые ужасы — вполсилы." },
        { name: "Curse Whistle", skill: "Shriek", text: "Shriek лечит союзников на свой урон и даёт 40% физ. и маг. вампиризма на 3 сек; у Bex этот баф весь Shriek." },
        { name: "Engorger's Orb", skill: "The Howling Mass", text: "Ульта с 1 уровня (+1 макс. уровень); каждое убийство в 600 ед. — +1 к области до конца ульты и +1 сек (капитан) или +0,1 сек (прочие), максимум 200% длительности." },
        { name: "Fertile Wraps", skill: "Eldritch Grasp", text: "Враг, умерший под Eldritch Grasp, с шансом 50% порождает Cosmic Horror. Нужны выученные Cosmic Horrors." },
      ],
    },
  ],

  guides: {
    "invoker": {
      "skills": "Exort — первым: от него зависят урон Chaos Meteor и Sun Strike. Wex — вторым: метеор катится дальше, а E.M.P. возвращает ману за каждого задетого врага. Quas — последним, если не идёте через Cold Snap.",
      "paths": [
        {
          "title": "Метеоры и Sun Strike",
          "text": "Основной путь. Tarak's Triune Orb даёт три метеора, Sol Apex Mirror — два заряда Sun Strike с поджогом. Метеоры чистят толпу, Sun Strike добивает капитанов.",
          "souv": [
            "Tarak's Triune Orb",
            "Sol Apex Mirror",
            "Aggron's Lucky Tibia",
            "Frostburn Skull",
            "Grand Magus Staff"
          ],
          "ant": [
            "Spell Prism",
            "Timeless Relic",
            "Devil's Will"
          ]
        },
        {
          "title": "Огненные атаки",
          "text": "Gaster's Focusing Lens превращает атаки под Alacrity в огненные шары насквозь. Нужны скорость атаки и сувениры, срабатывающие от атак.",
          "souv": [
            "Gaster's Focusing Lens",
            "Lightning General's Hat",
            "Olympian Gauntlets",
            "Side Gunner"
          ],
          "ant": [
            "Treads of Ermacor",
            "Ballista",
            "Apex"
          ]
        }
      ],
      "combos": [
        "Aggron's Lucky Tibia + Tarak's Triune Orb: метеор без перезарядки — ещё три метеора подряд.",
        "Ultimyr Hellchains цепляется к любому дебаффу: Cold Snap, Tornado и поджог метеора его вешают.",
        "E.M.P. по толпе перед метеорами — мана возвращается за каждого задетого."
      ],
      "build": "Spell Prism первой (Quickening Charm → Ultimate Orb): перезарядка решает всё. Затем Timeless Relic через Fairy's Trinket, в конце Devil's Will."
    },
    "arc": {
      "skills": "Magnetic Field и Flux — первыми, Tempest Double — при каждой возможности (с Attunement Core — с 1 уровня). Runic Infusion — способность события: призывает случайные руны (реген, двойной урон, арканная, скорость, щит) с укороченным действием.",
      "paths": [
        {
          "title": "Стрелок с полем",
          "text": "Double Bubble даёт два поля, их бонусы складываются. Двойник копирует ваши предметы, поэтому сувениры на атаку работают вдвое.",
          "souv": [
            "Double Bubble",
            "Attunement Core",
            "Gatling Core",
            "Flightless Tachi",
            "Shodo Tanto"
          ],
          "ant": [
            "Ballista",
            "Watcher's Gaze",
            "Treads of Ermacor"
          ]
        },
        {
          "title": "Flux и молнии",
          "text": "Flux Capacitor бьёт всех вокруг цели, Blastfire Wraith каждые 3 атаки бросает Spark Wraith. Долгие дебаффы Flux держат яды и цепи.",
          "souv": [
            "Flux Capacitor",
            "Blastfire Wraith",
            "King's Pincer",
            "Ultimyr Hellchains",
            "Frostburn Skull"
          ],
          "ant": [
            "Spell Prism",
            "Timeless Relic",
            "Khanda"
          ]
        }
      ],
      "combos": [
        "Двойник без штрафов (Attunement Core) — второй полноценный герой со всеми предметами.",
        "Double Bubble: стойте в полях вместе с двойником — бонусы всех полей складываются.",
        "King's Pincer + Flux: Flux висит долго, яд не спадает."
      ],
      "build": "Treads of Ermacor рано (Power Treads + Vambrace), затем Ballista через Enchanted Quiver и Dragon Lance."
    },
    "dazzle": {
      "skills": "Shadow Wave — первым, это и лечение, и урон. Poison Touch — вторым. Shallow Grave — по уровню, пока нет Gravedigger's Cloak. Nothl Projection усиливает остальные способности: Poison Touch накладывает хекс, Shallow Grave лечит по окончании.",
      "paths": [
        {
          "title": "Лекарь",
          "text": "Dezun Charm вешает барьер к каждому Shadow Wave, Circlet превращает лечение в урон. Команда живёт, враги вокруг горят.",
          "souv": [
            "Dezun Charm",
            "Circlet of the Omniscience",
            "Fundamental Threads",
            "Frogling Bell",
            "Gravedigger's Cloak"
          ],
          "ant": [
            "Wand of the Brine",
            "Spell Prism",
            "Arcanist's Armor"
          ]
        },
        {
          "title": "Яд и атаки",
          "text": "Hexbloom Orchid раскидывает Poison Touch по толпе, Nothl Sigil делает душу быстрым бойцом, который лечит тело.",
          "souv": [
            "Hexbloom Orchid",
            "Nothl Sigil",
            "Paragon's Hammer",
            "Zaru'Kina Cape",
            "Gatling Core"
          ],
          "ant": [
            "Treads of Ermacor",
            "Watcher's Gaze",
            "Apex"
          ]
        }
      ],
      "combos": [
        "Circlet of the Omniscience + Shadow Wave: каждое лечение бьёт врагов рядом.",
        "Frogling Bell срабатывает от Shadow Wave и Shallow Grave на союзника.",
        "Hexbloom Orchid: один удар заражает всю толпу Poison Touch."
      ],
      "build": "Spell Prism или Wand of the Brine первыми. Arcanist's Armor — поздняя, 8 250 золота, но даёт барьер всей команде."
    },
    "sb": {
      "skills": "Greater Bash — первым: его урон считается от скорости бега. Charge of Darkness — вторым, он башит всех на пути. Bulldoze — по уровню ради скорости. Nether Strike тоже бьёт Greater Bash текущего уровня.",
      "paths": [
        {
          "title": "Скорость и баши",
          "text": "Heavy Dice повторяет баш, Imperator's Regalia оставляет клонов-ловушек. Чем быстрее бежите, тем больнее баш.",
          "souv": [
            "Heavy Dice",
            "Imperator's Regalia",
            "Trample Claws",
            "Explosive Boots",
            "Spectral Prowlers"
          ],
          "ant": [
            "Paladin Sword",
            "Slippers of the Abyss",
            "Minotaur Horn"
          ]
        },
        {
          "title": "Рывки по арене",
          "text": "Frenzied Whistle сам перезапускает Charge по дальним врагам, Planeshifting Gauntlets делают ульту рано и дают эфирность после неё.",
          "souv": [
            "Frenzied Whistle",
            "Planeshifting Gauntlets",
            "Axe",
            "King's Pincer",
            "Veil of Avernus"
          ],
          "ant": [
            "Havoc Hammer",
            "Giant's Ring",
            "Spell Prism"
          ]
        }
      ],
      "combos": [
        "Heavy Dice + Greater Bash: по капитану это цепочка станов.",
        "Trample Claws и Explosive Boots заряжаются от пройденного пути — Charge и Bulldoze их кормят.",
        "Скорость бега = урон баша: всё на скорость усиливает героя."
      ],
      "build": "Paladin Sword первой ради вампиризма, затем Slippers of the Abyss (скорость и атака)."
    },
    "ursa": {
      "skills": "Fury Swipes — первым: стаки на боссах держатся дольше обычного. Overpower — вторым. Earthshock — по уровню, пока нет Dirty Claws. Enrage — при каждой возможности.",
      "paths": [
        {
          "title": "Убийца боссов",
          "text": "Sharp Shredders продлевает Overpower за убийства, Yurnero's Katana и Flightless Tachi добавляют криты и кровотечение.",
          "souv": [
            "Sharp Shredders",
            "Yurnero's Katana",
            "Flightless Tachi",
            "Jaw of the Vile",
            "Zaru'Kina Cape"
          ],
          "ant": [
            "Slippers of the Abyss",
            "Penta-Edged Sword",
            "Watcher's Gaze"
          ]
        },
        {
          "title": "Землетрясение по толпе",
          "text": "Rampage Paws бьёт Earthshock каждую секунду Enrage, Dirty Claws вешает им Fury Swipes и лечит.",
          "souv": [
            "Rampage Paws",
            "Dirty Claws",
            "Bear Scout's Sash",
            "Aziyog Scythe",
            "Axe"
          ],
          "ant": [
            "Giant's Ring",
            "Paladin Sword",
            "Elven Tunic"
          ]
        }
      ],
      "combos": [
        "Rampage Paws + Dirty Claws: каждую секунду Enrage вся толпа получает стак Fury Swipes.",
        "Bear Scout's Sash: медвежата тоже вешают Fury Swipes — стаки растут быстрее.",
        "Sharp Shredders + Aziyog Scythe: Overpower не кончается, клив растёт с убийствами."
      ],
      "build": "Slippers of the Abyss первой (Phase Boots + Mask of Madness), затем Penta-Edged Sword."
    },
    "oracle": {
      "skills": "Purifying Flames — первым: главный урон и лечение. Fate's Edict в событии снижает входящий урон союзнику и имеет заряды. Fortune's End — по уровню. Две способности события: Rain of Destiny (дождь лечит союзников и режет лечение врагам) и Diviner's Deck — каждый этап случайная карта Таро с бонусом (усиление заклинаний, золото, интеллект, лечение, барьер), следующая карта видна заранее.",
      "paths": [
        {
          "title": "Огонь",
          "text": "Flameweaver's Spark добавляет Purifying Flames к каждому касту, Wheel of Fortune даёт Fortune's End крит на 400%.",
          "souv": [
            "Flameweaver's Spark",
            "Wheel of Fortune",
            "Frostburn Skull",
            "Staff of the Scion",
            "Aggron's Lucky Tibia"
          ],
          "ant": [
            "Timeless Relic",
            "Spell Prism",
            "Devil's Will"
          ]
        },
        {
          "title": "Спасатель",
          "text": "False Prophet's Manuscripts копит скорость и урон команде до конца этапа, Fatespinner's Threads превращает защиту союзника в урон по толпе.",
          "souv": [
            "False Prophet's Manuscripts",
            "Fatespinner's Threads",
            "Circlet of the Omniscience",
            "Frogling Bell",
            "Fundamental Threads"
          ],
          "ant": [
            "Wand of the Brine",
            "Arcanist's Armor",
            "Trickster Cloak"
          ]
        }
      ],
      "combos": [
        "Flameweaver's Spark + Aggron's Lucky Tibia: больше кастов — больше бесплатных Purifying Flames.",
        "Circlet: Purifying Flames на союзника лечит, а лечение бьёт врагов рядом.",
        "False Prophet's Manuscripts берите рано: бонусы копятся до конца этапа."
      ],
      "build": "Spell Prism или Timeless Relic первыми, для пути спасателя — Wand of the Brine и Arcanist's Armor."
    },
    "kotl": {
      "skills": "Illuminate — первым: основной урон по толпе. Chakra Magic — вторым (мана себе и союзнику). Solar Bind — способность события: снижает маг. сопротивление и замедляет тем сильнее, чем больше враг двигается. Bright Speed — пассивка: скорость от интеллекта и свет, дающий обзор.",
      "paths": [
        {
          "title": "Свет по толпе",
          "text": "Celestial Saddle вешает Solar Bind через Illuminate, Wizard's Staff делает Spirit Form горящей аурой.",
          "souv": [
            "Celestial Saddle",
            "Wizard's Staff",
            "Staff of the Scion",
            "Frostburn Skull",
            "Keen Beacon"
          ],
          "ant": [
            "Timeless Relic",
            "Spell Prism",
            "Devil's Will"
          ]
        },
        {
          "title": "Поддержка",
          "text": "Prayer Beads даёт ману двоим, Sanctified Shroud — барьер союзникам от Blinding Light.",
          "souv": [
            "Prayer Beads",
            "Sanctified Shroud",
            "Circlet of the Omniscience",
            "Fundamental Threads",
            "Gorgon's Gem"
          ],
          "ant": [
            "Telescope",
            "Wand of the Brine",
            "Arcanist's Armor"
          ]
        }
      ],
      "combos": [
        "Celestial Saddle: Illuminate сразу снимает маг. сопротивление под весь следующий урон.",
        "Wizard's Staff + Keen Beacon: частые касты и усиливают ауру, и ставят турели.",
        "Gorgon's Gem растит интеллект — а с ним Bright Speed и урон Wizard's Staff."
      ],
      "build": "Spell Prism первой, затем Timeless Relic. Для поддержки — Telescope (без свитка) и Arcanist's Armor."
    },
    "wr": {
      "skills": "Shackleshot и Windrun — первыми, Focus Fire — при каждой возможности. Powershot — если идёте через Behemoth's Sinew. В событии есть Gale Force (ветер толкает врагов в выбранную сторону) и пассивка Tailwind: каждый каст даёт рывок скорости.",
      "paths": [
        {
          "title": "Focus Fire по толпе",
          "text": "Scattering Prism превращает Focus Fire в стрельбу по всем врагам вокруг. Сувениры на атаку срабатывают от каждого выстрела.",
          "souv": [
            "Scattering Prism",
            "Nightsilver Glaive",
            "Flightless Tachi",
            "Olympian Gauntlets",
            "Side Gunner"
          ],
          "ant": [
            "Ballista",
            "Watcher's Gaze",
            "Elven Tunic"
          ]
        },
        {
          "title": "Powershot",
          "text": "Behemoth's Sinew навсегда растит урон Powershot за элиту, капитанов и боссов, Sunbreeze Twine усиливает урон за каждую цель Shackleshot.",
          "souv": [
            "Behemoth's Sinew",
            "Sunbreeze Twine",
            "Ultimyr Hellchains",
            "King's Pincer",
            "Aggron's Lucky Tibia"
          ],
          "ant": [
            "Spell Prism",
            "Trident",
            "Apex"
          ]
        }
      ],
      "combos": [
        "Scattering Prism + Nightsilver Glaive: каждый выстрел Whirlwind ещё и отскакивает глефой.",
        "Bladed Fletchettes + Windrun: каждое уклонение отвечает стрелой с эффектами атаки.",
        "Sunbreeze Twine: Shackleshot по толпе — +20% урона за каждую задетую цель."
      ],
      "build": "Ballista первой (Enchanted Quiver + Dragon Lance), затем Watcher's Gaze."
    },
    "mars": {
      "skills": "Spear of Mars — первым: урон по линии и стан о стены. God's Rebuke — вторым: крит с бонусом по капитанам и боссам. Bulwark — по уровню. Пассивка события Dauntless: реген хп растёт за каждого врага рядом, сильнее за капитанов и боссов.",
      "paths": [
        {
          "title": "Танк в толпе",
          "text": "Legion Standard ставит рядом 4 солдат, Colosseum — двойную арену. Стойте в центре толпы: Dauntless лечит тем быстрее, чем больше врагов.",
          "souv": [
            "Legion Standard",
            "Colosseum",
            "Rigwarl's Backplate",
            "Veil of Avernus",
            "Fishing Pole"
          ],
          "ant": [
            "Vermillion Robe",
            "Giant's Ring",
            "Arcanist's Armor"
          ]
        },
        {
          "title": "Копьё и щит",
          "text": "Boomstick взрывает копьё на 150% урона, Total Rebuke бьёт God's Rebuke в обе стороны.",
          "souv": [
            "Boomstick",
            "Total Rebuke",
            "Nothl Spear",
            "Aziyog Scythe",
            "Trample Claws"
          ],
          "ant": [
            "Penta-Edged Sword",
            "Havoc Hammer",
            "Paladin Sword"
          ]
        }
      ],
      "combos": [
        "Legion Standard + Rigwarl's Backplate: под Bulwark вас не пробить, а солдаты бьют за вас.",
        "Nothl Spear: способности за хп вместо маны — Dauntless покрывает расход.",
        "Vermillion Robe жжёт всё вокруг, пока Mars держит толпу на себе."
      ],
      "build": "Paladin Sword первой, затем Vermillion Robe (Radiance + Crimson Guard)."
    },
    "dawn": {
      "skills": "Starbreaker — первым: основной урон. Celestial Hammer — вторым. Luminosity — по уровню (с Solar Battery — раньше). Пассивка события Break of Dawn: стак за каждую потерянную долю хп, каждый стак добавляет базовый урон; без входящего урона стаки сгорают.",
      "paths": [
        {
          "title": "Удары и Luminosity",
          "text": "Solar Battery даёт 5 секунд заряженных атак, Sunward Armor отвечает ударом Starbreaker на урон по вам.",
          "souv": [
            "Solar Battery",
            "Sunward Armor",
            "Axe",
            "Aziyog Scythe",
            "Trample Claws"
          ],
          "ant": [
            "Paladin Sword",
            "Penta-Edged Sword",
            "Elven Tunic"
          ]
        },
        {
          "title": "Солнце и лечение",
          "text": "Pulsar Explosion выпускает 8 молотов при приземлении ульты, Gleaming Hammer оставляет на земле молот с аурой лечения.",
          "souv": [
            "Pulsar Explosion",
            "Gleaming Hammer",
            "Circlet of the Omniscience",
            "Fundamental Threads",
            "Veil of Avernus"
          ],
          "ant": [
            "Vermillion Robe",
            "Spell Prism",
            "Arcanist's Armor"
          ]
        }
      ],
      "combos": [
        "Pulsar Explosion + Break of Dawn: после приземления урон сразу на максимуме — 8 секунд бейте капитанов.",
        "Circlet: лечение Luminosity и Solar Guardian бьёт врагов рядом.",
        "Sunward Armor и Axe срабатывают, когда по вам бьют — стойте в толпе."
      ],
      "build": "Paladin Sword первой, затем Penta-Edged Sword или Vermillion Robe — по выбранному пути."
    },
    "bex": {
      "skills": "Cosmic Horrors — основа: призванные ужасы бьют врагов. Eldritch Grasp — контроль, Shriek — урон (с Curse Whistle ещё и лечение союзникам). The Howling Mass — ультимейт, берите при каждой возможности.",
      "paths": [
        {
          "title": "Армия ужасов",
          "text": "Fertile Wraps рождает ужасов из врагов под Eldritch Grasp, Bloated Bilesac взрывает их при смерти. Чем больше призванных, тем лучше.",
          "souv": [
            "Bloated Bilesac",
            "Fertile Wraps",
            "Skeletal Grimoire",
            "Aiushtha's Pendant",
            "Chaotic Sacrifice"
          ],
          "ant": [
            "Book of the Dead",
            "Timeless Relic",
            "Spell Prism"
          ]
        },
        {
          "title": "Безумие ульты",
          "text": "Engorger's Orb растит область и длительность The Howling Mass за каждое убийство, Curse Whistle лечит команду через Shriek.",
          "souv": [
            "Engorger's Orb",
            "Curse Whistle",
            "Frostburn Skull",
            "Staff of the Scion",
            "Voodoo Staff"
          ],
          "ant": [
            "Timeless Relic",
            "Spell Prism",
            "Arcanist's Armor"
          ]
        }
      ],
      "combos": [
        "Fertile Wraps + Bloated Bilesac: враги рождают ужасов, а те взрываются при смерти — цепная реакция.",
        "Skeletal Grimoire и Aiushtha's Pendant добавляют ещё призванных к армии.",
        "Voodoo Staff: каждый каст ульты ставит Death Ward."
      ],
      "build": "Spell Prism первой, затем Timeless Relic. Book of the Dead — ещё 4 призванных к армии."
    }
  },

  comps: [
    { title: "Бесплатный старт", note: "Без единой шестерёнки", heroes: ["legion", "timber", "gyro", "darkseer"] },
    { title: "Первая разблокировка — Largo", note: "Хил решает большинство проблем", heroes: ["largo", "legion", "timber", "hoodwink"] },
    { title: "Против боссов", note: "Капитаны и Кольяччи тают", heroes: ["sniper", "legion", "largo", "mirana"] },
    { title: "Толпы и волны", note: "Варды, звёзды и ракеты", heroes: ["veno", "mirana", "gyro", "axe"] },
  ],

  firstUnlock: "Первые 100 шестерёнок: Largo (лечение всей команды). Дальше — Venomancer или Sniper.",

  antiques: [
    { name: "Ballista", cat: "Атака", cost: 6500, short: "Атаки отбрасывают и бьют магией; активка — гарантированный выстрел.", stats: ["+15 урона", "+15 ловкости", "+10 силы", "+10 интеллекта", "+400 дальности (дальники)"], recipe: ["Enchanted Quiver", "Dragon Lance", "Свиток 1 800"] },
    { name: "Book of the Dead", cat: "Магия", cost: 6450, short: "Призывает 2 воинов и 2 лучников на 65 сек.", stats: ["+35 силы", "+45 интеллекта"], recipe: ["Necronomicon 3", "Свиток 1 250"] },
    { name: "Devil's Will", cat: "Магия", cost: 8500, short: "Взрыв на 900 урона; растёт за добитых капитанов.", stats: ["+11 ко всем атрибутам", "+250 хп", "+475 маны", "+210 дальности каста"], recipe: ["Dagon 5", "Свиток 1 100"] },
    { name: "Elven Tunic", cat: "Атака", cost: 5500, short: "Уклонение, броня и скорость атаки.", stats: ["+6 брони", "+30 скорости", "+30% уклонения", "+60 скорости атаки"], recipe: ["Pelt of the Old Wolf", "Hyperstone", "Talisman of Evasion", "Свиток 500"] },
    { name: "Force Boots", cat: "Поддержка", cost: 4800, short: "Толчок на 750 (снимает дебаффы с союзника) и +200 дальности каста.", stats: ["+115 скорости", "+30 реген хп", "+175 хп", "+10 интеллекта", "+300 маны"], recipe: ["Boots of Speed", "Force Staff", "Aether Lens"] },
    { name: "Giant's Ring", cat: "Танк", cost: 5700, short: "Ходишь сквозь врагов и жжёшь их уроном от силы.", stats: ["+40 силы", "+5 реген хп"], recipe: ["Ring of Health", "Reaver", "Ogre Axe", "Свиток 1 200"] },
    { name: "Havoc Hammer", cat: "Танк", cost: 5300, short: "Стягивает врагов, замедляет на 55% и бьёт от силы.", stats: ["+35 урона", "+35 силы"], recipe: ["Reaver", "Chasm Stone", "Mithril Hammer"] },
    { name: "Khanda", cat: "Магия", cost: 4600, short: "Одиночные заклинания бьют сильнее и могут критовать.", stats: ["+6 ко всем атрибутам", "+32 урона", "+5,5 реген хп", "+2,25 реген маны"], recipe: ["Phylactery", "Crystalys"] },
    { name: "Minotaur Horn", cat: "Танк", cost: 3925, short: "Рывок со станом 1,5 сек и иммунитетом к дебаффам. Без свитка.", stats: ["+20 силы", "+350 хп", "+25 скорости", "+25% сопр. замедлению"], recipe: ["Sange", "Vanguard", "Wind Lace"] },
    { name: "Paladin Sword", cat: "Танк", cost: 4950, short: "Вампиризм с атак и заклинаний.", stats: ["+45 урона", "+20 силы", "+20% вампиризма", "+10% маг. вампиризма"], recipe: ["Sange", "Vampire Fangs", "Свиток 1 000"] },
    { name: "Penta-Edged Sword", cat: "Атака", cost: 6500, short: "Криты на 185% с замедлением, +дальность ближникам.", stats: ["+87 урона", "+7 брони", "+100 дальности (ближники)"], recipe: ["Broom Handle", "Broadsword", "Sacred Relic", "Свиток 1 500"] },
    { name: "Prince's Knife", cat: "Атака", cost: 4700, short: "Следующая атака превращает цель в лягушку; атаки жгут магией.", stats: ["+200 хп", "+18% маг. резиста", "+26 урона"], recipe: ["Falcon Blade", "Mage Slayer", "Свиток 750"] },
    { name: "Slippers of the Abyss", cat: "Атака", cost: 5800, short: "Рывок скорости и атаки на 4 сек, вампиризм.", stats: ["+65 скорости", "+50/25 урона", "+6 брони", "+25% вампиризма", "+20% уклонения"], recipe: ["Phase Boots", "Mask of Madness", "Talisman of Evasion", "Свиток 1 150"] },
    { name: "Spell Prism", cat: "Магия", cost: 5400, short: "−20% к перезарядке. Собирается на любого героя.", stats: ["+15 ко всем атрибутам", "+20% сокр. КД", "+8 реген хп", "+4 реген маны"], recipe: ["Quickening Charm", "Ultimate Orb", "Свиток 600"] },
    { name: "Telescope", cat: "Поддержка", cost: 5675, short: "Аура: +150 дальности каста и атаки союзникам. Без свитка.", stats: ["+20 интеллекта", "+15 силы", "+15 ловкости", "+325 маны", "+150 дальности каста"], recipe: ["Keen Optic", "Aether Lens", "Ultimate Orb"] },
    { name: "Timeless Relic", cat: "Магия", cost: 4650, short: "Усиление заклинаний и длительности дебаффов.", stats: ["+35 интеллекта", "+225 хп", "+15% усил. заклинаний", "+15% длит. дебаффов"], recipe: ["Fairy's Trinket", "Mystic Staff", "Свиток 1 000"] },
    { name: "Treads of Ermacor", cat: "Атака", cost: 5400, short: "Переключаемые сапоги: +30 к выбранному атрибуту.", stats: ["+70 скорости", "+30 скорости атаки", "+12 ко всем атрибутам"], recipe: ["Power Treads", "Vambrace", "Свиток 2 000"] },
    { name: "Trickster Cloak", cat: "Поддержка", cost: 5925, short: "Щит на 550 урона и невидимость себе или союзнику.", stats: ["+10 брони", "+35 скорости", "+25% маг. резиста", "+225 хп", "+225 маны"], recipe: ["Solar Crest", "Glimmer Cape", "Свиток 1 200"] },
    { name: "Trident", cat: "Универсал", cost: 7000, short: "По +30 почти ко всему. Не считается в достижении «Собрать все».", stats: ["+30 ко всем атрибутам", "+30 урона", "+30% сопр. эффектам", "+15% усил. заклинаний"], recipe: ["Kaya", "Sange", "Yasha", "Свиток 1 000"] },
    { name: "Wand of the Brine", cat: "Магия", cost: 5500, short: "Пузырь: 3 сек неуязвимости и лечение 130/сек.", stats: ["+50 интеллекта", "+10% усил. заклинаний", "+20% усил. реген маны"], recipe: ["Mystic Staff", "Kaya", "Свиток 600"] },
    { name: "Apex", cat: "Универсал", cost: 7800, short: "+75 к основному атрибуту (универсалам +40 ко всем) и переключение атрибутов, как у Vambrace.", stats: ["+75 к основному атрибуту", "+15 к выбранному, +10 к двум другим", "Сила: +175 хп, +3 реген", "Ловкость: +6 брони, +20 скорости атаки", "Интеллект: +10% маны, +3 реген маны"], recipe: ["Vambrace", "Reaver / Mystic Staff / Eaglesong", "Свиток 3 000"] },
    { name: "Arcanist's Armor", cat: "Поддержка", cost: 8250, short: "Активка: барьер союзникам на 425 урона и отражение 25% урона на 8 сек.", stats: ["+250 хп", "+5 ко всем атрибутам", "+5 брони", "+30% маг. резиста", "Аура: +5 брони и +10% маг. резиста союзникам", "Барьер 120 за стак (до 3)"], recipe: ["Consecrated Wraps", "Pipe of Insight", "Buckler", "Свиток 1 500"] },
    { name: "Vermillion Robe", cat: "Танк", cost: 9425, short: "Жжёт врагов вокруг; активка: союзники блокируют урон с атак, взрыв на 200 + 10% макс. хп.", stats: ["+300 хп", "+10 реген хп", "+6 брони", "+60 урона", "+25% уклонения", "Жжёт 75 урона/сек в 650 ед."], recipe: ["Radiance", "Crimson Guard", "Свиток 1 000"] },
    { name: "Vindicator's Axe", cat: "Атака", cost: 6250, short: "Берсерк на 6 сек: +100 скорости атаки, но тишина. Под сайленсом +30 урона, под станом +20 брони.", stats: ["+60 урона", "+30 скорости атаки", "+20 ловкости", "+22% вампиризма", "+9% скорости"], recipe: ["Mask of Madness", "Demon Edge", "Yasha", "Свиток 250"] },
    { name: "Watcher's Gaze", cat: "Атака", cost: 5975, short: "Конус окаменения (+25% физ. урона по целям), атаки режут броню на 8.", stats: ["+80 урона", "+8 брони", "+8 реген хп"], recipe: ["Desolator", "Helm of Iron Will", "Свиток 1 500"] },
  ],

  components: [
    { name: "Enchanted Quiver", cost: 2700, into: "Ballista", recipe: ["Broadsword", "Staff of Wizardry", "Свиток 700"] },
    { name: "Fairy's Trinket", cost: 850, into: "Timeless Relic", recipe: ["Fluffy Hat", "Mantle of Intelligence", "Свиток 460"] },
    { name: "Keen Optic", cost: 600, into: "Telescope", recipe: ["Sage's Mask", "Mantle of Intelligence", "Свиток 200"] },
    { name: "Pelt of the Old Wolf", cost: 1700, into: "Elven Tunic", recipe: ["Wind Lace", "Ring of Protection", "Talisman of Evasion"] },
    { name: "Quickening Charm", cost: 2000, into: "Spell Prism", recipe: ["Perseverance", "Свиток 600"] },
    { name: "Vambrace", cost: 2000, into: "Treads of Ermacor / Apex", recipe: ["2× Bracer / Null Talisman / Wraith Band", "Свиток 990"] },
  ],

  sharedSouvenirs: [
    { name: "Gatling Core", cat: "Атака", text: "Каждая атака +20 скорости атаки, до 10 стаков." },
    { name: "Flightless Tachi", cat: "Атака", text: "Атаки вешают кровотечение: 4% урона атаки в сек на 7 сек, стакается." },
    { name: "Admiral's Cutlass", cat: "Атака", text: "Следующая атака: +35 урона и широкий клив 150%." },
    { name: "Trample Claws", cat: "Атака", text: "Каждые 350 ед. пути — урон вокруг (60% атаки)." },
    { name: "Staff of the Scion", cat: "Атака", text: "Раз в 1,2 сек Arcane Bolt в случайного врага в 1200 ед." },
    { name: "Keen Beacon", cat: "Способности", text: "Каждые 3 заклинания — 2 турели вокруг тебя." },
    { name: "Circlet of the Omniscience", cat: "Способности", text: "Лечение наносит врагам рядом 75% вылеченного магическим уроном." },
    { name: "Grand Magus Staff", cat: "Способности", text: "Касты твои и союзников рядом дают стаки Curiosity." },
    { name: "Voodoo Staff", cat: "Способности", text: "Каст ульты ставит Death Ward на 7 сек." },
    { name: "Frogling Bell", cat: "Поддержка", text: "Заклинание на союзника призывает поющего лягушонка на 10 сек." },
    { name: "Fundamental Threads", cat: "Поддержка", text: "Автопривязка к союзнику в 600 ед.: обоим +8% скорости, он получает 40% твоего лечения и маны." },
    { name: "Calming Mask", cat: "Выживание", text: "Стоишь 0,5 сек без действий — превращаешься в Healing Ward." },
    { name: "Fishing Pole", cat: "Выживание", text: "Блокирует 20 физ. урона с каждой атаки." },
    { name: "Jaw of the Vile", cat: "Выживание", text: "+18% вампиризма." },
  ],

  enemies: [
    { name: "Deadly", icon: "🗡️", text: "Бьёт на четверть сильнее обычного." },
    { name: "Quick", icon: "💨", text: "Заметно быстрее и не замедляется." },
    { name: "Shock", icon: "⚡", text: "Бьёт молниями всех вокруг себя." },
    { name: "Burning", icon: "🔥", text: "Оставляет огненные лужи — не стой в них." },
    { name: "Freezing", icon: "❄️", text: "Режет лечение, после смерти оставляет мороз." },
    { name: "Meteoric", icon: "☄️", text: "Кидает метеор в героя — уходи из круга." },
    { name: "Flickering", icon: "✨", text: "Телепортируется, когда подходишь близко." },
    { name: "Bulwark", icon: "🛡️", text: "Спереди почти не получает физ. урона — заходи со спины." },
    { name: "Shell", icon: "🐚", text: "Щит и отражение заклинаний — сначала сбей щит атаками." },
    { name: "Eldritch", icon: "👁️", text: "С «Шута» и выше: усиленные враги с опасными аугментами. На «Короле кукол» их вдвое больше." },
  ],

  bosses: [
    { stage: "Этап 1", name: "Maelrawn's Fabrication", base: "Tidehunter", hp: "15 000", kind: "Контроль в ближнем бою",
      skills: ["Gush — водяной снаряд, замедляет и режет броню", "Anchor Smash — замах, снижает урон атаки", "Backstroke — рывок по линии", "Dead in the Water — цепь, ограничивает движение", "Ravage — волна щупалец со станом"],
      tip: "Не стой на линии рывка, отходи на замахе якоря, уходи из волны Ravage по отметке на земле." },
    { stage: "Этап 1", name: "Mechanical Messiah", base: "Pugna", hp: "12 500", kind: "Заклинатель с вардами",
      skills: ["Nether Wards — ставит варды", "Nether Blast — отложенные взрывы", "Decrepify — три волны", "Life Drain — 10 сек канала, сбивается 2 000 урона", "Nether Ward Swap — меняется местами с вардом"],
      tip: "Бейте с разных сторон, ломайте варды, все вместе сбивайте Life Drain." },
    { stage: "Этап 1", name: "Devils Inside", base: "2× Lifestealer", hp: "8 500 ×2", kind: "Близнецы-охотники",
      skills: ["Rage — шкала ярости у каждого", "Swipe — конус с отбрасыванием", "Infest — залезает в игрока и взрывается", "Infest Ally — залезает в брата", "Open Wounds — прыжок с замедлением"],
      tip: "Расходитесь, когда кого-то заразили. Следите за яростью обоих." },
    { stage: "Этап 2", name: "Construct of Ethreain", base: "Lich", hp: "35 000", kind: "Лёд и контроль зоны",
      skills: ["Dead Man's Drift — скольжение", "Chain Frost — прыгает от Ice Spire", "Ice Spire — шпиль с аурой замедления", "Impending Gaze — притягивает через 4 сек и жжёт ману", "Icicle / Icicle Bomb — сосульки"],
      tip: "Держите дистанцию друг от друга и от шпилей, шпили ломаются за 4 удара." },
    { stage: "Этап 2", name: "Rogue Replica", base: "Sven", hp: "33 000", kind: "Размах и щиты",
      skills: ["Storm Hammer — стан-снаряд", "Cleave Wave — волна клива", "Warcry Orbit — вращающиеся щиты", "Cleaving Strike — удар вперёд с отбросом", "God's Strength — усиливает удары"],
      tip: "Не стойте перед ним, держите мобильность на усиленные удары." },
    { stage: "Этап 2", name: "Elemental Mimictron", base: "Morphling", hp: "30 000", kind: "Рывки и копирование",
      skills: ["Adaptive Strike — зоны удара со станом (ловкость)", "Waveform — рывок с замедлением (сила)", "Attribute Shift — копирует заклинание из вашей команды"],
      tip: "Следите за стойкой, выходите из отмеченных зон заранее." },
    { stage: "Финал", name: "Cogliacci", base: "Кольяччи", hp: "150 000", kind: "Ловушки и коробки",
      skills: ["Whip — кнут со страхом", "Unicycle Move — рывок на моноцикле", "Wheel of Wonder — катящиеся колёса", "Spotlight — тьма вне луча света", "The Box Summons — запирает союзника в коробку", "Impalement Arts — волны кинжалов", "Bounce Attack — прыжки и горящая земля"],
      tip: "Когда темнеет — бегите в луч прожектора. Ломайте коробку с союзником сразу. С «Арлекина» Кольяччи показывает истинную форму — готовьтесь к долгому финалу." },
  ],

  difficulties: [
    { name: "Клоун", en: "Clown", text: "Старт. Перезарядки и хп обновляются между комнатами." },
    { name: "Остряк", en: "Joker", text: "Перезарядки не обновляются между комнатами (только после боссов), святилища лечат не полностью. Враги сильнее, Eldritch-врагов больше. Шестерёнок +10%." },
    { name: "Шут", en: "Jester", text: "Появляются негативные Eldritch-аугменты. Враги ещё сильнее. Шестерёнок +20%." },
    { name: "Арлекин", en: "Harlequin", text: "Открыт во 2-й главе. Кольяччи ещё сильнее и показывает истинную форму. Враги очень сильные. Шестерёнок +30%." },
    { name: "Король кукол", en: "Puppet King", text: "Открыт во 2-й главе. Eldritch-врагов вдвое больше. Победа даёт максимальные награды. Шестерёнок +40%." },
    { name: "Безумие", en: "Insanity", text: "Открывается победой на «Короле кукол». Каждая победа поднимает сложность следующего забега, без предела. В группе считается самая низкая сложность из участников." },
  ],

  rules: [
    { icon: "👥", title: "4 игрока", text: "Соло-поиск или группа до 4 человек. За каждого друга в группе +5% шестерёнок." },
    { icon: "❤️", title: "2 жизни", text: "Возрождение 6 сек + 4 сек неуязвимости. Смерти в аттракционах жизни не тратят." },
    { icon: "💀", title: "Без жизней", text: "Automaton Curse: −30% макс. хп за смерть (до −90%). Купи жизнь в лавке — проклятие снимется. Цена 500–800 золота." },
    { icon: "⏱️", title: "Таймер", text: "Когда время комнаты вышло — сразу к выходу, иначе придёт неубиваемый Рошан и заберёт жизнь." },
    { icon: "🎁", title: "Сувениры", text: "Между комнатами выбираешь сувенир за 30 сек. Лимита нет. Большинство — под конкретного героя." },
    { icon: "🛒", title: "Лавка", text: "Случайный ассортимент, реролл за золото, можно закрепить товар и купить жизнь." },
    { icon: "⚙️", title: "Шестерёнки", text: "+1 за звезду комнаты, +16 за победу над Кольяччи, +100 за первую победу на каждой сложности. С 7 декабря всё это растёт на 10% за каждую сложность выше «Клоуна»: «Остряк» +10%, «Шут» +20% и так далее." },
    { icon: "🔮", title: "Награды за забег", text: "Каждая игра даёт камни ясновидения, победа над Кольяччи — ещё и половину замены в карнавальной лавке конфет." },
    { icon: "♻️", title: "После боссов", text: "После раунда с боссом перезарядки всех способностей обновляются — на любой сложности." },
    { icon: "🔓", title: "Герои", text: "31 герой. 8 бесплатно, Bex & Bogg — без шестерёнок (его нет в списке покупок), остальные по 100 шестерёнок. 10 героев второй главы появляются после её открытия." },
    { icon: "🎪", title: "Аттракционы", text: "Два мини-испытания между этапами: гонки на моноцикле, канат, шар, бой игроков, пушка, коробка-сюрприз." },
  ],

  patch: {
    title: "Что нового · Глава 2, 9 декабря",
    items: [
      "Новые герои: Invoker, Arc Warden, Dazzle, Spirit Breaker, Ursa, Oracle, Keeper of the Light, Windranger, Mars и Dawnbreaker — по 100 шестерёнок. Bex & Bogg (новый герой Dota) — без шестерёнок.",
      "У каждого нового героя 4 личных сувенира (у Invoker — 5).",
      "Открыты сложности «Арлекин» и «Король кукол» — Кольяччи показывает истинную форму.",
      "Режим «Безумие»: после победы на «Короле кукол», каждая победа поднимает сложность дальше.",
      "Новые реликвии: Apex, Arcanist's Armor, Vermillion Robe, Vindicator's Axe.",
      "Новые достижения: «Безумие», все герои на «Арлекине», 10 000 убийств, 1 000 000 лечения и золота и другие.",
      "Цены реликвий: Paladin Sword 4 950, Prince's Knife 4 700, Slippers of the Abyss 5 800, Telescope 5 675, Wand of the Brine 5 500.",
      "Сувениры: Moonlit Fletching +3% за капитана, Raging Rotor за 60 маны, Chilling Cane +20%/+20%, Royal Escort Sash — аура 400 ед., Restless Stage стал Restless Round.",
    ],
  },

  route: "Стартовая комната → Этап 1 (3 арены + босс) → Аттракцион → Этап 2 (3 арены + босс) → Аттракцион → Этап 3 (3 арены) → Финал: Кольяччи → Encore",
  howToOpen: "Dota 2 → «Тёмный карнавал» → Акт II «Космический хаос» → узел 2.",

  exchange: {
    title: "Странный обмен (прокачка)",
    text: "Шестерёнки покупают очки улучшений: первое стоит 20, каждое следующее на 2 дороже. Очки раскидываются по 8 веткам и сбрасываются бесплатно.",
    branches: ["Мощь", "Ресурсы", "Атака", "Заклинания", "Выживание", "Лавка", "Скидки", "Везение"],
  },

  achievements: [
    { group: "Первые шаги", items: ["Сыграть в «Балаган безумия»", "Получить очко улучшения", "Разблокировать любого героя", "Собрать реликвию"] },
    { group: "Победы над Кольяччи", items: ["Победить на «Клоуне» — набор Puppet King для Ringmaster", "Победить на «Остряке»", "Победить на «Шуте»", "Победить на «Арлекине»", "Победить на «Короле кукол» — полные награды", "Победить на «Безумии»", "Победить на «Арлекине» или выше каждым героем", "Победить на «Шуте» или выше, не покупая жизни"] },
    { group: "Испытания", items: ["Нанести 1 000 000 урона за забег и победить Кольяччи", "3 звезды в каждой комнате и победа над Кольяччи", "Убить 10 000 врагов", "Поднять способность до 8 уровня", "Вылечить 1 000 000 здоровья", "Заработать 1 000 000 золота", "Выиграть двойную ставку у Яйкина", "Остаться последним в «Цирковом побоище»"] },
    { group: "Коллекция", items: ["Набрать 40 очков улучшений", "Набрать 80 очков улучшений — вард Dark Carnival", "Разблокировать всех героев", "Собрать все реликвии (Trident не считается)", "Собрать все сувениры", "Получить все остальные достижения", "Скрытое: Cosmic Chaos Baby Roshan — условия пока не подтверждены"] },
  ],

  chapter2: {
    title: "Глава 2 · вышла 9 декабря",
    text: "10 новых героев по 100 шестерёнок и Bex & Bogg без шестерёнок, сложности «Арлекин» и «Король кукол», режим «Безумие», 4 новые реликвии и новые достижения. Статистики по новым героям пока нет — тиры появятся, когда наберутся забеги.",
    heroes: ["invoker", "arc", "dazzle", "sb", "ursa", "oracle", "kotl", "wr", "mars", "dawn", "bex"],
  },
};
