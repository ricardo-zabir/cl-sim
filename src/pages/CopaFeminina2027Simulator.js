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
import logoCopaFeminina from "../assets/copa-feminina-2027-logo.png";
import Escudo from "../components/Escudo";
import { idPorNome } from "../data/times/adaptadorNomes";
import { placarKo, vencedorFinal } from "../knockoutLogic";
import {
  JOGOS_WCF27,
  LETRAS_GRUPOS_WCF27,
  PLACARES_OFICIAIS_WCF27,
  REPESCAGEM_WCF27,
  TOTAL_RODADAS_WCF27,
  assinaturaClassificadasWcf27,
  calcularTabelaWcf27,
  deveZerarChaveWcf27,
  escolhasIniciaisWcf27,
  gruposConcluidosWcf27,
  jogosDaRodadaWcf27,
  jogosDoGrupoWcf27,
  jogosSimulaveisWcf27,
  montarChaveWcf27,
  placarWcf27EhOficial,
  repescagemWcf27EhOficial,
  rodadaPadraoWcf27,
  vencedoraRepescagemWcf27,
  zerarMataMataWcf27,
  zonaClassificacaoWcf27,
} from "../copaFeminina2027";

const CHAVE_ESCUDOS = "copa-do-mundo-feminina";
const EMAIL_CONTATO = "ricardofonseca.zabir@hotmail.com";
const CHAVE_PIX_TEMPLATE = "75df5998-b352-4f8b-a0c1-38bedec43b2c";

const escudoId = (nome) => (nome ? idPorNome(CHAVE_ESCUDOS, nome) : null);

const DIAS_SEMANA = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];

/** "2027-06-24" + "12:30" → "qui 24/06, 12h30". */
function fmtDataHora(data, hora) {
  const [ano, mes, dia] = data.split("-");
  const semana = DIAS_SEMANA[new Date(Date.UTC(+ano, +mes - 1, +dia)).getUTCDay()];
  const [h, min] = hora.split(":");
  return `${semana} ${dia}/${mes}, ${h}h${min === "00" ? "" : min}`;
}

function fmtSg(sg) {
  if (sg > 0) return `+${sg}`;
  return String(sg);
}

function plural(n, singular, varios) {
  return `${n} ${n === 1 ? singular : varios}`;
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

/** Pênaltis sem empate; se só um lado foi preenchido, ele é mantido. */
function sortearPenaltis(atual = {}) {
  const outro = (n) => (n > 0 && Math.random() < 0.5 ? n - 1 : n + 1);
  if (!vazio(atual.a) && vazio(atual.b)) return { a: atual.a, b: outro(atual.a) };
  if (vazio(atual.a) && !vazio(atual.b)) return { a: outro(atual.b), b: atual.b };
  const a = 3 + Math.floor(Math.random() * 3);
  return { a, b: outro(a) };
}

function vazio(v) {
  return v == null;
}

const soDigitos = (e) => e.target.value.replace(/\D/g, "");

/** Preenche os lados vazios dos `campos` de um placar. */
function preencherVazios(placar, campos) {
  const novo = { ...placar };
  for (const c of campos) if (vazio(novo[c])) novo[c] = sortearGolsSimulacao();
  return novo;
}

/** Placares com os jogos simuláveis dos `grupos` preenchidos. */
function simularGrupos(placares, escolhas, grupos) {
  const next = { ...placares };
  for (const grupo of grupos) {
    for (const { id } of jogosSimulaveisWcf27(grupo, placares, escolhas)) {
      next[id] = preencherVazios(next[id], ["casa", "fora"]);
    }
  }
  return next;
}

function confrontoPendente(tie, placares) {
  if (!tie.sideA || !tie.sideB) return false;
  const v = vencedorFinal(tie, placares);
  return !v || v === "tie";
}

/** Decide os confrontos pendentes (não oficiais); empate vai aos pênaltis. */
function simularConfrontos(placares, ties) {
  const next = { ...placares };
  for (const tie of ties) {
    if (!confrontoPendente(tie, next)) continue;
    if (!placarWcf27EhOficial(tie.id)) {
      next[tie.id] = preencherVazios(next[tie.id], ["a", "b"]);
    }
    const penId = `${tie.id}-pen`;
    if (confrontoPendente(tie, next) && !placarWcf27EhOficial(penId)) {
      next[penId] = sortearPenaltis(next[penId]);
    }
  }
  return next;
}

function chunkPares(lista) {
  const pares = [];
  for (let i = 0; i < lista.length; i += 2) pares.push([lista[i], lista[i + 1]]);
  return pares;
}

export default function CopaFeminina2027Simulator() {
  const [placares, setPlacares] = useState(() => ({ ...PLACARES_OFICIAIS_WCF27 }));
  const [escolhas, setEscolhas] = useState(escolhasIniciaisWcf27);
  const [fase, setFase] = useState("grupos");
  const [rodadaPorGrupo, setRodadaPorGrupo] = useState(() =>
    Object.fromEntries(
      LETRAS_GRUPOS_WCF27.map((g) => [
        g,
        rodadaPadraoWcf27(g, PLACARES_OFICIAIS_WCF27, escolhasIniciaisWcf27()),
      ])
    )
  );
  const [pixCopiado, setPixCopiado] = useState(false);
  const scrollYAoEditarRef = useRef(null);

  // Placares e escolhas adiados juntos: tabela e chave nunca misturam versões.
  const estado = useMemo(() => ({ placares, escolhas }), [placares, escolhas]);
  const estadoDef = useDeferredValue(estado);
  const tabelas = useMemo(
    () =>
      Object.fromEntries(
        LETRAS_GRUPOS_WCF27.map((g) => [
          g,
          calcularTabelaWcf27(g, estadoDef.placares, estadoDef.escolhas),
        ])
      ),
    [estadoDef]
  );
  const chave = useMemo(
    () => montarChaveWcf27(estadoDef.placares, estadoDef.escolhas),
    [estadoDef]
  );

  const mataMataLiberado = gruposConcluidosWcf27(placares, escolhas);
  const faseAtiva = mataMataLiberado ? fase : "grupos";

  useEffect(() => {
    if (!mataMataLiberado) setFase("grupos");
  }, [mataMataLiberado]);

  /*
   * A chave zera quando mudam as 16 classificadas ou suas posições. A ref guarda a última
   * assinatura não nula, para que apagar um placar no meio da edição não conte como mudança.
   * Usa o estado atual (não o adiado) e é idempotente, então o StrictMode não atrapalha.
   */
  const assinatura = useMemo(
    () => assinaturaClassificadasWcf27(placares, escolhas),
    [placares, escolhas]
  );
  const ultimaAssinaturaRef = useRef(null);
  useLayoutEffect(() => {
    if (!assinatura) return;
    if (deveZerarChaveWcf27(ultimaAssinaturaRef.current, assinatura)) {
      setPlacares(zerarMataMataWcf27);
    }
    ultimaAssinaturaRef.current = assinatura;
  }, [assinatura]);

  useLayoutEffect(() => {
    if (scrollYAoEditarRef.current == null) return;
    window.scrollTo(0, scrollYAoEditarRef.current);
    scrollYAoEditarRef.current = null;
  });

  const handlePlacar = useCallback((id, lado, valor) => {
    if (placarWcf27EhOficial(id)) return;
    const n = valor === "" ? null : Number(valor);
    scrollYAoEditarRef.current = window.scrollY;
    setPlacares((prev) => ({
      ...prev,
      [id]: { ...prev[id], [lado]: Number.isFinite(n) ? n : null },
    }));
  }, []);

  const escolherVencedora = useCallback((poId, nome) => {
    if (repescagemWcf27EhOficial(poId)) return;
    scrollYAoEditarRef.current = window.scrollY;
    setEscolhas((prev) => ({ ...prev, [poId]: prev[poId] === nome ? null : nome }));
  }, []);

  const mudarRodada = useCallback((grupo, delta) => {
    setRodadaPorGrupo((prev) => ({
      ...prev,
      [grupo]: Math.max(1, Math.min(TOTAL_RODADAS_WCF27, prev[grupo] + delta)),
    }));
  }, []);

  const simularFaseDeGrupos = (grupos) => {
    scrollYAoEditarRef.current = window.scrollY;
    setPlacares((prev) => simularGrupos(prev, escolhas, grupos));
  };

  const simularFaseKo = (ties) => {
    scrollYAoEditarRef.current = window.scrollY;
    setPlacares((prev) => simularConfrontos(prev, ties));
  };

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

  // ——— O que falta para o mata-mata ———

  const vagasAbertas = REPESCAGEM_WCF27.filter(
    (r) => !vencedoraRepescagemWcf27(r.id, escolhas)
  ).length;
  const jogosPendentes = JOGOS_WCF27.filter((j) => {
    const p = placares[j.id];
    return !p || vazio(p.casa) || vazio(p.fora);
  }).length;
  const faltas = [
    vagasAbertas > 0 && `definir ${plural(vagasAbertas, "vaga", "vagas")} da repescagem`,
    jogosPendentes > 0 &&
      `preencher ${plural(jogosPendentes, "placar", "placares")} da fase de grupos`,
  ].filter(Boolean);
  const oQueFalta = faltas.length > 0 ? `Falta ${faltas.join(" e ")}` : null;

  // ——— Fase de grupos ———

  const renderRepescagem = () => (
    <section className="repescagem" aria-labelledby="repescagem-titulo">
      <div className="prelim__fase-head">
        <h2 id="repescagem-titulo" className="prelim__fase-title">
          Repescagem
        </h2>
        <p className="prelim__fase-nota">
          As três últimas vagas saem entre 23/02 e 06/03/2027. Escolha a vencedora de cada
          confronto; para desfazer, toque nela de novo.
        </p>
      </div>
      <div className="prelim__grid">
        {REPESCAGEM_WCF27.map((conf) => {
          const oficial = repescagemWcf27EhOficial(conf.id);
          const vencedora = vencedoraRepescagemWcf27(conf.id, escolhas);
          return (
            <div
              key={conf.id}
              className="prelim__tie"
              role="group"
              aria-label={`Vaga no Grupo ${conf.grupo}: ${conf.times.join(" ou ")}`}
            >
              <div className="prelim__tie-head">
                <span className="prelim__tie-rotulo">Vaga no Grupo {conf.grupo}</span>
                {oficial && <span className="prelim__tie-legs">Oficial</span>}
              </div>
              <div className="repescagem__opcoes">
                {conf.times.map((nome) => (
                  <button
                    key={nome}
                    type="button"
                    className="repescagem__opcao"
                    aria-pressed={vencedora === nome}
                    disabled={oficial}
                    onClick={() => escolherVencedora(conf.id, nome)}
                  >
                    <Escudo id={escudoId(nome)} nome={nome} />
                    <span>{nome}</span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );

  /** Seleção com bandeira; vaga aberta fica sem bandeira e pode quebrar linha. */
  const renderSelecao = (nome, aberta, alinhamento) => {
    const texto = (
      <span className={`team-line__name${aberta ? " team-line__name--vaga" : ""}`}>{nome}</span>
    );
    const bandeira = aberta ? null : <Escudo id={escudoId(nome)} nome={nome} />;
    return (
      <span className={`team-line team-line--${alinhamento}`}>
        {alinhamento === "home" ? texto : bandeira}
        {alinhamento === "home" ? bandeira : texto}
      </span>
    );
  };

  const renderJogoGrupo = (jogo) => {
    const oficial = placarWcf27EhOficial(jogo.id);
    // Placar guardado de vaga reaberta não conta na tabela: some até a vaga ser definida.
    const p = jogo.liberado ? placares[jogo.id] || {} : {};
    const input = (lado, nome) => (
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        readOnly={oficial}
        disabled={!jogo.liberado}
        className={`score-input${oficial ? " score-input--oficial" : ""}`}
        placeholder="–"
        aria-label={`Gols: ${nome}`}
        title={oficial ? "Placar oficial" : undefined}
        value={p[lado] ?? ""}
        onChange={(e) => handlePlacar(jogo.id, lado, soDigitos(e))}
      />
    );
    return (
      <div key={jogo.id} className={`match-row${oficial ? " match-row--oficial" : ""}`}>
        <p className="match-row__info">
          {fmtDataHora(jogo.data, jogo.hora)} · {jogo.estadio}, {jogo.cidade}
        </p>
        <div className="match-row__team match-row__team--home" title={jogo.casa}>
          {renderSelecao(jogo.casa, jogo.casaAberta, "home")}
        </div>
        <div className="match-row__score">
          {input("casa", jogo.casa)}
          <span className="score-sep">×</span>
          {input("fora", jogo.fora)}
        </div>
        <div className="match-row__team match-row__team--away" title={jogo.fora}>
          {renderSelecao(jogo.fora, jogo.foraAberta, "away")}
        </div>
      </div>
    );
  };

  const renderGrupo = (grupo) => {
    const rodada = rodadaPorGrupo[grupo];
    const temVagaAberta = jogosDoGrupoWcf27(grupo, escolhas).some((j) => !j.liberado);
    const simulavel = jogosSimulaveisWcf27(grupo, placares, escolhas).length > 0;
    return (
      <article key={grupo} className="group-card" aria-label={`Grupo ${grupo}`}>
        <div className="group-card__head">
          <div className="group-card__head-main">
            <button
              type="button"
              className="group-card__arrow"
              aria-label={`Grupo ${grupo}: rodada anterior`}
              disabled={rodada <= 1}
              onClick={() => mudarRodada(grupo, -1)}
            >
              ‹
            </button>
            <div className="group-card__titles">
              <h2 className="group-card__letter">Grupo {grupo}</h2>
              <span className="group-card__rodada">
                Rodada {rodada}/{TOTAL_RODADAS_WCF27}
              </span>
            </div>
            <button
              type="button"
              className="group-card__arrow"
              aria-label={`Grupo ${grupo}: próxima rodada`}
              disabled={rodada >= TOTAL_RODADAS_WCF27}
              onClick={() => mudarRodada(grupo, 1)}
            >
              ›
            </button>
          </div>
        </div>

        <div className="group-card__matches">
          {jogosDaRodadaWcf27(grupo, rodada, escolhas).map(renderJogoGrupo)}
        </div>

        <div className="group-card__table-wrap">
          <div className="standings-legend">
            <span className="standings-legend__dot" aria-hidden />
            <span>Classificadas às oitavas</span>
          </div>
          <table className="standings-table">
            <thead>
              <tr>
                <th>Seleção</th>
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
              {tabelas[grupo].map((t) => (
                <tr key={t.nome} className={zonaClassificacaoWcf27(t.pos) ? "row-qualify" : ""}>
                  <td title={t.nome}>{renderSelecao(t.nome, t.aberta, "table")}</td>
                  <td className="col-pts">{t.pts}</td>
                  <td>{t.j}</td>
                  <td>{t.v}</td>
                  <td>{t.e}</td>
                  <td>{t.d}</td>
                  <td>{t.gp}</td>
                  <td>{t.gc}</td>
                  <td>{fmtSg(t.sg)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="group-card__simbar">
          {temVagaAberta && (
            <p className="group-card__nota">
              Escolha a vencedora da repescagem para liberar os jogos dessa vaga.
            </p>
          )}
          <button
            type="button"
            className="group-card__simulate"
            disabled={!simulavel}
            title={simulavel ? "Preenche placares vazios aleatoriamente" : undefined}
            onClick={() => simularFaseDeGrupos([grupo])}
          >
            Simular grupo
          </button>
        </div>
      </article>
    );
  };

  const algumGrupoSimulavel = LETRAS_GRUPOS_WCF27.some(
    (g) => jogosSimulaveisWcf27(g, placares, escolhas).length > 0
  );

  // ——— Mata-mata ———

  /** `codigo`: como as fases seguintes chamam o confronto (O1, Q1, S1). */
  const renderConfronto = (tie, codigo, anterior, extraClass = "") => {
    const definido = tie.sideA && tie.sideB;
    const p = placarKo(placares, tie.id);
    const penId = `${tie.id}-pen`;
    const pen = placarKo(placares, penId);
    const empatado = definido && !vazio(p.a) && p.a === p.b;
    const venc = definido ? vencedorFinal(tie, placares) : null;

    const input = (id, placar, time, lado, penalti) => {
      const oficial = placarWcf27EhOficial(id);
      const rotulo = `${penalti ? "Pênaltis" : "Gols"}: ${time.nome}`;
      return (
        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          readOnly={oficial}
          className={`chave-score${penalti ? " chave-score--pen" : ""}`}
          placeholder="–"
          aria-label={rotulo}
          title={oficial ? "Placar oficial" : rotulo}
          value={placar[lado] ?? ""}
          onChange={(e) => handlePlacar(id, lado, soDigitos(e))}
        />
      );
    };

    const linha = (time, lado) => (
      <div
        key={time.nome}
        className={`chave-row${venc && venc.nome === time.nome ? " chave-row--winner" : ""}`}
      >
        <Escudo id={escudoId(time.nome)} nome={time.nome} className="chave-escudo" />
        <span className="chave-row__name" title={`${time.nome} (${time.pos}º do Grupo ${time.grupo})`}>
          {time.nome}
        </span>
        <div className={`chave-row__scores${empatado ? " chave-row__scores--pen" : ""}`}>
          {input(tie.id, p, time, lado, false)}
          {empatado && input(penId, pen, time, lado, true)}
        </div>
      </div>
    );

    return (
      <div key={tie.id} className="gau-chave__slot">
        {codigo && (
          <span className="gau-chave__rotulo">
            {anterior ? codigo : `${codigo} · ${tie.rotulo}`}
          </span>
        )}
        <span className="wcf-chave__info">
          {fmtDataHora(tie.data, tie.hora)} · {tie.estadio}, {tie.cidade}
        </span>
        {definido ? (
          <article className={`chave-slot${extraClass}`}>
            {linha(tie.sideA, "a")}
            {linha(tie.sideB, "b")}
          </article>
        ) : (
          <article className="chave-slot chave-slot--empty">
            <p className="chave-slot__wait">
              {tie.pendingTie
                ? `Pênaltis empatados nas ${anterior}: ajuste o placar`
                : tie.rotulo}
            </p>
          </article>
        )}
        {venc === "tie" && (
          <span className="wcf-chave__info" role="status">
            Pênaltis empatados: ajuste o placar
          </span>
        )}
      </div>
    );
  };

  const etapaSimulavel = [
    { rotulo: "Simular oitavas", ties: chave.r16 },
    { rotulo: "Simular quartas", ties: chave.qf },
    { rotulo: "Simular semifinais", ties: chave.sf },
    { rotulo: "Simular 3º lugar e final", ties: [chave.terceiro, chave.f] },
  ].find(({ ties }) => ties.some((t) => confrontoPendente(t, placares)));

  return (
    <div className="app-root theme-copa-feminina-2027">
      <header className="app-header">
        <Link className="app-back-home" to="/">
          ← Competições
        </Link>
        <div className="phase-tabs" role="tablist" aria-label="Fase da Copa do Mundo Feminina">
          <button
            type="button"
            role="tab"
            aria-selected={faseAtiva === "grupos"}
            className={`phase-tabs__btn ${faseAtiva === "grupos" ? "phase-tabs__btn--active" : ""}`}
            onClick={() => setFase("grupos")}
          >
            Fase de grupos
          </button>
          <span
            className={`phase-tabs__tip${mataMataLiberado ? "" : " phase-tabs__tip--locked"}`}
            data-tip={mataMataLiberado ? undefined : oQueFalta}
          >
            <button
              type="button"
              role="tab"
              aria-selected={faseAtiva === "mataMata"}
              className={`phase-tabs__btn ${faseAtiva === "mataMata" ? "phase-tabs__btn--active" : ""}`}
              disabled={!mataMataLiberado}
              onClick={() => setFase("mataMata")}
            >
              Mata-mata
            </button>
          </span>
        </div>
        <img className="app-header__logo" src={logoCopaFeminina} alt="" />
        <h1 className="app-title">Copa do Mundo Feminina 2027</h1>
        <p className="app-subtitle">
          {faseAtiva === "grupos" ? (
            <>
              A primeira Copa Feminina na América do Sul. São 32 seleções em oito grupos, e as duas
              melhores de cada um vão às oitavas. Horários de Brasília.
            </>
          ) : (
            <>
              Jogo único até a final no Maracanã, em 25/07. Inclua a prorrogação no placar; se o
              empate continuar, a decisão vai para os pênaltis.
            </>
          )}
        </p>
      </header>

      {faseAtiva === "grupos" && (
        <>
          {renderRepescagem()}
          <div className="knockout__actions">
            <button
              type="button"
              className="ucl-liga__simular"
              disabled={!algumGrupoSimulavel}
              title={algumGrupoSimulavel ? "Preenche placares vazios aleatoriamente" : undefined}
              onClick={() => simularFaseDeGrupos(LETRAS_GRUPOS_WCF27)}
            >
              Simular todos os grupos
            </button>
            <span className="knockout__hint">
              {oQueFalta
                ? `${oQueFalta} para abrir o mata-mata.`
                : "As 16 classificadas estão definidas: o mata-mata está aberto."}
            </span>
          </div>
          <div className="groups-grid">{LETRAS_GRUPOS_WCF27.map(renderGrupo)}</div>
          <p className="wcf-nota">
            Empate em pontos: vale primeiro o confronto direto (pontos, saldo e gols entre as
            empatadas); só depois o saldo geral, os gols marcados e o ranking da FIFA. Os cartões
            (fair play), também previstos no regulamento, não entram na simulação.
          </p>
        </>
      )}

      {faseAtiva === "mataMata" && (
        <div className="knockout">
          <div className="knockout__actions">
            <button
              type="button"
              className="ucl-liga__simular"
              disabled={!etapaSimulavel}
              title={etapaSimulavel ? "Preenche placares vazios aleatoriamente" : undefined}
              onClick={() => etapaSimulavel && simularFaseKo(etapaSimulavel.ties)}
            >
              {etapaSimulavel ? etapaSimulavel.rotulo : "Mata-mata completo"}
            </button>
          </div>
          <div className="chave-wrap">
            <div
              className="chave"
              role="region"
              aria-label="Chaveamento da Copa do Mundo Feminina 2027"
            >
              <div className="chave__col">
                <h2 className="chave__title">Oitavas</h2>
                <div className="chave__col-body">
                  {chunkPares(chave.r16).map((par, i) => (
                    <div key={par[0].id} className="chave__pair">
                      {par.map((t, j) => renderConfronto(t, `O${i * 2 + j + 1}`))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="chave__col chave__col--qf">
                <h2 className="chave__title">Quartas</h2>
                <div className="chave__col-body">
                  {chunkPares(chave.qf).map((par, i) => (
                    <div key={par[0].id} className="chave__pair">
                      {par.map((t, j) => renderConfronto(t, `Q${i * 2 + j + 1}`, "oitavas"))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="chave__col chave__col--sf">
                <h2 className="chave__title">Semifinais</h2>
                <div className="chave__col-body">
                  <div className="chave__pair chave__pair--sf">
                    {chave.sf.map((t, i) => renderConfronto(t, `S${i + 1}`, "quartas"))}
                  </div>
                </div>
              </div>

              <div className="chave__col chave__col--final">
                <h2 className="chave__title">Final</h2>
                <div className="chave__col-body chave__col-body--final">
                  <div className="chave__pair chave__pair--final">
                    {renderConfronto(chave.f, null, "semifinais", " chave-slot--final")}
                  </div>
                  {chave.campea && (
                    <div className="chave-campeao">
                      <span className="chave-campeao__label">Campeã do mundo</span>
                      <span className="chave-campeao__name">
                        <Escudo
                          id={escudoId(chave.campea.nome)}
                          nome={chave.campea.nome}
                          className="chave-escudo"
                        />
                        {chave.campea.nome}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <section className="wcf-terceiro" aria-labelledby="terceiro-titulo">
            <h2 id="terceiro-titulo" className="chave__title">
              Disputa do 3º lugar
            </h2>
            {renderConfronto(chave.terceiro, null, "semifinais")}
          </section>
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
