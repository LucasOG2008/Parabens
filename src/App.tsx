import { useState } from "react";
import { CelebrationPage } from "@/components/ui/celebration-page";
import { CompanySelector } from "@/components/ui/company-selector";
import type { Empresa } from "@/empresas";

export default function App() {
  const [empresa, setEmpresa] = useState<Empresa | null>(null);

  if (!empresa) {
    return <CompanySelector onSelecionar={setEmpresa} />;
  }

  return <CelebrationPage empresa={empresa} onVoltar={() => setEmpresa(null)} />;
}
