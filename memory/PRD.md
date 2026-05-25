# PRD — SENAI EAD · Revit Architecture (40h)

## Problem Statement
Static SPA (no backend) for the SENAI course "Aperfeiçoamento Profissional - Revit Architecture" (40h). Loads lesson data from src/data/lessons.json. Two routes: `/` (Dashboard) and `/lesson/:id` (Detail). Identity: red #E3000F, blue #0055A4, light bg #F7FAFC, text #1A1A2E. Rigorous engineering aesthetic.

## Stack
- React (CRA) + React Router DOM v7
- Tailwind CSS + Shadcn UI utilities
- Lucide React icons
- 100% static; no FastAPI/Mongo usage

## User Persona
Architecture / civil engineering students enrolled in SENAI's 40h Revit course. They need clear access to the lesson PDF, base RVT/DWG file (Google Drive links), and the practical activity instructions.

## Core Requirements (static)
- Dashboard: Hero (BIM image + CTA "Acessar Aulas"), summary cards (objetivo / 40h / instrutor "Cleverson Leonardo dos Santos"), grid of lessons grouped by 4 modules (A/B/C/D).
- Lesson Detail: back button, title, hours, topics, two big download buttons (PDF + DWG/RVT) styled with secondary blue, highlighted practical activity block (light blue bg + dark blue border).
- 14 lessons distributed as: A=3 (9h), B=4 (12h), C=3 (9h), D=4 (10h). Aula 14 = ENTREGA FINAL.
- Invalid `/lesson/:id` redirects to `/`.

## Implemented (2025-12)
- [x] `src/data/lessons.json` with full 14-lesson matrix
- [x] Dashboard with hero, blueprint-grid section, summary cards, module sections, final CTA banner
- [x] LessonDetail with resources area, practical activity block, prev/next navigation
- [x] Header + Footer shared components
- [x] IBM Plex Sans / Work Sans typography
- [x] data-testid coverage on every interactive/info element
- [x] Testing agent v3 — 100% pass (iteration_1.json)

## Backlog
- P1: Replace Drive `#` placeholders with real URLs (user to fill in lessons.json)
- P2: Optional dark-mode variant
- P2: Add a "marcar como concluída" local-storage progress tracker per lesson
- P2: Print-friendly stylesheet for lesson detail

## Iteration 2 (2025-12)
- [x] Replaced all "EAD" / "Plataforma EAD" references with "Apoio Presencial" (Header, Footer, badges)
- [x] Updated hero subtitle to reflect role as support platform for in-person course
- [x] Lesson card "Materiais de apoio" badge → "Materiais da Aula"; same for LessonDetail resources header
- [x] Removed `instrutor@senai.com.br` and added Google Classroom + WhatsApp support cards in Footer
- [x] New "Diretrizes Institucionais SENAI" section on Dashboard with 3 cards:
  - Presença e Vestimenta (red accent, 75% mínimo, lista de proibições)
  - Cancelamento de Matrícula (gratuitos automático após 2 faltas; pagos presencial/email)
  - Secretaria (tel (18) 3902-8501, WhatsApp (18) 98206-0021, email secretaria914@sp.senai.br)
- [x] Lesson route now tolerant of unpadded ids (`/lesson/1` resolves to `01`)
- [x] testing_agent_v3 iteration_2.json: 51/51 PASS (100%)
