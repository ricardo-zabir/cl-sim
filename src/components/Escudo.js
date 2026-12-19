import { useState } from "react";
import { getTime } from "../data/times";
import { escudoSrc } from "../data/times/escudo";

/** Até 2 iniciais do nome ("Atlético-MG" → "AM", "Flamengo" → "FL"). */
function iniciais(nome) {
  if (!nome) return "";
  const palavras = nome
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .split(/[\s\-.]+/)
    .filter((p) => /^[A-Za-z0-9]/.test(p));
  if (palavras.length === 0) return "";
  if (palavras.length === 1) return palavras[0].slice(0, 2).toUpperCase();
  return (palavras[0][0] + palavras[1][0]).toUpperCase();
}

/**
 * Escudo de um time do registro (`public/escudos/{id}.webp`).
 *
 * Sem `id` (vaga, nome desconhecido) ou com falha no carregamento, mostra um
 * placeholder com a mesma `className`, para ocupar o mesmo espaço.
 * O tamanho vem do CSS da `className`; `size` (px) só sobrescreve se passado.
 */
export default function Escudo({ id, nome, alt, className = "team-escudo", style, size }) {
  // Guarda o id que falhou: trocar de id "reseta" o erro sem efeito extra.
  const [idComErro, setIdComErro] = useState(null);
  const falhou = id != null && idComErro === id;

  const src = escudoSrc(id);
  const rotulo = nome || getTime(id)?.curto || "";
  const estilo = size ? { width: size, height: size, ...style } : style;

  if (!src || falhou) {
    return (
      <span
        className={`${className} team-escudo--placeholder escudo-placeholder`}
        style={estilo}
        aria-hidden
      >
        {id && rotulo ? (
          <span className="escudo-placeholder__iniciais">{iniciais(rotulo)}</span>
        ) : null}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt ?? ""}
      className={className}
      style={estilo}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      onError={() => setIdComErro(id)}
    />
  );
}
