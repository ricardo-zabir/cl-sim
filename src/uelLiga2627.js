/**
 * Europa League 2026/27 — fase de liga (36 times, 8 rodadas).
 * Calendário, placares e regras: uefa.com; Regulamento UEL 2026/27, art. 18 (desempate).
 */

export const TIMES_UEL_LIGA = [
  "Juventus",
  "Leverkusen",
  "Benfica",
  "Bournemouth",
  "Ferencváros",
  "NEC",
  "Union SG",
  "AZ Alkmaar",
  "Olympiacos",
  "Hoffenheim",
  "Beşiktaş",
  "Salzburg",
  "Crystal Palace",
  "Milan",
  "Anderlecht",
  "Viktoria Plzeň",
  "Rennes",
  "Lyon",
  "Celtic",
  "Real Sociedad",
  "Levski Sofia",
  "Sunderland",
  "Dinamo Zagreb",
  "Marseille",
  "Torreense",
  "Celje",
  "Omonia",
  "OFI",
  "Jagiellonia",
  "Lech Poznań",
  "Sparta Praha",
  "Celta",
  "Sturm Graz",
  "Lillestrøm",
  "Hapoel Beer-Sheva",
  "Ararat-Armenia",
];

export const TOTAL_RODADAS_UEL = 8;

/**
 * Confrontos: id estável `uel-md{rodada}-{i}`.
 * Rodadas 1–6 com placares oficiais; 7 (21/01/2027) e 8 (28/01/2027) editáveis.
 */
export const JOGOS_UEL_LIGA = [
  // ——— Rodada 1 ———
  { id: "uel-md1-0", rodada: 1, casa: "Omonia", fora: "Celta" },
  { id: "uel-md1-1", rodada: 1, casa: "Ararat-Armenia", fora: "Sparta Praha" },
  { id: "uel-md1-2", rodada: 1, casa: "Leverkusen", fora: "Celje" },
  { id: "uel-md1-3", rodada: 1, casa: "Milan", fora: "Benfica" },
  { id: "uel-md1-4", rodada: 1, casa: "Olympiacos", fora: "Jagiellonia" },
  { id: "uel-md1-5", rodada: 1, casa: "Anderlecht", fora: "Lyon" },
  { id: "uel-md1-6", rodada: 1, casa: "Sturm Graz", fora: "Rennes" },
  { id: "uel-md1-7", rodada: 1, casa: "Sunderland", fora: "AZ Alkmaar" },
  { id: "uel-md1-8", rodada: 1, casa: "Hapoel Beer-Sheva", fora: "Dinamo Zagreb" },
  { id: "uel-md1-9", rodada: 1, casa: "OFI", fora: "Hoffenheim" },
  { id: "uel-md1-10", rodada: 1, casa: "Levski Sofia", fora: "Salzburg" },
  { id: "uel-md1-11", rodada: 1, casa: "Juventus", fora: "NEC" },
  { id: "uel-md1-12", rodada: 1, casa: "Real Sociedad", fora: "Bournemouth" },
  { id: "uel-md1-13", rodada: 1, casa: "Viktoria Plzeň", fora: "Union SG" },
  { id: "uel-md1-14", rodada: 1, casa: "Celtic", fora: "Ferencváros" },
  { id: "uel-md1-15", rodada: 1, casa: "Crystal Palace", fora: "Lech Poznań" },
  { id: "uel-md1-16", rodada: 1, casa: "Beşiktaş", fora: "Marseille" },
  { id: "uel-md1-17", rodada: 1, casa: "Lillestrøm", fora: "Torreense" },

  // ——— Rodada 2 ———
  { id: "uel-md2-0", rodada: 2, casa: "Lyon", fora: "Crystal Palace" },
  { id: "uel-md2-1", rodada: 2, casa: "AZ Alkmaar", fora: "Hapoel Beer-Sheva" },
  { id: "uel-md2-2", rodada: 2, casa: "Union SG", fora: "Real Sociedad" },
  { id: "uel-md2-3", rodada: 2, casa: "Salzburg", fora: "Milan" },
  { id: "uel-md2-4", rodada: 2, casa: "Sparta Praha", fora: "Lillestrøm" },
  { id: "uel-md2-5", rodada: 2, casa: "Lech Poznań", fora: "Leverkusen" },
  { id: "uel-md2-6", rodada: 2, casa: "Celje", fora: "Omonia" },
  { id: "uel-md2-7", rodada: 2, casa: "Torreense", fora: "Sunderland" },
  { id: "uel-md2-8", rodada: 2, casa: "Benfica", fora: "Celtic" },
  { id: "uel-md2-9", rodada: 2, casa: "Marseille", fora: "Olympiacos" },
  { id: "uel-md2-10", rodada: 2, casa: "Ferencváros", fora: "Viktoria Plzeň" },
  { id: "uel-md2-11", rodada: 2, casa: "Dinamo Zagreb", fora: "Anderlecht" },
  { id: "uel-md2-12", rodada: 2, casa: "Rennes", fora: "OFI" },
  { id: "uel-md2-13", rodada: 2, casa: "Bournemouth", fora: "Sturm Graz" },
  { id: "uel-md2-14", rodada: 2, casa: "Jagiellonia", fora: "Ararat-Armenia" },
  { id: "uel-md2-15", rodada: 2, casa: "Celta", fora: "Juventus" },
  { id: "uel-md2-16", rodada: 2, casa: "Hoffenheim", fora: "Beşiktaş" },
  { id: "uel-md2-17", rodada: 2, casa: "NEC", fora: "Levski Sofia" },

  // ——— Rodada 3 ———
  { id: "uel-md3-0", rodada: 3, casa: "Juventus", fora: "Rennes" },
  { id: "uel-md3-1", rodada: 3, casa: "Ferencváros", fora: "Torreense" },
  { id: "uel-md3-2", rodada: 3, casa: "Union SG", fora: "Hapoel Beer-Sheva" },
  { id: "uel-md3-3", rodada: 3, casa: "Dinamo Zagreb", fora: "NEC" },
  { id: "uel-md3-4", rodada: 3, casa: "Sturm Graz", fora: "Marseille" },
  { id: "uel-md3-5", rodada: 3, casa: "Lech Poznań", fora: "Sunderland" },
  { id: "uel-md3-6", rodada: 3, casa: "OFI", fora: "Leverkusen" },
  { id: "uel-md3-7", rodada: 3, casa: "Ararat-Armenia", fora: "AZ Alkmaar" },
  { id: "uel-md3-8", rodada: 3, casa: "Olympiacos", fora: "Sparta Praha" },
  { id: "uel-md3-9", rodada: 3, casa: "Viktoria Plzeň", fora: "Levski Sofia" },
  { id: "uel-md3-10", rodada: 3, casa: "Celtic", fora: "Celta" },
  { id: "uel-md3-11", rodada: 3, casa: "Bournemouth", fora: "Milan" },
  { id: "uel-md3-12", rodada: 3, casa: "Celje", fora: "Salzburg" },
  { id: "uel-md3-13", rodada: 3, casa: "Jagiellonia", fora: "Anderlecht" },
  { id: "uel-md3-14", rodada: 3, casa: "Omonia", fora: "Benfica" },
  { id: "uel-md3-15", rodada: 3, casa: "Hoffenheim", fora: "Lyon" },
  { id: "uel-md3-16", rodada: 3, casa: "Beşiktaş", fora: "Crystal Palace" },
  { id: "uel-md3-17", rodada: 3, casa: "Lillestrøm", fora: "Real Sociedad" },

  // ——— Rodada 4 ———
  { id: "uel-md4-0", rodada: 4, casa: "Rennes", fora: "Olympiacos" },
  { id: "uel-md4-1", rodada: 4, casa: "Milan", fora: "Ferencváros" },
  { id: "uel-md4-2", rodada: 4, casa: "Real Sociedad", fora: "Lyon" },
  { id: "uel-md4-3", rodada: 4, casa: "Sparta Praha", fora: "Bournemouth" },
  { id: "uel-md4-4", rodada: 4, casa: "Anderlecht", fora: "Salzburg" },
  { id: "uel-md4-5", rodada: 4, casa: "Crystal Palace", fora: "Hoffenheim" },
  { id: "uel-md4-6", rodada: 4, casa: "NEC", fora: "Omonia" },
  { id: "uel-md4-7", rodada: 4, casa: "Lillestrøm", fora: "Viktoria Plzeň" },
  { id: "uel-md4-8", rodada: 4, casa: "Levski Sofia", fora: "Jagiellonia" },
  { id: "uel-md4-9", rodada: 4, casa: "Leverkusen", fora: "Marseille" },
  { id: "uel-md4-10", rodada: 4, casa: "Benfica", fora: "Lech Poznań" },
  { id: "uel-md4-11", rodada: 4, casa: "AZ Alkmaar", fora: "Juventus" },
  { id: "uel-md4-12", rodada: 4, casa: "Celtic", fora: "Beşiktaş" },
  { id: "uel-md4-13", rodada: 4, casa: "Sturm Graz", fora: "Celje" },
  { id: "uel-md4-14", rodada: 4, casa: "Sunderland", fora: "Dinamo Zagreb" },
  { id: "uel-md4-15", rodada: 4, casa: "Celta", fora: "Union SG" },
  { id: "uel-md4-16", rodada: 4, casa: "Torreense", fora: "Ararat-Armenia" },
  { id: "uel-md4-17", rodada: 4, casa: "Hapoel Beer-Sheva", fora: "OFI" },

  // ——— Rodada 5 ———
  { id: "uel-md5-0", rodada: 5, casa: "Olympiacos", fora: "Milan" },
  { id: "uel-md5-1", rodada: 5, casa: "Marseille", fora: "Levski Sofia" },
  { id: "uel-md5-2", rodada: 5, casa: "Viktoria Plzeň", fora: "Benfica" },
  { id: "uel-md5-3", rodada: 5, casa: "Union SG", fora: "Lech Poznań" },
  { id: "uel-md5-4", rodada: 5, casa: "Dinamo Zagreb", fora: "Leverkusen" },
  { id: "uel-md5-5", rodada: 5, casa: "Salzburg", fora: "Ararat-Armenia" },
  { id: "uel-md5-6", rodada: 5, casa: "Celta", fora: "Bournemouth" },
  { id: "uel-md5-7", rodada: 5, casa: "Beşiktaş", fora: "Hapoel Beer-Sheva" },
  { id: "uel-md5-8", rodada: 5, casa: "Juventus", fora: "Omonia" },
  { id: "uel-md5-9", rodada: 5, casa: "Lyon", fora: "Lillestrøm" },
  { id: "uel-md5-10", rodada: 5, casa: "Ferencváros", fora: "Celje" },
  { id: "uel-md5-11", rodada: 5, casa: "Sparta Praha", fora: "AZ Alkmaar" },
  { id: "uel-md5-12", rodada: 5, casa: "Crystal Palace", fora: "Real Sociedad" },
  { id: "uel-md5-13", rodada: 5, casa: "Sunderland", fora: "Jagiellonia" },
  { id: "uel-md5-14", rodada: 5, casa: "Hoffenheim", fora: "Sturm Graz" },
  { id: "uel-md5-15", rodada: 5, casa: "Torreense", fora: "Celtic" },
  { id: "uel-md5-16", rodada: 5, casa: "NEC", fora: "Rennes" },
  { id: "uel-md5-17", rodada: 5, casa: "OFI", fora: "Anderlecht" },

  // ——— Rodada 6 ———
  { id: "uel-md6-0", rodada: 6, casa: "AZ Alkmaar", fora: "Sturm Graz" },
  { id: "uel-md6-1", rodada: 6, casa: "Marseille", fora: "Celta" },
  { id: "uel-md6-2", rodada: 6, casa: "Rennes", fora: "Dinamo Zagreb" },
  { id: "uel-md6-3", rodada: 6, casa: "Anderlecht", fora: "Hoffenheim" },
  { id: "uel-md6-4", rodada: 6, casa: "Celje", fora: "Olympiacos" },
  { id: "uel-md6-5", rodada: 6, casa: "Jagiellonia", fora: "Crystal Palace" },
  { id: "uel-md6-6", rodada: 6, casa: "Omonia", fora: "Celtic" },
  { id: "uel-md6-7", rodada: 6, casa: "Hapoel Beer-Sheva", fora: "Juventus" },
  { id: "uel-md6-8", rodada: 6, casa: "Ararat-Armenia", fora: "NEC" },
  { id: "uel-md6-9", rodada: 6, casa: "Leverkusen", fora: "Beşiktaş" },
  { id: "uel-md6-10", rodada: 6, casa: "Benfica", fora: "OFI" },
  { id: "uel-md6-11", rodada: 6, casa: "Milan", fora: "Sunderland" },
  { id: "uel-md6-12", rodada: 6, casa: "Lyon", fora: "Union SG" },
  { id: "uel-md6-13", rodada: 6, casa: "Real Sociedad", fora: "Torreense" },
  { id: "uel-md6-14", rodada: 6, casa: "Salzburg", fora: "Sparta Praha" },
  { id: "uel-md6-15", rodada: 6, casa: "Lech Poznań", fora: "Ferencváros" },
  { id: "uel-md6-16", rodada: 6, casa: "Bournemouth", fora: "Viktoria Plzeň" },
  { id: "uel-md6-17", rodada: 6, casa: "Levski Sofia", fora: "Lillestrøm" },

  // ——— Rodada 7 ———
  { id: "uel-md7-0", rodada: 7, casa: "Olympiacos", fora: "Hoffenheim" },
  { id: "uel-md7-1", rodada: 7, casa: "Real Sociedad", fora: "Viktoria Plzeň" },
  { id: "uel-md7-2", rodada: 7, casa: "Ferencváros", fora: "Juventus" },
  { id: "uel-md7-3", rodada: 7, casa: "Sturm Graz", fora: "OFI" },
  { id: "uel-md7-4", rodada: 7, casa: "Jagiellonia", fora: "Lyon" },
  { id: "uel-md7-5", rodada: 7, casa: "Beşiktaş", fora: "Union SG" },
  { id: "uel-md7-6", rodada: 7, casa: "NEC", fora: "Benfica" },
  { id: "uel-md7-7", rodada: 7, casa: "Lillestrøm", fora: "Bournemouth" },
  { id: "uel-md7-8", rodada: 7, casa: "Ararat-Armenia", fora: "Celje" },
  { id: "uel-md7-9", rodada: 7, casa: "Leverkusen", fora: "Salzburg" },
  { id: "uel-md7-10", rodada: 7, casa: "AZ Alkmaar", fora: "Dinamo Zagreb" },
  { id: "uel-md7-11", rodada: 7, casa: "Celtic", fora: "Marseille" },
  { id: "uel-md7-12", rodada: 7, casa: "Rennes", fora: "Omonia" },
  { id: "uel-md7-13", rodada: 7, casa: "Anderlecht", fora: "Sunderland" },
  { id: "uel-md7-14", rodada: 7, casa: "Lech Poznań", fora: "Torreense" },
  { id: "uel-md7-15", rodada: 7, casa: "Crystal Palace", fora: "Sparta Praha" },
  { id: "uel-md7-16", rodada: 7, casa: "Hapoel Beer-Sheva", fora: "Celta" },
  { id: "uel-md7-17", rodada: 7, casa: "Levski Sofia", fora: "Milan" },

  // ——— Rodada 8 ———
  { id: "uel-md8-0", rodada: 8, casa: "Benfica", fora: "AZ Alkmaar" },
  { id: "uel-md8-1", rodada: 8, casa: "Juventus", fora: "Real Sociedad" },
  { id: "uel-md8-2", rodada: 8, casa: "Milan", fora: "Ararat-Armenia" },
  { id: "uel-md8-3", rodada: 8, casa: "Lyon", fora: "Leverkusen" },
  { id: "uel-md8-4", rodada: 8, casa: "Marseille", fora: "Anderlecht" },
  { id: "uel-md8-5", rodada: 8, casa: "Viktoria Plzeň", fora: "Jagiellonia" },
  { id: "uel-md8-6", rodada: 8, casa: "Union SG", fora: "Celtic" },
  { id: "uel-md8-7", rodada: 8, casa: "Dinamo Zagreb", fora: "Sturm Graz" },
  { id: "uel-md8-8", rodada: 8, casa: "Salzburg", fora: "Crystal Palace" },
  { id: "uel-md8-9", rodada: 8, casa: "Sparta Praha", fora: "Rennes" },
  { id: "uel-md8-10", rodada: 8, casa: "Bournemouth", fora: "Hapoel Beer-Sheva" },
  { id: "uel-md8-11", rodada: 8, casa: "Sunderland", fora: "Levski Sofia" },
  { id: "uel-md8-12", rodada: 8, casa: "Celje", fora: "NEC" },
  { id: "uel-md8-13", rodada: 8, casa: "Omonia", fora: "Beşiktaş" },
  { id: "uel-md8-14", rodada: 8, casa: "Celta", fora: "Lillestrøm" },
  { id: "uel-md8-15", rodada: 8, casa: "Hoffenheim", fora: "Ferencváros" },
  { id: "uel-md8-16", rodada: 8, casa: "Torreense", fora: "Olympiacos" },
  { id: "uel-md8-17", rodada: 8, casa: "OFI", fora: "Lech Poznań" },
];

/** Placares oficiais das rodadas 1–6. */
export const PLACARES_OFICIAIS_UEL_LIGA = {
  // Rodada 1
  "uel-md1-0": { casa: 1, fora: 0 }, // Omonia 1-0 Celta
  "uel-md1-1": { casa: 1, fora: 4 }, // Ararat-Armenia 1-4 Sparta Praha
  "uel-md1-2": { casa: 2, fora: 0 }, // Leverkusen 2-0 Celje
  "uel-md1-3": { casa: 0, fora: 2 }, // Milan 0-2 Benfica
  "uel-md1-4": { casa: 2, fora: 1 }, // Olympiacos 2-1 Jagiellonia
  "uel-md1-5": { casa: 1, fora: 2 }, // Anderlecht 1-2 Lyon
  "uel-md1-6": { casa: 0, fora: 0 }, // Sturm Graz 0-0 Rennes
  "uel-md1-7": { casa: 1, fora: 0 }, // Sunderland 1-0 AZ Alkmaar
  "uel-md1-8": { casa: 0, fora: 0 }, // Hapoel Beer-Sheva 0-0 Dinamo Zagreb
  "uel-md1-9": { casa: 2, fora: 0 }, // OFI 2-0 Hoffenheim
  "uel-md1-10": { casa: 0, fora: 1 }, // Levski Sofia 0-1 Salzburg
  "uel-md1-11": { casa: 5, fora: 0 }, // Juventus 5-0 NEC
  "uel-md1-12": { casa: 1, fora: 2 }, // Real Sociedad 1-2 Bournemouth
  "uel-md1-13": { casa: 0, fora: 3 }, // Viktoria Plzeň 0-3 Union SG
  "uel-md1-14": { casa: 1, fora: 3 }, // Celtic 1-3 Ferencváros
  "uel-md1-15": { casa: 4, fora: 0 }, // Crystal Palace 4-0 Lech Poznań
  "uel-md1-16": { casa: 4, fora: 1 }, // Beşiktaş 4-1 Marseille
  "uel-md1-17": { casa: 1, fora: 2 }, // Lillestrøm 1-2 Torreense

  // Rodada 2
  "uel-md2-0": { casa: 3, fora: 2 }, // Lyon 3-2 Crystal Palace
  "uel-md2-1": { casa: 2, fora: 1 }, // AZ Alkmaar 2-1 Hapoel Beer-Sheva
  "uel-md2-2": { casa: 1, fora: 1 }, // Union SG 1-1 Real Sociedad
  "uel-md2-3": { casa: 0, fora: 4 }, // Salzburg 0-4 Milan
  "uel-md2-4": { casa: 1, fora: 1 }, // Sparta Praha 1-1 Lillestrøm
  "uel-md2-5": { casa: 0, fora: 4 }, // Lech Poznań 0-4 Leverkusen
  "uel-md2-6": { casa: 0, fora: 3 }, // Celje 0-3 Omonia
  "uel-md2-7": { casa: 1, fora: 2 }, // Torreense 1-2 Sunderland
  "uel-md2-8": { casa: 4, fora: 1 }, // Benfica 4-1 Celtic
  "uel-md2-9": { casa: 0, fora: 1 }, // Marseille 0-1 Olympiacos
  "uel-md2-10": { casa: 2, fora: 1 }, // Ferencváros 2-1 Viktoria Plzeň
  "uel-md2-11": { casa: 1, fora: 0 }, // Dinamo Zagreb 1-0 Anderlecht
  "uel-md2-12": { casa: 2, fora: 1 }, // Rennes 2-1 OFI
  "uel-md2-13": { casa: 3, fora: 0 }, // Bournemouth 3-0 Sturm Graz
  "uel-md2-14": { casa: 3, fora: 1 }, // Jagiellonia 3-1 Ararat-Armenia
  "uel-md2-15": { casa: 1, fora: 2 }, // Celta 1-2 Juventus
  "uel-md2-16": { casa: 2, fora: 3 }, // Hoffenheim 2-3 Beşiktaş
  "uel-md2-17": { casa: 1, fora: 1 }, // NEC 1-1 Levski Sofia

  // Rodada 3
  "uel-md3-0": { casa: 2, fora: 2 }, // Juventus 2-2 Rennes
  "uel-md3-1": { casa: 4, fora: 1 }, // Ferencváros 4-1 Torreense
  "uel-md3-2": { casa: 4, fora: 0 }, // Union SG 4-0 Hapoel Beer-Sheva
  "uel-md3-3": { casa: 2, fora: 4 }, // Dinamo Zagreb 2-4 NEC
  "uel-md3-4": { casa: 1, fora: 0 }, // Sturm Graz 1-0 Marseille
  "uel-md3-5": { casa: 1, fora: 1 }, // Lech Poznań 1-1 Sunderland
  "uel-md3-6": { casa: 0, fora: 2 }, // OFI 0-2 Leverkusen
  "uel-md3-7": { casa: 0, fora: 4 }, // Ararat-Armenia 0-4 AZ Alkmaar
  "uel-md3-8": { casa: 1, fora: 0 }, // Olympiacos 1-0 Sparta Praha
  "uel-md3-9": { casa: 1, fora: 2 }, // Viktoria Plzeň 1-2 Levski Sofia
  "uel-md3-10": { casa: 1, fora: 2 }, // Celtic 1-2 Celta
  "uel-md3-11": { casa: 3, fora: 0 }, // Bournemouth 3-0 Milan
  "uel-md3-12": { casa: 2, fora: 2 }, // Celje 2-2 Salzburg
  "uel-md3-13": { casa: 0, fora: 3 }, // Jagiellonia 0-3 Anderlecht
  "uel-md3-14": { casa: 1, fora: 4 }, // Omonia 1-4 Benfica
  "uel-md3-15": { casa: 3, fora: 0 }, // Hoffenheim 3-0 Lyon
  "uel-md3-16": { casa: 2, fora: 2 }, // Beşiktaş 2-2 Crystal Palace
  "uel-md3-17": { casa: 0, fora: 6 }, // Lillestrøm 0-6 Real Sociedad

  // Rodada 4
  "uel-md4-0": { casa: 0, fora: 0 }, // Rennes 0-0 Olympiacos
  "uel-md4-1": { casa: 0, fora: 2 }, // Milan 0-2 Ferencváros
  "uel-md4-2": { casa: 1, fora: 1 }, // Real Sociedad 1-1 Lyon
  "uel-md4-3": { casa: 1, fora: 3 }, // Sparta Praha 1-3 Bournemouth
  "uel-md4-4": { casa: 2, fora: 0 }, // Anderlecht 2-0 Salzburg
  "uel-md4-5": { casa: 1, fora: 1 }, // Crystal Palace 1-1 Hoffenheim
  "uel-md4-6": { casa: 3, fora: 1 }, // NEC 3-1 Omonia
  "uel-md4-7": { casa: 0, fora: 1 }, // Lillestrøm 0-1 Viktoria Plzeň
  "uel-md4-8": { casa: 1, fora: 0 }, // Levski Sofia 1-0 Jagiellonia
  "uel-md4-9": { casa: 0, fora: 1 }, // Leverkusen 0-1 Marseille
  "uel-md4-10": { casa: 3, fora: 1 }, // Benfica 3-1 Lech Poznań
  "uel-md4-11": { casa: 1, fora: 2 }, // AZ Alkmaar 1-2 Juventus
  "uel-md4-12": { casa: 3, fora: 2 }, // Celtic 3-2 Beşiktaş
  "uel-md4-13": { casa: 2, fora: 3 }, // Sturm Graz 2-3 Celje
  "uel-md4-14": { casa: 0, fora: 2 }, // Sunderland 0-2 Dinamo Zagreb
  "uel-md4-15": { casa: 1, fora: 2 }, // Celta 1-2 Union SG
  "uel-md4-16": { casa: 3, fora: 2 }, // Torreense 3-2 Ararat-Armenia
  "uel-md4-17": { casa: 0, fora: 2 }, // Hapoel Beer-Sheva 0-2 OFI

  // Rodada 5
  "uel-md5-0": { casa: 2, fora: 4 }, // Olympiacos 2-4 Milan
  "uel-md5-1": { casa: 1, fora: 0 }, // Marseille 1-0 Levski Sofia
  "uel-md5-2": { casa: 4, fora: 0 }, // Viktoria Plzeň 4-0 Benfica
  "uel-md5-3": { casa: 2, fora: 2 }, // Union SG 2-2 Lech Poznań
  "uel-md5-4": { casa: 0, fora: 2 }, // Dinamo Zagreb 0-2 Leverkusen
  "uel-md5-5": { casa: 2, fora: 0 }, // Salzburg 2-0 Ararat-Armenia
  "uel-md5-6": { casa: 1, fora: 2 }, // Celta 1-2 Bournemouth
  "uel-md5-7": { casa: 2, fora: 1 }, // Beşiktaş 2-1 Hapoel Beer-Sheva
  "uel-md5-8": { casa: 4, fora: 1 }, // Juventus 4-1 Omonia
  "uel-md5-9": { casa: 0, fora: 0 }, // Lyon 0-0 Lillestrøm
  "uel-md5-10": { casa: 0, fora: 0 }, // Ferencváros 0-0 Celje
  "uel-md5-11": { casa: 2, fora: 4 }, // Sparta Praha 2-4 AZ Alkmaar
  "uel-md5-12": { casa: 2, fora: 1 }, // Crystal Palace 2-1 Real Sociedad
  "uel-md5-13": { casa: 1, fora: 1 }, // Sunderland 1-1 Jagiellonia
  "uel-md5-14": { casa: 3, fora: 1 }, // Hoffenheim 3-1 Sturm Graz
  "uel-md5-15": { casa: 1, fora: 2 }, // Torreense 1-2 Celtic
  "uel-md5-16": { casa: 3, fora: 1 }, // NEC 3-1 Rennes
  "uel-md5-17": { casa: 1, fora: 3 }, // OFI 1-3 Anderlecht

  // Rodada 6
  "uel-md6-0": { casa: 1, fora: 0 }, // AZ Alkmaar 1-0 Sturm Graz
  "uel-md6-1": { casa: 1, fora: 1 }, // Marseille 1-1 Celta
  "uel-md6-2": { casa: 2, fora: 1 }, // Rennes 2-1 Dinamo Zagreb
  "uel-md6-3": { casa: 1, fora: 4 }, // Anderlecht 1-4 Hoffenheim
  "uel-md6-4": { casa: 1, fora: 1 }, // Celje 1-1 Olympiacos
  "uel-md6-5": { casa: 2, fora: 2 }, // Jagiellonia 2-2 Crystal Palace
  "uel-md6-6": { casa: 2, fora: 3 }, // Omonia 2-3 Celtic
  "uel-md6-7": { casa: 1, fora: 5 }, // Hapoel Beer-Sheva 1-5 Juventus
  "uel-md6-8": { casa: 2, fora: 3 }, // Ararat-Armenia 2-3 NEC
  "uel-md6-9": { casa: 4, fora: 0 }, // Leverkusen 4-0 Beşiktaş
  "uel-md6-10": { casa: 6, fora: 1 }, // Benfica 6-1 OFI
  "uel-md6-11": { casa: 3, fora: 0 }, // Milan 3-0 Sunderland
  "uel-md6-12": { casa: 2, fora: 2 }, // Lyon 2-2 Union SG
  "uel-md6-13": { casa: 3, fora: 2 }, // Real Sociedad 3-2 Torreense
  "uel-md6-14": { casa: 1, fora: 0 }, // Salzburg 1-0 Sparta Praha
  "uel-md6-15": { casa: 2, fora: 1 }, // Lech Poznań 2-1 Ferencváros
  "uel-md6-16": { casa: 2, fora: 3 }, // Bournemouth 2-3 Viktoria Plzeň
  "uel-md6-17": { casa: 3, fora: 3 }, // Levski Sofia 3-3 Lillestrøm
};

export function placarUelLigaEhOficial(id) {
  return Object.prototype.hasOwnProperty.call(PLACARES_OFICIAIS_UEL_LIGA, id);
}

export function jogosDaRodadaUel(rodada) {
  return JOGOS_UEL_LIGA.filter((j) => j.rodada === rodada);
}

function preenchido(p) {
  return Boolean(p) && p.casa != null && p.fora != null;
}

export function faseLigaCompletaUel(placares) {
  return JOGOS_UEL_LIGA.every((j) => preenchido(placares[j.id]));
}

/** Rodada em que a página abre: a primeira com jogo ainda sem placar oficial. */
export function rodadaPadraoUel() {
  const aberto = JOGOS_UEL_LIGA.find((j) => !placarUelLigaEhOficial(j.id));
  return aberto ? aberto.rodada : TOTAL_RODADAS_UEL;
}

function linhaVazia(nome) {
  return {
    nome,
    pts: 0,
    j: 0,
    v: 0,
    e: 0,
    d: 0,
    gp: 0,
    gc: 0,
    sg: 0,
    gpFora: 0,
    vFora: 0,
    advPts: 0,
    advSg: 0,
    advGp: 0,
  };
}

/** Critérios 1–5 do art. 18 (valem durante toda a fase de liga). */
const CRITERIOS_SEMPRE = ["pts", "sg", "gp", "gpFora", "v", "vFora"];
/** Critérios 6–8: campanha somada dos adversários, só com a fase de liga completa. */
const CRITERIOS_FIM = ["advPts", "advSg", "advGp"];

/**
 * Classificação única a partir dos placares preenchidos.
 * Desempate (art. 18): SG → GP → gols fora → vitórias → vitórias fora; com a liga
 * completa, também pts → SG → GP somados dos adversários. Cartões e coeficiente
 * não são modelados: o empate que restar é resolvido pelo nome.
 */
export function calcularTabelaUelLiga(placares) {
  const mapa = Object.fromEntries(TIMES_UEL_LIGA.map((n) => [n, linhaVazia(n)]));
  const disputados = JOGOS_UEL_LIGA.filter((jogo) => preenchido(placares[jogo.id]));

  for (const jogo of disputados) {
    const p = placares[jogo.id];
    const casa = mapa[jogo.casa];
    const fora = mapa[jogo.fora];

    casa.j += 1;
    fora.j += 1;
    casa.gp += p.casa;
    casa.gc += p.fora;
    fora.gp += p.fora;
    fora.gc += p.casa;
    fora.gpFora += p.fora;
    casa.sg = casa.gp - casa.gc;
    fora.sg = fora.gp - fora.gc;

    if (p.casa > p.fora) {
      casa.v += 1;
      casa.pts += 3;
      fora.d += 1;
    } else if (p.casa < p.fora) {
      fora.v += 1;
      fora.vFora += 1;
      fora.pts += 3;
      casa.d += 1;
    } else {
      casa.e += 1;
      fora.e += 1;
      casa.pts += 1;
      fora.pts += 1;
    }
  }

  for (const jogo of disputados) {
    for (const [nome, adversario] of [
      [jogo.casa, jogo.fora],
      [jogo.fora, jogo.casa],
    ]) {
      mapa[nome].advPts += mapa[adversario].pts;
      mapa[nome].advSg += mapa[adversario].sg;
      mapa[nome].advGp += mapa[adversario].gp;
    }
  }

  const completa = disputados.length === JOGOS_UEL_LIGA.length;
  const criterios = completa ? [...CRITERIOS_SEMPRE, ...CRITERIOS_FIM] : CRITERIOS_SEMPRE;

  return Object.values(mapa).sort((a, b) => {
    for (const c of criterios) {
      if (b[c] !== a[c]) return b[c] - a[c];
    }
    return a.nome.localeCompare(b.nome, "pt");
  });
}

/** Zona na classificação: 1–8 oitavas, 9–24 playoff, 25–36 fora. */
export function zonaClassificacaoUel(pos) {
  if (pos <= 8) return "r16";
  if (pos <= 24) return "playoff";
  return "out";
}
