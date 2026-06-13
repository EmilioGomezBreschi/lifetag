"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const inputClass =
  "mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

const emptyAllergy = () => ({
  sustancia: "",
  reaccion: "",
  severidad: "Leve",
});

const emptyCondition = () => ({
  nombre: "",
  descripcion: "",
});

const emptyMedication = () => ({
  nombre: "",
  dosis: "",
  frecuencia: "",
  indispensable: false,
});

const emptyDevice = () => ({
  nombre: "",
  descripcion: "",
  fecha_colocacion: "",
});

const emptySurgery = () => ({
  nombre: "",
  fecha: "",
  observaciones: "",
});

const emptyEmergencyContact = (priority = 1) => ({
  nombre_completo: "",
  parentesco: "",
  telefono_principal: "",
  telefono_alternativo: "",
  tiene_whatsapp: true,
  correo: "",
  prioridad: priority,
  tutor_legal: false,
});

const initialForm = {
  nombre_completo: "",
  nombre_preferido: "",
  fecha_nacimiento: "",
  sexo_al_nacer: "",
  peso_kg: "",
  estatura_cm: "",
  tipo_sangre: "Desconocido",

  alergias: [],
  padecimientos: [],
  medicamentos: [],
  dispositivos_medicos: [],
  cirugias_importantes: [],

  instrucciones_emergencia: "",
  necesidades_comunicacion: "",

  contacto_tutor: {
    nombre_completo: "",
    parentesco: "",
    telefono: "",
    tutor_legal: false,
  },

  contactos_emergencia: [emptyEmergencyContact(1)],

  afiliacion_medica: {
    institucion: "",
    clinica_habitual: "",
    medico_tratante: "",
    telefono_medico: "",
    nss: "",
    aseguradora: "",
    numero_poliza: "",
  },

  senias_particulares: "",
  mensaje_emergencia: "",
};

function Field({ label, required = false, hint, children }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">
        {label}
        {required && <span className="ml-1 text-red-600">*</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
    </label>
  );
}

function Section({ title, description, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}

function AddButton({ onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-xl border border-dashed border-indigo-300 px-4 py-2 text-sm font-medium text-indigo-700 transition hover:bg-indigo-50"
    >
      + {children}
    </button>
  );
}

function RemoveButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-lg px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
    >
      Eliminar
    </button>
  );
}

export default function CrearPersonaPage() {
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function updateRoot(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function updateNested(group, field, value) {
    setForm((current) => ({
      ...current,
      [group]: {
        ...current[group],
        [field]: value,
      },
    }));
  }

  function addArrayItem(field, item) {
    setForm((current) => ({
      ...current,
      [field]: [...current[field], item],
    }));
  }

  function updateArrayItem(field, index, itemField, value) {
    setForm((current) => ({
      ...current,
      [field]: current[field].map((item, itemIndex) =>
        itemIndex === index ? { ...item, [itemField]: value } : item
      ),
    }));
  }

  function removeArrayItem(field, index) {
    setForm((current) => ({
      ...current,
      [field]: current[field].filter((_, itemIndex) => itemIndex !== index),
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/personas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "No fue posible crear a la persona.");
      }

      setForm(initialForm);
      router.push(`/persona/${data.id}`);
    } catch (submitError) {
      setError(submitError.message);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Lifetag
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Crear ficha de emergencia
          </h1>
          <p className="mt-3 max-w-3xl text-slate-600">
            Registra la información que puede ser útil para identificar y ayudar a
            la persona durante una emergencia.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Section
            title="Identificación"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nombre completo" required>
                <input
                  className={inputClass}
                  value={form.nombre_completo}
                  onChange={(event) =>
                    updateRoot("nombre_completo", event.target.value)
                  }
                  autoComplete="name"
                  required
                />
              </Field>

              <Field label="Nombre preferido" required>
                <input
                  className={inputClass}
                  value={form.nombre_preferido}
                  onChange={(event) =>
                    updateRoot("nombre_preferido", event.target.value)
                  }
                  required
                />
              </Field>

              <Field label="Fecha de nacimiento" required>
                <input
                  type="date"
                  className={inputClass}
                  value={form.fecha_nacimiento}
                  onChange={(event) =>
                    updateRoot("fecha_nacimiento", event.target.value)
                  }
                  required
                />
              </Field>

              <Field label="Sexo al nacer" required>
                <select
                  className={inputClass}
                  value={form.sexo_al_nacer}
                  onChange={(event) =>
                    updateRoot("sexo_al_nacer", event.target.value)
                  }
                  required
                >
                  <option value="">Selecciona una opción</option>
                  <option value="Masculino">Masculino</option>
                  <option value="Femenino">Femenino</option>
                  <option value="Intersexual">Intersexual</option>
                  <option value="No especificado">Prefiero no especificar</option>
                </select>
              </Field>

              <Field label="Tipo de sangre">
                <select
                  className={inputClass}
                  value={form.tipo_sangre}
                  onChange={(event) =>
                    updateRoot("tipo_sangre", event.target.value)
                  }
                >
                  {[
                    "Desconocido",
                    "A+",
                    "A-",
                    "B+",
                    "B-",
                    "AB+",
                    "AB-",
                    "O+",
                    "O-",
                  ].map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Peso (kg)" required>
                <input
                  type="number"
                  min="0.1"
                  max="500"
                  step="0.1"
                  inputMode="decimal"
                  className={inputClass}
                  value={form.peso_kg}
                  onChange={(event) => updateRoot("peso_kg", event.target.value)}
                  required
                />
              </Field>

              <Field
                label="Estatura (cm)"
                required
                hint="La fecha de registro del peso se asignará automáticamente al guardar."
              >
                <input
                  type="number"
                  min="20"
                  max="300"
                  step="0.1"
                  inputMode="decimal"
                  className={inputClass}
                  value={form.estatura_cm}
                  onChange={(event) =>
                    updateRoot("estatura_cm", event.target.value)
                  }
                  required
                />
              </Field>
            </div>
          </Section>

          <Section title="Alergias" description="Registra todas las alergias conocidas.">
            <div className="space-y-4">
              {form.alergias.map((allergy, index) => (
                <div
                  key={`allergy-${index}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-medium">Alergia {index + 1}</h3>
                    <RemoveButton
                      onClick={() => removeArrayItem("alergias", index)}
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <Field label="Sustancia">
                      <input
                        className={inputClass}
                        value={allergy.sustancia}
                        onChange={(event) =>
                          updateArrayItem(
                            "alergias",
                            index,
                            "sustancia",
                            event.target.value
                          )
                        }
                      />
                    </Field>
                    <Field label="Reacción">
                      <input
                        className={inputClass}
                        value={allergy.reaccion}
                        onChange={(event) =>
                          updateArrayItem(
                            "alergias",
                            index,
                            "reaccion",
                            event.target.value
                          )
                        }
                      />
                    </Field>
                    <Field label="Severidad">
                      <select
                        className={inputClass}
                        value={allergy.severidad}
                        onChange={(event) =>
                          updateArrayItem(
                            "alergias",
                            index,
                            "severidad",
                            event.target.value
                          )
                        }
                      >
                        <option value="Leve">Leve</option>
                        <option value="Moderada">Moderada</option>
                        <option value="Grave">Grave</option>
                      </select>
                    </Field>
                  </div>
                </div>
              ))}
              <AddButton onClick={() => addArrayItem("alergias", emptyAllergy())}>
                Agregar alergia
              </AddButton>
            </div>
          </Section>

          <Section title="Padecimientos" description="Enfermedades o diagnósticos relevantes.">
            <div className="space-y-4">
              {form.padecimientos.map((condition, index) => (
                <div
                  key={`condition-${index}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-medium">Padecimiento {index + 1}</h3>
                    <RemoveButton
                      onClick={() => removeArrayItem("padecimientos", index)}
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Nombre">
                      <input
                        className={inputClass}
                        value={condition.nombre}
                        onChange={(event) =>
                          updateArrayItem(
                            "padecimientos",
                            index,
                            "nombre",
                            event.target.value
                          )
                        }
                      />
                    </Field>
                    <Field label="Descripción">
                      <input
                        className={inputClass}
                        value={condition.descripcion}
                        onChange={(event) =>
                          updateArrayItem(
                            "padecimientos",
                            index,
                            "descripcion",
                            event.target.value
                          )
                        }
                      />
                    </Field>
                  </div>
                </div>
              ))}
              <AddButton
                onClick={() => addArrayItem("padecimientos", emptyCondition())}
              >
                Agregar padecimiento
              </AddButton>
            </div>
          </Section>

          <Section title="Medicamentos" description="Medicamentos que usa actualmente.">
            <div className="space-y-4">
              {form.medicamentos.map((medication, index) => (
                <div
                  key={`medication-${index}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-medium">Medicamento {index + 1}</h3>
                    <RemoveButton
                      onClick={() => removeArrayItem("medicamentos", index)}
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <Field label="Nombre">
                      <input
                        className={inputClass}
                        value={medication.nombre}
                        onChange={(event) =>
                          updateArrayItem(
                            "medicamentos",
                            index,
                            "nombre",
                            event.target.value
                          )
                        }
                      />
                    </Field>
                    <Field label="Dosis">
                      <input
                        className={inputClass}
                        value={medication.dosis}
                        onChange={(event) =>
                          updateArrayItem(
                            "medicamentos",
                            index,
                            "dosis",
                            event.target.value
                          )
                        }
                      />
                    </Field>
                    <Field label="Frecuencia">
                      <input
                        className={inputClass}
                        value={medication.frecuencia}
                        onChange={(event) =>
                          updateArrayItem(
                            "medicamentos",
                            index,
                            "frecuencia",
                            event.target.value
                          )
                        }
                      />
                    </Field>
                  </div>
                  <label className="mt-4 flex items-center gap-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={medication.indispensable}
                      onChange={(event) =>
                        updateArrayItem(
                          "medicamentos",
                          index,
                          "indispensable",
                          event.target.checked
                        )
                      }
                    />
                    Es indispensable en una emergencia
                  </label>
                </div>
              ))}
              <AddButton
                onClick={() => addArrayItem("medicamentos", emptyMedication())}
              >
                Agregar medicamento
              </AddButton>
            </div>
          </Section>

          <Section title="Dispositivos médicos">
            <div className="space-y-4">
              {form.dispositivos_medicos.map((device, index) => (
                <div
                  key={`device-${index}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-medium">Dispositivo {index + 1}</h3>
                    <RemoveButton
                      onClick={() =>
                        removeArrayItem("dispositivos_medicos", index)
                      }
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <Field label="Nombre">
                      <input
                        className={inputClass}
                        value={device.nombre}
                        onChange={(event) =>
                          updateArrayItem(
                            "dispositivos_medicos",
                            index,
                            "nombre",
                            event.target.value
                          )
                        }
                      />
                    </Field>
                    <Field label="Descripción">
                      <input
                        className={inputClass}
                        value={device.descripcion}
                        onChange={(event) =>
                          updateArrayItem(
                            "dispositivos_medicos",
                            index,
                            "descripcion",
                            event.target.value
                          )
                        }
                      />
                    </Field>
                    <Field label="Fecha de colocación">
                      <input
                        type="date"
                        className={inputClass}
                        value={device.fecha_colocacion}
                        onChange={(event) =>
                          updateArrayItem(
                            "dispositivos_medicos",
                            index,
                            "fecha_colocacion",
                            event.target.value
                          )
                        }
                      />
                    </Field>
                  </div>
                </div>
              ))}
              <AddButton
                onClick={() =>
                  addArrayItem("dispositivos_medicos", emptyDevice())
                }
              >
                Agregar dispositivo
              </AddButton>
            </div>
          </Section>

          <Section title="Cirugías importantes">
            <div className="space-y-4">
              {form.cirugias_importantes.map((surgery, index) => (
                <div
                  key={`surgery-${index}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-medium">Cirugía {index + 1}</h3>
                    <RemoveButton
                      onClick={() =>
                        removeArrayItem("cirugias_importantes", index)
                      }
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <Field label="Nombre">
                      <input
                        className={inputClass}
                        value={surgery.nombre}
                        onChange={(event) =>
                          updateArrayItem(
                            "cirugias_importantes",
                            index,
                            "nombre",
                            event.target.value
                          )
                        }
                      />
                    </Field>
                    <Field label="Fecha">
                      <input
                        type="date"
                        className={inputClass}
                        value={surgery.fecha}
                        onChange={(event) =>
                          updateArrayItem(
                            "cirugias_importantes",
                            index,
                            "fecha",
                            event.target.value
                          )
                        }
                      />
                    </Field>
                    <Field label="Observaciones">
                      <input
                        className={inputClass}
                        value={surgery.observaciones}
                        onChange={(event) =>
                          updateArrayItem(
                            "cirugias_importantes",
                            index,
                            "observaciones",
                            event.target.value
                          )
                        }
                      />
                    </Field>
                  </div>
                </div>
              ))}
              <AddButton
                onClick={() =>
                  addArrayItem("cirugias_importantes", emptySurgery())
                }
              >
                Agregar cirugía
              </AddButton>
            </div>
          </Section>

          <Section title="Indicaciones de emergencia y comunicación">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Instrucciones de emergencia">
                <textarea
                  rows="5"
                  className={inputClass}
                  value={form.instrucciones_emergencia}
                  onChange={(event) =>
                    updateRoot("instrucciones_emergencia", event.target.value)
                  }
                />
              </Field>
              <Field label="Necesidades de comunicación">
                <textarea
                  rows="5"
                  className={inputClass}
                  value={form.necesidades_comunicacion}
                  onChange={(event) =>
                    updateRoot("necesidades_comunicacion", event.target.value)
                  }
                />
              </Field>
            </div>
          </Section>

          <Section
            title="Tutor"
            description="Puede dejarse vacío cuando la persona no requiere tutor."
          >
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Nombre completo">
                <input
                  className={inputClass}
                  value={form.contacto_tutor.nombre_completo}
                  onChange={(event) =>
                    updateNested(
                      "contacto_tutor",
                      "nombre_completo",
                      event.target.value
                    )
                  }
                />
              </Field>
              <Field label="Parentesco">
                <input
                  className={inputClass}
                  value={form.contacto_tutor.parentesco}
                  onChange={(event) =>
                    updateNested(
                      "contacto_tutor",
                      "parentesco",
                      event.target.value
                    )
                  }
                />
              </Field>
              <Field label="Teléfono">
                <input
                  type="tel"
                  className={inputClass}
                  value={form.contacto_tutor.telefono}
                  onChange={(event) =>
                    updateNested(
                      "contacto_tutor",
                      "telefono",
                      event.target.value
                    )
                  }
                />
              </Field>
            </div>
            <label className="mt-4 flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={form.contacto_tutor.tutor_legal}
                onChange={(event) =>
                  updateNested(
                    "contacto_tutor",
                    "tutor_legal",
                    event.target.checked
                  )
                }
              />
              Es tutor legal
            </label>
          </Section>

          <Section
            title="Contactos de emergencia"
            description="Debes registrar por lo menos un contacto con nombre y teléfono."
          >
            <div className="space-y-4">
              {form.contactos_emergencia.map((contact, index) => (
                <div
                  key={`contact-${index}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-medium">Contacto {index + 1}</h3>
                    {form.contactos_emergencia.length > 1 && (
                      <RemoveButton
                        onClick={() =>
                          removeArrayItem("contactos_emergencia", index)
                        }
                      />
                    )}
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <Field label="Nombre completo" required>
                      <input
                        className={inputClass}
                        value={contact.nombre_completo}
                        onChange={(event) =>
                          updateArrayItem(
                            "contactos_emergencia",
                            index,
                            "nombre_completo",
                            event.target.value
                          )
                        }
                        required={index === 0}
                      />
                    </Field>
                    <Field label="Parentesco" required>
                      <input
                        className={inputClass}
                        value={contact.parentesco}
                        onChange={(event) =>
                          updateArrayItem(
                            "contactos_emergencia",
                            index,
                            "parentesco",
                            event.target.value
                          )
                        }
                        required={index === 0}
                      />
                    </Field>
                    <Field label="Teléfono principal" required>
                      <input
                        type="tel"
                        className={inputClass}
                        value={contact.telefono_principal}
                        onChange={(event) =>
                          updateArrayItem(
                            "contactos_emergencia",
                            index,
                            "telefono_principal",
                            event.target.value
                          )
                        }
                        required={index === 0}
                      />
                    </Field>
                    <Field label="Teléfono alternativo">
                      <input
                        type="tel"
                        className={inputClass}
                        value={contact.telefono_alternativo}
                        onChange={(event) =>
                          updateArrayItem(
                            "contactos_emergencia",
                            index,
                            "telefono_alternativo",
                            event.target.value
                          )
                        }
                      />
                    </Field>
                    <Field label="Correo electrónico">
                      <input
                        type="email"
                        className={inputClass}
                        value={contact.correo}
                        onChange={(event) =>
                          updateArrayItem(
                            "contactos_emergencia",
                            index,
                            "correo",
                            event.target.value
                          )
                        }
                      />
                    </Field>
                    <Field label="Prioridad">
                      <input
                        type="number"
                        min="1"
                        className={inputClass}
                        value={contact.prioridad}
                        onChange={(event) =>
                          updateArrayItem(
                            "contactos_emergencia",
                            index,
                            "prioridad",
                            event.target.value
                          )
                        }
                      />
                    </Field>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-5">
                    <label className="flex items-center gap-2 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        checked={contact.tiene_whatsapp}
                        onChange={(event) =>
                          updateArrayItem(
                            "contactos_emergencia",
                            index,
                            "tiene_whatsapp",
                            event.target.checked
                          )
                        }
                      />
                      Tiene WhatsApp
                    </label>
                    <label className="flex items-center gap-2 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        checked={contact.tutor_legal}
                        onChange={(event) =>
                          updateArrayItem(
                            "contactos_emergencia",
                            index,
                            "tutor_legal",
                            event.target.checked
                          )
                        }
                      />
                      Es tutor legal
                    </label>
                  </div>
                </div>
              ))}
              <AddButton
                onClick={() =>
                  addArrayItem(
                    "contactos_emergencia",
                    emptyEmergencyContact(form.contactos_emergencia.length + 1)
                  )
                }
              >
                Agregar contacto
              </AddButton>
            </div>
          </Section>

          <Section
            title="Afiliación médica"
            description="Estos datos son privados y no deberían mostrarse en la ficha pública."
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Field label="Institución">
                <select
                  className={inputClass}
                  value={form.afiliacion_medica.institucion}
                  onChange={(event) =>
                    updateNested(
                      "afiliacion_medica",
                      "institucion",
                      event.target.value
                    )
                  }
                >
                  <option value="">Selecciona una opción</option>
                  <option value="IMSS">IMSS</option>
                  <option value="ISSSTE">ISSSTE</option>
                  <option value="IMSS-Bienestar">IMSS-Bienestar</option>
                  <option value="PEMEX">PEMEX</option>
                  <option value="SEDENA">SEDENA</option>
                  <option value="SEMAR">SEMAR</option>
                  <option value="Seguro privado">Seguro privado</option>
                  <option value="Sin afiliación">Sin afiliación</option>
                  <option value="Otra">Otra</option>
                </select>
              </Field>
              <Field label="Clínica u hospital habitual">
                <input
                  className={inputClass}
                  value={form.afiliacion_medica.clinica_habitual}
                  onChange={(event) =>
                    updateNested(
                      "afiliacion_medica",
                      "clinica_habitual",
                      event.target.value
                    )
                  }
                />
              </Field>
              <Field label="Médico tratante">
                <input
                  className={inputClass}
                  value={form.afiliacion_medica.medico_tratante}
                  onChange={(event) =>
                    updateNested(
                      "afiliacion_medica",
                      "medico_tratante",
                      event.target.value
                    )
                  }
                />
              </Field>
              <Field label="Teléfono del médico">
                <input
                  type="tel"
                  className={inputClass}
                  value={form.afiliacion_medica.telefono_medico}
                  onChange={(event) =>
                    updateNested(
                      "afiliacion_medica",
                      "telefono_medico",
                      event.target.value
                    )
                  }
                />
              </Field>
              <Field
                label="NSS"
                hint="Dato privado. En esta versión se almacena en MongoDB, pero no debe mostrarse públicamente."
              >
                <input
                  className={inputClass}
                  value={form.afiliacion_medica.nss}
                  onChange={(event) =>
                    updateNested(
                      "afiliacion_medica",
                      "nss",
                      event.target.value
                    )
                  }
                  autoComplete="off"
                />
              </Field>
              <Field label="Aseguradora">
                <input
                  className={inputClass}
                  value={form.afiliacion_medica.aseguradora}
                  onChange={(event) =>
                    updateNested(
                      "afiliacion_medica",
                      "aseguradora",
                      event.target.value
                    )
                  }
                />
              </Field>
              <Field label="Número de póliza">
                <input
                  className={inputClass}
                  value={form.afiliacion_medica.numero_poliza}
                  onChange={(event) =>
                    updateNested(
                      "afiliacion_medica",
                      "numero_poliza",
                      event.target.value
                    )
                  }
                  autoComplete="off"
                />
              </Field>
            </div>
          </Section>

          <Section title="Información adicional">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Señas particulares">
                <textarea
                  rows="4"
                  className={inputClass}
                  value={form.senias_particulares}
                  onChange={(event) =>
                    updateRoot("senias_particulares", event.target.value)
                  }
                />
              </Field>
              <Field label="Mensaje de emergencia">
                <textarea
                  rows="4"
                  className={inputClass}
                  value={form.mensaje_emergencia}
                  onChange={(event) =>
                    updateRoot("mensaje_emergencia", event.target.value)
                  }
                  placeholder="Ejemplo: Soy menor de edad. Por favor contacta a mi familia."
                />
              </Field>
            </div>
          </Section>

          <div className="sticky bottom-4 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-lg backdrop-blur">
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {submitting ? "Guardando..." : "Crear persona"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
