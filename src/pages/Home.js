import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import marcaSimFut from "../assets/simfut-marca.png";
import {
  COMPETICOES,
  TODAS,
  opcoesTemporada,
  regioesDaTemporada,
  regiaoValida,
  rotuloRegiao,
  slugParaTemporada,
  temporadaParaSlug,
} from "../homeCompeticoes";
import "../App.css";

const EMAIL_CONTATO = "ricardofonseca.zabir@hotmail.com";
const CHAVE_PIX_TEMPLATE = "75df5998-b352-4f8b-a0c1-38bedec43b2c";
const CHAVE_FILTRO_SALVO = "simfut:home-filtro";

const TEMPORADAS = opcoesTemporada();

function lerFiltroSalvo() {
  try {
    return window.sessionStorage.getItem(CHAVE_FILTRO_SALVO) || "";
  } catch (_err) {
    return "";
  }
}

function salvarFiltro(search) {
  try {
    if (search) window.sessionStorage.setItem(CHAVE_FILTRO_SALVO, search);
    else window.sessionStorage.removeItem(CHAVE_FILTRO_SALVO);
  } catch (_err) {
    /* sessionStorage indisponível: segue sem lembrar o filtro */
  }
}

function prefereMenosMovimento() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

function IconeSetaBaixo() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden focusable="false">
      <path
        d="M8 2.5v10M3.5 8.5 8 13l4.5-4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CardCompeticao({ competicao: c, mostrarTemporada }) {
  const content = (
    <>
      {c.logo ? (
        <img src={c.logo} alt="" className="home-competition-card__logo" />
      ) : (
        <span
          className="home-competition-card__logo home-competition-card__logo--placeholder"
          aria-hidden
        />
      )}
      <div className="home-competition-card__body">
        <h4 className="home-competition-card__title">{c.title}</h4>
        <p className="home-competition-card__meta">{c.meta}</p>
      </div>
      {mostrarTemporada ? (
        <span className="home-competition-card__temporada">
          <span className="home-visually-hidden">Temporada </span>
          {c.temporada}
        </span>
      ) : null}
      {c.to ? (
        <span className="home-competition-card__chev" aria-hidden>
          ›
        </span>
      ) : (
        <span className="home-competition-card__soon">Em breve</span>
      )}
    </>
  );

  return (
    <li>
      {c.to ? (
        <Link className="home-competition-card" to={c.to}>
          {content}
        </Link>
      ) : (
        <div
          className="home-competition-card home-competition-card--soon"
          aria-disabled="true"
        >
          {content}
        </div>
      )}
    </li>
  );
}

export default function Home() {
  const [pixCopiado, setPixCopiado] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const tituloSelecaoRef = useRef(null);
  const filtroRestaurado = useRef(false);
  const search = searchParams.toString();

  // Botão "Voltar" das competições aponta para "/": reaplica o último filtro da aba.
  useEffect(() => {
    if (!filtroRestaurado.current) {
      filtroRestaurado.current = true;
      if (!search) {
        const salvo = lerFiltroSalvo();
        if (salvo) {
          setSearchParams(new URLSearchParams(salvo), { replace: true });
          return;
        }
      }
    }
    salvarFiltro(search);
  }, [search, setSearchParams]);

  const temporada = slugParaTemporada(searchParams.get("temporada")); // null = todas
  const regiaoParam = searchParams.get("regiao");
  const regiao = regiaoValida(regiaoParam) ? regiaoParam : TODAS;

  const regioesDisponiveis = useMemo(() => regioesDaTemporada(temporada), [temporada]);

  const competicoesFiltradas = useMemo(
    () =>
      COMPETICOES.filter(
        (c) =>
          (!temporada || c.temporada === temporada) &&
          (regiao === TODAS || c.regiao === regiao)
      ),
    [temporada, regiao]
  );

  const grupos = useMemo(() => {
    const slugs = regiao === TODAS ? regioesDisponiveis : [regiao];
    return slugs
      .map((slug) => ({
        slug,
        label: rotuloRegiao(slug),
        itens: competicoesFiltradas.filter((c) => c.regiao === slug),
      }))
      .filter((g) => g.itens.length > 0);
  }, [regiao, regioesDisponiveis, competicoesFiltradas]);

  const aplicarFiltro = useCallback(
    (proxTemporada, proxRegiao) => {
      const params = new URLSearchParams();
      if (proxTemporada) params.set("temporada", temporadaParaSlug(proxTemporada));
      if (proxRegiao && proxRegiao !== TODAS) params.set("regiao", proxRegiao);
      setSearchParams(params, { replace: true });
    },
    [setSearchParams]
  );

  const escolherTemporada = (t) => {
    const regiaoContinua =
      regiao !== TODAS && regioesDaTemporada(t).includes(regiao) ? regiao : TODAS;
    aplicarFiltro(t, regiaoContinua);
  };

  const irParaSelecao = (event) => {
    event.preventDefault();
    const alvo = document.getElementById("competicoes");
    if (!alvo) return;
    alvo.scrollIntoView({
      behavior: prefereMenosMovimento() ? "auto" : "smooth",
      block: "start",
    });
    tituloSelecaoRef.current?.focus({ preventScroll: true });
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

  const rotuloTemporadaAtual = temporada ?? "todas as temporadas";

  return (
    <div className="app-root home-page">
      <section className="home-hero" aria-labelledby="home-hero-titulo">
        <div className="home-hero__campo" aria-hidden />

        <div className="home-hero__texto">
          <p className="home-hero__eyebrow">Simulador de competições de futebol</p>
          <h1 id="home-hero-titulo" className="home-hero__titulo">
            SimFut
          </h1>
          <p className="home-hero__slogan">Simule o futebol. Escreva a história.</p>
          <div className="home-hero__acoes">
            <a className="home-hero__cta" href="#competicoes" onClick={irParaSelecao}>
              Escolher competição
              <IconeSetaBaixo />
            </a>
          </div>
        </div>

        <div className="home-hero__visual" aria-hidden>
          <img className="home-hero__marca" src={marcaSimFut} alt="" />
          <div className="home-scoreline">
            <span className="home-scoreline__placar">
              <span className="home-scoreline__gol">2</span>
              <span className="home-scoreline__x">×</span>
              <span className="home-scoreline__gol">1</span>
            </span>
          </div>
        </div>
      </section>

      <section id="competicoes" className="home-selecao" aria-labelledby="home-selecao-titulo">
        <h2
          id="home-selecao-titulo"
          className="home-selecao__titulo"
          tabIndex={-1}
          ref={tituloSelecaoRef}
        >
          Escolha a competição
        </h2>

        <div className="home-filtros">
          <div className="home-filtro">
            <span className="home-filtro__rotulo" id="home-filtro-temporada">
              Temporada
            </span>
            <div
              className="home-segmented"
              role="group"
              aria-labelledby="home-filtro-temporada"
            >
              <button
                type="button"
                className="home-segmented__btn"
                aria-pressed={!temporada}
                onClick={() => escolherTemporada(null)}
              >
                Todas
              </button>
              {TEMPORADAS.map((t) => (
                <button
                  key={t}
                  type="button"
                  className="home-segmented__btn"
                  aria-pressed={temporada === t}
                  onClick={() => escolherTemporada(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="home-filtro">
            <span className="home-filtro__rotulo" id="home-filtro-regiao">
              Região
            </span>
            <div className="home-chips" role="group" aria-labelledby="home-filtro-regiao">
              <button
                type="button"
                className="home-chip"
                aria-pressed={regiao === TODAS}
                onClick={() => aplicarFiltro(temporada, TODAS)}
              >
                Todas
              </button>
              {regioesDisponiveis.map((slug) => (
                <button
                  key={slug}
                  type="button"
                  className="home-chip"
                  aria-pressed={regiao === slug}
                  onClick={() => aplicarFiltro(temporada, slug)}
                >
                  {rotuloRegiao(slug)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {grupos.length > 0 ? (
          <div className="home-regioes">
            {grupos.map((g) => (
              <section key={g.slug} className="home-regiao" aria-label={g.label}>
                <h3 className="home-regiao__titulo">{g.label}</h3>
                <ul className="home-competitions">
                  {g.itens.map((c) => (
                    <CardCompeticao key={c.id} competicao={c} mostrarTemporada={!temporada} />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        ) : (
          <div className="home-vazio" role="status">
            <p className="home-vazio__texto">
              <strong>{rotuloRegiao(regiao)}</strong> · {rotuloTemporadaAtual}: nenhuma
              competição por aqui ainda.
            </p>
            <button
              type="button"
              className="home-vazio__btn"
              onClick={() => aplicarFiltro(temporada, TODAS)}
            >
              Ver todas as regiões
            </button>
          </div>
        )}
      </section>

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
