import React from "react";
import {
  Trophy,
  Heart,
  PartyPopper,
  Camera,
  Sparkles,
  ArrowLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Empresa } from "@/empresas";

/* Converte um hex (#rrggbb) em rgba com o alpha informado. */
function rgba(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

type Props = {
  empresa: Empresa;
  /** Chamado ao clicar em "Trocar empresa". Opcional. */
  onVoltar?: () => void;
};

export const CelebrationPage: React.FC<Props> = ({ empresa, onVoltar }) => {
  const { cor, cor2, nome, logo, funcionario, estatisticas, destaques, fotos } =
    empresa;

  const avatarFallback = `https://api.dicebear.com/8.x/lorelei-neutral/svg?seed=${encodeURIComponent(
    funcionario.nome
  )}`;

  const gradienteMarca = `linear-gradient(90deg, ${cor}, ${cor2})`;
  const gradienteTexto: React.CSSProperties = {
    backgroundImage: gradienteMarca,
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
  };

  return (
    <div
      className={cn(
        "relative min-h-screen w-full overflow-hidden px-4 py-16",
        "flex items-center justify-center",
        "bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 text-zinc-50 font-inter"
      )}
    >
      {/* Blobs animados de fundo, tingidos com a cor da marca */}
      <div
        className="absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full opacity-20 blur-3xl animate-pulse-slow z-0"
        style={{ background: `radial-gradient(circle, ${cor}, transparent 70%)` }}
      />
      <div
        className="absolute -bottom-40 -right-24 h-[420px] w-[420px] rounded-full opacity-20 blur-3xl animate-pulse-slow z-0"
        style={{ background: `radial-gradient(circle, ${cor2}, transparent 70%)` }}
      />

      {/* Botão de trocar empresa */}
      {onVoltar && (
        <button
          onClick={onVoltar}
          className="absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/70 px-4 py-2 text-sm font-medium text-zinc-300 backdrop-blur transition-colors hover:text-white"
          style={{ borderColor: rgba(cor, 0.4) }}
        >
          <ArrowLeft size={16} />
          Trocar empresa
        </button>
      )}

      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center gap-12">
        {/* ── HERO ── */}
        <section className="w-full flex flex-col items-center text-center gap-5 animate-fade-up">
          {/* Logo da empresa em um cartão claro para leitura universal */}
          <div className="rounded-2xl bg-white px-6 py-4 shadow-lg">
            <img
              src={logo}
              alt={`Logo ${nome}`}
              className="h-16 w-auto object-contain md:h-20"
            />
          </div>

          <span
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold"
            style={{
              borderColor: rgba(cor, 0.35),
              backgroundColor: rgba(cor, 0.12),
              color: cor,
            }}
          >
            <PartyPopper size={16} />1 mês de jornada
          </span>

          <div className="relative mb-1">
            <span
              className="absolute inset-0 rounded-full opacity-70 blur-lg animate-glow"
              style={{ background: gradienteMarca }}
            />
            <img
              src={funcionario.fotoPerfil || avatarFallback}
              alt={`Foto de ${funcionario.nome}`}
              className="relative size-32 rounded-full border-4 border-zinc-800 object-cover shadow-xl z-10"
            />
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight font-geist drop-shadow-lg">
            Parabéns,{" "}
            <span style={gradienteTexto}>{funcionario.nome.split(" ")[0]}</span>! 🎉
          </h1>

          <p className="text-lg md:text-2xl text-zinc-300 max-w-xl mx-auto font-inter font-normal">
            {funcionario.cargo} • na {nome} desde {funcionario.dataInicio}
          </p>
        </section>

        {/* ── ESTATÍSTICAS ── */}
        <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 font-inter">
          {estatisticas.map((stat, i) => {
            const Icone = stat.icone;
            return (
              <div
                key={stat.rotulo}
                style={{ animationDelay: `${i * 80}ms` }}
                className="group flex flex-col items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-950/80 p-6 text-center shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl animate-fade-up"
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = rgba(cor, 0.6))
                }
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "")}
              >
                <span
                  className="flex size-12 items-center justify-center rounded-full transition-transform group-hover:scale-110"
                  style={{ backgroundColor: rgba(cor, 0.18), color: cor }}
                >
                  <Icone size={24} />
                </span>
                <span className="text-3xl font-extrabold text-zinc-50">
                  {stat.valor}
                </span>
                <span className="text-sm font-medium text-zinc-400">
                  {stat.rotulo}
                </span>
              </div>
            );
          })}
        </div>

        {/* ── DESTAQUES ── */}
        {destaques.length > 0 && (
          <div className="w-full rounded-2xl border border-zinc-800 bg-zinc-950/80 p-7 shadow-lg font-inter animate-fade-up">
            <h2 className="mb-4 flex items-center justify-center gap-2 text-xl font-bold text-zinc-100">
              <Sparkles size={20} style={{ color: cor }} />
              Destaques do mês
            </h2>
            <ul className="flex flex-col gap-3">
              {destaques.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl bg-zinc-900/60 px-4 py-3 text-left text-zinc-200"
                >
                  <Trophy size={18} className="mt-0.5 shrink-0" style={{ color: cor2 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ── GALERIA DE FOTOS ── */}
        <div className="w-full font-inter animate-fade-up">
          <h2 className="mb-4 flex items-center justify-center gap-2 text-xl font-bold text-zinc-100">
            <Camera size={20} style={{ color: cor }} />
            Momentos do mês
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {(fotos.length > 0
              ? fotos
              : Array.from({ length: 3 }, () => null)
            ).map((foto, i) =>
              foto ? (
                <figure
                  key={i}
                  className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-lg"
                >
                  <img
                    src={foto.src}
                    alt={foto.legenda || `Foto ${i + 1}`}
                    className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {foto.legenda && (
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-sm text-zinc-100">
                      {foto.legenda}
                    </figcaption>
                  )}
                </figure>
              ) : (
                <div
                  key={i}
                  className="flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-zinc-700 bg-zinc-950/50 p-4 text-center text-zinc-500"
                >
                  <Camera size={28} />
                  <span className="text-xs">
                    Espaço para foto {i + 1}
                    <br />
                    (adicione em <code style={{ color: cor }}>fotos</code>)
                  </span>
                </div>
              )
            )}
          </div>
        </div>

        {/* ── MENSAGEM ── */}
        <div
          className="relative w-full overflow-hidden rounded-2xl border bg-gradient-to-br from-zinc-950/90 to-zinc-900/90 p-8 text-center shadow-lg font-inter animate-fade-up"
          style={{ borderColor: rgba(cor, 0.2) }}
        >
          <Heart
            size={28}
            className="mx-auto mb-3"
            style={{ color: cor }}
            fill="currentColor"
          />
          <p className="text-lg md:text-xl font-normal italic leading-relaxed text-zinc-200">
            “{funcionario.mensagem}”
          </p>
          <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-zinc-500">
            — Equipe {nome}
          </p>
        </div>

        <footer className="pt-2 text-center text-sm text-zinc-600">
          Feito com{" "}
          <Heart size={12} className="inline" style={{ color: cor }} fill="currentColor" />{" "}
          pela {nome}
        </footer>
      </div>
    </div>
  );
};

export default CelebrationPage;
