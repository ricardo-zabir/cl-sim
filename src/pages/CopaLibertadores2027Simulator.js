import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";
import logoLibertadores from "../assets/copa-libertadores-logo.png";
import Escudo from "../components/Escudo";
import { idPorNome } from "../data/times/adaptadorNomes";
import {
  vencedorFinal,
  agregadoConfronto,
  placarKo,
  vencedorConfrontoDuplo,
  sortearOitavas,
  montarChaveamento,
} from "../knockoutLogic";
import {
  montarPreliminares2027,
  GRUPOS_OFICIAIS_2027,
  preliminaresConcluidas2027,
  resolverPotes2027,
  estadoInicialSorteio2027,
  sortearProximo2027,
  sortearPoteAtual2027,
  sortearTudo2027,
  gruposDoSorteio2027,
  sortearTime2027,
  podeDesfazer2027,
  desfazerUltimo2027,
  LETRAS_GRUPOS,
  slotFase3,
  SLOTS_FASE3,
  POTES_2027,
  CAMPEAO_2026,
  chaveJogoGrupo,
  gerarJogos,
  calcularTabela,
  gruposEstaoCompletos,
  obterClassificados,
  JOGOS_POR_RODADA_GRUPO,
  TOTAL_RODADAS_GRUPO,
} from "../liberta2027";
import {
  PLACARES_OFICIAIS_LIB27_PRELIM,
  PLACARES_OFICIAIS_LIB27_GRUPOS,
  PLACARES_OFICIAIS_LIB27_KO,
  placarLib27PrelimEhOficial,
  placarLib27GrupoEhOficial,
  placarLib27KoEhOficial,
} from "../liberta2027OficialPlacares";

const CHAVE_ESCUDOS = "libertadores-2027";
const EMAIL_CONTATO = "ricardofonseca.zabir@hotmail.com";
const CHAVE_PIX_TEMPLATE = "75df5998-b352-4f8b-a0c1-38bedec43b2c";

const escudoId = (nome) => idPorNome(CHAVE_ESCUDOS, nome);

// Distribuição simples para simular um gol:
// 40% -> 0, 30% -> 1, 20% -> 2, 5% -> 3, 3% -> 4, 1% -> 5, 1% -> 6
function sortearGolsSimulacao() {
  const r = Math.random() * 100;
  if (r < 40) return 0;
  if (r < 70) return 1;
  if (r < 90) return 2;
  if (r < 95) return 3;
  if (r < 98) return 4;
  if (r < 99) return 5;
  return 6;
}

function rotuloTime(t) {
  if (!t) return "—";
  if (!t.grupo) return t.nome;
  if (t.pos === 1) return `${t.nome} (1º grp. ${t.grupo})`;
  if (t.pos === 2) return `${t.nome} (2º grp. ${t.grupo})`;
  return `${t.nome} (grp. ${t.grupo})`;
}

function golsEquipe(placar, mandante, visitante, equipeNome) {
  if (!placar) return null;
  if (equipeNome === mandante?.nome) {
    return placar.casa == null ? null : placar.casa;
  }
  if (equipeNome === visitante?.nome) {
    return placar.fora == null ? null : placar.fora;
  }
  return null;
}

function ladoDoPlacar(mandante, visitante, equipeNome) {
  if (equipeNome === mandante?.nome) return "casa";
  if (equipeNome === visitante?.nome) return "fora";
  return null;
}

function chunkPares(lista) {
  const pares = [];
  for (let i = 0; i < lista.length; i += 2) {
    pares.push([lista[i], lista[i + 1]]);
  }
  return pares;
}

function atualizarPlacar(prev, id, lado, valor) {
  const n = valor === "" ? null : Number(valor);
  return {
    ...prev,
    [id]: {
      ...prev[id],
      [lado]: Number.isFinite(n) ? n : null,
    },
  };
}

const FASES_PRELIM = [
  {
    chave: "f1",
    titulo: "Fase 1",
    nota: "Seis clubes. Os vencedores seguem para a Fase 2.",
  },
  {
    chave: "f2",
    titulo: "Fase 2",
    nota: "Os três vencedores da Fase 1 encaram os clubes que entram aqui.",
  },
  {
    chave: "f3",
    titulo: "Fase 3",
    nota: "Os quatro vencedores (G1 a G4) vão para o pote 4 do sorteio dos grupos.",
  },
];

export default function CopaLibertadores2027Simulator() {
  const [fase, setFase] = useState("prelim");
  const gruposSaoOficiais = GRUPOS_OFICIAIS_2027 != null;
  const [prelimPlacares, setPrelimPlacares] = useState(() => ({
    ...PLACARES_OFICIAIS_LIB27_PRELIM,
  }));
  // Sorteio interativo dos grupos, amarrado aos classificados da Pré que o geraram.
  const [sorteio, setSorteio] = useState(null);
  const [avisoReinicio, setAvisoReinicio] = useState(false);
  const [placares, setPlacares] = useState(() => ({
    ...PLACARES_OFICIAIS_LIB27_GRUPOS,
  }));
  const [rodadaPorGrupo, setRodadaPorGrupo] = useState({});
  const [sorteioOitavas, setSorteioOitavas] = useState(null);
  const [koPlacares, setKoPlacares] = useState(() => ({
    ...PLACARES_OFICIAIS_LIB27_KO,
  }));
  const [pixCopiado, setPixCopiado] = useState(false);

  /* ——— Pré-Libertadores ——— */
  const prelim = useMemo(
    () => montarPreliminares2027(prelimPlacares),
    [prelimPlacares]
  );
  const prelimCompleta = prelim.classificados.every(Boolean);

  const handlePrelimChange = useCallback((id, lado, valor) => {
    if (placarLib27PrelimEhOficial(id)) return;
    setPrelimPlacares((prev) => atualizarPlacar(prev, id, lado, valor));
  }, []);

  /* ——— Grupos ——— */
  const prelimConcluida = preliminaresConcluidas2027(prelim.classificados);
  const chaveSorteio = prelimConcluida ? prelim.classificados.join("|") : "";
  const potesResolvidos = useMemo(
    () => (chaveSorteio ? resolverPotes2027(chaveSorteio.split("|")) : null),
    [chaveSorteio]
  );

  // Estado vigente: o guardado, se for destes classificados; senão, um sorteio zerado.
  const estadoSorteio = useMemo(() => {
    if (gruposSaoOficiais || !potesResolvidos) return null;
    if (sorteio && sorteio.chave === chaveSorteio) return sorteio.estado;
    return estadoInicialSorteio2027(potesResolvidos);
  }, [gruposSaoOficiais, potesResolvidos, sorteio, chaveSorteio]);

  // Grupos só valem depois que o usuário confirma o resultado do sorteio ("Avançar").
  const sorteioConfirmado = Boolean(
    sorteio && sorteio.chave === chaveSorteio && sorteio.confirmado && estadoSorteio?.concluido
  );
  const grupos = useMemo(
    () =>
      gruposSaoOficiais
        ? GRUPOS_OFICIAIS_2027
        : sorteioConfirmado
          ? gruposDoSorteio2027(estadoSorteio)
          : null,
    [gruposSaoOficiais, sorteioConfirmado, estadoSorteio]
  );

  const zerarFaseDeGrupos = useCallback(() => {
    setPlacares({ ...PLACARES_OFICIAIS_LIB27_GRUPOS });
    setRodadaPorGrupo({});
  }, []);

  // A Pré mudou depois do sorteio → o sorteio guardado perde a validade.
  useEffect(() => {
    if (!sorteio || sorteio.chave === chaveSorteio) return;
    setSorteio(null);
    zerarFaseDeGrupos();
    setAvisoReinicio(sorteio.estado.historico.length > 1);
  }, [sorteio, chaveSorteio, zerarFaseDeGrupos]);

  const avancarSorteio = useCallback(
    (passo) => {
      if (!estadoSorteio) return;
      setSorteio({ chave: chaveSorteio, estado: passo(estadoSorteio), confirmado: false });
      setAvisoReinicio(false);
    },
    [estadoSorteio, chaveSorteio]
  );

  const confirmarSorteio = useCallback(() => {
    if (!estadoSorteio?.concluido) return;
    setSorteio({ chave: chaveSorteio, estado: estadoSorteio, confirmado: true });
    zerarFaseDeGrupos();
  }, [estadoSorteio, chaveSorteio, zerarFaseDeGrupos]);

  const refazerSorteio = useCallback(() => {
    setSorteio(null);
    zerarFaseDeGrupos();
    setAvisoReinicio(false);
  }, [zerarFaseDeGrupos]);

  const mudarRodadaGrupo = useCallback((grupo, delta) => {
    setRodadaPorGrupo((prev) => {
      const cur = prev[grupo] ?? 0;
      const next = Math.max(0, Math.min(TOTAL_RODADAS_GRUPO - 1, cur + delta));
      return { ...prev, [grupo]: next };
    });
  }, []);

  const handleChange = (key, lado, valor) => {
    if (placarLib27GrupoEhOficial(key)) return;
    setPlacares((prev) => atualizarPlacar(prev, key, lado, valor));
  };

  const simularGrupo = useCallback(
    (grupo) => {
      const times = grupos?.[grupo];
      if (!times) return;

      const jogos = gerarJogos(times);
      setPlacares((prev) => {
        const next = { ...prev };
        let mudou = false;

        jogos.forEach((_, i) => {
          const key = chaveJogoGrupo(grupo, i);
          if (placarLib27GrupoEhOficial(key)) return;
          const cur = next[key] || {};
          const casaVazia = cur.casa == null;
          const foraVazia = cur.fora == null;
          if (!casaVazia && !foraVazia) return;

          mudou = true;
          next[key] = {
            ...cur,
            casa: casaVazia ? sortearGolsSimulacao() : cur.casa,
            fora: foraVazia ? sortearGolsSimulacao() : cur.fora,
          };
        });

        return mudou ? next : prev;
      });
    },
    [grupos]
  );

  const gruposCompletos = useMemo(
    () => Boolean(grupos) && gruposEstaoCompletos(grupos, placares),
    [grupos, placares]
  );
  const mataMataLiberado = gruposCompletos && prelimCompleta;

  /* ——— Mata-mata ——— */
  const classificados = useMemo(
    () => (mataMataLiberado ? obterClassificados(grupos, placares) : []),
    [mataMataLiberado, grupos, placares]
  );
  const chaveKey = useMemo(
    () => classificados.map((c) => `${c.grupo}-${c.pos}-${c.nome}`).join("|"),
    [classificados]
  );

  const sortearChaveOitavas = useCallback(() => {
    setSorteioOitavas(
      classificados.length === 16 ? sortearOitavas(classificados) : null
    );
    setKoPlacares({ ...PLACARES_OFICIAIS_LIB27_KO });
  }, [classificados]);

  // Classificação mudou → novo sorteio das oitavas e chave zerada (como na 2026).
  useEffect(() => {
    sortearChaveOitavas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chaveKey]);

  useEffect(() => {
    if (fase === "mataMata" && !mataMataLiberado) setFase("grupos");
  }, [fase, mataMataLiberado]);

  const handleKoChange = useCallback((id, lado, valor) => {
    if (placarLib27KoEhOficial(id)) return;
    setKoPlacares((prev) => atualizarPlacar(prev, id, lado, valor));
  }, []);

  const bracket = useMemo(
    () => montarChaveamento(sorteioOitavas, koPlacares),
    [sorteioOitavas, koPlacares]
  );

  const campeao = useMemo(() => {
    const final = bracket.f[0];
    if (!final?.sideA || !final?.sideB) return null;
    return vencedorFinal(final, koPlacares);
  }, [bracket.f, koPlacares]);

  const copiarChavePix = useCallback(async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(CHAVE_PIX_TEMPLATE);
      } else {
        const el = document.createElement("textarea");
        el.value = CHAVE_PIX_TEMPLATE;
        el.setAttribute("readonly", "");
        el.style.position = "absolute";
        el.style.left = "-9999px";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setPixCopiado(true);
      window.setTimeout(() => setPixCopiado(false), 1800);
    } catch (_err) {
      window.alert("Não foi possível copiar a chave Pix.");
    }
  }, []);

  /**
   * Confronto ida/volta (chave preliminar ou mata-mata).
   * `ctx`: { placares, onChange(id, lado, valor), ehOficial(id) }.
   */
  const renderSlotDuplo = (tie, ctx, opts = {}) => {
    const { disabled = false, aguardando = "Aguardando" } = opts;

    if (!tie?.sideA || !tie?.sideB || !tie?.ida || !tie?.volta) {
      if (tie?.rotuloA && tie?.rotuloB) {
        const nomeLado = (time, rotulo) => time?.nome ?? rotulo;
        const pendente = (time) => !time;
        return (
          <article
            key={tie.id}
            className="chave-slot chave-slot--tabjogo chave-slot--disabled"
          >
            <div className="chave-tabjogo__bg chave-tabjogo__bg--a" aria-hidden />
            <div className="chave-tabjogo__bg chave-tabjogo__bg--b" aria-hidden />
            {[
              [tie.sideA, tie.rotuloA, 1],
              [tie.sideB, tie.rotuloB, 2],
            ].map(([time, rotulo, row]) => (
              <React.Fragment key={row}>
                <Escudo
                  id={time ? escudoId(time.nome) : null}
                  nome={time?.nome}
                  className="chave-escudo"
                  style={{ gridColumn: 1, gridRow: row }}
                />
                <span
                  className={`chave-row__name${pendente(time) ? " chave-row__name--pendente" : ""}`}
                  style={{ gridColumn: 2, gridRow: row }}
                  title={nomeLado(time, rotulo)}
                >
                  {nomeLado(time, rotulo)}
                </span>
              </React.Fragment>
            ))}
          </article>
        );
      }
      return (
        <article key={tie?.id || "empty"} className="chave-slot chave-slot--empty">
          <p className="chave-slot__wait">{aguardando}</p>
        </article>
      );
    }

    const { placares: mapa, onChange, ehOficial } = ctx;
    const idaId = `${tie.id}-ida`;
    const volId = `${tie.id}-volta`;
    const penId = `${tie.id}-pen`;
    const idaP = placarKo(mapa, idaId);
    const volP = placarKo(mapa, volId);
    const pen = placarKo(mapa, penId);
    const ag = agregadoConfronto(tie, mapa);
    const mostrarPen = ag.completo && ag.empatado;
    const vencedor = vencedorConfrontoDuplo(tie, mapa);
    const idaTravado = ehOficial(idaId);
    const volTravado = ehOficial(volId);
    const penTravado = ehOficial(penId);
    // Convenção da chave: em cima quem manda a ida, embaixo quem decide em casa (volta).
    const topo = tie.ida.mandante;
    const baixo = tie.volta.mandante;
    const ladoPen = (time) => (time.nome === tie.sideA.nome ? "a" : "b");
    const rowOf = (time) => (time.nome === topo.nome ? 1 : 2);
    const winA = vencedor && vencedor !== "tie" && vencedor.nome === topo.nome;
    const winB = vencedor && vencedor !== "tie" && vencedor.nome === baixo.nome;

    const inputGols = (leg, time, col) => {
      const travado = leg === "ida" ? idaTravado : volTravado;
      const placar = leg === "ida" ? idaP : volP;
      const jogo = leg === "ida" ? tie.ida : tie.volta;
      const gols = golsEquipe(placar, jogo.mandante, jogo.visitante, time.nome);
      const rotuloLeg = leg === "ida" ? "Ida" : "Volta";
      const emCasa = jogo.mandante.nome === time.nome;
      return (
        <input
          key={`${leg}-${time.nome}`}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          readOnly={disabled || travado}
          className={`chave-score chave-tabjogo__${leg}`}
          style={{ gridColumn: col, gridRow: rowOf(time) }}
          placeholder="–"
          title={
            travado
              ? "Placar oficial"
              : `${rotuloLeg} — ${time.nome}${emCasa ? " (em casa)" : ""}`
          }
          value={gols ?? ""}
          onChange={(e) => {
            const lado = ladoDoPlacar(jogo.mandante, jogo.visitante, time.nome);
            if (!lado) return;
            onChange(`${tie.id}-${leg}`, lado, e.target.value.replace(/\D/g, ""));
          }}
        />
      );
    };

    const inputPen = (lado, time, row) => (
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        readOnly={disabled || penTravado}
        className="chave-score chave-score--pen"
        style={{ gridColumn: 5, gridRow: row }}
        placeholder="–"
        title={penTravado ? "Placar oficial" : `Pênaltis — ${time.nome}`}
        value={pen[lado] ?? ""}
        onChange={(e) => onChange(penId, lado, e.target.value.replace(/\D/g, ""))}
      />
    );

    return (
      <article
        key={tie.id}
        className={`chave-slot chave-slot--tabjogo${disabled ? " chave-slot--disabled" : ""}${mostrarPen ? " chave-slot--com-pen" : ""}`}
      >
        <div
          className={`chave-tabjogo__bg chave-tabjogo__bg--a${winA ? " chave-tabjogo__bg--winner" : ""}`}
          aria-hidden
        />
        <div
          className={`chave-tabjogo__bg chave-tabjogo__bg--b${winB ? " chave-tabjogo__bg--winner" : ""}`}
          aria-hidden
        />

        <Escudo
          id={escudoId(topo.nome)}
          nome={topo.nome}
          className="chave-escudo"
          style={{ gridColumn: 1, gridRow: 1 }}
        />
        <span
          className={`chave-row__name${winA ? " chave-row--winner-name" : ""}`}
          style={{ gridColumn: 2, gridRow: 1 }}
          title={rotuloTime(topo)}
        >
          {topo.nome}
        </span>
        <Escudo
          id={escudoId(baixo.nome)}
          nome={baixo.nome}
          className="chave-escudo"
          style={{ gridColumn: 1, gridRow: 2 }}
        />
        <span
          className={`chave-row__name${winB ? " chave-row--winner-name" : ""}`}
          style={{ gridColumn: 2, gridRow: 2 }}
          title={rotuloTime(baixo)}
        >
          {baixo.nome}
        </span>

        {/* Tab em "U": ida (casa) → ida (fora) → volta (casa) → volta (fora). */}
        {inputGols("ida", topo, 3)}
        {inputGols("ida", baixo, 3)}
        {inputGols("volta", baixo, 4)}
        {inputGols("volta", topo, 4)}

        {mostrarPen && (
          <>
            {inputPen(ladoPen(topo), topo, 1)}
            {inputPen(ladoPen(baixo), baixo, 2)}
          </>
        )}
      </article>
    );
  };

  const ctxPrelim = {
    placares: prelimPlacares,
    onChange: handlePrelimChange,
    ehOficial: placarLib27PrelimEhOficial,
  };
  const ctxKo = {
    placares: koPlacares,
    onChange: handleKoChange,
    ehOficial: placarLib27KoEhOficial,
  };

  const renderFinalChave = (match) => {
    const disabled = !match.sideA || !match.sideB || match.pendingTie;
    const p = placarKo(koPlacares, match.id);
    const penId = `${match.id}-pen`;
    const pen = placarKo(koPlacares, penId);
    const regTie = p.a != null && p.b != null && p.a === p.b;
    const travado = placarLib27KoEhOficial(match.id);
    const penTravado = placarLib27KoEhOficial(penId);

    if (!match.sideA || !match.sideB) {
      return (
        <article className="chave-slot chave-slot--final chave-slot--empty">
          <p className="chave-slot__wait">Aguardando semis</p>
        </article>
      );
    }

    const row = (time, lado) => (
      <div key={time.nome} className="chave-row">
        <Escudo id={escudoId(time.nome)} nome={time.nome} className="chave-escudo" />
        <span className="chave-row__name" title={rotuloTime(time)}>
          {time.nome}
        </span>
        <div className={`chave-row__scores${regTie ? " chave-row__scores--pen" : ""}`}>
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            readOnly={disabled || travado}
            className="chave-score"
            placeholder="–"
            title={travado ? "Placar oficial" : undefined}
            value={p[lado] ?? ""}
            onChange={(e) =>
              handleKoChange(match.id, lado, e.target.value.replace(/\D/g, ""))
            }
          />
          {regTie && (
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              readOnly={disabled || penTravado}
              className="chave-score chave-score--pen"
              placeholder="–"
              title={penTravado ? "Placar oficial" : `Pênaltis — ${time.nome}`}
              value={pen[lado] ?? ""}
              onChange={(e) =>
                handleKoChange(penId, lado, e.target.value.replace(/\D/g, ""))
              }
            />
          )}
        </div>
      </div>
    );

    return (
      <article
        className={`chave-slot chave-slot--final${disabled ? " chave-slot--disabled" : ""}${regTie ? " chave-slot--com-pen" : ""}`}
      >
        {row(match.sideA, "a")}
        {row(match.sideB, "b")}
      </article>
    );
  };

  const nomePote = (nome) => {
    if (!slotFase3(nome)) return nome;
    return prelim.classificados[SLOTS_FASE3.indexOf(nome)] || nome;
  };

  const faltamFase3 = prelim.classificados.filter((c) => !c).length;
  const ultimoSorteado = estadoSorteio?.ultimo ?? null;
  const restantesPote = estadoSorteio?.poteAtual
    ? estadoSorteio.restantes[estadoSorteio.poteAtual]
    : [];

  const paresOitavas = chunkPares(bracket.r16 || []);
  const paresQuartas = chunkPares(bracket.qf || []);
  const paresSemis = chunkPares(bracket.sf || []);
  const slotKoDisabled = (t) => !t?.sideA || !t?.sideB || t?.pendingTie;

  return (
    <div className="app-root theme-libertadores">
      <header className="app-header">
        <Link className="app-back-home" to="/">
          ← Competições
        </Link>
        <div className="phase-tabs" role="tablist" aria-label="Fase da competição">
          <button
            type="button"
            role="tab"
            aria-selected={fase === "prelim"}
            className={`phase-tabs__btn ${fase === "prelim" ? "phase-tabs__btn--active" : ""}`}
            onClick={() => setFase("prelim")}
          >
            Pré-Libertadores
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={fase === "grupos"}
            className={`phase-tabs__btn ${fase === "grupos" ? "phase-tabs__btn--active" : ""}`}
            onClick={() => setFase("grupos")}
          >
            Grupos
          </button>
          <span
            className={`phase-tabs__tip${!mataMataLiberado ? " phase-tabs__tip--locked" : ""}`}
            data-tip={
              !mataMataLiberado
                ? "Complete a Pré-Libertadores e a fase de grupos para liberar o mata-mata"
                : undefined
            }
          >
            <button
              type="button"
              role="tab"
              aria-selected={fase === "mataMata"}
              className={`phase-tabs__btn ${fase === "mataMata" ? "phase-tabs__btn--active" : ""}`}
              disabled={!mataMataLiberado}
              onClick={() => mataMataLiberado && setFase("mataMata")}
            >
              Mata-mata
            </button>
          </span>
        </div>
        <img className="app-header__logo" src={logoLibertadores} alt="" />
        <h1 className="app-title">Copa Libertadores 2027</h1>
        {fase === "prelim" && (
          <p className="app-subtitle">
            Três fases de ida e volta. A volta fica com o clube mais bem colocado no ranking da
            CONMEBOL, exceto na Fase 2, em que quem vem da Fase 1 sempre manda a ida. Empate no agregado vai direto para os pênaltis. Os quatro sobreviventes ganham
            vaga na fase de grupos.
          </p>
        )}
        {fase === "grupos" && !grupos && !prelimConcluida && (
          <p className="app-subtitle">
            O sorteio oficial dos grupos é em 17 de março de 2027, com os quatro sobreviventes da
            Pré-Libertadores no pote 4. Aqui ele abre assim que a Fase 3 terminar.
          </p>
        )}
        {fase === "grupos" && !grupos && prelimConcluida && (
          <p className="app-subtitle">
            Pote 1 ao pote 4, uma bolinha por vez. {CAMPEAO_2026}, campeão de 2026, já está no A1.
            Clubes do mesmo país não caem juntos, exceto os que vêm da Fase 3.
          </p>
        )}
        {fase === "grupos" && grupos && (
          <p className="app-subtitle">
            Os dois melhores de cada grupo vão às oitavas. Preencha todos os resultados para liberar
            o mata-mata. O botão “Simular grupo” preenche os placares que faltam.
          </p>
        )}
      </header>

      {fase === "prelim" && (
        <div className="prelim">
          {FASES_PRELIM.map(({ chave, titulo, nota }) => (
            <section key={chave} className="prelim__fase" aria-label={titulo}>
              <header className="prelim__fase-head">
                <h2 className="prelim__fase-title">{titulo}</h2>
                <p className="prelim__fase-nota">{nota}</p>
              </header>
              <div className="prelim__grid">
                {prelim[chave].map((tie) => (
                  <div key={tie.id} className="prelim__tie">
                    <div className="prelim__tie-head">
                      <span className="prelim__tie-rotulo">{tie.rotulo}</span>
                      {tie.ida && <span className="prelim__tie-legs">Ida · Volta</span>}
                    </div>
                    {renderSlotDuplo(tie, ctxPrelim)}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {fase === "grupos" && avisoReinicio && (
        <p className="sorteio-aviso" role="status">
          Os classificados da Pré-Libertadores mudaram: o sorteio recomeçou e os placares da fase de
          grupos foram apagados.
        </p>
      )}

      {fase === "grupos" && !grupos && !estadoSorteio && (
        <div className="sorteio-grupos">
          <div className="sorteio-bloqueado">
            <p className="sorteio-bloqueado__texto">
              O sorteio libera quando a Pré-Libertadores terminar.{" "}
              {faltamFase3 === 1
                ? "Falta definir 1 vaga do pote 4."
                : `Faltam definir ${faltamFase3} vagas do pote 4.`}
            </p>
            <button
              type="button"
              className="knockout__resortear"
              onClick={() => setFase("prelim")}
            >
              Ir para a Pré-Libertadores
            </button>
          </div>
          <div className="potes">
            {POTES_2027.map((pote, i) => (
              <section key={i} className="pote" aria-label={`Pote ${i + 1}`}>
                <h2 className="pote__title">Pote {i + 1}</h2>
                <ul className="pote__list">
                  {pote.map((nome) => {
                    const exibido = nomePote(nome);
                    const pendente = slotFase3(exibido);
                    return (
                      <li key={nome} className="pote__item" title={exibido}>
                        <span className="team-line team-line--table">
                          <Escudo id={pendente ? null : escudoId(exibido)} nome={exibido} />
                          <span
                            className={`team-line__name${pendente ? " pote__pendente" : ""}`}
                          >
                            {exibido}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </div>
      )}

      {fase === "grupos" && !grupos && estadoSorteio && (
        <div className="sorteio-grupos">
          {!estadoSorteio.concluido ? (
            <div className="knockout__actions">
              <button
                type="button"
                className="knockout__sortear"
                onClick={() => avancarSorteio(sortearProximo2027)}
              >
                Sortear próximo
              </button>
              <button
                type="button"
                className="knockout__resortear"
                onClick={() => avancarSorteio(sortearPoteAtual2027)}
              >
                Completar pote {estadoSorteio.poteAtual}
              </button>
              <button
                type="button"
                className="knockout__resortear"
                onClick={() => avancarSorteio(sortearTudo2027)}
              >
                Sortear tudo
              </button>
              <button
                type="button"
                className="sorteio__recomecar"
                disabled={!podeDesfazer2027(estadoSorteio)}
                onClick={() => avancarSorteio(desfazerUltimo2027)}
              >
                Reverter último
              </button>
              {podeDesfazer2027(estadoSorteio) && (
                <button type="button" className="sorteio__recomecar" onClick={refazerSorteio}>
                  Recomeçar
                </button>
              )}
            </div>
          ) : (
            <div className="sorteio__fim">
              <p className="sorteio__fim-texto">
                Sorteio concluído. Confira os grupos e avance para a fase de grupos.
              </p>
              <div className="knockout__actions">
                <button
                  type="button"
                  className="sorteio__recomecar"
                  onClick={() => avancarSorteio(desfazerUltimo2027)}
                >
                  Reverter último
                </button>
                <button type="button" className="knockout__resortear" onClick={refazerSorteio}>
                  Recomeçar sorteio
                </button>
                <button type="button" className="knockout__sortear" onClick={confirmarSorteio}>
                  Avançar
                </button>
              </div>
            </div>
          )}

          <p className="sorteio__ultimo" aria-live="polite">
            {ultimoSorteado ? (
              <>
                {estadoSorteio.concluido ? "Última bolinha: " : "Saiu "}
                <strong>{ultimoSorteado.time}</strong> → Grupo {ultimoSorteado.grupo}
              </>
            ) : (
              "Nenhuma bolinha sorteada ainda."
            )}
          </p>

          {!estadoSorteio.concluido && (
            <section className="sorteio__pote" aria-label={`Pote ${estadoSorteio.poteAtual}`}>
              <h2 className="sorteio__pote-title">
                Pote {estadoSorteio.poteAtual}
                <span className="sorteio__pote-conta">
                  {restantesPote.length}{" "}
                  {restantesPote.length === 1 ? "bolinha" : "bolinhas"} · toque para escolher
                </span>
              </h2>
              <ul className="sorteio__bolinhas">
                {restantesPote.map((nome) => (
                  <li key={nome}>
                    <button
                      type="button"
                      className="sorteio__bolinha"
                      title={`Sortear ${nome}`}
                      onClick={() => avancarSorteio((e) => sortearTime2027(e, nome))}
                    >
                      <Escudo id={escudoId(nome)} nome={nome} />
                      <span className="sorteio__bolinha-nome">{nome}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="sorteio__grupos">
            {LETRAS_GRUPOS.map((letra) => (
              <section key={letra} className="sorteio__grupo" aria-label={`Grupo ${letra}`}>
                <h3 className="sorteio__grupo-title">Grupo {letra}</h3>
                <ol className="sorteio__slots">
                  {estadoSorteio.grupos[letra].map((nome, i) => {
                    const recente =
                      ultimoSorteado &&
                      ultimoSorteado.grupo === letra &&
                      ultimoSorteado.pote === i + 1;
                    return (
                      <li
                        key={i}
                        className={`sorteio__slot${nome ? "" : " sorteio__slot--vazio"}${recente ? " sorteio__slot--recente" : ""}`}
                        title={nome || `Pote ${i + 1}`}
                      >
                        {nome ? (
                          <>
                            <Escudo id={escudoId(nome)} nome={nome} />
                            <span className="sorteio__slot-nome">{nome}</span>
                            <span className="sorteio__slot-pote" aria-label={`Pote ${i + 1}`}>
                              P{i + 1}
                            </span>
                          </>
                        ) : (
                          <span className="sorteio__slot-nome">Pote {i + 1}</span>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))}
          </div>
        </div>
      )}

      {fase === "grupos" && grupos && (
        <>
          {!gruposSaoOficiais && (
            <div className="knockout__actions">
              <button type="button" className="knockout__resortear" onClick={refazerSorteio}>
                Refazer sorteio
              </button>
              <span className="knockout__hint">
                Sorteio simulado: refazer apaga os placares da fase de grupos e do mata-mata.
              </span>
            </div>
          )}
          <div className="groups-grid">
            {Object.entries(grupos).map(([grupo, times]) => {
              const jogos = gerarJogos(times);
              const tabela = calcularTabela(jogos, grupo, placares);
              const idxRodada = rodadaPorGrupo[grupo] ?? 0;
              const inicio = idxRodada * JOGOS_POR_RODADA_GRUPO;
              const jogosRodada = jogos.slice(inicio, inicio + JOGOS_POR_RODADA_GRUPO);
              const temPendencias = jogos.some((_, i) => {
                const p = placares[chaveJogoGrupo(grupo, i)];
                return p?.casa == null || p?.fora == null;
              });

              return (
                <article key={grupo} className="group-card">
                  <div className="group-card__head">
                    <div className="group-card__head-main">
                      <button
                        type="button"
                        className="group-card__arrow"
                        aria-label={`Grupo ${grupo}: rodada anterior`}
                        disabled={idxRodada <= 0}
                        onClick={() => mudarRodadaGrupo(grupo, -1)}
                      >
                        ‹
                      </button>
                      <div className="group-card__titles">
                        <span className="group-card__letter">Grupo {grupo}</span>
                        <span className="group-card__rodada">
                          Rodada {idxRodada + 1}/{TOTAL_RODADAS_GRUPO}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="group-card__arrow"
                        aria-label={`Grupo ${grupo}: próxima rodada`}
                        disabled={idxRodada >= TOTAL_RODADAS_GRUPO - 1}
                        onClick={() => mudarRodadaGrupo(grupo, 1)}
                      >
                        ›
                      </button>
                    </div>
                  </div>

                  <div className="group-card__matches">
                    {jogosRodada.map((j, offset) => {
                      const i = inicio + offset;
                      const key = chaveJogoGrupo(grupo, i);
                      const p = placares[key] || {};
                      const travado = placarLib27GrupoEhOficial(key);
                      return (
                        <div
                          key={key}
                          className={`match-row${travado ? " match-row--oficial" : ""}`}
                        >
                          <div className="match-row__team match-row__team--home" title={j.casa}>
                            <span className="team-line team-line--home">
                              <span className="team-line__name">{j.casa}</span>
                              <Escudo id={escudoId(j.casa)} nome={j.casa} />
                            </span>
                          </div>
                          <div className="match-row__score">
                            <input
                              type="number"
                              inputMode="numeric"
                              min={0}
                              readOnly={travado}
                              className={`score-input${travado ? " score-input--oficial" : ""}`}
                              placeholder="–"
                              title={travado ? "Placar oficial" : undefined}
                              value={p.casa ?? ""}
                              onChange={(e) => handleChange(key, "casa", e.target.value)}
                            />
                            <span className="score-sep">×</span>
                            <input
                              type="number"
                              inputMode="numeric"
                              min={0}
                              readOnly={travado}
                              className={`score-input${travado ? " score-input--oficial" : ""}`}
                              placeholder="–"
                              title={travado ? "Placar oficial" : undefined}
                              value={p.fora ?? ""}
                              onChange={(e) => handleChange(key, "fora", e.target.value)}
                            />
                          </div>
                          <div className="match-row__team match-row__team--away" title={j.fora}>
                            <span className="team-line team-line--away">
                              <Escudo id={escudoId(j.fora)} nome={j.fora} />
                              <span className="team-line__name">{j.fora}</span>
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="group-card__table-wrap">
                    <div className="standings-legend">
                      <span className="standings-legend__dot" aria-hidden />
                      <span>Classificação às oitavas</span>
                    </div>
                    <table className="standings-table">
                      <thead>
                        <tr>
                          <th>Time</th>
                          <th>Pts</th>
                          <th>J</th>
                          <th>V</th>
                          <th>E</th>
                          <th>D</th>
                          <th>GP</th>
                          <th>GC</th>
                          <th>SG</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tabela.map((t, idx) => (
                          <tr key={t.time} className={idx < 2 ? "row-qualify" : ""}>
                            <td title={t.time}>
                              <span className="team-line team-line--table">
                                <Escudo id={escudoId(t.time)} nome={t.time} />
                                <span className="team-line__name">{t.time}</span>
                              </span>
                            </td>
                            <td className="col-pts">{t.P}</td>
                            <td>{t.J}</td>
                            <td>{t.V}</td>
                            <td>{t.E}</td>
                            <td>{t.D}</td>
                            <td>{t.GP}</td>
                            <td>{t.GC}</td>
                            <td>{t.SG}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="group-card__simbar">
                    <button
                      type="button"
                      className="group-card__simulate"
                      disabled={!temPendencias}
                      title={
                        !temPendencias
                          ? "Nada para simular neste grupo"
                          : "Preenche placares vazios aleatoriamente"
                      }
                      onClick={() => simularGrupo(grupo)}
                    >
                      Simular grupo
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      {fase === "mataMata" && (
        <div className="knockout">
          {!sorteioOitavas && (
            <div className="knockout__intro">
              <p className="knockout__intro-text">
                Não foi possível montar o chaveamento das oitavas com a classificação atual.
              </p>
            </div>
          )}

          {sorteioOitavas && (
            <>
              <div className="knockout__actions">
                <button
                  type="button"
                  className="knockout__resortear"
                  onClick={sortearChaveOitavas}
                >
                  Refazer sorteio das oitavas
                </button>
                <span className="knockout__hint">
                  Primeiros contra segundos de outro grupo; refazer apaga os placares do mata-mata.
                </span>
              </div>
              <div className="chave-wrap">
                <div className="chave" role="region" aria-label="Chaveamento Libertadores 2027">
                  <div className="chave__col">
                    <h2 className="chave__title">Oitavas</h2>
                    <div className="chave__col-body">
                      {paresOitavas.map((par, i) => (
                        <div key={`r16-pair-${i}`} className="chave__pair">
                          {renderSlotDuplo(par[0], ctxKo)}
                          {renderSlotDuplo(par[1], ctxKo)}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="chave__col chave__col--qf">
                    <h2 className="chave__title">Quartas</h2>
                    <div className="chave__col-body">
                      {paresQuartas.map((par, i) => (
                        <div key={`qf-pair-${i}`} className="chave__pair chave__pair--qf">
                          {renderSlotDuplo(par[0], ctxKo, { disabled: slotKoDisabled(par[0]) })}
                          {renderSlotDuplo(par[1], ctxKo, { disabled: slotKoDisabled(par[1]) })}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="chave__col chave__col--sf">
                    <h2 className="chave__title">Semis</h2>
                    <div className="chave__col-body">
                      {paresSemis.map((par, i) => (
                        <div key={`sf-pair-${i}`} className="chave__pair chave__pair--sf">
                          {renderSlotDuplo(par[0], ctxKo, { disabled: slotKoDisabled(par[0]) })}
                          {renderSlotDuplo(par[1], ctxKo, { disabled: slotKoDisabled(par[1]) })}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="chave__col chave__col--final">
                    <h2 className="chave__title">Final</h2>
                    <div className="chave__col-body chave__col-body--final">
                      {bracket.f.map((m) => (
                        <div key={m.id} className="chave__pair chave__pair--final">
                          {renderFinalChave(m)}
                        </div>
                      ))}
                      {campeao && campeao !== "tie" && (
                        <div className="chave-campeao">
                          <span className="chave-campeao__label">Campeão</span>
                          <span className="chave-campeao__name">
                            <Escudo
                              id={escudoId(campeao.nome)}
                              nome={campeao.nome}
                              className="chave-escudo"
                            />
                            {campeao.nome}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      <footer className="support-footer">
        <section className="support-block support-block--feedback">
          <p className="support-footer__text">
            Qualquer sugestão, feedback ou ideia é muito bem-vinda — vou adorar ouvir você!
          </p>
          <div className="support-footer__actions">
            <a
              className="support-footer__btn support-footer__btn--email"
              href={`mailto:${EMAIL_CONTATO}`}
              target="_blank"
              rel="noreferrer"
            >
              Enviar feedback por e-mail
            </a>
          </div>
        </section>

        <section className="support-block support-block--donation">
          <p className="support-footer__text">
            Esse é um projeto independente, feito com muita paixão por futebol.
            Se quiser apoiar com uma pequena contribuição para manter o projeto e ajudar a criar novas ideias, fique à vontade para usar PIX.
          </p>
          <div className="support-footer__actions">
            <button
              type="button"
              className={`support-footer__btn support-footer__btn--pix ${pixCopiado ? "is-copied" : ""}`}
              onClick={copiarChavePix}
            >
              {pixCopiado ? "Pix copiado!" : "Copiar chave Pix"}
            </button>
          </div>
        </section>
      </footer>
    </div>
  );
}
