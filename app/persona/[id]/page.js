// app/persona/[id]/page.js
import { getMongoClient } from "@/lib/mongodb";
import { ObjectId } from "mongodb";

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
        <div className="p-6 text-center">
          <p className="text-red-500">Persona no encontrada</p>
        </div>
      );
    }

    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold">{persona.nombre}</h1>
        <p>Tipo de sangre: {persona.tipo_sangre}</p>
        <p>Contacto tutor: {persona.contacto_tutor}</p>
      </div>
    );
  } catch (err) {
    console.error("Error al obtener persona:", err);

    return (
      <div className="p-6 text-center">
        <p className="text-red-500 font-bold">
          Error al conectar con MongoDB.
        </p>
        <p className="text-sm mt-2">
          Revisa tu conexión, DNS o cadena de conexión de MongoDB Atlas.
        </p>
      </div>
    );
  }
}