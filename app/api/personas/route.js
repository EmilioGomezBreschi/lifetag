import { getMongoClient } from "@/lib/mongodb";

export const runtime = "nodejs";

function cleanText(value) {
  if (typeof value !== "string") return null;
  const cleaned = value.trim();
  return cleaned || null;
}

function parseDate(value) {
  if (!value) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function parseNumber(value) {
  if (value === "" || value === null || value === undefined) return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function cleanArray(items, mapper) {
  if (!Array.isArray(items)) return [];
  return items.map(mapper).filter(Boolean);
}

function cleanTutor(tutor) {
  if (!tutor || typeof tutor !== "object") return null;

  const nombreCompleto = cleanText(tutor.nombre_completo);
  const parentesco = cleanText(tutor.parentesco);
  const telefono = cleanText(tutor.telefono);

  if (!nombreCompleto && !parentesco && !telefono) return null;

  return {
    nombre_completo: nombreCompleto,
    parentesco,
    telefono,
    tutor_legal: Boolean(tutor.tutor_legal),
  };
}

export async function POST(request) {
  try {
    const body = await request.json();

    const nombreCompleto = cleanText(body.nombre_completo);
    const nombrePreferido = cleanText(body.nombre_preferido);
    const fechaNacimiento = parseDate(body.fecha_nacimiento);
    const sexoAlNacer = cleanText(body.sexo_al_nacer);
    const pesoKg = parseNumber(body.peso_kg);
    const estaturaCm = parseNumber(body.estatura_cm);

    if (!nombreCompleto) {
      return Response.json(
        { error: "El nombre completo es obligatorio." },
        { status: 400 }
      );
    }

    if (!nombrePreferido) {
      return Response.json(
        { error: "El nombre preferido es obligatorio." },
        { status: 400 }
      );
    }

    if (!fechaNacimiento || fechaNacimiento > new Date()) {
      return Response.json(
        { error: "La fecha de nacimiento no es válida." },
        { status: 400 }
      );
    }

    if (!sexoAlNacer) {
      return Response.json(
        { error: "El sexo al nacer es obligatorio." },
        { status: 400 }
      );
    }

    if (pesoKg === null || pesoKg <= 0 || pesoKg > 500) {
      return Response.json(
        { error: "El peso debe ser un número válido en kilogramos." },
        { status: 400 }
      );
    }

    if (estaturaCm === null || estaturaCm < 20 || estaturaCm > 300) {
      return Response.json(
        { error: "La estatura debe ser un número válido en centímetros." },
        { status: 400 }
      );
    }

    const contactosEmergencia = cleanArray(
      body.contactos_emergencia,
      (contacto, index) => {
        const nombre = cleanText(contacto?.nombre_completo);
        const telefono = cleanText(contacto?.telefono_principal);

        if (!nombre && !telefono) return null;

        return {
          nombre_completo: nombre,
          parentesco: cleanText(contacto?.parentesco),
          telefono_principal: telefono,
          telefono_alternativo: cleanText(contacto?.telefono_alternativo),
          tiene_whatsapp: Boolean(contacto?.tiene_whatsapp),
          correo: cleanText(contacto?.correo),
          prioridad: parseNumber(contacto?.prioridad) || index + 1,
          tutor_legal: Boolean(contacto?.tutor_legal),
        };
      }
    ).sort((a, b) => a.prioridad - b.prioridad);

    if (
      contactosEmergencia.length === 0 ||
      !contactosEmergencia[0].nombre_completo ||
      !contactosEmergencia[0].telefono_principal
    ) {
      return Response.json(
        {
          error:
            "Debes agregar al menos un contacto de emergencia con nombre y teléfono.",
        },
        { status: 400 }
      );
    }

    const now = new Date();

    const persona = {
      nombre_completo: nombreCompleto,
      nombre_preferido: nombrePreferido,
      fecha_nacimiento: fechaNacimiento,
      sexo_al_nacer: sexoAlNacer,

      peso_kg: pesoKg,
      estatura_cm: estaturaCm,
      fecha_registro_peso: now,

      tipo_sangre: cleanText(body.tipo_sangre) || "Desconocido",

      alergias: cleanArray(body.alergias, (alergia) => {
        const sustancia = cleanText(alergia?.sustancia);
        if (!sustancia) return null;

        return {
          sustancia,
          reaccion: cleanText(alergia?.reaccion),
          severidad: cleanText(alergia?.severidad) || "No especificada",
        };
      }),

      padecimientos: cleanArray(body.padecimientos, (padecimiento) => {
        const nombre = cleanText(padecimiento?.nombre);
        if (!nombre) return null;

        return {
          nombre,
          descripcion: cleanText(padecimiento?.descripcion),
        };
      }),

      medicamentos: cleanArray(body.medicamentos, (medicamento) => {
        const nombre = cleanText(medicamento?.nombre);
        if (!nombre) return null;

        return {
          nombre,
          dosis: cleanText(medicamento?.dosis),
          frecuencia: cleanText(medicamento?.frecuencia),
          indispensable: Boolean(medicamento?.indispensable),
        };
      }),

      dispositivos_medicos: cleanArray(
        body.dispositivos_medicos,
        (dispositivo) => {
          const nombre = cleanText(dispositivo?.nombre);
          if (!nombre) return null;

          return {
            nombre,
            descripcion: cleanText(dispositivo?.descripcion),
            fecha_colocacion: parseDate(dispositivo?.fecha_colocacion),
          };
        }
      ),

      cirugias_importantes: cleanArray(
        body.cirugias_importantes,
        (cirugia) => {
          const nombre = cleanText(cirugia?.nombre);
          if (!nombre) return null;

          return {
            nombre,
            fecha: parseDate(cirugia?.fecha),
            observaciones: cleanText(cirugia?.observaciones),
          };
        }
      ),

      instrucciones_emergencia: cleanText(body.instrucciones_emergencia),
      necesidades_comunicacion: cleanText(body.necesidades_comunicacion),

      contacto_tutor: cleanTutor(body.contacto_tutor),
      contactos_emergencia: contactosEmergencia,

      afiliacion_medica: {
        institucion: cleanText(body.afiliacion_medica?.institucion),
        clinica_habitual: cleanText(
          body.afiliacion_medica?.clinica_habitual
        ),
        medico_tratante: cleanText(body.afiliacion_medica?.medico_tratante),
        telefono_medico: cleanText(body.afiliacion_medica?.telefono_medico),
        nss: cleanText(body.afiliacion_medica?.nss),
        aseguradora: cleanText(body.afiliacion_medica?.aseguradora),
        numero_poliza: cleanText(body.afiliacion_medica?.numero_poliza),
      },

      senias_particulares: cleanText(body.senias_particulares),
      mensaje_emergencia: cleanText(body.mensaje_emergencia),

      activo: true,
      creado_en: now,
      actualizado_en: now,
    };

    const client = await getMongoClient();
    const db = client.db(process.env.MONGODB_DB || "personasdb");
    const result = await db.collection("personas").insertOne(persona);

    return Response.json(
      {
        ok: true,
        id: result.insertedId.toString(),
        message: "Persona creada correctamente.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error al crear persona:", error);

    return Response.json(
      { error: "Ocurrió un error al guardar la persona." },
      { status: 500 }
    );
  }
}
