/** Clubes da CONMEBOL fora de Brasil e Argentina. Ver o typedef `Time` em ./index.js. */
const CONMEBOL = [
  // Bolívia
  { id: "always-ready", nome: "Always Ready", curto: "Always Ready", pais: "BOL" },
  { id: "bolivar", nome: "Bolívar", curto: "Bolívar", pais: "BOL" },
  { id: "real-potosi", nome: "Real Potosí", curto: "Real Potosí", pais: "BOL" },
  { id: "the-strongest", nome: "The Strongest", curto: "The Strongest", pais: "BOL" },
  // Chile
  { id: "coquimbo-unido", nome: "Coquimbo Unido", curto: "Coquimbo Unido", pais: "CHI" },
  { id: "universidad-catolica-chi", nome: "Universidad Católica", curto: "Universidad Católica", pais: "CHI" },
  { id: "colo-colo", nome: "Colo-Colo", curto: "Colo-Colo", pais: "CHI" },
  { id: "everton-chi", nome: "Everton de Viña del Mar", curto: "Everton (CHI)", pais: "CHI" },
  { id: "universidad-de-chile", nome: "Universidad de Chile", curto: "Universidad de Chile", pais: "CHI" },
  // Colômbia
  { id: "deportes-tolima", nome: "Deportes Tolima", curto: "Deportes Tolima", pais: "COL" },
  { id: "independiente-medellin", nome: "Independiente Medellín", curto: "Independiente Medellín", pais: "COL" },
  { id: "independiente-santa-fe", nome: "Independiente Santa Fe", curto: "Santa Fe", pais: "COL" },
  { id: "junior", nome: "Junior", curto: "Junior", pais: "COL" },
  { id: "america-de-cali", nome: "América de Cali", curto: "América de Cali", pais: "COL" },
  { id: "atletico-nacional", nome: "Atlético Nacional", curto: "Atlético Nacional", pais: "COL" },
  // Equador
  { id: "barcelona-sc", nome: "Barcelona SC", curto: "Barcelona SC", pais: "ECU" },
  { id: "independiente-del-valle", nome: "Independiente del Valle", curto: "Independiente del Valle", pais: "ECU" },
  { id: "ldu-quito", nome: "LDU Quito", curto: "LDU", pais: "ECU" },
  { id: "macara", nome: "Macará", curto: "Macará", pais: "ECU" },
  { id: "aucas", nome: "SD Aucas", curto: "Aucas", pais: "ECU" },
  { id: "universidad-catolica-ecu", nome: "Universidad Católica (Quito)", curto: "U. Católica (ECU)", pais: "ECU" },
  // Paraguai
  { id: "cerro-porteno", nome: "Cerro Porteño", curto: "Cerro Porteño", pais: "PAR" },
  { id: "libertad", nome: "Libertad", curto: "Libertad", pais: "PAR" },
  { id: "olimpia", nome: "Olimpia", curto: "Olimpia", pais: "PAR" },
  { id: "nacional-par", nome: "Club Nacional (Asunción)", curto: "Nacional (PAR)", pais: "PAR" },
  { id: "recoleta", nome: "Recoleta FC", curto: "Recoleta", pais: "PAR" },
  // Peru
  { id: "cienciano", nome: "Cienciano", curto: "Cienciano", pais: "PER" },
  { id: "cusco", nome: "Cusco FC", curto: "Cusco", pais: "PER" },
  { id: "sporting-cristal", nome: "Sporting Cristal", curto: "Sporting Cristal", pais: "PER" },
  { id: "universitario", nome: "Universitario", curto: "Universitario", pais: "PER" },
  { id: "alianza-lima", nome: "Alianza Lima", curto: "Alianza Lima", pais: "PER" },
  { id: "melgar", nome: "FBC Melgar", curto: "Melgar", pais: "PER" },
  { id: "sport-huancayo", nome: "Sport Huancayo", curto: "Sport Huancayo", pais: "PER" },
  // Uruguai
  { id: "montevideo-city-torque", nome: "Montevideo City Torque", curto: "Torque", pais: "URU" },
  { id: "nacional-uru", nome: "Nacional", curto: "Nacional", pais: "URU" },
  { id: "liverpool-uru", nome: "Liverpool (Montevidéu)", curto: "Liverpool (URU)", pais: "URU" },
  { id: "penarol", nome: "Peñarol", curto: "Peñarol", pais: "URU" },
  // Venezuela
  { id: "deportivo-la-guaira", nome: "Deportivo La Guaira", curto: "Deportivo La Guaira", pais: "VEN" },
  { id: "universidad-central", nome: "Universidad Central", curto: "Universidad Central", pais: "VEN" },
  { id: "carabobo", nome: "Carabobo FC", curto: "Carabobo", pais: "VEN" },
  { id: "deportivo-tachira", nome: "Deportivo Táchira", curto: "Deportivo Táchira", pais: "VEN" },
  { id: "metropolitanos", nome: "Metropolitanos FC", curto: "Metropolitanos", pais: "VEN" },
];

export default CONMEBOL;
