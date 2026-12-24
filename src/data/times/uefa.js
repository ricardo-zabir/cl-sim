/** Clubes da UEFA. Ver o typedef `Time` em ./index.js. */
const UEFA = [
  // Alemanha
  { id: "bayer-leverkusen", nome: "Bayer 04 Leverkusen", curto: "Leverkusen", abrev: "LEV", pais: "GER" },
  { id: "bayern", nome: "Bayern München", curto: "Bayern", abrev: "BAY", pais: "GER" },
  { id: "borussia-dortmund", nome: "Borussia Dortmund", curto: "Dortmund", abrev: "BVB", pais: "GER" },
  { id: "freiburg", nome: "SC Freiburg", curto: "Freiburg", pais: "GER" },
  { id: "hoffenheim", nome: "TSG Hoffenheim", curto: "Hoffenheim", abrev: "HOF", pais: "GER" },
  { id: "rb-leipzig", nome: "RB Leipzig", curto: "RB Leipzig", abrev: "RBL", pais: "GER" },
  { id: "stuttgart", nome: "VfB Stuttgart", curto: "Stuttgart", abrev: "STU", pais: "GER" },
  // Armênia
  { id: "ararat-armenia", nome: "FC Ararat-Armenia", curto: "Ararat-Armenia", abrev: "ARA", pais: "ARM" },
  // Áustria
  { id: "lask", nome: "LASK", curto: "LASK", abrev: "LAS", pais: "AUT" },
  { id: "salzburg", nome: "Red Bull Salzburg", curto: "Salzburg", abrev: "SAL", pais: "AUT" },
  { id: "sturm-graz", nome: "SK Sturm Graz", curto: "Sturm Graz", abrev: "SGR", pais: "AUT" },
  // Azerbaijão
  { id: "sabah", nome: "Sabah", curto: "Sabah", abrev: "SAB", pais: "AZE" },
  // Bélgica
  { id: "anderlecht", nome: "RSC Anderlecht", curto: "Anderlecht", abrev: "AND", pais: "BEL" },
  { id: "club-brugge", nome: "Club Brugge", curto: "Club Brugge", abrev: "BRU", pais: "BEL" },
  { id: "union-saint-gilloise", nome: "Union Saint-Gilloise", curto: "Union SG", abrev: "USG", pais: "BEL" },
  // Bulgária
  { id: "levski-sofia", nome: "PFC Levski Sofia", curto: "Levski Sofia", abrev: "LSO", pais: "BUL" },
  // Chipre
  { id: "omonia", nome: "AC Omonia", curto: "Omonia", abrev: "OMO", pais: "CYP" },
  // Croácia
  { id: "dinamo-zagreb", nome: "GNK Dinamo Zagreb", curto: "Dinamo Zagreb", abrev: "DIN", pais: "CRO" },
  // Escócia
  { id: "celtic", nome: "Celtic FC", curto: "Celtic", abrev: "CEL", pais: "SCO" },
  // Eslováquia
  { id: "slovan-bratislava", nome: "Slovan Bratislava", curto: "Slovan Bratislava", abrev: "SLO", pais: "SVK" },
  // Eslovênia
  { id: "celje", nome: "NK Celje", curto: "Celje", abrev: "CLJ", pais: "SVN" },
  // Espanha
  { id: "atletico-madrid", nome: "Atlético de Madrid", curto: "Atl. Madrid", abrev: "ATM", pais: "ESP" },
  // FC Barcelona (≠ Barcelona SC, do Equador: id `barcelona-sc`)
  { id: "barcelona", nome: "FC Barcelona", curto: "Barcelona", abrev: "BAR", pais: "ESP" },
  { id: "celta", nome: "Celta de Vigo", curto: "Celta", abrev: "CLT", pais: "ESP" },
  { id: "real-betis", nome: "Real Betis", curto: "Betis", abrev: "BET", pais: "ESP" },
  { id: "real-madrid", nome: "Real Madrid", curto: "Real Madrid", abrev: "RMA", pais: "ESP" },
  { id: "real-sociedad", nome: "Real Sociedad", curto: "Real Sociedad", abrev: "RSO", pais: "ESP" },
  { id: "villarreal", nome: "Villarreal", curto: "Villarreal", abrev: "VIL", pais: "ESP" },
  // França
  { id: "lens", nome: "RC Lens", curto: "Lens", abrev: "LEN", pais: "FRA" },
  { id: "lille", nome: "Lille", curto: "Lille", abrev: "LIL", pais: "FRA" },
  { id: "lyon", nome: "Olympique Lyonnais", curto: "Lyon", abrev: "LYO", pais: "FRA" },
  { id: "marseille", nome: "Olympique de Marseille", curto: "Marseille", abrev: "MAR", pais: "FRA" },
  { id: "psg", nome: "Paris Saint-Germain", curto: "PSG", abrev: "PSG", pais: "FRA" },
  { id: "rennes", nome: "Stade Rennais", curto: "Rennes", abrev: "REN", pais: "FRA" },
  // Grécia
  { id: "aek-athens", nome: "AEK Athens", curto: "AEK Athens", abrev: "AEK", pais: "GRE" },
  { id: "ofi-crete", nome: "OFI Crete", curto: "OFI", abrev: "OFI", pais: "GRE" },
  { id: "olympiacos", nome: "Olympiacos", curto: "Olympiacos", abrev: "OLY", pais: "GRE" },
  // Holanda
  { id: "az-alkmaar", nome: "AZ Alkmaar", curto: "AZ Alkmaar", pais: "NED" },
  { id: "feyenoord", nome: "Feyenoord", curto: "Feyenoord", abrev: "FEY", pais: "NED" },
  { id: "nec-nijmegen", nome: "NEC Nijmegen", curto: "NEC", abrev: "NEC", pais: "NED" },
  { id: "psv", nome: "PSV Eindhoven", curto: "PSV", abrev: "PSV", pais: "NED" },
  // Hungria
  { id: "ferencvaros", nome: "Ferencvárosi TC", curto: "Ferencváros", abrev: "FER", pais: "HUN" },
  // Inglaterra
  { id: "arsenal", nome: "Arsenal", curto: "Arsenal", abrev: "ARS", pais: "ENG" },
  { id: "aston-villa", nome: "Aston Villa", curto: "Aston Villa", abrev: "AVL", pais: "ENG" },
  { id: "bournemouth", nome: "AFC Bournemouth", curto: "Bournemouth", abrev: "BOU", pais: "ENG" },
  { id: "brentford", nome: "Brentford", curto: "Brentford", abrev: "BRE", pais: "ENG" },
  { id: "brighton", nome: "Brighton & Hove Albion", curto: "Brighton", abrev: "BHA", pais: "ENG" },
  { id: "chelsea", nome: "Chelsea", curto: "Chelsea", abrev: "CHE", pais: "ENG" },
  { id: "coventry-city", nome: "Coventry City", curto: "Coventry City", abrev: "COV", pais: "ENG" },
  { id: "crystal-palace", nome: "Crystal Palace", curto: "Crystal Palace", abrev: "CRY", pais: "ENG" },
  { id: "everton", nome: "Everton", curto: "Everton", abrev: "EVE", pais: "ENG" },
  { id: "fulham", nome: "Fulham", curto: "Fulham", abrev: "FUL", pais: "ENG" },
  { id: "hull-city", nome: "Hull City", curto: "Hull City", abrev: "HUL", pais: "ENG" },
  { id: "ipswich-town", nome: "Ipswich Town", curto: "Ipswich Town", abrev: "IPS", pais: "ENG" },
  { id: "leeds-united", nome: "Leeds United", curto: "Leeds United", abrev: "LEE", pais: "ENG" },
  { id: "liverpool", nome: "Liverpool", curto: "Liverpool", abrev: "LIV", pais: "ENG" },
  { id: "manchester-city", nome: "Manchester City", curto: "Man City", abrev: "MCI", pais: "ENG" },
  { id: "manchester-united", nome: "Manchester United", curto: "Man United", abrev: "MUN", pais: "ENG" },
  { id: "newcastle-united", nome: "Newcastle United", curto: "Newcastle", abrev: "NEW", pais: "ENG" },
  { id: "nottingham-forest", nome: "Nottingham Forest", curto: "Forest", pais: "ENG" },
  { id: "sunderland", nome: "Sunderland", curto: "Sunderland", abrev: "SUN", pais: "ENG" },
  { id: "tottenham", nome: "Tottenham Hotspur", curto: "Tottenham", abrev: "TOT", pais: "ENG" },
  // Israel
  { id: "hapoel-beer-sheva", nome: "Hapoel Be'er Sheva", curto: "Hapoel Beer-Sheva", abrev: "HBS", pais: "ISR" },
  // Itália
  { id: "como", nome: "Como", curto: "Como", abrev: "COM", pais: "ITA" },
  { id: "inter", nome: "Internazionale", curto: "Inter", abrev: "INT", pais: "ITA" },
  // Juventus de Turim (≠ Juventus da Mooca: id `juventus-sp`)
  { id: "juventus-ita", nome: "Juventus FC", curto: "Juventus", abrev: "JUV", pais: "ITA" },
  { id: "milan", nome: "AC Milan", curto: "Milan", abrev: "MIL", pais: "ITA" },
  { id: "napoli", nome: "Napoli", curto: "Napoli", abrev: "NAP", pais: "ITA" },
  { id: "roma", nome: "Roma", curto: "Roma", abrev: "ROM", pais: "ITA" },
  // Noruega
  { id: "bodo-glimt", nome: "Bodø/Glimt", curto: "Bodø/Glimt", abrev: "BOD", pais: "NOR" },
  { id: "lillestrom", nome: "Lillestrøm SK", curto: "Lillestrøm", abrev: "LST", pais: "NOR" },
  { id: "viking", nome: "Viking", curto: "Viking", abrev: "VIK", pais: "NOR" },
  // Polônia
  { id: "jagiellonia", nome: "Jagiellonia Białystok", curto: "Jagiellonia", abrev: "JAG", pais: "POL" },
  { id: "lech-poznan", nome: "Lech Poznań", curto: "Lech Poznań", abrev: "LPO", pais: "POL" },
  // Portugal
  { id: "benfica", nome: "SL Benfica", curto: "Benfica", abrev: "BEN", pais: "POR" },
  { id: "braga", nome: "SC Braga", curto: "Braga", pais: "POR" },
  { id: "porto", nome: "FC Porto", curto: "Porto", abrev: "POR", pais: "POR" },
  { id: "sporting-cp", nome: "Sporting CP", curto: "Sporting", abrev: "SPO", pais: "POR" },
  { id: "torreense", nome: "SCU Torreense", curto: "Torreense", abrev: "TOR", pais: "POR" },
  // República Tcheca
  { id: "slavia-praha", nome: "Slavia Praha", curto: "Slavia Praha", abrev: "SLA", pais: "CZE" },
  { id: "sparta-praha", nome: "AC Sparta Praha", curto: "Sparta Praha", abrev: "SPA", pais: "CZE" },
  { id: "viktoria-plzen", nome: "FC Viktoria Plzeň", curto: "Viktoria Plzeň", abrev: "PLZ", pais: "CZE" },
  // Turquia
  { id: "besiktas", nome: "Beşiktaş JK", curto: "Beşiktaş", abrev: "BES", pais: "TUR" },
  { id: "fenerbahce", nome: "Fenerbahçe", curto: "Fenerbahçe", abrev: "FEN", pais: "TUR" },
  { id: "galatasaray", nome: "Galatasaray", curto: "Galatasaray", abrev: "GAL", pais: "TUR" },
  // Ucrânia
  { id: "shakhtar-donetsk", nome: "Shakhtar Donetsk", curto: "Shakhtar Donetsk", abrev: "SHK", pais: "UKR" },
];

export default UEFA;
