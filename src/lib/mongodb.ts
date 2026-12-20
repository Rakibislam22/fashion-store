import { Db, MongoClient } from "mongodb";

declare global {
  var _mongoClient: MongoClient | undefined;
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function getMongoUri(): string {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      "MONGODB_URI is not set. Please add MONGODB_URI to your .env.local or .env file."
    );
  }
  return uri;
}

/**
 * Returns a cached MongoClient instance (safe across Next.js hot reloads and requests).
 */
export function getMongoClient(): MongoClient {
  if (!globalThis._mongoClient) {
    const uri = getMongoUri();
    globalThis._mongoClient = new MongoClient(uri);
  }
  return globalThis._mongoClient;
}

/**
 * Connects and returns the MongoDB Db instance.
 */
export async function getDb(): Promise<Db> {
  if (!globalThis._mongoClientPromise) {
    const client = getMongoClient();
    globalThis._mongoClientPromise = client.connect();
  }
  const connectedClient = await globalThis._mongoClientPromise;
  return connectedClient.db(process.env.MONGODB_DB || "fashion-store");
}

/**
 * Synchronous Db handle for Better Auth adapter initialization.
 * Does not open a network connection until a query is executed.
 */
export function getSyncDb(): Db {
  const client = getMongoClient();
  return client.db(process.env.MONGODB_DB || "fashion-store");
}
