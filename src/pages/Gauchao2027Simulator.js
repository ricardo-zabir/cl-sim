import React, {
  useCallback,
  useDeferredValue,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Link } from "react-router-dom";
import "../App.css";
import logoGauchao from "../assets/gauchao-2025-logo.png";
import Escudo from "../components/Escudo";
import { idPorNome } from "../data/times/adaptadorNomes";
import {
  agregadoConfronto,
  placarKo,
  vencedorConfrontoDuplo,
  vencedorFinal,
} from "../knockoutLogic";
import {
  TOTAL_RODADAS_GAU,
  DATAS_RODADAS_GAU,
  PLACARES_OFICIAIS_GAU,
  placarGauEhOficial,
  jogosDaRodadaGau,
  rodadaPadraoGau,
  calcularTabelaGau,
  zonaClassificacaoGau,
  montarChaveGau,
  calcularQuadrangularGau,
  zonaQuadrangularGau,
  TOTAL_RODADAS_QUADRANGULAR_GAU,
  SLOTS_QUADRANGULAR_GAU,
} from "../gauchao2027";

const CHAVE_ESCUDOS = "gauchao";
const EMAIL_CONTATO = "ricardofonseca.zabir@hotmail.com";
const CHAVE_PIX_TEMPLATE = "75df5998-b352-4f8b-a0c1-38bedec43b2c";

const escudoId = (nome) => (nome ? idPorNome(CHAVE_ESCUDOS, nome) : null);

function fmtSg(sg) {
  if (sg > 0) return `+${sg}`;
  return String(sg);
}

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

/** Disputa de pênaltis sem empate (3 a 5 contra um placar diferente). */
function sortearPenaltis() {
  const a = 3 + Math.floor(Math.random() * 3);
  let b = 2 + Math.floor(Math.random() * 4);
  if (b === a) b = a - 1;
  return { a, b };
}

function vazio(v) {
  return v == null;
}

function rotuloTime(t) {
  if (!t) return "";
  if (!t.grupo || !t.pos) return t.nome;
  return `${t.nome} (${t.pos}º do Grupo ${t.grupo})`;
}

function golsEquipe(placar, mandante, visitante, equipeNome) {
  if (!placar) return null;
  if (equipeNome === mandante?.nome) return placar.casa ?? null;
  if (equipeNome === visitante?.nome) return placar.fora ?? null;
  return null;
}

function ladoDoPlacar(mandante, visitante, equipeNome) {
  if (equipeNome === mandante?.nome) return "casa";
  if (equipeNome === visitante?.nome) return "fora";
  return null;
}

/** Preenche lados vazios de confrontos (não oficiais) e, se empatar, os pênaltis. */
function simularConfrontos(prev, ties) {
  const next = { ...prev };
  let mudou = false;
  const preencher = (id, campos) => {
    if (placarGauEhOficial(id)) return;
    const cur = next[id] || {};
    const faltando = campos.filter((c) => vazio(cur[c]));
    if (faltando.length === 0) return;
    const novo = { ...cur };
    for (const c of faltando) novo[c] = sortearGolsSimulacao();
    next[id] = novo;
    mudou = true;
  };
  const preencherPen = (id) => {
    if (placarGauEhOficial(id)) return;
    const cur = next[id] || {};
    if (!vazio(cur.a) && !vazio(cur.b) && cur.a !== cur.b) return;
    next[id] = sortearPenaltis();
    mudou = true;
  };

  for (const tie of ties) {
    if (!tie?.sideA || !tie?.sideB) continue;
    if (tie.tipo === "unica") {
      preencher(tie.id, ["a", "b"]);
      const p = next[tie.id];
      if (p && p.a === p.b) preencherPen(`${tie.id}-pen`);
    } else {
      preencher(`${tie.id}-ida`, ["casa", "fora"]);
      preencher(`${tie.id}-volta`, ["casa", "fora"]);
      const ag = agregadoConfronto(tie, next);
      if (ag.completo && ag.empatado) preencherPen(`${tie.id}-pen`);
    }
  }
  return mudou ? next : prev;
}

function confrontosPendentes(ties, placares) {
  return ties.some((tie) => {
    if (!tie?.sideA || !tie?.sideB) return false;
    const v =
      tie.tipo === "unica" ? vencedorFinal(tie, placares) : vencedorConfrontoDuplo(tie, placares);
    return !v || v === "tie";
  });
}

const FASES = [
  { chave: "classificatoria", rotulo: "Classificatória" },
  { chave: "quadrangular", rotulo: "Quadrangular" },
  { chave: "mataMata", rotulo: "Mata-mata" },
];

function chunkPares(lista) {
  const pares = [];
  for (let i = 0; i < lista.length; i += 2) pares.push([lista[i], lista[i + 1]]);
  return pares;
}

export default function Gauchao2027Simulator() {
  const [placares, setPlacares] = useState(() => ({ ...PLACARES_OFICIAIS_GAU }));
  const [fase, setFase] = useState("classificatoria");
  const [rodada, setRodada] = useState(() => rodadaPadraoGau(PLACARES_OFICIAIS_GAU));
  const [rodadaQuad, setRodadaQuad] = useState(1);
  const [pixCopiado, setPixCopiado] = useState(false);
  const scrollYAoEditarRef = useRef(null);

  const placaresDef = useDeferredValue(placares);
  const tabela = useMemo(() => calcularTabelaGau(placaresDef), [placaresDef]);
  const chave = useMemo(() => montarChaveGau(placaresDef), [placaresDef]);
  const quad = useMemo(() => calcularQuadrangularGau(placaresDef), [placaresDef]);

  const jogos = useMemo(() => jogosDaRodadaGau(rodada), [rodada]);
  const jogosQuad = useMemo(
    () => quad.jogos.filter((j) => j.rodada === rodadaQuad),
    [quad.jogos, rodadaQuad]
  );

  const classificatoriaOk = chave.classificatoriaConcluida;
  const liberada = {
    classificatoria: true,
    quadrangular: classificatoriaOk,
    mataMata: classificatoriaOk,
  };
  const dicaBloqueio = {
    quadrangular: "Complete a Classificatória para conhecer os quatro do Quadrangular",
    mataMata: "Complete a Classificatória para liberar as quartas",
  };
  const faseLiberada = liberada[fase];

  useEffect(() => {
    if (!faseLiberada) setFase("classificatoria");
  }, [faseLiberada]);

  useLayoutEffect(() => {
    if (scrollYAoEditarRef.current == null) return;
    window.scrollTo(0, scrollYAoEditarRef.current);
    scrollYAoEditarRef.current = null;
  });

  const handlePlacar = useCallback((id, lado, valor) => {
    if (placarGauEhOficial(id)) return;
    const n = valor === "" ? null : Number(valor);
    scrollYAoEditarRef.current = window.scrollY;
    setPlacares((prev) => ({
      ...prev,
      [id]: { ...prev[id], [lado]: Number.isFinite(n) ? n : null },
    }));
  }, []);

  const simularJogos = useCallback((lista) => {
    scrollYAoEditarRef.current = window.scrollY;
    setPlacares((prev) => {
      const next = { ...prev };
      let mudou = false;
      for (const jogo of lista) {
        if (!jogo.casa || !jogo.fora || placarGauEhOficial(jogo.id)) continue;
        const cur = next[jogo.id] || {};
        if (!vazio(cur.casa) && !vazio(cur.fora)) continue;
        mudou = true;
        next[jogo.id] = {
          ...cur,
          casa: vazio(cur.casa) ? sortearGolsSimulacao() : cur.casa,
          fora: vazio(cur.fora) ? sortearGolsSimulacao() : cur.fora,
        };
      }
      return mudou ? next : prev;
    });
  }, []);

  const simularFase = useCallback((ties) => {
    scrollYAoEditarRef.current = window.scrollY;
    setPlacares((prev) => simularConfrontos(prev, ties));
  }, []);

  const temPendencia = (lista) =>
    lista.some((j) => {
      if (!j.casa || !j.fora || placarGauEhOficial(j.id)) return false;
      const p = placares[j.id];
      return !p || vazio(p.casa) || vazio(p.fora);
    });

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

  // ——— Tabelas ———

  const renderTabela = (linhas, zonaDe) => (
    <table className="ucl-liga-table">
      <thead>
        <tr>
          <th className="ucl-liga-table__pos">#</th>
          <th className="ucl-liga-table__time">Clube</th>
          <th className="ucl-liga-table__pts-h">Pts</th>
          <th>J</th>
          <th>V</th>
          <th>SG</th>
          <th>GP</th>
        </tr>
      </thead>
      <tbody>
        {linhas.map((row) => (
          <tr
            key={row.nome}
            className={`ucl-liga-table__row ucl-liga-table__row--${zonaDe(row.pos)}`}
          >
            <td className="ucl-liga-table__pos">{row.pos}</td>
            <td className="ucl-liga-table__time">
              <span className="ucl-liga-table__team">
                <Escudo
                  id={escudoId(row.nome)}
                  nome={row.nome}
                  className="ucl-liga-table__escudo"
                />
                <span className="ucl-liga-table__name" title={row.nome}>
                  {row.nome}
                </span>
              </span>
            </td>
            <td className="ucl-liga-table__pts">{row.pts}</td>
            <td>{row.j}</td>
            <td>{row.v}</td>
            <td>{fmtSg(row.sg)}</td>
            <td>{row.gp}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  const renderJogo = (jogo, rotuloVazio) => {
    const oficial = placarGauEhOficial(jogo.id);
    const definido = Boolean(jogo.casa && jogo.fora);
    const p = placares[jogo.id] || {};
    const nomeCasa = jogo.casa || rotuloVazio?.(jogo.casaSlot);
    const nomeFora = jogo.fora || rotuloVazio?.(jogo.foraSlot);
    const local = jogo.estadio ? `${jogo.estadio}, ${jogo.cidade}` : undefined;
    const input = (lado, nome, sufixo) => (
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        className="ucl-liga-match__input"
        placeholder="–"
        readOnly={oficial || !definido}
        title={oficial ? "Placar oficial" : `${nome} (${sufixo})`}
        value={p[lado] ?? ""}
        onChange={(e) => handlePlacar(jogo.id, lado, e.target.value.replace(/\D/g, ""))}
      />
    );
    return (
      <li
        key={jogo.id}
        className={`ucl-liga-match${oficial ? " ucl-liga-match--oficial" : ""}`}
        title={local}
      >
        <div className="ucl-liga-match__side ucl-liga-match__side--home">
          <span className="ucl-liga-match__name" title={nomeCasa}>
            {nomeCasa}
          </span>
          <Escudo id={escudoId(jogo.casa)} nome={jogo.casa} className="ucl-liga-match__escudo" />
        </div>
        <div className="ucl-liga-match__score">
          {input("casa", nomeCasa, "casa")}
          <span className="ucl-liga-match__sep">×</span>
          {input("fora", nomeFora, "fora")}
        </div>
        <div className="ucl-liga-match__side ucl-liga-match__side--away">
          <Escudo id={escudoId(jogo.fora)} nome={jogo.fora} className="ucl-liga-match__escudo" />
          <span className="ucl-liga-match__name" title={nomeFora}>
            {nomeFora}
          </span>
        </div>
      </li>
    );
  };

  const renderRodadas = ({ atual, total, setAtual, lista, data, rotuloVazio }) => {
    const pendente = temPendencia(lista);
    return (
      <section className="ucl-liga__fixtures" aria-label="Jogos da rodada">
        <div className="ucl-liga__fixtures-head">
          <button
            type="button"
            className="ucl-liga__rodada-btn"
            disabled={atual <= 1}
            onClick={() => setAtual((r) => Math.max(1, r - 1))}
            aria-label="Rodada anterior"
          >
            ‹
          </button>
          <div className="gau-rodada">
            <h2 className="ucl-liga__panel-title">{atual}ª Rodada</h2>
            {data ? <span className="gau-rodada__data">{data}</span> : null}
          </div>
          <button
            type="button"
            className="ucl-liga__rodada-btn"
            disabled={atual >= total}
            onClick={() => setAtual((r) => Math.min(total, r + 1))}
            aria-label="Próxima rodada"
          >
            ›
          </button>
        </div>
        <div className="ucl-liga__simbar">
          <button
            type="button"
            className="ucl-liga__simular"
            disabled={!pendente}
            title={
              pendente ? "Preenche placares vazios aleatoriamente" : "Nada para simular nesta rodada"
            }
            onClick={() => simularJogos(lista)}
          >
            Simular rodada
          </button>
        </div>
        <ul className="ucl-liga__match-list">{lista.map((j) => renderJogo(j, rotuloVazio))}</ul>
      </section>
    );
  };

  // ——— Mata-mata ———

  /** `anterior`: fase que define o confronto, no plural feminino ("quartas", "semifinais"). */
  const aguardandoDe = (tie, anterior) =>
    tie?.pendingTie
      ? `Pênaltis empatados nas ${anterior}: ajuste o placar`
      : `Aguardando as ${anterior}`;

  const renderJogoUnico = (tie, anterior) => {
    if (!tie?.sideA || !tie?.sideB) {
      return (
        <article className="chave-slot chave-slot--empty">
          <p className="chave-slot__wait">{aguardandoDe(tie, anterior)}</p>
        </article>
      );
    }
    const p = placarKo(placares, tie.id);
    const penId = `${tie.id}-pen`;
    const pen = placarKo(placares, penId);
    const empatado = p.a != null && p.b != null && p.a === p.b;
    const travado = placarGauEhOficial(tie.id);
    const penTravado = placarGauEhOficial(penId);
    const venc = vencedorFinal(tie, placares);

    const row = (time, lado) => {
      const vence = venc && venc !== "tie" && venc.nome === time.nome;
      return (
        <div key={time.nome} className={`chave-row${vence ? " chave-row--winner" : ""}`}>
          <Escudo id={escudoId(time.nome)} nome={time.nome} className="chave-escudo" />
          <span className="chave-row__name" title={rotuloTime(time)}>
            {time.nome}
          </span>
          <div className={`chave-row__scores${empatado ? " chave-row__scores--pen" : ""}`}>
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              readOnly={travado}
              className="chave-score"
              placeholder="–"
              title={
                travado ? "Placar oficial" : `${time.nome}${lado === "a" ? " (mandante)" : ""}`
              }
              value={p[lado] ?? ""}
              onChange={(e) => handlePlacar(tie.id, lado, e.target.value.replace(/\D/g, ""))}
            />
            {empatado && (
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                readOnly={penTravado}
                className="chave-score chave-score--pen"
                placeholder="–"
                title={penTravado ? "Placar oficial" : `Pênaltis — ${time.nome}`}
                value={pen[lado] ?? ""}
                onChange={(e) => handlePlacar(penId, lado, e.target.value.replace(/\D/g, ""))}
              />
            )}
          </div>
        </div>
      );
    };

    return (
      <article className={`chave-slot${empatado ? " chave-slot--com-pen" : ""}`}>
        {row(tie.sideA, "a")}
        {row(tie.sideB, "b")}
      </article>
    );
  };

  const renderIdaVolta = (tie, anterior, extraClass = "") => {
    if (!tie?.sideA || !tie?.sideB || !tie?.ida || !tie?.volta) {
      return (
        <article className="chave-slot chave-slot--empty">
          <p className="chave-slot__wait">{aguardandoDe(tie, anterior)}</p>
        </article>
      );
    }
    const idaId = `${tie.id}-ida`;
    const volId = `${tie.id}-volta`;
    const penId = `${tie.id}-pen`;
    const idaP = placarKo(placares, idaId);
    const volP = placarKo(placares, volId);
    const pen = placarKo(placares, penId);
    const ag = agregadoConfronto(tie, placares);
    const mostrarPen = ag.completo && ag.empatado;
    const vencedor = vencedorConfrontoDuplo(tie, placares);
    // Em cima quem manda a ida; embaixo a melhor campanha, que decide em casa.
    const topo = tie.ida.mandante;
    const baixo = tie.volta.mandante;
    const rowOf = (time) => (time.nome === topo.nome ? 1 : 2);
    const ladoPen = (time) => (time.nome === tie.sideA.nome ? "a" : "b");
    const winA = vencedor && vencedor !== "tie" && vencedor.nome === topo.nome;
    const winB = vencedor && vencedor !== "tie" && vencedor.nome === baixo.nome;

    const inputGols = (leg, time, col) => {
      const id = leg === "ida" ? idaId : volId;
      const travado = placarGauEhOficial(id);
      const placar = leg === "ida" ? idaP : volP;
      const jogo = leg === "ida" ? tie.ida : tie.volta;
      const gols = golsEquipe(placar, jogo.mandante, jogo.visitante, time.nome);
      const emCasa = jogo.mandante.nome === time.nome;
      return (
        <input
          key={`${leg}-${time.nome}`}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          readOnly={travado}
          className={`chave-score chave-tabjogo__${leg}`}
          style={{ gridColumn: col, gridRow: rowOf(time) }}
          placeholder="–"
          title={
            travado
              ? "Placar oficial"
              : `${leg === "ida" ? "Ida" : "Volta"} — ${time.nome}${emCasa ? " (em casa)" : ""}`
          }
          value={gols ?? ""}
          onChange={(e) => {
            const lado = ladoDoPlacar(jogo.mandante, jogo.visitante, time.nome);
            if (lado) handlePlacar(id, lado, e.target.value.replace(/\D/g, ""));
          }}
        />
      );
    };

    const inputPen = (time, row) => {
      const travado = placarGauEhOficial(penId);
      const lado = ladoPen(time);
      return (
        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          readOnly={travado}
          className="chave-score chave-score--pen"
          style={{ gridColumn: 5, gridRow: row }}
          placeholder="–"
          title={travado ? "Placar oficial" : `Pênaltis — ${time.nome}`}
          value={pen[lado] ?? ""}
          onChange={(e) => handlePlacar(penId, lado, e.target.value.replace(/\D/g, ""))}
        />
      );
    };

    return (
      <article
        className={`chave-slot chave-slot--tabjogo${mostrarPen ? " chave-slot--com-pen" : ""}${extraClass ? ` ${extraClass}` : ""}`}
      >
        <div
          className={`chave-tabjogo__bg chave-tabjogo__bg--a${winA ? " chave-tabjogo__bg--winner" : ""}`}
          aria-hidden
        />
        <div
          className={`chave-tabjogo__bg chave-tabjogo__bg--b${winB ? " chave-tabjogo__bg--winner" : ""}`}
          aria-hidden
        />
        {[topo, baixo].map((time, i) => (
          <React.Fragment key={time.nome}>
            <Escudo
              id={escudoId(time.nome)}
              nome={time.nome}
              className="chave-escudo"
              style={{ gridColumn: 1, gridRow: i + 1 }}
            />
            <span
              className={`chave-row__name${(i === 0 ? winA : winB) ? " chave-row--winner-name" : ""}`}
              style={{ gridColumn: 2, gridRow: i + 1 }}
              title={rotuloTime(time)}
            >
              {time.nome}
            </span>
          </React.Fragment>
        ))}
        {inputGols("ida", topo, 3)}
        {inputGols("ida", baixo, 3)}
        {inputGols("volta", baixo, 4)}
        {inputGols("volta", topo, 4)}
        {mostrarPen && (
          <>
            {inputPen(topo, 1)}
            {inputPen(baixo, 2)}
          </>
        )}
      </article>
    );
  };

  /** Slot da chave com o rótulo do confronto em cima (ex.: "1ª x 4ª campanha"). */
  const slotChave = (tie, render, anterior, extraClass) => (
    <div key={tie.id} className="gau-chave__slot">
      <span className="gau-chave__rotulo">{tie.rotulo}</span>
      {render(tie, anterior, extraClass)}
    </div>
  );

  /** Primeira fase com confronto definido e sem vencedor (para o botão Simular). */
  const etapaSimulavel = [
    { rotulo: "Simular quartas", ties: chave.qf },
    { rotulo: "Simular semifinais", ties: chave.sf },
    { rotulo: "Simular final", ties: [chave.f] },
  ].find(({ ties }) => confrontosPendentes(ties, placares));

  const subtitulo = {
    classificatoria: (
      <>
        Cada clube enfrenta os seis do outro grupo, em turno único, mas a briga é dentro do
        próprio grupo: os quatro primeiros vão às quartas e o 5º e o 6º caem no Quadrangular
        contra o rebaixamento. O Gre-Nal é na 4ª rodada, na Arena.
      </>
    ),
    quadrangular: (
      <>
        O 5º e o 6º de cada grupo começam do zero, em turno e returno. Os dois últimos caem para a
        Divisão de Acesso de 2028.
      </>
    ),
    mataMata: (
      <>
        Quartas em jogo único, dentro do grupo, na casa do 1º e do 2º colocados; empate vai para
        os pênaltis. As semifinais são remontadas pela campanha (1ª x 4ª e 2ª x 3ª), e semifinal e
        final são em ida e volta, com a decisão na casa da melhor campanha. Não vale gol fora:
        empate no agregado, pênaltis.
      </>
    ),
  }[fase];

  return (
    <div className="app-root theme-gauchao">
      <header className="app-header">
        <Link className="app-back-home" to="/">
          ← Competições
        </Link>
        <div className="phase-tabs" role="tablist" aria-label="Fase do Gauchão">
          {FASES.map(({ chave: c, rotulo }) => {
            const ok = liberada[c];
            const botao = (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={fase === c}
                className={`phase-tabs__btn ${fase === c ? "phase-tabs__btn--active" : ""}`}
                disabled={!ok}
                onClick={() => ok && setFase(c)}
              >
                {rotulo}
              </button>
            );
            if (c === "classificatoria") return botao;
            return (
              <span
                key={c}
                className={`phase-tabs__tip${!ok ? " phase-tabs__tip--locked" : ""}`}
                data-tip={!ok ? dicaBloqueio[c] : undefined}
              >
                {botao}
              </span>
            );
          })}
        </div>
        <img className="app-header__logo" src={logoGauchao} alt="" />
        <h1 className="app-title">Gauchão 2027</h1>
        <p className="app-subtitle">{subtitulo}</p>
      </header>

      {fase === "classificatoria" && (
        <div className="ucl-liga gau-liga">
          <section className="ucl-liga__standings" aria-label="Classificação por grupo">
            <div className="ucl-liga__standings-head">
              <h2 className="ucl-liga__panel-title">Classificação</h2>
            </div>
            <div className="ucl-liga__tables">
              {["A", "B"].map((g) => (
                <div key={g} className="ucl-liga__table-col">
                  <h3 className="gau-grupo__title">Grupo {g}</h3>
                  {renderTabela(tabela[g], zonaClassificacaoGau)}
                </div>
              ))}
            </div>
            <div className="ucl-liga__legend" aria-label="Legenda">
              <span className="ucl-liga__legend-item ucl-liga__legend-item--quartas">
                1º–4º Quartas de final
              </span>
              <span className="ucl-liga__legend-item ucl-liga__legend-item--quadrangular">
                5º–6º Quadrangular do rebaixamento
              </span>
            </div>
          </section>
          {renderRodadas({
            atual: rodada,
            total: TOTAL_RODADAS_GAU,
            setAtual: setRodada,
            lista: jogos,
            data: DATAS_RODADAS_GAU[rodada],
          })}
        </div>
      )}

      {fase === "quadrangular" && (
        <div className="ucl-liga gau-liga">
          <section className="ucl-liga__standings" aria-label="Quadrangular do rebaixamento">
            <div className="ucl-liga__standings-head">
              <h2 className="ucl-liga__panel-title">Quadrangular do rebaixamento</h2>
            </div>
            <div className="ucl-liga__tables gau-tables--uma">
              <div className="ucl-liga__table-col">
                {renderTabela(quad.tabela, zonaQuadrangularGau)}
              </div>
            </div>
            <div className="ucl-liga__legend" aria-label="Legenda">
              <span className="ucl-liga__legend-item ucl-liga__legend-item--rebaixamento">
                3º–4º Rebaixados para a Divisão de Acesso
              </span>
              {quad.concluido && (
                <p className="ucl-liga__legend-note">Caem: {quad.rebaixados.join(" e ")}.</p>
              )}
            </div>
          </section>
          {renderRodadas({
            atual: rodadaQuad,
            total: TOTAL_RODADAS_QUADRANGULAR_GAU,
            setAtual: setRodadaQuad,
            lista: jogosQuad,
            rotuloVazio: (slot) => SLOTS_QUADRANGULAR_GAU[slot],
          })}
        </div>
      )}

      {fase === "mataMata" && (
        <div className="knockout gau-knockout">
          <div className="knockout__actions">
            <button
              type="button"
              className="ucl-liga__simular"
              disabled={!etapaSimulavel}
              title={
                etapaSimulavel
                  ? "Preenche placares vazios aleatoriamente"
                  : "Nada para simular no mata-mata"
              }
              onClick={() => etapaSimulavel && simularFase(etapaSimulavel.ties)}
            >
              {etapaSimulavel ? etapaSimulavel.rotulo : "Simular"}
            </button>
          </div>
          <div className="chave-wrap">
            <div className="chave" role="region" aria-label="Chaveamento do Gauchão 2027">
              <div className="chave__col">
                <h2 className="chave__title">Quartas</h2>
                <div className="chave__col-body">
                  {chunkPares(chave.qf).map((par, i) => (
                    <div key={`qf-pair-${i}`} className="chave__pair">
                      {par.map((t) => slotChave(t, renderJogoUnico, "rodadas da Classificatória"))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="chave__col chave__col--sf">
                <h2 className="chave__title">Semis</h2>
                <div className="chave__col-body">
                  <div className="chave__pair chave__pair--sf">
                    {chave.sf.map((t) => slotChave(t, renderIdaVolta, "quartas"))}
                  </div>
                </div>
              </div>

              <div className="chave__col chave__col--final">
                <h2 className="chave__title">Final</h2>
                <div className="chave__col-body chave__col-body--final">
                  <div className="chave__pair chave__pair--final">
                    {slotChave(chave.f, renderIdaVolta, "semifinais", "chave-slot--final")}
                  </div>
                  {chave.campeao && (
                    <div className="chave-campeao">
                      <span className="chave-campeao__label">Campeão Gaúcho 2027</span>
                      <span className="chave-campeao__name">
                        <Escudo
                          id={escudoId(chave.campeao.nome)}
                          nome={chave.campeao.nome}
                          className="chave-escudo"
                        />
                        {chave.campeao.nome}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="support-footer">
        <section className="support-block support-block--feedback">
          <p className="support-footer__text">
            Qualquer sugestão, feedback ou ideia é muito bem-vinda — vou adorar
            ouvir você!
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
            Se quiser apoiar com uma pequena contribuição para manter o projeto e
            ajudar a criar novas ideias, fique à vontade para usar PIX.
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
