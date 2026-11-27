import { escudosPorNome } from "./escudos";
import { escudoSulaPorNome } from "./escudosSulAmericana";
import riverPlate from "./assets/River_Plate.png";
import bocaJuniors from "./assets/boca-juniors-footballlogos-org.png";
import lanus from "./assets/lanus-footballlogos-org.png";
import rosarioCentral from "./assets/rosario-central-footballlogos-org.png";
import independienteRivadavia from "./assets/independiente-rivadava-footballlogos-org.png";
import argentinosJuniors from "./assets/argentinos-juniors-wikimedia.png";
import barracasCentral from "./assets/barracas-central-wikimedia.png";
import belgrano from "./assets/belgrano-cordoba-wikimedia.png";
import defensaYJusticia from "./assets/defensa-y-justicia-wikimedia.png";
import gimnasiaLaPlata from "./assets/gimnasia-la-plata-wikimedia.png";
import gimnasiaMendoza from "./assets/gimnasia-mendoza-wikimedia.png";
import huracan from "./assets/huracan-wikimedia.png";
import independiente from "./assets/independiente-avellaneda-wikimedia.png";
import instituto from "./assets/instituto-cordoba-wikimedia.png";
import newells from "./assets/newells-old-boys-wikimedia.png";
import velez from "./assets/velez-sarsfield-wikimedia.png";

/** Escudos do Clausura; times sem entrada caem nos helpers base ou no placeholder. */
const EMBUTIDOS = {
  River: riverPlate,
  "River Plate": riverPlate,
  "Boca Juniors": bocaJuniors,
  Lanús: lanus,
  "Rosario Central": rosarioCentral,
  "Independiente Rivadavia": independienteRivadavia,
  Rivadavia: independienteRivadavia,
  "Argentinos Juniors": argentinosJuniors,
  "Barracas Central": barracasCentral,
  Belgrano: belgrano,
  "Defensa y Justicia": defensaYJusticia,
  Gimnasia: gimnasiaLaPlata,
  "Gimnasia Mendoza": gimnasiaMendoza,
  Huracán: huracan,
  Independiente: independiente, // Avellaneda (≠ del Valle / Medellín / Rivadavia)
  Instituto: instituto,
  "Newell's": newells,
  Vélez: velez,
};

const ALIASES = {
  "River Plate": "River",
  Boca: "Boca Juniors",
  Defensa: "Defensa y Justicia",
  Barracas: "Barracas Central",
  "Gimnasia LP": "Gimnasia",
  "Gimnasia La Plata": "Gimnasia",
  "Gimnasia (M)": "Gimnasia Mendoza",
  "Gimnasia de Mendoza": "Gimnasia Mendoza",
  Argentinos: "Argentinos Juniors",
  "Newells": "Newell's",
  "Newell's Old Boys": "Newell's",
};

export function escudoClausuraPorNome(nome) {
  if (!nome) return null;
  const alias = ALIASES[nome] || nome;
  return (
    EMBUTIDOS[nome] ||
    EMBUTIDOS[alias] ||
    escudosPorNome[alias] ||
    escudosPorNome[nome] ||
    escudoSulaPorNome(alias) ||
    escudoSulaPorNome(nome) ||
    null
  );
}
