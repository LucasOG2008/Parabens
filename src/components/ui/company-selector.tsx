import React from "react";
import { PartyPopper, ArrowRight } from "lucide-react";
import { EMPRESAS, type Empresa } from "@/empresas";

/* Converte um hex (#rrggbb) em rgba com o alpha informado. */
function rgba(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

type Props = {
  onSelecionar: (empresa: Empresa) => void;
};

export const CompanySelector: React.FC<Props> = ({ onSelecionar }) => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 px-4 py-16 text-zinc-50 font-inter">
      <div className="absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-fuchsia-600 via-orange-500 to-sky-500 opacity-10 blur-3xl animate-pulse-slow z-0" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-10">
        <header className="flex flex-col items-center gap-4 text-center animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/70 px-4 py-1.5 text-sm font-semibold text-zinc-300">
            <PartyPopper size={16} />
            Páginas de boas-vindas
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight font-geist">
            Escolha a empresa
          </h1>
          <p className="max-w-xl text-lg text-zinc-400">
            Selecione uma das empresas do grupo para abrir a página de parabéns
            personalizada com a identidade da marca.
          </p>
        </header>

        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EMPRESAS.map((empresa, i) => (
            <button
              key={empresa.id}
              onClick={() => onSelecionar(empresa)}
              style={{
                animationDelay: `${i * 80}ms`,
                background: `linear-gradient(160deg, ${rgba(
                  empresa.cor,
                  0.18
                )}, ${rgba(empresa.cor2, 0.06)})`,
                borderColor: rgba(empresa.cor, 0.35),
              }}
              className="group flex flex-col items-center gap-5 rounded-3xl border p-7 text-center shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl animate-fade-up"
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor = rgba(empresa.cor, 0.8))
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderColor = rgba(empresa.cor, 0.35))
              }
            >
              <div className="flex h-24 w-full items-center justify-center rounded-2xl bg-white px-5 shadow-inner">
                <img
                  src={empresa.logo}
                  alt={`Logo ${empresa.nome}`}
                  className="max-h-16 w-auto object-contain"
                />
              </div>

              <div className="flex flex-col items-center gap-1">
                <span className="text-xl font-bold text-zinc-50">
                  {empresa.nome}
                </span>
                <span
                  className="inline-flex items-center gap-1.5 text-sm font-medium"
                  style={{ color: empresa.cor }}
                >
                  <span
                    className="inline-block size-3 rounded-full"
                    style={{ backgroundColor: empresa.cor }}
                  />
                  {empresa.cor.toUpperCase()}
                </span>
              </div>

              <span
                className="mt-1 inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-white transition-transform group-hover:gap-3"
                style={{
                  background: `linear-gradient(90deg, ${empresa.cor}, ${empresa.cor2})`,
                }}
              >
                Abrir página
                <ArrowRight size={16} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompanySelector;
