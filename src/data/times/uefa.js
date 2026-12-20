/** Clubes da UEFA. Ver o typedef `Time` em ./index.js. */
const UEFA = [
  // Alemanha
  { id: "bayern", nome: "Bayern München", curto: "Bayern", abrev: "BAY", pais: "GER" },
  { id: "borussia-dortmund", nome: "Borussia Dortmund", curto: "Dortmund", abrev: "BVB", pais: "GER" },
  { id: "freiburg", nome: "SC Freiburg", curto: "Freiburg", pais: "GER" },
  { id: "rb-leipzig", nome: "RB Leipzig", curto: "RB Leipzig", abrev: "RBL", pais: "GER" },
  { id: "stuttgart", nome: "VfB Stuttgart", curto: "Stuttgart", abrev: "STU", pais: "GER" },
  // Áustria
  { id: "lask", nome: "LASK", curto: "LASK", abrev: "LAS", pais: "AUT" },
  // Azerbaijão
  { id: "sabah", nome: "Sabah", curto: "Sabah", abrev: "SAB", pais: "AZE" },
  // Bélgica
  { id: "club-brugge", nome: "Club Brugge", curto: "Club Brugge", abrev: "BRU", pais: "BEL" },
  // Eslováquia
  { id: "slovan-bratislava", nome: "Slovan Bratislava", curto: "Slovan Bratislava", abrev: "SLO", pais: "SVK" },
  // Espanha
  { id: "atletico-madrid", nome: "Atlético de Madrid", curto: "Atl. Madrid", abrev: "ATM", pais: "ESP" },
  // FC Barcelona (≠ Barcelona SC, do Equador: id `barcelona-sc`)
  { id: "barcelona", nome: "FC Barcelona", curto: "Barcelona", abrev: "BAR", pais: "ESP" },
  { id: "real-betis", nome: "Real Betis", curto: "Betis", abrev: "BET", pais: "ESP" },
  { id: "real-madrid", nome: "Real Madrid", curto: "Real Madrid", abrev: "RMA", pais: "ESP" },
  { id: "villarreal", nome: "Villarreal", curto: "Villarreal", abrev: "VIL", pais: "ESP" },
  // França
  { id: "lens", nome: "RC Lens", curto: "Lens", abrev: "LEN", pais: "FRA" },
  { id: "lille", nome: "Lille", curto: "Lille", abrev: "LIL", pais: "FRA" },
  { id: "psg", nome: "Paris Saint-Germain", curto: "PSG", abrev: "PSG", pais: "FRA" },
  // Grécia
  { id: "aek-athens", nome: "AEK Athens", curto: "AEK Athens", abrev: "AEK", pais: "GRE" },
  // Holanda
  { id: "feyenoord", nome: "Feyenoord", curto: "Feyenoord", abrev: "FEY", pais: "NED" },
  { id: "psv", nome: "PSV Eindhoven", curto: "PSV", abrev: "PSV", pais: "NED" },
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
  // Itália
  { id: "como", nome: "Como", curto: "Como", abrev: "COM", pais: "ITA" },
  { id: "inter", nome: "Internazionale", curto: "Inter", abrev: "INT", pais: "ITA" },
  { id: "napoli", nome: "Napoli", curto: "Napoli", abrev: "NAP", pais: "ITA" },
  { id: "roma", nome: "Roma", curto: "Roma", abrev: "ROM", pais: "ITA" },
  // Noruega
  { id: "bodo-glimt", nome: "Bodø/Glimt", curto: "Bodø/Glimt", abrev: "BOD", pais: "NOR" },
  { id: "viking", nome: "Viking", curto: "Viking", abrev: "VIK", pais: "NOR" },
  // Portugal
  { id: "braga", nome: "SC Braga", curto: "Braga", pais: "POR" },
  { id: "porto", nome: "FC Porto", curto: "Porto", abrev: "POR", pais: "POR" },
  { id: "sporting-cp", nome: "Sporting CP", curto: "Sporting", abrev: "SPO", pais: "POR" },
  // República Tcheca
  { id: "slavia-praha", nome: "Slavia Praha", curto: "Slavia Praha", abrev: "SLA", pais: "CZE" },
  // Turquia
  { id: "fenerbahce", nome: "Fenerbahçe", curto: "Fenerbahçe", abrev: "FEN", pais: "TUR" },
  { id: "galatasaray", nome: "Galatasaray", curto: "Galatasaray", abrev: "GAL", pais: "TUR" },
  // Ucrânia
  { id: "shakhtar-donetsk", nome: "Shakhtar Donetsk", curto: "Shakhtar Donetsk", abrev: "SHK", pais: "UKR" },
];

export default UEFA;
