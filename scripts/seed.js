
const fs = require("fs");
const { MongoClient } = require("mongodb");

function loadEnvLocal() {
  try {
    const text = fs.readFileSync(".env.local", "utf8");

    for (const line of text.split(/\r?\n/)) {
      const match = line.match(
        /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/
      );

      if (!match) continue;

      const key = match[1];
      let value = match[2].trim();

      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }

      if (!process.env[key]) {
        process.env[key] = value;
      }
    }
  } catch {
    console.warn(
      "No se encontró .env.local. Se usarán las variables de entorno del sistema."
    );
  }
}

loadEnvLocal();

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "personasdb";

if (!uri) {
  console.error(
    "MONGODB_URI no está configurada. Agrégala en el archivo .env.local."
  );

  process.exit(1);
}

function crearPersonas(fechaActual) {
  return [
    {
      _id: "abc123",

      nombre_completo: "Mateo Hernández López",
      nombre_preferido: "Mateo",
      fecha_nacimiento: new Date("2017-04-12"),
      sexo_al_nacer: "Masculino",
      fotografia_url: null,

      peso_kg: 28.5,
      estatura_cm: 128,
      fecha_registro_peso: fechaActual,

      tipo_sangre: "O+",

      alergias: [
        {
          sustancia: "Penicilina",
          reaccion: "Dificultad para respirar y urticaria",
          severidad: "Grave",
        },
      ],

      padecimientos: [
        {
          nombre: "Epilepsia",
          descripcion: "Crisis controladas con medicamento.",
        },
      ],

      medicamentos: [
        {
          nombre: "Levetiracetam",
          dosis: "Según prescripción médica",
          frecuencia: "Cada 12 horas",
          indispensable: true,
        },
      ],

      dispositivos_medicos: [],

      cirugias_importantes: [],

      instrucciones_emergencia:
        "En caso de crisis, colocarlo de lado, retirar objetos cercanos y no introducir objetos en su boca. Llamar al 911 si la crisis dura más de cinco minutos.",

      necesidades_comunicacion:
        "Puede comunicarse verbalmente. Hablarle con calma y explicarle lo que está ocurriendo.",

      contacto_tutor: {
        nombre_completo: "Laura López Martínez",
        parentesco: "Madre",
        telefono: "33 0000 0001",
        tutor_legal: true,
      },

      contactos_emergencia: [
        {
          nombre_completo: "Laura López Martínez",
          parentesco: "Madre",
          telefono_principal: "33 0000 0001",
          telefono_alternativo: "33 0000 0011",
          tiene_whatsapp: true,
          correo: "laura.ejemplo@example.com",
          prioridad: 1,
          tutor_legal: true,
        },
        {
          nombre_completo: "Carlos Hernández Ruiz",
          parentesco: "Padre",
          telefono_principal: "33 0000 0002",
          telefono_alternativo: null,
          tiene_whatsapp: true,
          correo: "carlos.ejemplo@example.com",
          prioridad: 2,
          tutor_legal: true,
        },
      ],

      afiliacion_medica: {
        institucion: "IMSS",
        clinica_habitual: "Unidad de Medicina Familiar de ejemplo",
        medico_tratante: null,
        telefono_medico: null,

        // Dato privado. No debe mostrarse en la página pública.
        nss: null,

        aseguradora: null,
        numero_poliza: null,
      },

      senias_particulares:
        "Cicatriz pequeña en la ceja derecha.",

      mensaje_emergencia:
        "Soy menor de edad. Por favor comunícate con mi contacto de emergencia.",

      activo: true,
      actualizado_en: fechaActual,
    },

    {
      _id: "maria456",

      nombre_completo: "María Fernanda Gómez Díaz",
      nombre_preferido: "María",
      fecha_nacimiento: new Date("1994-09-23"),
      sexo_al_nacer: "Femenino",
      fotografia_url: null,

      peso_kg: 64,
      estatura_cm: 165,
      fecha_registro_peso: fechaActual,

      tipo_sangre: "A-",

      alergias: [
        {
          sustancia: "Nueces",
          reaccion: "Inflamación y dificultad para respirar",
          severidad: "Grave",
        },
      ],

      padecimientos: [
        {
          nombre: "Asma",
          descripcion: "Asma alérgica.",
        },
      ],

      medicamentos: [
        {
          nombre: "Inhalador de rescate",
          dosis: "Según indicación médica",
          frecuencia: "En caso de crisis",
          indispensable: true,
        },
      ],

      dispositivos_medicos: [],

      cirugias_importantes: [
        {
          nombre: "Apendicectomía",
          fecha: new Date("2018-03-10"),
          observaciones: "Sin complicaciones.",
        },
      ],

      instrucciones_emergencia:
        "Ayudarle a sentarse, mantenerla tranquila y localizar su inhalador. Llamar al 911 si presenta dificultad respiratoria grave.",

      necesidades_comunicacion: null,

      contacto_tutor: null,

      contactos_emergencia: [
        {
          nombre_completo: "Alejandro Gómez Díaz",
          parentesco: "Hermano",
          telefono_principal: "33 0000 0003",
          telefono_alternativo: null,
          tiene_whatsapp: true,
          correo: "alejandro.ejemplo@example.com",
          prioridad: 1,
          tutor_legal: false,
        },
        {
          nombre_completo: "Daniela Díaz López",
          parentesco: "Madre",
          telefono_principal: "33 0000 0004",
          telefono_alternativo: null,
          tiene_whatsapp: true,
          correo: "daniela.ejemplo@example.com",
          prioridad: 2,
          tutor_legal: false,
        },
      ],

      afiliacion_medica: {
        institucion: "Seguro privado",
        clinica_habitual: "Hospital de ejemplo",
        medico_tratante: "Dra. Laura Martínez",
        telefono_medico: "33 0000 0010",

        // Dato privado. No debe mostrarse en la página pública.
        nss: null,

        aseguradora: "Aseguradora de ejemplo",
        numero_poliza: null,
      },

      senias_particulares: null,

      mensaje_emergencia:
        "Tengo alergia grave a las nueces y padezco asma.",

      activo: true,
      actualizado_en: fechaActual,
    },

    {
      _id: "roberto789",

      nombre_completo: "Roberto Fernández Ramírez",
      nombre_preferido: "Roberto",
      fecha_nacimiento: new Date("1954-02-08"),
      sexo_al_nacer: "Masculino",
      fotografia_url: null,

      peso_kg: 76,
      estatura_cm: 172,
      fecha_registro_peso: fechaActual,

      tipo_sangre: "B+",

      alergias: [],

      padecimientos: [
        {
          nombre: "Diabetes tipo 2",
          descripcion: "Requiere control regular de glucosa.",
        },
        {
          nombre: "Hipertensión arterial",
          descripcion: "Actualmente en tratamiento médico.",
        },
      ],

      medicamentos: [
        {
          nombre: "Metformina",
          dosis: "Según prescripción médica",
          frecuencia: "Cada 12 horas",
          indispensable: false,
        },
        {
          nombre: "Losartán",
          dosis: "Según prescripción médica",
          frecuencia: "Una vez al día",
          indispensable: false,
        },
      ],

      dispositivos_medicos: [
        {
          nombre: "Marcapasos",
          descripcion: "Dispositivo cardiaco implantado.",
          fecha_colocacion: null,
        },
      ],

      cirugias_importantes: [],

      instrucciones_emergencia:
        "Si presenta confusión, sudoración o pérdida del conocimiento, solicitar atención médica de inmediato y contactar a su hija.",

      necesidades_comunicacion:
        "Utiliza lentes y aparato auditivo. Hablarle de frente y con claridad.",

      contacto_tutor: null,

      contactos_emergencia: [
        {
          nombre_completo: "Andrea Fernández López",
          parentesco: "Hija",
          telefono_principal: "33 0000 0005",
          telefono_alternativo: "33 0000 0015",
          tiene_whatsapp: true,
          correo: "andrea.ejemplo@example.com",
          prioridad: 1,
          tutor_legal: false,
        },
        {
          nombre_completo: "Jorge Fernández López",
          parentesco: "Hijo",
          telefono_principal: "33 0000 0006",
          telefono_alternativo: null,
          tiene_whatsapp: true,
          correo: "jorge.ejemplo@example.com",
          prioridad: 2,
          tutor_legal: false,
        },
      ],

      afiliacion_medica: {
        institucion: "ISSSTE",
        clinica_habitual: "Clínica de ejemplo",
        medico_tratante: null,
        telefono_medico: null,

        // Dato privado. No debe mostrarse en la página pública.
        nss: null,

        aseguradora: null,
        numero_poliza: null,
      },

      senias_particulares:
        "Usa lentes y tiene una cicatriz visible en la mano izquierda.",

      mensaje_emergencia:
        "Padezco diabetes, hipertensión y soy portador de marcapasos.",

      activo: true,
      actualizado_en: fechaActual,
    },
  ];
}

async function main() {
  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 15000,
  });

  try {
    console.log("Conectando a MongoDB...");

    await client.connect();

    const db = client.db(dbName);
    const collection = db.collection("personas");

    const fechaActual = new Date();
    const personas = crearPersonas(fechaActual);

    const operaciones = personas.map((persona) => {
      const { _id, ...datosPersona } = persona;

      return {
        updateOne: {
          filter: { _id },
          update: {
            $set: datosPersona,
            $setOnInsert: {
              _id,
              creado_en: fechaActual,
            },
          },
          upsert: true,
        },
      };
    });

    const resultado = await collection.bulkWrite(operaciones);

    console.log(`Personas nuevas: ${resultado.upsertedCount} `);
    console.log(`Personas actualizadas: ${resultado.modifiedCount} `);
    console.log(`Personas encontradas: ${resultado.matchedCount} `);

    console.log("\nPerfiles disponibles:");

    for (const persona of personas) {
      console.log(
        `- ${persona.nombre_completo}: http://localhost:3000/persona/${persona._id}`
      );
    }

    console.log("\nSeed completado correctamente.");
  } catch (error) {
    console.error("Error al poblar la base de datos:", error);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

main();

