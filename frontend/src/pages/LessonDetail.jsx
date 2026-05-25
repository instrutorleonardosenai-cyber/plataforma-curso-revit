import { Link, useParams, useNavigate, Navigate } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  FileText,
  FolderArchive,
  Download,
  ClipboardList,
  Hammer,
  ChevronRight,
  Trophy,
} from "lucide-react";
import data from "@/data/lessons.json";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const findLesson = (id) => {
  const padded = String(id).padStart(2, "0");
  for (const mod of data.modules) {
    const found = mod.lessons.find((l) => l.id === padded);
    if (found) return { lesson: found, module: mod };
  }
  return null;
};

const getNeighbors = (id) => {
  const padded = String(id).padStart(2, "0");
  const flat = data.modules.flatMap((m) => m.lessons);
  const idx = flat.findIndex((l) => l.id === padded);
  return {
    prev: idx > 0 ? flat[idx - 1] : null,
    next: idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null,
  };
};

const ResourceButton = ({ icon: Icon, label, sublabel, href, testid }) => {
  const isPlaceholder = !href || href === "#";
  const safeHref = isPlaceholder ? "#" : href;

  return (
    <a
      href={safeHref}
      target={isPlaceholder ? undefined : "_blank"}
      rel={isPlaceholder ? undefined : "noopener noreferrer"}
      data-testid={testid}
      onClick={(e) => {
        if (isPlaceholder) e.preventDefault();
      }}
      className={`download-btn group flex w-full items-center justify-between border border-[#0055A4] bg-[#0055A4] px-6 py-5 text-left text-white ${
        isPlaceholder ? "cursor-not-allowed opacity-90" : ""
      }`}
    >
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-white/15">
          <Icon className="h-6 w-6 text-white" strokeWidth={2.2} />
        </div>
        <div>
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-white/70">
            {sublabel}
          </p>
          <p className="font-heading mt-0.5 text-lg font-bold leading-tight text-white">
            {label}
          </p>
        </div>
      </div>
      <Download className="h-5 w-5 text-white transition-transform group-hover:translate-y-0.5" />
    </a>
  );
};

const LessonDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const found = findLesson(id);

  if (!found) return <Navigate to="/" replace />;

  const { lesson, module } = found;
  const { prev, next } = getNeighbors(id);
  const isFinal = !!lesson.is_final;

  return (
    <div className="min-h-screen bg-[#F7FAFC]">
      <Header />

      {/* Hero/title block */}
      <section
        data-testid="lesson-hero"
        className="border-b border-[#E2E8F0] bg-white"
      >
        <div className="mx-auto max-w-5xl px-6 py-10 lg:px-10">
          <button
            type="button"
            data-testid="back-button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0055A4] transition-colors hover:text-[#E3000F]"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </button>

          <div className="mt-8 flex items-center gap-3">
            <span
              className={`inline-flex h-7 w-7 items-center justify-center font-mono-tech text-xs font-bold text-white ${
                isFinal ? "bg-[#E3000F]" : "bg-[#0055A4]"
              }`}
            >
              {module.id}
            </span>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#0055A4]">
              Módulo {module.id} · {module.title}
            </span>
            <span className="text-slate-300">/</span>
            <span
              className={`font-mono-tech text-[11px] uppercase tracking-[0.2em] ${
                isFinal ? "text-[#E3000F]" : "text-slate-500"
              }`}
            >
              {isFinal ? "Aula Final" : `Aula ${lesson.id}`}
            </span>
          </div>

          <h1
            data-testid="lesson-title"
            className="font-heading mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#1A1A2E] sm:text-4xl lg:text-5xl"
          >
            {lesson.title}
          </h1>
          <p
            data-testid="lesson-topics"
            className="mt-3 text-base text-slate-600"
          >
            {lesson.topics}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span
              data-testid="lesson-hours"
              className="font-mono-tech inline-flex items-center gap-2 border border-[#E2E8F0] bg-white px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#0055A4]"
            >
              <Clock className="h-3 w-3" />
              Carga horária · {lesson.hours}h
            </span>
            <span className="font-mono-tech inline-flex items-center gap-2 border border-[#E2E8F0] bg-white px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#1A1A2E]">
              Aula {lesson.number} de 14
            </span>
            {isFinal && (
              <span className="font-mono-tech inline-flex items-center gap-2 bg-[#E3000F] px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white">
                <Trophy className="h-3 w-3" />
                Entrega Final
              </span>
            )}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-6 py-12 lg:px-10">
        {/* Resources */}
        <section data-testid="resources-section" className="space-y-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#E3000F]" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#0055A4]">
              Recursos da Aula
            </span>
          </div>
          <h2 className="font-heading text-2xl font-extrabold leading-tight tracking-tight text-[#1A1A2E] sm:text-3xl">
            Materiais da Aula
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
            Faça o download do material teórico (PDF) e do arquivo base utilizado
            durante a aula. Recomenda-se baixar e abrir o arquivo no Revit antes
            de iniciar a atividade prática.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <ResourceButton
              icon={FileText}
              sublabel="Material teórico"
              label="Baixar PDF da Aula"
              href={lesson.resources?.pdf_url}
              testid="download-pdf-button"
            />
            <ResourceButton
              icon={FolderArchive}
              sublabel="Arquivo de trabalho"
              label="Baixar Arquivo Base DWG/RVT"
              href={lesson.resources?.base_file_url}
              testid="download-base-button"
            />
          </div>

          <p className="font-mono-tech mt-2 text-[10px] uppercase tracking-[0.2em] text-slate-400">
            Hospedagem dos materiais · Google Drive
          </p>
        </section>

        {/* Practical Activity */}
        <section
          data-testid="practical-activity-section"
          className="mt-16 border-2 border-[#1E3A8A] bg-[#EFF6FF] p-8 sm:p-10"
        >
          <div className="flex items-start gap-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#1E3A8A] text-white">
              <Hammer className="h-6 w-6" strokeWidth={2.2} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <ClipboardList className="h-4 w-4 text-[#1E3A8A]" />
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#1E3A8A]">
                  Atividade Prática Obrigatória
                </span>
              </div>
              <h3 className="font-heading mt-3 text-2xl font-extrabold leading-tight tracking-tight text-[#1A1A2E] sm:text-3xl">
                O que você deve entregar nesta aula
              </h3>
              <p
                data-testid="practical-activity-text"
                className="mt-4 text-base leading-relaxed text-[#1A1A2E]"
              >
                {lesson.activity}
              </p>

              <div className="mt-6 flex flex-col gap-3 border-t border-[#1E3A8A]/30 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#1E3A8A]">
                  Entrega no formato definido pelo instrutor
                </p>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#1A1A2E]">
                  Status · Pendente
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation prev/next */}
        <nav
          data-testid="lesson-navigation"
          className="mt-16 grid grid-cols-1 gap-4 border-t border-[#E2E8F0] pt-8 sm:grid-cols-2"
        >
          {prev ? (
            <Link
              to={`/lesson/${prev.id}`}
              data-testid="prev-lesson-link"
              className="group border border-[#E2E8F0] bg-white p-5 transition-colors hover:border-[#0055A4]"
            >
              <p className="font-mono-tech flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-slate-500">
                <ArrowLeft className="h-3 w-3" /> Aula anterior
              </p>
              <p className="font-heading mt-2 text-base font-bold text-[#1A1A2E] group-hover:text-[#0055A4]">
                {prev.id} · {prev.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              to={`/lesson/${next.id}`}
              data-testid="next-lesson-link"
              className="group border border-[#E2E8F0] bg-white p-5 text-right transition-colors hover:border-[#E3000F] sm:text-right"
            >
              <p className="font-mono-tech flex items-center justify-end gap-2 text-[10px] uppercase tracking-[0.22em] text-slate-500">
                Próxima aula <ChevronRight className="h-3 w-3" />
              </p>
              <p className="font-heading mt-2 text-base font-bold text-[#1A1A2E] group-hover:text-[#E3000F]">
                {next.id} · {next.title}
              </p>
            </Link>
          ) : (
            <Link
              to="/"
              data-testid="back-to-dashboard"
              className="group border border-[#1A1A2E] bg-[#1A1A2E] p-5 text-right text-white transition-colors hover:bg-[#E3000F]"
            >
              <p className="font-mono-tech flex items-center justify-end gap-2 text-[10px] uppercase tracking-[0.22em] text-white/70">
                Voltar à plataforma
              </p>
              <p className="font-heading mt-2 text-base font-bold">
                Ver todas as aulas
              </p>
            </Link>
          )}
        </nav>
      </main>

      <Footer />
    </div>
  );
};

export default LessonDetail;
