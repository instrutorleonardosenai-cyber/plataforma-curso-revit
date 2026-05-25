import { Compass, MessagesSquare, MessageCircle } from "lucide-react";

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
                SENAI · Apoio Presencial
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
            Para envio de atividades, dúvidas técnicas e suporte rápido durante
            o curso, utilize os canais oficiais disponibilizados pelo docente.
          </p>
          <div className="mt-5 space-y-3">
            <div
              data-testid="support-classroom"
              className="flex items-start gap-3 border border-[#E2E8F0] bg-white px-4 py-3"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#0055A4] text-white">
                <MessagesSquare className="h-4 w-4" strokeWidth={2.3} />
              </div>
              <div>
                <p className="font-heading text-sm font-bold text-[#1A1A2E]">
                  Google Classroom
                </p>
                <p className="text-xs leading-snug text-slate-600">
                  Envio de atividades e dúvidas técnicas
                </p>
              </div>
            </div>
            <div
              data-testid="support-whatsapp"
              className="flex items-start gap-3 border border-[#E2E8F0] bg-white px-4 py-3"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#E3000F] text-white">
                <MessageCircle className="h-4 w-4" strokeWidth={2.3} />
              </div>
              <div>
                <p className="font-heading text-sm font-bold text-[#1A1A2E]">
                  WhatsApp
                </p>
                <p className="text-xs leading-snug text-slate-600">
                  Suporte rápido · Número fornecido pelo docente em sala
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#E2E8F0]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-6 py-5 text-xs text-slate-500 sm:flex-row sm:items-center lg:px-10">
          <p>© {new Date().getFullYear()} SENAI · Todos os direitos reservados.</p>
          <p className="font-mono-tech uppercase tracking-[0.14em]">
            Apoio Presencial · Versão 1.0
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
