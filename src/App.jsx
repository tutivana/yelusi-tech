import { useState } from "react";
import { PROJECTS } from "./data/projects";

const CONTACT = {
  brand: "Yelusi Tech",
  email: "contacto@yelusitech.com", // Substitui pelo teu e-mail real
  whatsappNumber: "258840000000",     // Formato internacional sem '+' nem espaços
  whatsappMessage: "Olá Yelusi Tech! Gostaria de falar sobre um projeto de app.",
};

const STACK = [
  {
    name: "React",
    description: "Componentes reutilizáveis, estado previsível e interfaces responsivas.",
  },
  {
    name: "Vite",
    description: "Build rápido, HMR instantâneo e pacotes otimizados para produção.",
  },
  {
    name: "Firebase",
    description: "Autenticação, base de dados em tempo real, Firestore e hosting.",
  },
];

export default function App() {
  const [selectedStack, setSelectedStack] = useState("Todos");

  const whatsappUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
    CONTACT.whatsappMessage
  )}`;

  const filteredProjects =
    selectedStack === "Todos"
      ? PROJECTS
      : PROJECTS.filter((project) => project.stack?.includes(selectedStack));

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Cabeçalho */}
      <header className="sticky top-0 z-10 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-bold tracking-tight text-[#0F172A]">
            {CONTACT.brand}
          </a>
          <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#projetos" className="hover:text-[#2563EB]">
              Projetos
            </a>
            <a href="#stack" className="hover:text-[#2563EB]">
              Stack
            </a>
            <a
              href="#contacto"
              className="rounded-lg bg-[#2563EB] px-4 py-2 text-white transition hover:bg-[#1D4ED8]"
            >
              Contactar
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section className="py-20">
          <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-[#0EA5E9]">
            Desenvolvimento de Aplicações
          </span>
          <h1 className="mt-5 max-w-2xl text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
            Apps rápidas, escaláveis e prontas para produção.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
            A <strong className="text-[#0F172A]">{CONTACT.brand}</strong> cria aplicações web e
            interfaces modernas com <strong className="text-[#0F172A]">React</strong>,{" "}
            <strong className="text-[#0F172A]">Vite</strong> e{" "}
            <strong className="text-[#0F172A]">Firebase</strong>, com foco em clareza, desempenho e
            entrega objetiva.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
            >
              Falar no WhatsApp
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition hover:bg-slate-100"
            >
              Enviar E-mail
            </a>
          </div>
        </section>

        {/* Stack */}
        <section id="stack" className="border-t border-slate-200 py-14">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            Stack Principal
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {STACK.map((tech) => (
              <div
                key={tech.name}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <p className="font-semibold text-[#0F172A]">{tech.name}</p>
                <p className="mt-1 text-sm text-slate-600">{tech.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projetos */}
        <section id="projetos" className="border-t border-slate-200 py-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">Projetos</h2>
              <p className="mt-1 text-sm text-slate-600">
                Adiciona entradas em{" "}
                <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[#0F172A]">
                  src/data/projects.js
                </code>
                .
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {["Todos", ...STACK.map((item) => item.name)].map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedStack(filter)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                    selectedStack === filter
                      ? "bg-[#2563EB] text-white"
                      : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="font-medium text-[#0F172A]">Nenhum projeto publicado ainda.</p>
              <p className="mt-1 text-sm text-slate-500">
                Descomenta o modelo em{" "}
                <code className="text-slate-700">src/data/projects.js</code> para aparecer aqui.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>{project.category}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-[#0F172A]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack?.map((item) => (
                        <span
                          key={item}
                          className="rounded-md bg-sky-50 px-2.5 py-1 text-xs font-medium text-[#0EA5E9]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex gap-4 text-sm font-medium">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#2563EB] hover:underline"
                        >
                          Ver demo
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-slate-700 hover:underline"
                        >
                          Código
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Contacto */}
        <section id="contacto" className="border-t border-slate-200 py-16">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:flex sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-[#0F172A]">Tens uma ideia de app?</h2>
              <p className="mt-1 text-sm text-slate-600">
                Fala diretamente com a {CONTACT.brand} por WhatsApp ou e-mail.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 sm:mt-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition hover:bg-slate-100"
              >
                {CONTACT.email}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {CONTACT.brand}. Todos os direitos reservados.
      </footer>
    </div>
  );
}
