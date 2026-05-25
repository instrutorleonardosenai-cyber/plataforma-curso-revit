import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock,
  Target,
  UserCircle2,
  ArrowDown,
  CheckCircle2,
  Layers,
  Trophy,
  ShieldAlert,
  Info,
  Building2,
  Phone,
  MessageCircle,
  Mail,
} from "lucide-react";
import data from "@/data/lessons.json";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1635006459494-c9b9665a666e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjAzZCUyMG1vZGVsJTIwQklNfGVufDB8fHx8MTc3OTc0NzMwN3ww&ixlib=rb-4.1.0&q=85";

const ModuleAccent = ({ id }) => (
  <div className="flex items-center gap-3">
    <span className="inline-flex h-7 w-7 items-center justify-center bg-[#E3000F] font-mono-tech text-xs font-bold text-white">
      {id}
    </span>
    <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#0055A4]">
      Módulo {id}
    </span>
  </div>
);

const SummaryCard = ({ icon: Icon, label, value, accent, testid }) => (
  <div
    data-testid={testid}
    className="group relative overflow-hidden border border-[#E2E8F0] bg-white p-7"
  >
    <div className="flex items-start justify-between">
      <div
        className="flex h-12 w-12 items-center justify-center"
        style={{ background: accent }}
      >
        <Icon className="h-6 w-6 text-white" strokeWidth={2.2} />
      </div>
      <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-slate-400">
        0{label === "Objetivo" ? "1" : label === "Carga Horária" ? "2" : "3"}
      </span>
    </div>
    <p className="mt-6 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#0055A4]">
      {label}
    </p>
    <p className="mt-2 font-heading text-xl font-bold leading-snug text-[#1A1A2E]">
      {value}
    </p>
  </div>
);

const LessonCard = ({ lesson, isFinal }) => {
  const hasMaterials =
    lesson.resources?.pdf_url || lesson.resources?.base_file_url;

  return (
    <Link
      to={`/lesson/${lesson.id}`}
      data-testid={`lesson-card-${lesson.id}`}
      className={`lesson-card group relative flex h-full flex-col border bg-white p-6 ${
        isFinal
          ? "border-[#E3000F]"
          : "border-[#E2E8F0]"
      }`}
    >
      <div className="flex items-start justify-between">
        <span
          className={`font-mono-tech text-[11px] uppercase tracking-[0.2em] ${
            isFinal ? "text-[#E3000F]" : "text-[#0055A4]"
          }`}
        >
          {isFinal ? "Aula Final" : `Aula ${lesson.id}`}
        </span>
        <span className="flex items-center gap-1 font-mono-tech text-[11px] text-slate-500">
          <Clock className="h-3 w-3" />
          {lesson.hours}h
        </span>
      </div>

      <h3 className="mt-4 font-heading text-xl font-bold leading-tight text-[#1A1A2E]">
        {lesson.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm text-slate-600">{lesson.topics}</p>

      <div className="mt-6 flex items-center gap-2 border-t border-dashed border-[#E2E8F0] pt-4">
        {hasMaterials ? (
          <span
            data-testid={`lesson-card-materials-${lesson.id}`}
            className="inline-flex items-center gap-1.5 bg-[#EFF6FF] px-2 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#0055A4]"
          >
            <CheckCircle2 className="h-3 w-3" />
            Materiais da Aula
          </span>
        ) : (
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-slate-400">
            Sem materiais
          </span>
        )}

        <span className="ml-auto flex items-center gap-1 text-sm font-medium text-[#1A1A2E] transition-colors group-hover:text-[#E3000F]">
          Acessar
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>

      {isFinal && (
        <div className="absolute -right-2 top-6 bg-[#E3000F] px-2 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-white">
          Entrega
        </div>
      )}
    </Link>
  );
};

const Dashboard = () => {
  const { course, modules } = data;
  const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0);

  return (
    <div className="min-h-screen bg-[#F7FAFC]">
      <Header />

      {/* HERO */}
      <section
        data-testid="hero-section"
        className="relative h-[88vh] min-h-[620px] w-full overflow-hidden"
      >
        <img
          src={HERO_IMAGE}
          alt="Modelagem BIM Revit"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-20 lg:px-10">
          <div className="flex items-center gap-3">
            <span className="h-px w-12 bg-[#E3000F]" />
            <span
              data-testid="hero-eyebrow"
              className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-white/85"
            >
              SENAI · Aperfeiçoamento Profissional · 40h
            </span>
          </div>

          <h1
            data-testid="hero-title"
            className="font-heading mt-6 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Revit Architecture
            <br />
            <span className="text-white/90">
              Formação Profissional <span className="text-[#E3000F]">(40h)</span>
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Plataforma digital de apoio aos alunos do curso presencial. Acesse o
            cronograma de aulas, faça o download dos materiais didáticos (PDFs e
            arquivos base) e consulte as diretrizes para a execução e entrega
            das atividades práticas.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#aulas"
              data-testid="hero-cta-button"
              className="cta-primary inline-flex items-center gap-3 bg-[#E3000F] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white"
            >
              Acessar Aulas
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#sobre"
              data-testid="hero-secondary-button"
              className="inline-flex items-center gap-2 border border-white/30 bg-white/5 px-7 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-white backdrop-blur transition-colors hover:bg-white/10"
            >
              Sobre o curso
            </a>
          </div>

          {/* meta stats */}
          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden border border-white/15 bg-white/5 backdrop-blur sm:grid-cols-4">
            {[
              { label: "Carga Horária", value: "40h" },
              { label: "Módulos", value: "04" },
              { label: "Aulas", value: String(totalLessons).padStart(2, "0") },
              { label: "Entrega", value: "ABNT" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-[#0a0e1e]/60 px-6 py-5 backdrop-blur"
              >
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/60">
                  {stat.label}
                </p>
                <p className="font-heading mt-1 text-2xl font-bold text-white">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE / RESUMO */}
      <section
        id="sobre"
        data-testid="about-section"
        className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10"
      >
        <div className="absolute inset-x-0 top-0 -z-10 h-64 blueprint-grid opacity-60" />

        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#E3000F]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#0055A4]">
                Visão geral do curso
              </span>
            </div>
            <h2 className="font-heading mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#1A1A2E] sm:text-4xl">
              Programa rigoroso, focado em entrega técnica.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {course.objective}
            </p>
          </div>

          <div className="rounded-none border border-[#E2E8F0] bg-white px-5 py-4">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#0055A4]">
              Público-alvo
            </p>
            <p className="mt-1 max-w-xs text-sm text-[#1A1A2E]">
              {course.audience}
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <SummaryCard
            icon={Target}
            label="Objetivo"
            value="Modelagem BIM completa, do template à prancha final."
            accent="#E3000F"
            testid="summary-card-objetivo"
          />
          <SummaryCard
            icon={Clock}
            label="Carga Horária"
            value={`${course.hours} horas · 14 aulas distribuídas em 4 módulos`}
            accent="#0055A4"
            testid="summary-card-carga"
          />
          <SummaryCard
            icon={UserCircle2}
            label="Instrutor"
            value={course.instructor}
            accent="#1A1A2E"
            testid="summary-card-instrutor"
          />
        </div>
      </section>

      {/* VITRINE DE AULAS */}
      <section
        id="aulas"
        data-testid="lessons-section"
        className="mx-auto max-w-7xl px-6 pb-24 lg:px-10"
      >
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#E3000F]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#0055A4]">
                Vitrine de Aulas
              </span>
            </div>
            <h2 className="font-heading mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#1A1A2E] sm:text-4xl">
              Conteúdo estruturado em 4 módulos
            </h2>
          </div>
          <div className="hidden items-center gap-2 text-sm text-slate-500 md:flex">
            <Layers className="h-4 w-4" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em]">
              {totalLessons} aulas · {course.hours}h
            </span>
          </div>
        </div>

        <div className="space-y-16">
          {modules.map((module) => (
            <div
              key={module.id}
              data-testid={`module-section-${module.id}`}
              className="space-y-8"
            >
              <div className="space-y-4">
                <ModuleAccent id={module.id} />
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
                  <h3 className="font-heading max-w-3xl text-2xl font-extrabold leading-tight tracking-tight text-[#1A1A2E] sm:text-3xl">
                    {module.title}
                  </h3>
                  <span className="font-mono-tech inline-flex items-center gap-2 border border-[#E2E8F0] bg-white px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#0055A4]">
                    <Clock className="h-3 w-3" />
                    {module.hours}h totais
                  </span>
                </div>
                <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
                  {module.summary}
                </p>
                <div className="module-rule w-full" />
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {module.lessons.map((lesson) => (
                  <LessonCard
                    key={lesson.id}
                    lesson={lesson}
                    isFinal={!!lesson.is_final}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* DIRETRIZES INSTITUCIONAIS */}
        <section
          id="diretrizes"
          data-testid="diretrizes-section"
          className="mt-24"
        >
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#E3000F]" />
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#0055A4]">
                  Diretrizes Institucionais SENAI
                </span>
              </div>
              <h2 className="font-heading mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#1A1A2E] sm:text-4xl">
                Normas, presença e canais oficiais
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Leia atentamente as diretrizes abaixo. O cumprimento destas regras
                é obrigatório para todos os alunos matriculados no curso.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Card 1 — Presença e Vestimenta */}
            <article
              data-testid="diretriz-card-presenca"
              className="relative flex flex-col border border-[#E2E8F0] bg-white p-7 border-l-4 border-l-[#E3000F]"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center bg-[#E3000F] text-white">
                  <ShieldAlert className="h-6 w-6" strokeWidth={2.2} />
                </div>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  01
                </span>
              </div>
              <p className="mt-6 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#E3000F]">
                Presença e Vestimenta
              </p>
              <h3 className="font-heading mt-2 text-xl font-bold leading-snug text-[#1A1A2E]">
                Frequência mínima e código de vestuário
              </h3>

              <div className="mt-5 border-l-2 border-[#E3000F] bg-[#FEF2F2] px-4 py-3">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#E3000F]">
                  Presença Mínima
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#1A1A2E]">
                  É exigido o mínimo de <strong>75% de presença</strong> para
                  aprovação no curso.
                </p>
              </div>

              <div className="mt-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#1A1A2E]">
                  Restrições de Vestimenta
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  É fundamental zelar pelas normas da instituição.
                  <span className="block mt-2 font-semibold text-[#1A1A2E]">
                    Não é permitido o uso de:
                  </span>
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                  {[
                    "Boné ou similares",
                    "Chinelo ou sandálias",
                    "Bermudas, regatas, saias ou vestidos",
                    "Camisetas/agasalhos de times de futebol",
                    "Qualquer manifestação político-partidária",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#E3000F]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Card 2 — Cancelamento de Matrícula */}
            <article
              data-testid="diretriz-card-cancelamento"
              className="relative flex flex-col border border-[#E2E8F0] bg-white p-7 border-l-4 border-l-[#1A1A2E]"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center bg-[#1A1A2E] text-white">
                  <Info className="h-6 w-6" strokeWidth={2.2} />
                </div>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  02
                </span>
              </div>
              <p className="mt-6 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#1A1A2E]">
                Cancelamento de Matrícula
              </p>
              <h3 className="font-heading mt-2 text-xl font-bold leading-snug text-[#1A1A2E]">
                Como funciona o cancelamento
              </h3>

              <div className="mt-5 border border-[#E2E8F0] bg-[#F7FAFC] px-4 py-3">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#0055A4]">
                  Cursos Gratuitos
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#1A1A2E]">
                  Cancelados <strong>automaticamente</strong> ao registrar{" "}
                  <strong>duas faltas consecutivas</strong> sem prévio aviso.
                </p>
              </div>

              <div className="mt-4 border border-[#E2E8F0] bg-[#F7FAFC] px-4 py-3">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#0055A4]">
                  Cursos Pagos
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#1A1A2E]">
                  Cancelamento <strong>não é automático</strong>. O aluno deve
                  formalizar a desistência <strong>presencialmente</strong> ou
                  pelo e-mail da secretaria.
                </p>
              </div>

              <p className="mt-5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-slate-400">
                Em caso de dúvida, procure a secretaria
              </p>
            </article>

            {/* Card 3 — Secretaria */}
            <article
              data-testid="diretriz-card-secretaria"
              className="relative flex flex-col border border-[#E2E8F0] bg-white p-7 border-l-4 border-l-[#0055A4]"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center bg-[#0055A4] text-white">
                  <Building2 className="h-6 w-6" strokeWidth={2.2} />
                </div>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  03
                </span>
              </div>
              <p className="mt-6 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#0055A4]">
                Secretaria
              </p>
              <h3 className="font-heading mt-2 text-xl font-bold leading-snug text-[#1A1A2E]">
                Canais oficiais de atendimento
              </h3>

              <ul className="mt-5 space-y-3">
                <li className="flex items-start gap-3 border border-[#E2E8F0] bg-[#F7FAFC] px-4 py-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0055A4]" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#0055A4]">
                      Telefone
                    </p>
                    <a
                      href="tel:+551839028501"
                      data-testid="secretaria-tel"
                      className="font-heading text-base font-bold text-[#1A1A2E] hover:text-[#0055A4]"
                    >
                      (18) 3902-8501
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3 border border-[#E2E8F0] bg-[#F7FAFC] px-4 py-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E3000F]" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#E3000F]">
                      WhatsApp
                    </p>
                    <a
                      href="https://wa.me/5518982060021"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="secretaria-whatsapp"
                      className="font-heading text-base font-bold text-[#1A1A2E] hover:text-[#E3000F]"
                    >
                      (18) 98206-0021
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3 border border-[#E2E8F0] bg-[#F7FAFC] px-4 py-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0055A4]" />
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#0055A4]">
                      E-mail
                    </p>
                    <a
                      href="mailto:secretaria914@sp.senai.br"
                      data-testid="secretaria-email"
                      className="font-heading block truncate text-base font-bold text-[#1A1A2E] hover:text-[#0055A4]"
                    >
                      secretaria914@sp.senai.br
                    </a>
                  </div>
                </li>
              </ul>
            </article>
          </div>
        </section>

        {/* FINAL CTA */}
        <div
          data-testid="final-cta-banner"
          className="mt-20 grid grid-cols-1 items-center gap-6 border border-[#1A1A2E] bg-[#1A1A2E] p-10 text-white lg:grid-cols-[1fr_auto]"
        >
          <div className="flex items-start gap-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#E3000F]">
              <Trophy className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/60">
                Entrega Final · Aula 14
              </p>
              <h3 className="font-heading mt-2 text-2xl font-extrabold leading-tight">
                Projeto Legal + Executivo + Planta Humanizada
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-white/70">
                A entrega final consolida todo o aprendizado em três pranchas no
                padrão ABNT, exportadas em PDF, fechando os requisitos do
                aperfeiçoamento profissional.
              </p>
            </div>
          </div>
          <Link
            to="/lesson/14"
            data-testid="final-cta-button"
            className="cta-primary inline-flex items-center gap-3 bg-[#E3000F] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white"
          >
            Ver requisitos
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Dashboard;
