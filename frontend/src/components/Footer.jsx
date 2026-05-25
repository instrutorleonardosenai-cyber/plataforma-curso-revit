import { Compass, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer
      data-testid="site-footer"
      className="mt-24 border-t border-[#E2E8F0] bg-white"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-3 lg:px-10">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center bg-[#E3000F] text-white">
              <Compass className="h-5 w-5" strokeWidth={2.4} />
            </div>
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#0055A4]">
                SENAI · Plataforma EAD
              </p>
              <p className="font-heading text-base font-bold text-[#1A1A2E]">
                Revit Architecture 40h
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-600">
            Curso de Aperfeiçoamento Profissional em modelagem BIM, com foco em
            documentação técnica, compatibilização e entrega de projetos legais
            e executivos.
          </p>
        </div>

        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#0055A4]">
            Estrutura
          </p>
          <ul className="mt-4 space-y-2 text-sm text-[#1A1A2E]">
            <li>40 horas · 14 aulas</li>
            <li>04 módulos progressivos</li>
            <li>Atividade prática obrigatória por aula</li>
            <li>Entrega final em pranchas ABNT</li>
          </ul>
        </div>

        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#0055A4]">
            Suporte
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Em caso de dúvidas sobre as atividades práticas, entre em contato com
            o instrutor responsável pela disciplina.
          </p>
          <div className="mt-4 flex items-center gap-2 text-sm text-[#1A1A2E]">
            <Mail className="h-4 w-4 text-[#0055A4]" />
            instrutor@senai.com.br
          </div>
        </div>
      </div>

      <div className="border-t border-[#E2E8F0]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-6 py-5 text-xs text-slate-500 sm:flex-row sm:items-center lg:px-10">
          <p>© {new Date().getFullYear()} SENAI · Todos os direitos reservados.</p>
          <p className="font-mono-tech uppercase tracking-[0.14em]">
            Plataforma EAD · Versão 1.0
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
