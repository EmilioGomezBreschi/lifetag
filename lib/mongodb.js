import dns from "node:dns";
import { MongoClient } from "mongodb";

dns.setServers(["8.8.8.8", "1.1.1.1"]);
dns.setDefaultResultOrder("ipv4first");

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Falta MONGODB_URI en .env.local");
}

let cached = global._mongo;

if (!cached) {
  cached = global._mongo = {
    client: null,
    promise: null,
  };
}

export async function getMongoClient() {
  if (cached.client) return cached.client;

  if (!cached.promise) {
    const client = new MongoClient(uri);

    cached.promise = client.connect()
      .then((client) => {
        cached.client = client;
        return client;
      })
      .catch((error) => {
        cached.promise = null;
        throw error;
      });
  }

  return cached.promise;
}