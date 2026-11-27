import React, { useCallback, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";
import { escudoClausuraPorNome } from "../escudosClausura";
import {
  montarOitavasClausura,
  montarChaveamentoClausura,
} from "../clausuraChaveamento";
import {
  PLACARES_OFICIAIS_CLAUSURA,
  placarClausuraEhOficial,
} from "../clausuraOficialPlacares";
import { vencedorFinal, placarKo } from "../knockoutLogic";

const EMAIL_CONTATO = "ricardofonseca.zabir@hotmail.com";
const CHAVE_PIX_TEMPLATE = "75df5998-b352-4f8b-a0c1-38bedec43b2c";

function Escudo({ nome, style }) {
  const src = escudoClausuraPorNome(nome);
  if (!src) {
    return (
      <span
        className="chave-escudo team-escudo--placeholder"
        style={style}
        aria-hidden
      />
    );
  }
  return (
    <img
      src={src}
      alt=""
      className="chave-escudo"
      style={style}
      loading="lazy"
      decoding="async"
    />
  );
}

function chunkPares(lista) {
  const pares = [];
  for (let i = 0; i < lista.length; i += 2) {
    pares.push([lista[i], lista[i + 1]]);
  }
  return pares;
}

export default function ClausuraSimulator() {
  const oitavasTies = useMemo(() => montarOitavasClausura(), []);
  const [koPlacares, setKoPlacares] = useState(() => ({
    ...PLACARES_OFICIAIS_CLAUSURA,
  }));
  const [pixCopiado, setPixCopiado] = useState(false);

  const bracket = useMemo(
    () => montarChaveamentoClausura(oitavasTies, koPlacares),
    [oitavasTies, koPlacares]
  );

  const handleKoChange = useCallback((id, lado, valor) => {
    if (placarClausuraEhOficial(id)) return;
    const n = valor === "" ? null : Number(valor);
    setKoPlacares((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [lado]: Number.isFinite(n) ? n : null,
      },
    }));
  }, []);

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

  const campeao = useMemo(() => {
    const final = bracket.f[0];
    if (!final?.sideA || !final?.sideB) return null;
    return vencedorFinal(final, koPlacares);
  }, [bracket.f, koPlacares]);

  const renderUnica = (match, opts = {}) => {
    const { emptyLabel = "Aguardando", isFinal = false } = opts;
    const disabled =
      !match?.sideA || !match?.sideB || match?.pendingTie;
    const p = match ? placarKo(koPlacares, match.id) : { a: null, b: null };
    const penId = match ? `${match.id}-pen` : "";
    const pen = match ? placarKo(koPlacares, penId) : { a: null, b: null };
    const regTie = p.a != null && p.b != null && p.a === p.b;
    const travado = match ? placarClausuraEhOficial(match.id) : false;
    const penTravado = match ? placarClausuraEhOficial(penId) : false;
    const vencedor =
      match?.sideA && match?.sideB ? vencedorFinal(match, koPlacares) : null;
    const winA =
      vencedor && vencedor !== "tie" && vencedor.nome === match.sideA.nome;
    const winB =
      vencedor && vencedor !== "tie" && vencedor.nome === match.sideB.nome;

    if (!match?.sideA || !match?.sideB) {
      return (
        <article
          key={match?.id || "empty"}
          className={`chave-slot${isFinal ? " chave-slot--final" : ""} chave-slot--empty`}
        >
          <p className="chave-slot__wait">{emptyLabel}</p>
        </article>
      );
    }

    const row = (time, lado, won) => (
      <div key={time.nome} className="chave-row">
        <Escudo nome={time.nome} />
        <span
          className={`chave-row__name${won ? " chave-row--winner-name" : ""}`}
          title={time.nome}
        >
          {time.nome}
        </span>
        <div
          className={`chave-row__scores${regTie ? " chave-row__scores--pen" : ""}`}
        >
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
              title={`Pênaltis — ${time.nome}`}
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
        key={match.id}
        className={`chave-slot${isFinal ? " chave-slot--final" : ""}${disabled ? " chave-slot--disabled" : ""}${regTie ? " chave-slot--com-pen" : ""}`}
      >
        {row(match.sideA, "a", winA)}
        {row(match.sideB, "b", winB)}
      </article>
    );
  };

  const paresOitavas = chunkPares(bracket.r16);
  const paresQuartas = chunkPares(bracket.qf);
  const paresSemis = chunkPares(bracket.sf);

  return (
    <div className="app-root theme-clausura">
      <header className="app-header">
        <Link className="app-back-home" to="/">
          ← Competições
        </Link>
        <h1 className="app-title">Torneo Clausura 2026</h1>
      </header>

      <div className="chave-wrap">
        <div className="chave" role="region" aria-label="Playoffs Clausura">
          <div className="chave__col">
            <h2 className="chave__title">Oitavas</h2>
            <div className="chave__col-body">
              {paresOitavas.map((par, i) => (
                <div key={`r16-pair-${i}`} className="chave__pair">
                  {renderUnica(par[0])}
                  {renderUnica(par[1])}
                </div>
              ))}
            </div>
          </div>

          <div className="chave__col chave__col--qf">
            <h2 className="chave__title">Quartas</h2>
            <div className="chave__col-body">
              {paresQuartas.map((par, i) => (
                <div key={`qf-pair-${i}`} className="chave__pair chave__pair--qf">
                  {renderUnica(par[0], { emptyLabel: "Aguardando oitavas" })}
                  {renderUnica(par[1], { emptyLabel: "Aguardando oitavas" })}
                </div>
              ))}
            </div>
          </div>

          <div className="chave__col chave__col--sf">
            <h2 className="chave__title">Semis</h2>
            <div className="chave__col-body">
              {paresSemis.map((par, i) => (
                <div key={`sf-pair-${i}`} className="chave__pair chave__pair--sf">
                  {renderUnica(par[0], { emptyLabel: "Aguardando quartas" })}
                  {renderUnica(par[1], { emptyLabel: "Aguardando quartas" })}
                </div>
              ))}
            </div>
          </div>

          <div className="chave__col chave__col--final">
            <h2 className="chave__title">Final</h2>
            <div className="chave__col-body chave__col-body--final">
              {bracket.f.map((m) => (
                <div key={m.id} className="chave__pair chave__pair--final">
                  {renderUnica(m, {
                    emptyLabel: "Aguardando semis",
                    isFinal: true,
                  })}
                </div>
              ))}
              {campeao && campeao !== "tie" && (
                <div className="chave-campeao">
                  <span className="chave-campeao__label">Campeão</span>
                  <span className="chave-campeao__name">
                    <Escudo nome={campeao.nome} />
                    {campeao.nome}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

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
