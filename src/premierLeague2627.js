/**
 * Premier League 2026/27 — 20 clubes, 38 rodadas (380 jogos).
 * Calendário e placares: API oficial do premierleague.com (gerado por script one-off).
 */

export const TIMES_PL = [
  "Arsenal",
  "Aston Villa",
  "Bournemouth",
  "Brentford",
  "Brighton",
  "Chelsea",
  "Coventry City",
  "Crystal Palace",
  "Everton",
  "Fulham",
  "Hull City",
  "Ipswich Town",
  "Leeds United",
  "Liverpool",
  "Manchester City",
  "Manchester United",
  "Newcastle",
  "Nottingham Forest",
  "Sunderland",
  "Tottenham",
];

/** Abreviações curtas para UI (siglas oficiais da Premier League). */
export const ABREV_PL = {
  "Arsenal": "ARS",
  "Aston Villa": "AVL",
  "Bournemouth": "BOU",
  "Brentford": "BRE",
  "Brighton": "BHA",
  "Chelsea": "CHE",
  "Coventry City": "COV",
  "Crystal Palace": "CRY",
  "Everton": "EVE",
  "Fulham": "FUL",
  "Hull City": "HUL",
  "Ipswich Town": "IPS",
  "Leeds United": "LEE",
  "Liverpool": "LIV",
  "Manchester City": "MCI",
  "Manchester United": "MUN",
  "Newcastle": "NEW",
  "Nottingham Forest": "NFO",
  "Sunderland": "SUN",
  "Tottenham": "TOT",
};

export const TOTAL_RODADAS_PL = 38;

/**
 * Confrontos: id estável `pl-r{rodada}-{i}` (i = ordem de kickoff original, depois matchId oficial).
 * Placares oficiais travados em PLACARES_OFICIAIS_PL.
 */
export const JOGOS_PL = [
  // ——— Rodada 1 ———
  { id: "pl-r1-0", rodada: 1, casa: "Arsenal", fora: "Coventry City" },
  { id: "pl-r1-1", rodada: 1, casa: "Hull City", fora: "Manchester United" },
  { id: "pl-r1-2", rodada: 1, casa: "Everton", fora: "Crystal Palace" },
  { id: "pl-r1-3", rodada: 1, casa: "Ipswich Town", fora: "Sunderland" },
  { id: "pl-r1-4", rodada: 1, casa: "Nottingham Forest", fora: "Leeds United" },
  { id: "pl-r1-5", rodada: 1, casa: "Brentford", fora: "Tottenham" },
  { id: "pl-r1-6", rodada: 1, casa: "Brighton", fora: "Aston Villa" },
  { id: "pl-r1-7", rodada: 1, casa: "Manchester City", fora: "Bournemouth" },
  { id: "pl-r1-8", rodada: 1, casa: "Newcastle", fora: "Liverpool" },
  { id: "pl-r1-9", rodada: 1, casa: "Fulham", fora: "Chelsea" },
  // ——— Rodada 2 ———
  { id: "pl-r2-0", rodada: 2, casa: "Crystal Palace", fora: "Manchester City" },
  { id: "pl-r2-1", rodada: 2, casa: "Liverpool", fora: "Nottingham Forest" },
  { id: "pl-r2-2", rodada: 2, casa: "Bournemouth", fora: "Everton" },
  { id: "pl-r2-3", rodada: 2, casa: "Coventry City", fora: "Hull City" },
  { id: "pl-r2-4", rodada: 2, casa: "Tottenham", fora: "Newcastle" },
  { id: "pl-r2-5", rodada: 2, casa: "Chelsea", fora: "Brighton" },
  { id: "pl-r2-6", rodada: 2, casa: "Leeds United", fora: "Brentford" },
  { id: "pl-r2-7", rodada: 2, casa: "Sunderland", fora: "Fulham" },
  { id: "pl-r2-8", rodada: 2, casa: "Manchester United", fora: "Ipswich Town" },
  { id: "pl-r2-9", rodada: 2, casa: "Aston Villa", fora: "Arsenal" },
  // ——— Rodada 3 ———
  { id: "pl-r3-0", rodada: 3, casa: "Ipswich Town", fora: "Liverpool" },
  { id: "pl-r3-1", rodada: 3, casa: "Newcastle", fora: "Bournemouth" },
  { id: "pl-r3-2", rodada: 3, casa: "Brentford", fora: "Sunderland" },
  { id: "pl-r3-3", rodada: 3, casa: "Brighton", fora: "Leeds United" },
  { id: "pl-r3-4", rodada: 3, casa: "Fulham", fora: "Crystal Palace" },
  { id: "pl-r3-5", rodada: 3, casa: "Manchester City", fora: "Coventry City" },
  { id: "pl-r3-6", rodada: 3, casa: "Nottingham Forest", fora: "Tottenham" },
  { id: "pl-r3-7", rodada: 3, casa: "Hull City", fora: "Aston Villa" },
  { id: "pl-r3-8", rodada: 3, casa: "Everton", fora: "Manchester United" },
  { id: "pl-r3-9", rodada: 3, casa: "Arsenal", fora: "Chelsea" },
  // ——— Rodada 4 ———
  { id: "pl-r4-0", rodada: 4, casa: "Bournemouth", fora: "Brentford" },
  { id: "pl-r4-1", rodada: 4, casa: "Aston Villa", fora: "Nottingham Forest" },
  { id: "pl-r4-2", rodada: 4, casa: "Chelsea", fora: "Hull City" },
  { id: "pl-r4-3", rodada: 4, casa: "Crystal Palace", fora: "Ipswich Town" },
  { id: "pl-r4-4", rodada: 4, casa: "Liverpool", fora: "Fulham" },
  { id: "pl-r4-5", rodada: 4, casa: "Tottenham", fora: "Everton" },
  { id: "pl-r4-6", rodada: 4, casa: "Sunderland", fora: "Arsenal" },
  { id: "pl-r4-7", rodada: 4, casa: "Coventry City", fora: "Brighton" },
  { id: "pl-r4-8", rodada: 4, casa: "Manchester United", fora: "Manchester City" },
  { id: "pl-r4-9", rodada: 4, casa: "Leeds United", fora: "Newcastle" },
  // ——— Rodada 5 ———
  { id: "pl-r5-0", rodada: 5, casa: "Brentford", fora: "Chelsea" },
  { id: "pl-r5-1", rodada: 5, casa: "Tottenham", fora: "Aston Villa" },
  { id: "pl-r5-2", rodada: 5, casa: "Brighton", fora: "Arsenal" },
  { id: "pl-r5-3", rodada: 5, casa: "Everton", fora: "Ipswich Town" },
  { id: "pl-r5-4", rodada: 5, casa: "Newcastle", fora: "Hull City" },
  { id: "pl-r5-5", rodada: 5, casa: "Nottingham Forest", fora: "Coventry City" },
  { id: "pl-r5-6", rodada: 5, casa: "Bournemouth", fora: "Liverpool" },
  { id: "pl-r5-7", rodada: 5, casa: "Leeds United", fora: "Crystal Palace" },
  { id: "pl-r5-8", rodada: 5, casa: "Manchester City", fora: "Sunderland" },
  { id: "pl-r5-9", rodada: 5, casa: "Fulham", fora: "Manchester United" },
  // ——— Rodada 6 ———
  { id: "pl-r6-0", rodada: 6, casa: "Arsenal", fora: "Leeds United" },
  { id: "pl-r6-1", rodada: 6, casa: "Aston Villa", fora: "Brentford" },
  { id: "pl-r6-2", rodada: 6, casa: "Chelsea", fora: "Bournemouth" },
  { id: "pl-r6-3", rodada: 6, casa: "Ipswich Town", fora: "Fulham" },
  { id: "pl-r6-4", rodada: 6, casa: "Sunderland", fora: "Brighton" },
  { id: "pl-r6-5", rodada: 6, casa: "Manchester United", fora: "Tottenham" },
  { id: "pl-r6-6", rodada: 6, casa: "Crystal Palace", fora: "Nottingham Forest" },
  { id: "pl-r6-7", rodada: 6, casa: "Hull City", fora: "Everton" },
  { id: "pl-r6-8", rodada: 6, casa: "Liverpool", fora: "Manchester City" },
  { id: "pl-r6-9", rodada: 6, casa: "Coventry City", fora: "Newcastle" },
  // ——— Rodada 7 ———
  { id: "pl-r7-0", rodada: 7, casa: "Everton", fora: "Chelsea" },
  { id: "pl-r7-1", rodada: 7, casa: "Brentford", fora: "Liverpool" },
  { id: "pl-r7-2", rodada: 7, casa: "Fulham", fora: "Hull City" },
  { id: "pl-r7-3", rodada: 7, casa: "Manchester City", fora: "Ipswich Town" },
  { id: "pl-r7-4", rodada: 7, casa: "Newcastle", fora: "Aston Villa" },
  { id: "pl-r7-5", rodada: 7, casa: "Bournemouth", fora: "Sunderland" },
  { id: "pl-r7-6", rodada: 7, casa: "Brighton", fora: "Crystal Palace" },
  { id: "pl-r7-7", rodada: 7, casa: "Leeds United", fora: "Manchester United" },
  { id: "pl-r7-8", rodada: 7, casa: "Nottingham Forest", fora: "Arsenal" },
  { id: "pl-r7-9", rodada: 7, casa: "Tottenham", fora: "Coventry City" },
  // ——— Rodada 8 ———
  { id: "pl-r8-0", rodada: 8, casa: "Ipswich Town", fora: "Nottingham Forest" },
  { id: "pl-r8-1", rodada: 8, casa: "Aston Villa", fora: "Manchester City" },
  { id: "pl-r8-2", rodada: 8, casa: "Arsenal", fora: "Everton" },
  { id: "pl-r8-3", rodada: 8, casa: "Coventry City", fora: "Fulham" },
  { id: "pl-r8-4", rodada: 8, casa: "Chelsea", fora: "Tottenham" },
  { id: "pl-r8-5", rodada: 8, casa: "Crystal Palace", fora: "Newcastle" },
  { id: "pl-r8-6", rodada: 8, casa: "Hull City", fora: "Brentford" },
  { id: "pl-r8-7", rodada: 8, casa: "Liverpool", fora: "Brighton" },
  { id: "pl-r8-8", rodada: 8, casa: "Manchester United", fora: "Bournemouth" },
  { id: "pl-r8-9", rodada: 8, casa: "Sunderland", fora: "Leeds United" },
  // ——— Rodada 9 ———
  { id: "pl-r9-0", rodada: 9, casa: "Chelsea", fora: "Manchester United" },
  { id: "pl-r9-1", rodada: 9, casa: "Bournemouth", fora: "Leeds United" },
  { id: "pl-r9-2", rodada: 9, casa: "Brentford", fora: "Nottingham Forest" },
  { id: "pl-r9-3", rodada: 9, casa: "Coventry City", fora: "Sunderland" },
  { id: "pl-r9-4", rodada: 9, casa: "Hull City", fora: "Ipswich Town" },
  { id: "pl-r9-5", rodada: 9, casa: "Manchester City", fora: "Brighton" },
  { id: "pl-r9-6", rodada: 9, casa: "Tottenham", fora: "Crystal Palace" },
  { id: "pl-r9-7", rodada: 9, casa: "Aston Villa", fora: "Fulham" },
  { id: "pl-r9-8", rodada: 9, casa: "Liverpool", fora: "Arsenal" },
  { id: "pl-r9-9", rodada: 9, casa: "Newcastle", fora: "Everton" },
  // ——— Rodada 10 ———
  { id: "pl-r10-0", rodada: 10, casa: "Everton", fora: "Coventry City" },
  { id: "pl-r10-1", rodada: 10, casa: "Leeds United", fora: "Tottenham" },
  { id: "pl-r10-2", rodada: 10, casa: "Arsenal", fora: "Hull City" },
  { id: "pl-r10-3", rodada: 10, casa: "Fulham", fora: "Newcastle" },
  { id: "pl-r10-4", rodada: 10, casa: "Nottingham Forest", fora: "Manchester City" },
  { id: "pl-r10-5", rodada: 10, casa: "Brighton", fora: "Brentford" },
  { id: "pl-r10-6", rodada: 10, casa: "Crystal Palace", fora: "Liverpool" },
  { id: "pl-r10-7", rodada: 10, casa: "Ipswich Town", fora: "Bournemouth" },
  { id: "pl-r10-8", rodada: 10, casa: "Sunderland", fora: "Chelsea" },
  { id: "pl-r10-9", rodada: 10, casa: "Manchester United", fora: "Aston Villa" },
  // ——— Rodada 11 ———
  { id: "pl-r11-0", rodada: 11, casa: "Manchester City", fora: "Fulham" },
  { id: "pl-r11-1", rodada: 11, casa: "Bournemouth", fora: "Nottingham Forest" },
  { id: "pl-r11-2", rodada: 11, casa: "Aston Villa", fora: "Sunderland" },
  { id: "pl-r11-3", rodada: 11, casa: "Chelsea", fora: "Leeds United" },
  { id: "pl-r11-4", rodada: 11, casa: "Coventry City", fora: "Crystal Palace" },
  { id: "pl-r11-5", rodada: 11, casa: "Tottenham", fora: "Ipswich Town" },
  { id: "pl-r11-6", rodada: 11, casa: "Newcastle", fora: "Arsenal" },
  { id: "pl-r11-7", rodada: 11, casa: "Hull City", fora: "Brighton" },
  { id: "pl-r11-8", rodada: 11, casa: "Liverpool", fora: "Manchester United" },
  { id: "pl-r11-9", rodada: 11, casa: "Brentford", fora: "Everton" },
  // ——— Rodada 12 ———
  { id: "pl-r12-0", rodada: 12, casa: "Nottingham Forest", fora: "Chelsea" },
  { id: "pl-r12-1", rodada: 12, casa: "Leeds United", fora: "Coventry City" },
  { id: "pl-r12-2", rodada: 12, casa: "Manchester United", fora: "Brentford" },
  { id: "pl-r12-3", rodada: 12, casa: "Ipswich Town", fora: "Aston Villa" },
  { id: "pl-r12-4", rodada: 12, casa: "Everton", fora: "Liverpool" },
  { id: "pl-r12-5", rodada: 12, casa: "Brighton", fora: "Newcastle" },
  { id: "pl-r12-6", rodada: 12, casa: "Crystal Palace", fora: "Hull City" },
  { id: "pl-r12-7", rodada: 12, casa: "Fulham", fora: "Bournemouth" },
  { id: "pl-r12-8", rodada: 12, casa: "Sunderland", fora: "Tottenham" },
  { id: "pl-r12-9", rodada: 12, casa: "Arsenal", fora: "Manchester City" },
  // ——— Rodada 13 ———
  { id: "pl-r13-0", rodada: 13, casa: "Coventry City", fora: "Ipswich Town" },
  { id: "pl-r13-1", rodada: 13, casa: "Chelsea", fora: "Crystal Palace" },
  { id: "pl-r13-2", rodada: 13, casa: "Hull City", fora: "Nottingham Forest" },
  { id: "pl-r13-3", rodada: 13, casa: "Liverpool", fora: "Sunderland" },
  { id: "pl-r13-4", rodada: 13, casa: "Manchester City", fora: "Leeds United" },
  { id: "pl-r13-5", rodada: 13, casa: "Bournemouth", fora: "Brighton" },
  { id: "pl-r13-6", rodada: 13, casa: "Aston Villa", fora: "Everton" },
  { id: "pl-r13-7", rodada: 13, casa: "Brentford", fora: "Arsenal" },
  { id: "pl-r13-8", rodada: 13, casa: "Newcastle", fora: "Manchester United" },
  { id: "pl-r13-9", rodada: 13, casa: "Tottenham", fora: "Fulham" },
  // ——— Rodada 14 ———
  { id: "pl-r14-0", rodada: 14, casa: "Chelsea", fora: "Liverpool" },
  { id: "pl-r14-1", rodada: 14, casa: "Bournemouth", fora: "Hull City" },
  { id: "pl-r14-2", rodada: 14, casa: "Aston Villa", fora: "Crystal Palace" },
  { id: "pl-r14-3", rodada: 14, casa: "Leeds United", fora: "Ipswich Town" },
  { id: "pl-r14-4", rodada: 14, casa: "Manchester United", fora: "Coventry City" },
  { id: "pl-r14-5", rodada: 14, casa: "Nottingham Forest", fora: "Brighton" },
  { id: "pl-r14-6", rodada: 14, casa: "Brentford", fora: "Manchester City" },
  { id: "pl-r14-7", rodada: 14, casa: "Everton", fora: "Fulham" },
  { id: "pl-r14-8", rodada: 14, casa: "Newcastle", fora: "Sunderland" },
  { id: "pl-r14-9", rodada: 14, casa: "Tottenham", fora: "Arsenal" },
  // ——— Rodada 15 ———
  { id: "pl-r15-0", rodada: 15, casa: "Fulham", fora: "Brentford" },
  { id: "pl-r15-1", rodada: 15, casa: "Ipswich Town", fora: "Newcastle" },
  { id: "pl-r15-2", rodada: 15, casa: "Liverpool", fora: "Leeds United" },
  { id: "pl-r15-3", rodada: 15, casa: "Manchester City", fora: "Chelsea" },
  { id: "pl-r15-4", rodada: 15, casa: "Arsenal", fora: "Bournemouth" },
  { id: "pl-r15-5", rodada: 15, casa: "Brighton", fora: "Everton" },
  { id: "pl-r15-6", rodada: 15, casa: "Sunderland", fora: "Nottingham Forest" },
  { id: "pl-r15-7", rodada: 15, casa: "Coventry City", fora: "Aston Villa" },
  { id: "pl-r15-8", rodada: 15, casa: "Crystal Palace", fora: "Manchester United" },
  { id: "pl-r15-9", rodada: 15, casa: "Hull City", fora: "Tottenham" },
  // ——— Rodada 16 ———
  { id: "pl-r16-0", rodada: 16, casa: "Brentford", fora: "Newcastle" },
  { id: "pl-r16-1", rodada: 16, casa: "Bournemouth", fora: "Coventry City" },
  { id: "pl-r16-2", rodada: 16, casa: "Leeds United", fora: "Fulham" },
  { id: "pl-r16-3", rodada: 16, casa: "Manchester City", fora: "Hull City" },
  { id: "pl-r16-4", rodada: 16, casa: "Liverpool", fora: "Tottenham" },
  { id: "pl-r16-5", rodada: 16, casa: "Brighton", fora: "Ipswich Town" },
  { id: "pl-r16-6", rodada: 16, casa: "Nottingham Forest", fora: "Everton" },
  { id: "pl-r16-7", rodada: 16, casa: "Sunderland", fora: "Crystal Palace" },
  { id: "pl-r16-8", rodada: 16, casa: "Arsenal", fora: "Manchester United" },
  { id: "pl-r16-9", rodada: 16, casa: "Chelsea", fora: "Aston Villa" },
  // ——— Rodada 17 ———
  { id: "pl-r17-0", rodada: 17, casa: "Aston Villa", fora: "Leeds United" },
  { id: "pl-r17-1", rodada: 17, casa: "Everton", fora: "Sunderland" },
  { id: "pl-r17-2", rodada: 17, casa: "Fulham", fora: "Brighton" },
  { id: "pl-r17-3", rodada: 17, casa: "Ipswich Town", fora: "Brentford" },
  { id: "pl-r17-4", rodada: 17, casa: "Tottenham", fora: "Bournemouth" },
  { id: "pl-r17-5", rodada: 17, casa: "Hull City", fora: "Liverpool" },
  { id: "pl-r17-6", rodada: 17, casa: "Newcastle", fora: "Manchester City" },
  { id: "pl-r17-7", rodada: 17, casa: "Coventry City", fora: "Chelsea" },
  { id: "pl-r17-8", rodada: 17, casa: "Manchester United", fora: "Nottingham Forest" },
  { id: "pl-r17-9", rodada: 17, casa: "Crystal Palace", fora: "Arsenal" },
  // ——— Rodada 18 ———
  { id: "pl-r18-0", rodada: 18, casa: "Hull City", fora: "Leeds United" },
  { id: "pl-r18-1", rodada: 18, casa: "Tottenham", fora: "Brighton" },
  { id: "pl-r18-2", rodada: 18, casa: "Everton", fora: "Manchester City" },
  { id: "pl-r18-3", rodada: 18, casa: "Coventry City", fora: "Brentford" },
  { id: "pl-r18-4", rodada: 18, casa: "Crystal Palace", fora: "Bournemouth" },
  { id: "pl-r18-5", rodada: 18, casa: "Fulham", fora: "Arsenal" },
  { id: "pl-r18-6", rodada: 18, casa: "Manchester United", fora: "Sunderland" },
  { id: "pl-r18-7", rodada: 18, casa: "Newcastle", fora: "Nottingham Forest" },
  { id: "pl-r18-8", rodada: 18, casa: "Aston Villa", fora: "Liverpool" },
  { id: "pl-r18-9", rodada: 18, casa: "Ipswich Town", fora: "Chelsea" },
  // ——— Rodada 19 ———
  { id: "pl-r19-0", rodada: 19, casa: "Leeds United", fora: "Everton" },
  { id: "pl-r19-1", rodada: 19, casa: "Brighton", fora: "Manchester United" },
  { id: "pl-r19-2", rodada: 19, casa: "Arsenal", fora: "Ipswich Town" },
  { id: "pl-r19-3", rodada: 19, casa: "Brentford", fora: "Crystal Palace" },
  { id: "pl-r19-4", rodada: 19, casa: "Liverpool", fora: "Coventry City" },
  { id: "pl-r19-5", rodada: 19, casa: "Nottingham Forest", fora: "Fulham" },
  { id: "pl-r19-6", rodada: 19, casa: "Sunderland", fora: "Hull City" },
  { id: "pl-r19-7", rodada: 19, casa: "Bournemouth", fora: "Aston Villa" },
  { id: "pl-r19-8", rodada: 19, casa: "Chelsea", fora: "Newcastle" },
  { id: "pl-r19-9", rodada: 19, casa: "Manchester City", fora: "Tottenham" },
  // ——— Rodada 20 ———
  { id: "pl-r20-0", rodada: 20, casa: "Arsenal", fora: "Brentford" },
  { id: "pl-r20-1", rodada: 20, casa: "Brighton", fora: "Bournemouth" },
  { id: "pl-r20-2", rodada: 20, casa: "Everton", fora: "Aston Villa" },
  { id: "pl-r20-3", rodada: 20, casa: "Nottingham Forest", fora: "Hull City" },
  { id: "pl-r20-4", rodada: 20, casa: "Sunderland", fora: "Liverpool" },
  { id: "pl-r20-5", rodada: 20, casa: "Crystal Palace", fora: "Chelsea" },
  { id: "pl-r20-6", rodada: 20, casa: "Fulham", fora: "Tottenham" },
  { id: "pl-r20-7", rodada: 20, casa: "Ipswich Town", fora: "Coventry City" },
  { id: "pl-r20-8", rodada: 20, casa: "Leeds United", fora: "Manchester City" },
  { id: "pl-r20-9", rodada: 20, casa: "Manchester United", fora: "Newcastle" },
  // ——— Rodada 21 ———
  { id: "pl-r21-0", rodada: 21, casa: "Coventry City", fora: "Everton" },
  { id: "pl-r21-1", rodada: 21, casa: "Chelsea", fora: "Sunderland" },
  { id: "pl-r21-2", rodada: 21, casa: "Hull City", fora: "Arsenal" },
  { id: "pl-r21-3", rodada: 21, casa: "Liverpool", fora: "Crystal Palace" },
  { id: "pl-r21-4", rodada: 21, casa: "Manchester City", fora: "Nottingham Forest" },
  { id: "pl-r21-5", rodada: 21, casa: "Newcastle", fora: "Fulham" },
  { id: "pl-r21-6", rodada: 21, casa: "Aston Villa", fora: "Manchester United" },
  { id: "pl-r21-7", rodada: 21, casa: "Bournemouth", fora: "Ipswich Town" },
  { id: "pl-r21-8", rodada: 21, casa: "Tottenham", fora: "Leeds United" },
  { id: "pl-r21-9", rodada: 21, casa: "Brentford", fora: "Brighton" },
  // ——— Rodada 22 ———
  { id: "pl-r22-0", rodada: 22, casa: "Fulham", fora: "Aston Villa" },
  { id: "pl-r22-1", rodada: 22, casa: "Ipswich Town", fora: "Hull City" },
  { id: "pl-r22-2", rodada: 22, casa: "Arsenal", fora: "Newcastle" },
  { id: "pl-r22-3", rodada: 22, casa: "Brighton", fora: "Manchester City" },
  { id: "pl-r22-4", rodada: 22, casa: "Crystal Palace", fora: "Tottenham" },
  { id: "pl-r22-5", rodada: 22, casa: "Everton", fora: "Brentford" },
  { id: "pl-r22-6", rodada: 22, casa: "Nottingham Forest", fora: "Bournemouth" },
  { id: "pl-r22-7", rodada: 22, casa: "Sunderland", fora: "Coventry City" },
  { id: "pl-r22-8", rodada: 22, casa: "Manchester United", fora: "Liverpool" },
  { id: "pl-r22-9", rodada: 22, casa: "Leeds United", fora: "Chelsea" },
  // ——— Rodada 23 ———
  { id: "pl-r23-0", rodada: 23, casa: "Liverpool", fora: "Everton" },
  { id: "pl-r23-1", rodada: 23, casa: "Aston Villa", fora: "Ipswich Town" },
  { id: "pl-r23-2", rodada: 23, casa: "Newcastle", fora: "Brighton" },
  { id: "pl-r23-3", rodada: 23, casa: "Chelsea", fora: "Nottingham Forest" },
  { id: "pl-r23-4", rodada: 23, casa: "Bournemouth", fora: "Fulham" },
  { id: "pl-r23-5", rodada: 23, casa: "Coventry City", fora: "Leeds United" },
  { id: "pl-r23-6", rodada: 23, casa: "Hull City", fora: "Crystal Palace" },
  { id: "pl-r23-7", rodada: 23, casa: "Tottenham", fora: "Sunderland" },
  { id: "pl-r23-8", rodada: 23, casa: "Manchester City", fora: "Arsenal" },
  { id: "pl-r23-9", rodada: 23, casa: "Brentford", fora: "Manchester United" },
  // ——— Rodada 24 ———
  { id: "pl-r24-0", rodada: 24, casa: "Arsenal", fora: "Liverpool" },
  { id: "pl-r24-1", rodada: 24, casa: "Brighton", fora: "Hull City" },
  { id: "pl-r24-2", rodada: 24, casa: "Crystal Palace", fora: "Coventry City" },
  { id: "pl-r24-3", rodada: 24, casa: "Everton", fora: "Newcastle" },
  { id: "pl-r24-4", rodada: 24, casa: "Fulham", fora: "Manchester City" },
  { id: "pl-r24-5", rodada: 24, casa: "Ipswich Town", fora: "Tottenham" },
  { id: "pl-r24-6", rodada: 24, casa: "Leeds United", fora: "Bournemouth" },
  { id: "pl-r24-7", rodada: 24, casa: "Manchester United", fora: "Chelsea" },
  { id: "pl-r24-8", rodada: 24, casa: "Nottingham Forest", fora: "Brentford" },
  { id: "pl-r24-9", rodada: 24, casa: "Sunderland", fora: "Aston Villa" },
  // ——— Rodada 25 ———
  { id: "pl-r25-0", rodada: 25, casa: "Aston Villa", fora: "Bournemouth" },
  { id: "pl-r25-1", rodada: 25, casa: "Coventry City", fora: "Liverpool" },
  { id: "pl-r25-2", rodada: 25, casa: "Crystal Palace", fora: "Brentford" },
  { id: "pl-r25-3", rodada: 25, casa: "Everton", fora: "Leeds United" },
  { id: "pl-r25-4", rodada: 25, casa: "Fulham", fora: "Nottingham Forest" },
  { id: "pl-r25-5", rodada: 25, casa: "Hull City", fora: "Sunderland" },
  { id: "pl-r25-6", rodada: 25, casa: "Ipswich Town", fora: "Arsenal" },
  { id: "pl-r25-7", rodada: 25, casa: "Manchester United", fora: "Brighton" },
  { id: "pl-r25-8", rodada: 25, casa: "Newcastle", fora: "Chelsea" },
  { id: "pl-r25-9", rodada: 25, casa: "Tottenham", fora: "Manchester City" },
  // ——— Rodada 26 ———
  { id: "pl-r26-0", rodada: 26, casa: "Bournemouth", fora: "Crystal Palace" },
  { id: "pl-r26-1", rodada: 26, casa: "Arsenal", fora: "Fulham" },
  { id: "pl-r26-2", rodada: 26, casa: "Brentford", fora: "Coventry City" },
  { id: "pl-r26-3", rodada: 26, casa: "Brighton", fora: "Tottenham" },
  { id: "pl-r26-4", rodada: 26, casa: "Chelsea", fora: "Ipswich Town" },
  { id: "pl-r26-5", rodada: 26, casa: "Leeds United", fora: "Aston Villa" },
  { id: "pl-r26-6", rodada: 26, casa: "Liverpool", fora: "Hull City" },
  { id: "pl-r26-7", rodada: 26, casa: "Manchester City", fora: "Newcastle" },
  { id: "pl-r26-8", rodada: 26, casa: "Nottingham Forest", fora: "Manchester United" },
  { id: "pl-r26-9", rodada: 26, casa: "Sunderland", fora: "Everton" },
  // ——— Rodada 27 ———
  { id: "pl-r27-0", rodada: 27, casa: "Aston Villa", fora: "Chelsea" },
  { id: "pl-r27-1", rodada: 27, casa: "Coventry City", fora: "Bournemouth" },
  { id: "pl-r27-2", rodada: 27, casa: "Crystal Palace", fora: "Sunderland" },
  { id: "pl-r27-3", rodada: 27, casa: "Everton", fora: "Nottingham Forest" },
  { id: "pl-r27-4", rodada: 27, casa: "Fulham", fora: "Leeds United" },
  { id: "pl-r27-5", rodada: 27, casa: "Hull City", fora: "Manchester City" },
  { id: "pl-r27-6", rodada: 27, casa: "Ipswich Town", fora: "Brighton" },
  { id: "pl-r27-7", rodada: 27, casa: "Manchester United", fora: "Arsenal" },
  { id: "pl-r27-8", rodada: 27, casa: "Newcastle", fora: "Brentford" },
  { id: "pl-r27-9", rodada: 27, casa: "Tottenham", fora: "Liverpool" },
  // ——— Rodada 28 ———
  { id: "pl-r28-0", rodada: 28, casa: "Bournemouth", fora: "Tottenham" },
  { id: "pl-r28-1", rodada: 28, casa: "Arsenal", fora: "Crystal Palace" },
  { id: "pl-r28-2", rodada: 28, casa: "Brentford", fora: "Ipswich Town" },
  { id: "pl-r28-3", rodada: 28, casa: "Brighton", fora: "Fulham" },
  { id: "pl-r28-4", rodada: 28, casa: "Chelsea", fora: "Coventry City" },
  { id: "pl-r28-5", rodada: 28, casa: "Leeds United", fora: "Hull City" },
  { id: "pl-r28-6", rodada: 28, casa: "Liverpool", fora: "Aston Villa" },
  { id: "pl-r28-7", rodada: 28, casa: "Manchester City", fora: "Everton" },
  { id: "pl-r28-8", rodada: 28, casa: "Nottingham Forest", fora: "Newcastle" },
  { id: "pl-r28-9", rodada: 28, casa: "Sunderland", fora: "Manchester United" },
  // ——— Rodada 29 ———
  { id: "pl-r29-0", rodada: 29, casa: "Bournemouth", fora: "Newcastle" },
  { id: "pl-r29-1", rodada: 29, casa: "Aston Villa", fora: "Hull City" },
  { id: "pl-r29-2", rodada: 29, casa: "Chelsea", fora: "Arsenal" },
  { id: "pl-r29-3", rodada: 29, casa: "Coventry City", fora: "Manchester City" },
  { id: "pl-r29-4", rodada: 29, casa: "Crystal Palace", fora: "Fulham" },
  { id: "pl-r29-5", rodada: 29, casa: "Leeds United", fora: "Brighton" },
  { id: "pl-r29-6", rodada: 29, casa: "Liverpool", fora: "Ipswich Town" },
  { id: "pl-r29-7", rodada: 29, casa: "Manchester United", fora: "Everton" },
  { id: "pl-r29-8", rodada: 29, casa: "Sunderland", fora: "Brentford" },
  { id: "pl-r29-9", rodada: 29, casa: "Tottenham", fora: "Nottingham Forest" },
  // ——— Rodada 30 ———
  { id: "pl-r30-0", rodada: 30, casa: "Arsenal", fora: "Sunderland" },
  { id: "pl-r30-1", rodada: 30, casa: "Brentford", fora: "Bournemouth" },
  { id: "pl-r30-2", rodada: 30, casa: "Brighton", fora: "Coventry City" },
  { id: "pl-r30-3", rodada: 30, casa: "Everton", fora: "Tottenham" },
  { id: "pl-r30-4", rodada: 30, casa: "Fulham", fora: "Liverpool" },
  { id: "pl-r30-5", rodada: 30, casa: "Hull City", fora: "Chelsea" },
  { id: "pl-r30-6", rodada: 30, casa: "Ipswich Town", fora: "Crystal Palace" },
  { id: "pl-r30-7", rodada: 30, casa: "Manchester City", fora: "Manchester United" },
  { id: "pl-r30-8", rodada: 30, casa: "Newcastle", fora: "Leeds United" },
  { id: "pl-r30-9", rodada: 30, casa: "Nottingham Forest", fora: "Aston Villa" },
  // ——— Rodada 31 ———
  { id: "pl-r31-0", rodada: 31, casa: "Bournemouth", fora: "Manchester City" },
  { id: "pl-r31-1", rodada: 31, casa: "Aston Villa", fora: "Brighton" },
  { id: "pl-r31-2", rodada: 31, casa: "Chelsea", fora: "Fulham" },
  { id: "pl-r31-3", rodada: 31, casa: "Coventry City", fora: "Arsenal" },
  { id: "pl-r31-4", rodada: 31, casa: "Crystal Palace", fora: "Everton" },
  { id: "pl-r31-5", rodada: 31, casa: "Leeds United", fora: "Nottingham Forest" },
  { id: "pl-r31-6", rodada: 31, casa: "Liverpool", fora: "Newcastle" },
  { id: "pl-r31-7", rodada: 31, casa: "Manchester United", fora: "Hull City" },
  { id: "pl-r31-8", rodada: 31, casa: "Sunderland", fora: "Ipswich Town" },
  { id: "pl-r31-9", rodada: 31, casa: "Tottenham", fora: "Brentford" },
  // ——— Rodada 32 ———
  { id: "pl-r32-0", rodada: 32, casa: "Arsenal", fora: "Aston Villa" },
  { id: "pl-r32-1", rodada: 32, casa: "Brentford", fora: "Leeds United" },
  { id: "pl-r32-2", rodada: 32, casa: "Brighton", fora: "Chelsea" },
  { id: "pl-r32-3", rodada: 32, casa: "Everton", fora: "Bournemouth" },
  { id: "pl-r32-4", rodada: 32, casa: "Fulham", fora: "Sunderland" },
  { id: "pl-r32-5", rodada: 32, casa: "Hull City", fora: "Coventry City" },
  { id: "pl-r32-6", rodada: 32, casa: "Ipswich Town", fora: "Manchester United" },
  { id: "pl-r32-7", rodada: 32, casa: "Manchester City", fora: "Crystal Palace" },
  { id: "pl-r32-8", rodada: 32, casa: "Newcastle", fora: "Tottenham" },
  { id: "pl-r32-9", rodada: 32, casa: "Nottingham Forest", fora: "Liverpool" },
  // ——— Rodada 33 ———
  { id: "pl-r33-0", rodada: 33, casa: "Bournemouth", fora: "Arsenal" },
  { id: "pl-r33-1", rodada: 33, casa: "Aston Villa", fora: "Coventry City" },
  { id: "pl-r33-2", rodada: 33, casa: "Brentford", fora: "Fulham" },
  { id: "pl-r33-3", rodada: 33, casa: "Chelsea", fora: "Manchester City" },
  { id: "pl-r33-4", rodada: 33, casa: "Everton", fora: "Brighton" },
  { id: "pl-r33-5", rodada: 33, casa: "Leeds United", fora: "Liverpool" },
  { id: "pl-r33-6", rodada: 33, casa: "Manchester United", fora: "Crystal Palace" },
  { id: "pl-r33-7", rodada: 33, casa: "Newcastle", fora: "Ipswich Town" },
  { id: "pl-r33-8", rodada: 33, casa: "Nottingham Forest", fora: "Sunderland" },
  { id: "pl-r33-9", rodada: 33, casa: "Tottenham", fora: "Hull City" },
  // ——— Rodada 34 ———
  { id: "pl-r34-0", rodada: 34, casa: "Arsenal", fora: "Tottenham" },
  { id: "pl-r34-1", rodada: 34, casa: "Brighton", fora: "Nottingham Forest" },
  { id: "pl-r34-2", rodada: 34, casa: "Coventry City", fora: "Manchester United" },
  { id: "pl-r34-3", rodada: 34, casa: "Crystal Palace", fora: "Aston Villa" },
  { id: "pl-r34-4", rodada: 34, casa: "Fulham", fora: "Everton" },
  { id: "pl-r34-5", rodada: 34, casa: "Hull City", fora: "Bournemouth" },
  { id: "pl-r34-6", rodada: 34, casa: "Ipswich Town", fora: "Leeds United" },
  { id: "pl-r34-7", rodada: 34, casa: "Liverpool", fora: "Chelsea" },
  { id: "pl-r34-8", rodada: 34, casa: "Manchester City", fora: "Brentford" },
  { id: "pl-r34-9", rodada: 34, casa: "Sunderland", fora: "Newcastle" },
  // ——— Rodada 35 ———
  { id: "pl-r35-0", rodada: 35, casa: "Bournemouth", fora: "Manchester United" },
  { id: "pl-r35-1", rodada: 35, casa: "Brentford", fora: "Aston Villa" },
  { id: "pl-r35-2", rodada: 35, casa: "Brighton", fora: "Sunderland" },
  { id: "pl-r35-3", rodada: 35, casa: "Everton", fora: "Hull City" },
  { id: "pl-r35-4", rodada: 35, casa: "Fulham", fora: "Ipswich Town" },
  { id: "pl-r35-5", rodada: 35, casa: "Leeds United", fora: "Arsenal" },
  { id: "pl-r35-6", rodada: 35, casa: "Manchester City", fora: "Liverpool" },
  { id: "pl-r35-7", rodada: 35, casa: "Newcastle", fora: "Coventry City" },
  { id: "pl-r35-8", rodada: 35, casa: "Nottingham Forest", fora: "Crystal Palace" },
  { id: "pl-r35-9", rodada: 35, casa: "Tottenham", fora: "Chelsea" },
  // ——— Rodada 36 ———
  { id: "pl-r36-0", rodada: 36, casa: "Arsenal", fora: "Nottingham Forest" },
  { id: "pl-r36-1", rodada: 36, casa: "Aston Villa", fora: "Newcastle" },
  { id: "pl-r36-2", rodada: 36, casa: "Chelsea", fora: "Everton" },
  { id: "pl-r36-3", rodada: 36, casa: "Coventry City", fora: "Tottenham" },
  { id: "pl-r36-4", rodada: 36, casa: "Crystal Palace", fora: "Brighton" },
  { id: "pl-r36-5", rodada: 36, casa: "Hull City", fora: "Fulham" },
  { id: "pl-r36-6", rodada: 36, casa: "Ipswich Town", fora: "Manchester City" },
  { id: "pl-r36-7", rodada: 36, casa: "Liverpool", fora: "Brentford" },
  { id: "pl-r36-8", rodada: 36, casa: "Manchester United", fora: "Leeds United" },
  { id: "pl-r36-9", rodada: 36, casa: "Sunderland", fora: "Bournemouth" },
  // ——— Rodada 37 ———
  { id: "pl-r37-0", rodada: 37, casa: "Bournemouth", fora: "Chelsea" },
  { id: "pl-r37-1", rodada: 37, casa: "Brentford", fora: "Hull City" },
  { id: "pl-r37-2", rodada: 37, casa: "Brighton", fora: "Liverpool" },
  { id: "pl-r37-3", rodada: 37, casa: "Everton", fora: "Arsenal" },
  { id: "pl-r37-4", rodada: 37, casa: "Fulham", fora: "Coventry City" },
  { id: "pl-r37-5", rodada: 37, casa: "Leeds United", fora: "Sunderland" },
  { id: "pl-r37-6", rodada: 37, casa: "Manchester City", fora: "Aston Villa" },
  { id: "pl-r37-7", rodada: 37, casa: "Newcastle", fora: "Crystal Palace" },
  { id: "pl-r37-8", rodada: 37, casa: "Nottingham Forest", fora: "Ipswich Town" },
  { id: "pl-r37-9", rodada: 37, casa: "Tottenham", fora: "Manchester United" },
  // ——— Rodada 38 ———
  { id: "pl-r38-0", rodada: 38, casa: "Arsenal", fora: "Brighton" },
  { id: "pl-r38-1", rodada: 38, casa: "Aston Villa", fora: "Tottenham" },
  { id: "pl-r38-2", rodada: 38, casa: "Chelsea", fora: "Brentford" },
  { id: "pl-r38-3", rodada: 38, casa: "Coventry City", fora: "Nottingham Forest" },
  { id: "pl-r38-4", rodada: 38, casa: "Crystal Palace", fora: "Leeds United" },
  { id: "pl-r38-5", rodada: 38, casa: "Hull City", fora: "Newcastle" },
  { id: "pl-r38-6", rodada: 38, casa: "Ipswich Town", fora: "Everton" },
  { id: "pl-r38-7", rodada: 38, casa: "Liverpool", fora: "Bournemouth" },
  { id: "pl-r38-8", rodada: 38, casa: "Manchester United", fora: "Fulham" },
  { id: "pl-r38-9", rodada: 38, casa: "Sunderland", fora: "Manchester City" },
];

/** Placares oficiais (160 jogos; atualizado em 22/12/2026). */
export const PLACARES_OFICIAIS_PL = {
  "pl-r1-0": { casa: 3, fora: 0 },
  "pl-r1-1": { casa: 2, fora: 0 },
  "pl-r1-2": { casa: 2, fora: 0 },
  "pl-r1-3": { casa: 2, fora: 1 },
  "pl-r1-4": { casa: 0, fora: 1 },
  "pl-r1-5": { casa: 3, fora: 0 },
  "pl-r1-6": { casa: 4, fora: 0 },
  "pl-r1-7": { casa: 2, fora: 1 },
  "pl-r1-8": { casa: 2, fora: 2 },
  "pl-r1-9": { casa: 2, fora: 3 },
  "pl-r2-0": { casa: 1, fora: 4 },
  "pl-r2-1": { casa: 2, fora: 2 },
  "pl-r2-2": { casa: 1, fora: 1 },
  "pl-r2-3": { casa: 0, fora: 1 },
  "pl-r2-4": { casa: 0, fora: 2 },
  "pl-r2-5": { casa: 4, fora: 3 },
  "pl-r2-6": { casa: 1, fora: 1 },
  "pl-r2-7": { casa: 1, fora: 0 },
  "pl-r2-8": { casa: 5, fora: 2 },
  "pl-r2-9": { casa: 0, fora: 1 },
  "pl-r3-0": { casa: 0, fora: 2 },
  "pl-r3-1": { casa: 2, fora: 2 },
  "pl-r3-2": { casa: 1, fora: 1 },
  "pl-r3-3": { casa: 1, fora: 1 },
  "pl-r3-4": { casa: 2, fora: 3 },
  "pl-r3-5": { casa: 1, fora: 0 },
  "pl-r3-6": { casa: 0, fora: 0 },
  "pl-r3-7": { casa: 0, fora: 0 },
  "pl-r3-8": { casa: 2, fora: 2 },
  "pl-r3-9": { casa: 2, fora: 1 },
  "pl-r4-0": { casa: 2, fora: 2 },
  "pl-r4-1": { casa: 1, fora: 2 },
  "pl-r4-2": { casa: 2, fora: 2 },
  "pl-r4-3": { casa: 2, fora: 3 },
  "pl-r4-4": { casa: 0, fora: 0 },
  "pl-r4-5": { casa: 0, fora: 0 },
  "pl-r4-6": { casa: 0, fora: 2 },
  "pl-r4-7": { casa: 0, fora: 5 },
  "pl-r4-8": { casa: 0, fora: 1 },
  "pl-r4-9": { casa: 4, fora: 1 },
  "pl-r5-0": { casa: 3, fora: 0 },
  "pl-r5-1": { casa: 2, fora: 3 },
  "pl-r5-2": { casa: 3, fora: 0 },
  "pl-r5-3": { casa: 1, fora: 0 },
  "pl-r5-4": { casa: 2, fora: 1 },
  "pl-r5-5": { casa: 0, fora: 1 },
  "pl-r5-6": { casa: 0, fora: 1 },
  "pl-r5-7": { casa: 0, fora: 0 },
  "pl-r5-8": { casa: 5, fora: 3 },
  "pl-r5-9": { casa: 1, fora: 1 },
  "pl-r6-0": { casa: 2, fora: 1 },
  "pl-r6-1": { casa: 2, fora: 2 },
  "pl-r6-2": { casa: 5, fora: 1 },
  "pl-r6-3": { casa: 2, fora: 1 },
  "pl-r6-4": { casa: 0, fora: 2 },
  "pl-r6-5": { casa: 1, fora: 1 },
  "pl-r6-6": { casa: 3, fora: 1 },
  "pl-r6-7": { casa: 2, fora: 2 },
  "pl-r6-8": { casa: 0, fora: 3 },
  "pl-r6-9": { casa: 4, fora: 1 },
  "pl-r7-0": { casa: 0, fora: 2 },
  "pl-r7-1": { casa: 1, fora: 2 },
  "pl-r7-2": { casa: 1, fora: 0 },
  "pl-r7-3": { casa: 3, fora: 2 },
  "pl-r7-4": { casa: 0, fora: 1 },
  "pl-r7-5": { casa: 2, fora: 0 },
  "pl-r7-6": { casa: 5, fora: 0 },
  "pl-r7-7": { casa: 1, fora: 1 },
  "pl-r7-8": { casa: 0, fora: 1 },
  "pl-r7-9": { casa: 3, fora: 1 },
  "pl-r8-0": { casa: 1, fora: 1 },
  "pl-r8-1": { casa: 2, fora: 1 },
  "pl-r8-2": { casa: 2, fora: 0 },
  "pl-r8-3": { casa: 0, fora: 1 },
  "pl-r8-4": { casa: 0, fora: 2 },
  "pl-r8-5": { casa: 0, fora: 2 },
  "pl-r8-6": { casa: 1, fora: 1 },
  "pl-r8-7": { casa: 2, fora: 0 },
  "pl-r8-8": { casa: 0, fora: 3 },
  "pl-r8-9": { casa: 0, fora: 0 },
  "pl-r9-0": { casa: 2, fora: 0 },
  "pl-r9-1": { casa: 2, fora: 0 },
  "pl-r9-2": { casa: 2, fora: 0 },
  "pl-r9-3": { casa: 3, fora: 1 },
  "pl-r9-4": { casa: 2, fora: 2 },
  "pl-r9-5": { casa: 0, fora: 1 },
  "pl-r9-6": { casa: 2, fora: 0 },
  "pl-r9-7": { casa: 1, fora: 1 },
  "pl-r9-8": { casa: 0, fora: 1 },
  "pl-r9-9": { casa: 0, fora: 1 },
  "pl-r10-0": { casa: 3, fora: 1 },
  "pl-r10-1": { casa: 1, fora: 0 },
  "pl-r10-2": { casa: 1, fora: 0 },
  "pl-r10-3": { casa: 1, fora: 1 },
  "pl-r10-4": { casa: 3, fora: 1 },
  "pl-r10-5": { casa: 2, fora: 0 },
  "pl-r10-6": { casa: 1, fora: 3 },
  "pl-r10-7": { casa: 1, fora: 2 },
  "pl-r10-8": { casa: 1, fora: 0 },
  "pl-r10-9": { casa: 4, fora: 4 },
  "pl-r11-0": { casa: 1, fora: 1 },
  "pl-r11-1": { casa: 2, fora: 0 },
  "pl-r11-2": { casa: 0, fora: 0 },
  "pl-r11-3": { casa: 1, fora: 4 },
  "pl-r11-4": { casa: 3, fora: 2 },
  "pl-r11-5": { casa: 2, fora: 0 },
  "pl-r11-6": { casa: 2, fora: 2 },
  "pl-r11-7": { casa: 2, fora: 0 },
  "pl-r11-8": { casa: 4, fora: 0 },
  "pl-r11-9": { casa: 4, fora: 0 },
  "pl-r12-0": { casa: 3, fora: 2 },
  "pl-r12-1": { casa: 3, fora: 0 },
  "pl-r12-2": { casa: 0, fora: 4 },
  "pl-r12-3": { casa: 2, fora: 2 },
  "pl-r12-4": { casa: 1, fora: 1 },
  "pl-r12-5": { casa: 0, fora: 1 },
  "pl-r12-6": { casa: 2, fora: 3 },
  "pl-r12-7": { casa: 1, fora: 2 },
  "pl-r12-8": { casa: 0, fora: 2 },
  "pl-r12-9": { casa: 2, fora: 2 },
  "pl-r13-0": { casa: 2, fora: 0 },
  "pl-r13-1": { casa: 2, fora: 1 },
  "pl-r13-2": { casa: 1, fora: 1 },
  "pl-r13-3": { casa: 2, fora: 1 },
  "pl-r13-4": { casa: 2, fora: 0 },
  "pl-r13-5": { casa: 0, fora: 0 },
  "pl-r13-6": { casa: 2, fora: 1 },
  "pl-r13-7": { casa: 1, fora: 1 },
  "pl-r13-8": { casa: 2, fora: 1 },
  "pl-r13-9": { casa: 1, fora: 1 },
  "pl-r14-0": { casa: 3, fora: 0 },
  "pl-r14-1": { casa: 0, fora: 2 },
  "pl-r14-2": { casa: 3, fora: 3 },
  "pl-r14-3": { casa: 2, fora: 1 },
  "pl-r14-4": { casa: 3, fora: 1 },
  "pl-r14-5": { casa: 0, fora: 0 },
  "pl-r14-6": { casa: 1, fora: 1 },
  "pl-r14-7": { casa: 2, fora: 2 },
  "pl-r14-8": { casa: 0, fora: 1 },
  "pl-r14-9": { casa: 1, fora: 1 },
  "pl-r15-0": { casa: 0, fora: 2 },
  "pl-r15-1": { casa: 0, fora: 3 },
  "pl-r15-2": { casa: 0, fora: 0 },
  "pl-r15-3": { casa: 3, fora: 3 },
  "pl-r15-4": { casa: 4, fora: 1 },
  "pl-r15-5": { casa: 2, fora: 1 },
  "pl-r15-6": { casa: 2, fora: 2 },
  "pl-r15-7": { casa: 0, fora: 6 },
  "pl-r15-8": { casa: 2, fora: 1 },
  "pl-r15-9": { casa: 2, fora: 0 },
  "pl-r16-0": { casa: 1, fora: 4 },
  "pl-r16-1": { casa: 1, fora: 1 },
  "pl-r16-2": { casa: 3, fora: 0 },
  "pl-r16-3": { casa: 2, fora: 1 },
  "pl-r16-4": { casa: 2, fora: 1 },
  "pl-r16-5": { casa: 4, fora: 0 },
  "pl-r16-6": { casa: 2, fora: 1 },
  "pl-r16-7": { casa: 2, fora: 2 },
  "pl-r16-8": { casa: 3, fora: 2 },
  "pl-r16-9": { casa: 0, fora: 2 },
};
export function placarPlEhOficial(id) {
  return Object.prototype.hasOwnProperty.call(PLACARES_OFICIAIS_PL, id);
}

export function jogosDaRodadaPl(rodada) {
  return JOGOS_PL.filter((j) => j.rodada === rodada);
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
  };
}

function placarValido(p) {
  return p && p.casa != null && p.fora != null;
}

/**
 * Confronto direto entre clubes ainda empatados em pts/SG/GP (Regra C.17):
 * pontos nos jogos entre eles → gols marcados como visitante nesses jogos → nome.
 */
function ordenarPorConfrontoDireto(grupo, placares) {
  const nomes = new Set(grupo.map((r) => r.nome));
  const h2h = Object.fromEntries(grupo.map((r) => [r.nome, { pts: 0, golsFora: 0 }]));

  for (const jogo of JOGOS_PL) {
    if (!nomes.has(jogo.casa) || !nomes.has(jogo.fora)) continue;
    const p = placares[jogo.id];
    if (!placarValido(p)) continue;
    h2h[jogo.fora].golsFora += p.fora;
    if (p.casa > p.fora) h2h[jogo.casa].pts += 3;
    else if (p.casa < p.fora) h2h[jogo.fora].pts += 3;
    else {
      h2h[jogo.casa].pts += 1;
      h2h[jogo.fora].pts += 1;
    }
  }

  return [...grupo].sort((a, b) => {
    const ha = h2h[a.nome];
    const hb = h2h[b.nome];
    if (hb.pts !== ha.pts) return hb.pts - ha.pts;
    if (hb.golsFora !== ha.golsFora) return hb.golsFora - ha.golsFora;
    return a.nome.localeCompare(b.nome, "pt");
  });
}

/**
 * Classificação a partir dos placares preenchidos.
 * Premier League: pts → SG → GP → confronto direto (pts, gols fora) → nome.
 * (Oficialmente o confronto direto só decide título, vagas europeias e rebaixamento;
 * aqui vale para qualquer posição, para a ordem ficar determinística.)
 */
export function calcularTabelaPl(placares) {
  const mapa = Object.fromEntries(TIMES_PL.map((n) => [n, linhaVazia(n)]));

  for (const jogo of JOGOS_PL) {
    const p = placares[jogo.id];
    if (!placarValido(p)) continue;
    const casa = mapa[jogo.casa];
    const fora = mapa[jogo.fora];
    if (!casa || !fora) continue;

    casa.j += 1;
    fora.j += 1;
    casa.gp += p.casa;
    casa.gc += p.fora;
    fora.gp += p.fora;
    fora.gc += p.casa;
    casa.sg = casa.gp - casa.gc;
    fora.sg = fora.gp - fora.gc;

    if (p.casa > p.fora) {
      casa.v += 1;
      casa.pts += 3;
      fora.d += 1;
    } else if (p.casa < p.fora) {
      fora.v += 1;
      fora.pts += 3;
      casa.d += 1;
    } else {
      casa.e += 1;
      fora.e += 1;
      casa.pts += 1;
      fora.pts += 1;
    }
  }

  const ordenada = Object.values(mapa).sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if (b.sg !== a.sg) return b.sg - a.sg;
    return b.gp - a.gp;
  });

  const tabela = [];
  for (let i = 0; i < ordenada.length; ) {
    let k = i + 1;
    while (
      k < ordenada.length &&
      ordenada[k].pts === ordenada[i].pts &&
      ordenada[k].sg === ordenada[i].sg &&
      ordenada[k].gp === ordenada[i].gp
    ) {
      k += 1;
    }
    const grupo = ordenada.slice(i, k);
    tabela.push(...(grupo.length > 1 ? ordenarPorConfrontoDireto(grupo, placares) : grupo));
    i = k;
  }
  return tabela;
}

/**
 * Zona (vagas 2027/28): 1–4 Champions League, 5 Europa League, 6 Conference League,
 * 18–20 rebaixamento. Fixas por posição: na vida real os campeões da FA Cup (UEL) e da
 * EFL Cup (UECL) e a European Performance Spot (5º na UCL) podem deslocar as vagas.
 */
export function zonaClassificacaoPl(pos) {
  if (pos <= 4) return "ucl";
  if (pos === 5) return "uel";
  if (pos === 6) return "uecl";
  if (pos >= 18) return "rebaixamento";
  return "meio";
}
