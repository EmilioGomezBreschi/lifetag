
import Image from "next/image";
import Link from "next/link";

function Bullet({ children }) {
  return (
    <li className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
      <span className="mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-violet-500" />
      <span>{children}</span>
    </li>
  );
}

function StepCard({ number, title, children, tone }) {
  const tones = {
    violet: "border-violet-100 bg-violet-50/80",
    purple: "border-purple-100 bg-purple-50/80",
    fuchsia: "border-fuchsia-100 bg-fuchsia-50/70",
  };

  return (
    <div className={`rounded - 2xl border p - 4 ${tones[tone]} `}>
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-700">
        Paso {number}
      </p>

      <p className="mt-1 font-bold text-slate-900">{title}</p>

      <p className="mt-1 text-sm leading-6 text-slate-600">
        {children}
      </p>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#faf8ff] px-5 py-10 text-slate-900 sm:px-8 lg:px-12">
      {/* Luces decorativas del fondo */}
      <div className="pointer-events-none absolute -left-20 top-10 h-80 w-80 rounded-full bg-violet-300/35 blur-3xl" />

      <div className="pointer-events-none absolute -right-20 top-36 h-96 w-96 rounded-full bg-fuchsia-200/30 blur-3xl" />

      <div className="pointer-events-none absolute bottom-[-6rem] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-200/40 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        {/* Sección principal */}
        <section className="rounded-[2rem] border border-white/80 bg-white/85 p-7 shadow-2xl shadow-violet-200/50 backdrop-blur-md sm:p-10">
          <div className="inline-flex items-center gap-3 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-violet-700">
            <span className="inline-block h-2 w-2 rounded-full bg-violet-500" />

            Identificación para emergencias
          </div>

          {/* Marca */}
          <div className="mt-7 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-200/80 bg-white shadow-lg shadow-violet-200/60">
              <Image
                src="/lifetag-logo.svg"
                alt="Logo de Lifetag"
                width={48}
                height={48}
                priority
              />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
                Lifetag
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-500">
                Información importante cuando más se necesita
              </p>
            </div>
          </div>

          <h1 className="mt-6 text-balance text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Tu contacto de emergencia{" "}
            <span className="bg-gradient-to-r from-violet-700 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
              en segundos.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-slate-600 sm:text-lg">
            Crea un perfil con información médica importante, contactos de
            emergencia y un código QR para acceder rápidamente cuando cada
            segundo importa.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/crear"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-700 to-purple-600 px-6 py-3 text-base font-bold text-white shadow-lg shadow-violet-300/70 transition hover:-translate-y-0.5 hover:from-violet-800 hover:to-purple-700"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 5v14M5 12h14"
                />
              </svg>

              Crear perfil
            </Link>

            <span className="text-sm font-semibold text-slate-500">
              Registro sencillo y rápido
            </span>
          </div>

          <ul className="mt-8 space-y-3">
            <Bullet>
              Contactos prioritarios con llamada directa desde la ficha.
            </Bullet>

            <Bullet>
              Alergias, medicamentos y padecimientos en un solo lugar.
            </Bullet>

            <Bullet>
              Código QR para consultar la información de emergencia.
            </Bullet>
          </ul>
        </section>

        {/* Panel lateral */}
        <aside className="rounded-[2rem] border border-violet-100 bg-white/90 p-7 shadow-2xl shadow-violet-200/50 backdrop-blur-md sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-purple-50 ring-1 ring-violet-200">
              <Image
                src="/lifetag-logo.svg"
                alt=""
                width={44}
                height={44}
                aria-hidden="true"
              />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-600">
                Lifetag
              </p>

              <p className="mt-1 text-2xl font-black text-slate-950">
                ¿Cómo funciona?
              </p>
            </div>
          </div>

          <div className="mt-7 grid gap-4">
            <StepCard
              number="1"
              title="Crea el perfil"
              tone="violet"
            >
              Captura los datos médicos y los contactos de emergencia.
            </StepCard>

            <StepCard
              number="2"
              title="Guarda la información"
              tone="purple"
            >
              MongoDB genera automáticamente un identificador único.
            </StepCard>

            <StepCard
              number="3"
              title="Comparte el QR"
              tone="fuchsia"
            >
              La ficha puede consultarse rápidamente al escanear el código.
            </StepCard>
          </div>

          <Link
            href="/crear"
            className="mt-7 inline-flex w-full items-center justify-center rounded-xl border border-violet-300 bg-violet-50 px-5 py-3 text-sm font-bold text-violet-800 transition hover:border-violet-500 hover:bg-violet-100"
          >
            Ir a crear perfil
          </Link>

          <p className="mt-4 text-center text-xs leading-5 text-slate-500">
            Evita mostrar públicamente datos administrativos sensibles como
            NSS, pólizas o documentos personales.
          </p>
        </aside>
      </div>
    </main>
  );
}

