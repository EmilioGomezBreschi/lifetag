import Link from "next/link";

function MedicalMark() {
  return (
    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-200/70 bg-white/90 shadow-lg shadow-cyan-200/60">
      <div className="absolute h-8 w-2 rounded-md bg-cyan-600" />
      <div className="absolute h-2 w-8 rounded-md bg-cyan-600" />
      <span className="sr-only">LifeTag</span>
    </div>
  );
}

function Bullet({ children }) {
  return (
    <li className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
      <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-cyan-500" />
      <span>{children}</span>
    </li>
  );
}

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 px-5 py-10 text-slate-900 sm:px-8 lg:px-12">
      <div className="pointer-events-none absolute -left-20 top-16 h-72 w-72 rounded-full bg-cyan-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-40 h-80 w-80 rounded-full bg-emerald-200/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-100/60 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <section className="rounded-3xl border border-white/70 bg-white/80 p-7 shadow-xl shadow-slate-200 backdrop-blur-md sm:p-10">
          <div className="inline-flex items-center gap-3 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">
            <span className="inline-block h-2 w-2 rounded-full bg-cyan-500" />
            Seguridad médica inmediata
          </div>

          <h1 className="mt-5 text-balance text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Tu historial médico listo para emergencias.
          </h1>

          <p className="mt-5 max-w-2xl text-pretty text-base text-slate-600 sm:text-lg">
            Crea un perfil de usuario con datos clínicos clave, contactos de emergencia y
            código QR para acceso rápido cuando cada segundo importa.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/crear"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-6 py-3 text-base font-bold text-white shadow-lg shadow-cyan-300/60 transition hover:translate-y-[-1px] hover:bg-cyan-700"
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
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
              </svg>
              Crear usuario
            </Link>

            <span className="text-sm font-medium text-slate-600">Toma menos de 2 minutos</span>
          </div>

          <ul className="mt-8 space-y-3">
            <Bullet>Contactos prioritarios con llamada directa desde el perfil.</Bullet>
            <Bullet>Información de alergias, medicamentos y padecimientos en un solo lugar.</Bullet>
            <Bullet>Generación de QR para identificación médica rápida.</Bullet>
          </ul>
        </section>

        <aside className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200 sm:p-8">
          <div className="flex items-center gap-4">
            <MedicalMark />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-600">
                LifeTag
              </p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">Panel de inicio</p>
            </div>
          </div>

          <div className="mt-7 grid gap-4">
            <div className="rounded-2xl border border-cyan-100 bg-cyan-50/70 p-4">
              <p className="text-sm font-semibold text-slate-900">Paso 1</p>
              <p className="mt-1 text-sm text-slate-600">Captura información médica del usuario.</p>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4">
              <p className="text-sm font-semibold text-slate-900">Paso 2</p>
              <p className="mt-1 text-sm text-slate-600">Guarda el perfil y genera su código QR.</p>
            </div>
            <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-4">
              <p className="text-sm font-semibold text-slate-900">Paso 3</p>
              <p className="mt-1 text-sm text-slate-600">Comparte el QR para acceso rápido en emergencia.</p>
            </div>
          </div>

          <Link
            href="/crear"
            className="mt-7 inline-flex w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition hover:border-cyan-400 hover:text-cyan-700"
          >
            Ir a crear usuario
          </Link>
        </aside>
      </div>
    </main>
  );
}
