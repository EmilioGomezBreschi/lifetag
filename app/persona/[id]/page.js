// app/persona/[id]/page.js
import { getMongoClient } from "@/lib/mongodb";
import { ObjectId } from "mongodb";

function formatDate(value) {
  if (!value) return "No especificada";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "No especificada";

  return new Intl.DateTimeFormat("es-MX", { dateStyle: "long" }).format(date);
}

function calculateAgeByYear(value) {
  if (!value) return "No especificada";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "No especificada";

  const birthYear = date.getFullYear();
  const currentYear = new Date().getFullYear();
  const age = currentYear - birthYear;

  if (age < 0) return "No especificada";
  return `${age} anios`;
}

function displayText(value) {
  if (value === null || value === undefined) return "No especificado";
  if (typeof value !== "string") return String(value);

  const cleaned = value.trim();
  return cleaned || "No especificado";
}

function displayBool(value) {
  return value ? "Si" : "No";
}

function phoneHref(value) {
  if (value === null || value === undefined) return null;

  const raw = typeof value === "string" ? value.trim() : String(value).trim();
  if (!raw) return null;

  const cleaned = raw.replace(/[^+\d]/g, "");
  if (!cleaned || cleaned === "+") return null;

  return cleaned;
}

function PhoneValue({ value }) {
  const hrefPhone = phoneHref(value);

  if (!hrefPhone) return displayText(value);

  return (
    <a
      href={`tel:${hrefPhone}`}
      className="inline-flex items-center gap-2 text-base font-bold text-indigo-700 underline decoration-indigo-300 underline-offset-2 hover:text-indigo-800 sm:text-lg"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 4.5A2.25 2.25 0 0 1 4.5 2.25h4.158c1.036 0 1.935.709 2.176 1.717l.663 2.758a2.25 2.25 0 0 1-.94 2.44l-1.47.98a16.519 16.519 0 0 0 4.768 4.768l.98-1.47a2.25 2.25 0 0 1 2.44-.94l2.758.663a2.25 2.25 0 0 1 1.717 2.176V19.5a2.25 2.25 0 0 1-2.25 2.25H18C9.854 21.75 2.25 14.146 2.25 6V4.5Z"
        />
      </svg>
      {displayText(value)}
    </a>
  );
}

function hasSomeValue(values) {
  return values.some((value) => {
    if (value === null || value === undefined) return false;
    if (typeof value === "string") return value.trim().length > 0;
    if (typeof value === "boolean") return value;
    return true;
  });
}

function Section({ title, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function ItemRow({ label, value }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[220px_1fr] sm:gap-3">
      <p className="text-sm font-medium text-slate-600">{label}</p>
      <p className="text-sm text-slate-900">{value}</p>
    </div>
  );
}

export default async function PersonaPage({ params }) {
  const { id } = await params;

  const query = ObjectId.isValid(id)
    ? { _id: new ObjectId(id) }
    : { _id: id };

  try {
    const client = await getMongoClient();

    const db = client.db(process.env.MONGODB_DB || "personasdb");
    const persona = await db.collection("personas").findOne(query);

    if (!persona) {
      return (
        <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
            <p className="font-semibold">Persona no encontrada</p>
          </div>
        </main>
      );
    }

    const contactosOrdenados = Array.isArray(persona.contactos_emergencia)
      ? [...persona.contactos_emergencia].sort(
        (a, b) => (a?.prioridad || 0) - (b?.prioridad || 0)
      )
      : [];

    const tutor = persona.contacto_tutor;
    const afiliacion = persona.afiliacion_medica || {};

    return (
      <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-6">
          <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Ficha de emergencia
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              {displayText(persona.nombre_preferido) !== "No especificado"
                ? displayText(persona.nombre_preferido)
                : displayText(persona.nombre_completo)}
            </h1>
            <p className="mt-1 text-slate-600">{displayText(persona.nombre_completo)}</p>
          </header>

          <Section title="Identificacion">
            <div className="space-y-3">
              <ItemRow label="Nombre completo" value={displayText(persona.nombre_completo)} />
              <ItemRow label="Nombre preferido" value={displayText(persona.nombre_preferido)} />
              <ItemRow label="Fecha de nacimiento" value={formatDate(persona.fecha_nacimiento)} />
              <ItemRow label="Edad" value={calculateAgeByYear(persona.fecha_nacimiento)} />
              <ItemRow label="Sexo al nacer" value={displayText(persona.sexo_al_nacer)} />
              <ItemRow label="Tipo de sangre" value={displayText(persona.tipo_sangre)} />
              <ItemRow
                label="Peso"
                value={
                  persona.peso_kg === null || persona.peso_kg === undefined
                    ? "No especificado"
                    : `${persona.peso_kg} kg`
                }
              />
              <ItemRow
                label="Estatura"
                value={
                  persona.estatura_cm === null || persona.estatura_cm === undefined
                    ? "No especificada"
                    : `${persona.estatura_cm} cm`
                }
              />
              <ItemRow
                label="Fecha de registro de peso"
                value={formatDate(persona.fecha_registro_peso)}
              />
            </div>
          </Section>

          <Section title="Contactos de emergencia">
            {contactosOrdenados.length > 0 ? (
              <div className="space-y-3">
                {contactosOrdenados.map((contacto, index) => (
                  <article
                    key={`contacto-${index}`}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <p className="font-medium text-slate-900">Contacto {index + 1}</p>
                    <div className="mt-2 space-y-2">
                      <ItemRow
                        label="Nombre completo"
                        value={displayText(contacto?.nombre_completo)}
                      />
                      <ItemRow label="Parentesco" value={displayText(contacto?.parentesco)} />
                      <ItemRow
                        label="Telefono principal"
                        value={<PhoneValue value={contacto?.telefono_principal} />}
                      />
                      <ItemRow
                        label="Telefono alternativo"
                        value={<PhoneValue value={contacto?.telefono_alternativo} />}
                      />
                      <ItemRow label="Correo" value={displayText(contacto?.correo)} />
                      <ItemRow
                        label="Prioridad"
                        value={
                          contacto?.prioridad === null || contacto?.prioridad === undefined
                            ? "No especificada"
                            : String(contacto.prioridad)
                        }
                      />
                      <ItemRow
                        label="Tiene WhatsApp"
                        value={displayBool(contacto?.tiene_whatsapp)}
                      />
                      <ItemRow
                        label="Es tutor legal"
                        value={displayBool(contacto?.tutor_legal)}
                      />
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-600">Sin contactos de emergencia.</p>
            )}
          </Section>

          <Section title="Alergias">
            {Array.isArray(persona.alergias) && persona.alergias.length > 0 ? (
              <div className="space-y-3">
                {persona.alergias.map((alergia, index) => (
                  <article
                    key={`alergia-${index}`}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <p className="font-medium text-slate-900">Alergia {index + 1}</p>
                    <div className="mt-2 space-y-2">
                      <ItemRow label="Sustancia" value={displayText(alergia?.sustancia)} />
                      <ItemRow label="Reaccion" value={displayText(alergia?.reaccion)} />
                      <ItemRow label="Severidad" value={displayText(alergia?.severidad)} />
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-600">Sin alergias registradas.</p>
            )}
          </Section>

          <Section title="Padecimientos">
            {Array.isArray(persona.padecimientos) && persona.padecimientos.length > 0 ? (
              <div className="space-y-3">
                {persona.padecimientos.map((padecimiento, index) => (
                  <article
                    key={`padecimiento-${index}`}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <p className="font-medium text-slate-900">Padecimiento {index + 1}</p>
                    <div className="mt-2 space-y-2">
                      <ItemRow label="Nombre" value={displayText(padecimiento?.nombre)} />
                      <ItemRow
                        label="Descripcion"
                        value={displayText(padecimiento?.descripcion)}
                      />
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-600">Sin padecimientos registrados.</p>
            )}
          </Section>

          <Section title="Medicamentos">
            {Array.isArray(persona.medicamentos) && persona.medicamentos.length > 0 ? (
              <div className="space-y-3">
                {persona.medicamentos.map((medicamento, index) => (
                  <article
                    key={`medicamento-${index}`}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <p className="font-medium text-slate-900">Medicamento {index + 1}</p>
                    <div className="mt-2 space-y-2">
                      <ItemRow label="Nombre" value={displayText(medicamento?.nombre)} />
                      <ItemRow label="Dosis" value={displayText(medicamento?.dosis)} />
                      <ItemRow
                        label="Frecuencia"
                        value={displayText(medicamento?.frecuencia)}
                      />
                      <ItemRow
                        label="Indispensable en emergencia"
                        value={displayBool(medicamento?.indispensable)}
                      />
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-600">Sin medicamentos registrados.</p>
            )}
          </Section>

          <Section title="Dispositivos medicos">
            {Array.isArray(persona.dispositivos_medicos) &&
              persona.dispositivos_medicos.length > 0 ? (
              <div className="space-y-3">
                {persona.dispositivos_medicos.map((dispositivo, index) => (
                  <article
                    key={`dispositivo-${index}`}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <p className="font-medium text-slate-900">Dispositivo {index + 1}</p>
                    <div className="mt-2 space-y-2">
                      <ItemRow label="Nombre" value={displayText(dispositivo?.nombre)} />
                      <ItemRow
                        label="Descripcion"
                        value={displayText(dispositivo?.descripcion)}
                      />
                      <ItemRow
                        label="Fecha de colocacion"
                        value={formatDate(dispositivo?.fecha_colocacion)}
                      />
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-600">Sin dispositivos registrados.</p>
            )}
          </Section>

          <Section title="Cirugias importantes">
            {Array.isArray(persona.cirugias_importantes) &&
              persona.cirugias_importantes.length > 0 ? (
              <div className="space-y-3">
                {persona.cirugias_importantes.map((cirugia, index) => (
                  <article
                    key={`cirugia-${index}`}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <p className="font-medium text-slate-900">Cirugia {index + 1}</p>
                    <div className="mt-2 space-y-2">
                      <ItemRow label="Nombre" value={displayText(cirugia?.nombre)} />
                      <ItemRow label="Fecha" value={formatDate(cirugia?.fecha)} />
                      <ItemRow
                        label="Observaciones"
                        value={displayText(cirugia?.observaciones)}
                      />
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-600">Sin cirugias registradas.</p>
            )}
          </Section>

          <Section title="Indicaciones y comunicacion">
            <div className="space-y-3">
              <ItemRow
                label="Instrucciones de emergencia"
                value={displayText(persona.instrucciones_emergencia)}
              />
              <ItemRow
                label="Necesidades de comunicacion"
                value={displayText(persona.necesidades_comunicacion)}
              />
            </div>
          </Section>

          <Section title="Tutor">
            {tutor && hasSomeValue([tutor.nombre_completo, tutor.parentesco, tutor.telefono, tutor.tutor_legal]) ? (
              <div className="space-y-3">
                <ItemRow label="Nombre completo" value={displayText(tutor.nombre_completo)} />
                <ItemRow label="Parentesco" value={displayText(tutor.parentesco)} />
                <ItemRow label="Telefono" value={<PhoneValue value={tutor.telefono} />} />
                <ItemRow label="Tutor legal" value={displayBool(tutor.tutor_legal)} />
              </div>
            ) : (
              <p className="text-sm text-slate-600">Sin tutor registrado.</p>
            )}
          </Section>



          <Section title="Afiliacion medica">
            <div className="space-y-3">
              <ItemRow label="Institucion" value={displayText(afiliacion.institucion)} />
              <ItemRow
                label="Clinica habitual"
                value={displayText(afiliacion.clinica_habitual)}
              />
              <ItemRow
                label="Medico tratante"
                value={displayText(afiliacion.medico_tratante)}
              />
              <ItemRow
                label="Telefono del medico"
                value={<PhoneValue value={afiliacion.telefono_medico} />}
              />
              <ItemRow label="NSS" value={displayText(afiliacion.nss)} />
              <ItemRow label="Aseguradora" value={displayText(afiliacion.aseguradora)} />
              <ItemRow
                label="Numero de poliza"
                value={displayText(afiliacion.numero_poliza)}
              />
            </div>
          </Section>

          <Section title="Informacion adicional">
            <div className="space-y-3">
              <ItemRow
                label="Senas particulares"
                value={displayText(persona.senias_particulares)}
              />
              <ItemRow
                label="Mensaje de emergencia"
                value={displayText(persona.mensaje_emergencia)}
              />
              <ItemRow label="Registro activo" value={displayBool(persona.activo)} />
              <ItemRow label="Creado en" value={formatDate(persona.creado_en)} />
              <ItemRow
                label="Ultima actualizacion"
                value={formatDate(persona.actualizado_en)}
              />
            </div>
          </Section>
        </div>
      </main>
    );
  } catch (err) {
    console.error("Error al obtener persona:", err);

    return (
      <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="font-bold text-red-700">Error al conectar con MongoDB.</p>
          <p className="mt-2 text-sm text-red-600">
            Revisa tu conexion, DNS o cadena de conexion de MongoDB Atlas.
          </p>
        </div>
      </main>
    );
  }
}