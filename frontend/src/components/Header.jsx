import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

export const Header = () => {
  return (
    <header
      data-testid="site-header"
      className="sticky top-0 z-40 w-full border-b border-[#E2E8F0] bg-white/85 backdrop-blur"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link
          to="/"
          data-testid="header-logo-link"
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center bg-[#E3000F] text-white">
            <GraduationCap className="h-5 w-5" strokeWidth={2.4} />
          </div>
          <div className="leading-tight">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#0055A4]">
              SENAI · Apoio Presencial
            </p>
            <p className="font-heading text-base font-bold text-[#1A1A2E]">
              Revit Architecture
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="/#sobre"
            data-testid="nav-link-sobre"
            className="text-sm font-medium text-[#1A1A2E] transition-colors hover:text-[#E3000F]"
          >
            Sobre o Curso
          </a>
          <a
            href="/#aulas"
            data-testid="nav-link-aulas"
            className="text-sm font-medium text-[#1A1A2E] transition-colors hover:text-[#E3000F]"
          >
            Aulas
          </a>
          <a
            href="/#aulas"
            data-testid="header-cta-button"
            className="cta-primary inline-flex items-center bg-[#0055A4] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Acessar Aulas
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
