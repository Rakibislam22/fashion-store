import { ObjectId } from "mongodb";
import { getDb } from "./mongodb";
import { normalizeRole, type UserRole } from "./roles";
import productsData from "@/data/products.json";
import type { Product } from "@/types/product";
import type { Order, OrderItem, OrderStatus, ShippingAddress } from "@/types/order";

const fallbackProducts = productsData as Product[];

interface ProductDoc extends Omit<Product, "id"> {
  _id?: ObjectId;
  id: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface OrderDoc {
  _id?: ObjectId;
  userId: string;
  userEmail: string;
  userName: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  shippingAddress: ShippingAddress;
  createdAt: Date;
  updatedAt: Date;
}

function serializeProduct(doc: ProductDoc): Product {
  return {
    id: doc.id,
    name: doc.name,
    category: doc.category,
    price: doc.price,
    image: doc.image,
    rating: doc.rating,
    colors: doc.colors,
    sizes: doc.sizes,
    inStock: doc.inStock,
    description: doc.description,
  };
}

function serializeOrder(doc: OrderDoc): Order {
  return {
    id: doc._id ? doc._id.toString() : "",
    userId: doc.userId,
    userEmail: doc.userEmail,
    userName: doc.userName,
    items: doc.items,
    totalAmount: doc.totalAmount,
    status: doc.status,
    shippingAddress: doc.shippingAddress,
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
  };
}

async function ensureProductsSeeded() {
  const db = await getDb();
  const collection = db.collection<ProductDoc>("products");
  const count = await collection.countDocuments();
  if (count === 0 && fallbackProducts.length > 0) {
    const now = new Date();
    await collection.insertMany(
      fallbackProducts.map((p) => ({
        ...p,
        createdAt: now,
        updatedAt: now,
      }))
    );
  }
  return collection;
}

/**
 * Fetches all products from MongoDB (auto-seeding from products.json on first run).
 * Falls back to static JSON if MONGODB_URI is not configured yet.
 */
export async function getProducts(): Promise<Product[]> {
  if (!process.env.MONGODB_URI) {
    return fallbackProducts;
  }

  try {
    const collection = await ensureProductsSeeded();
    const docs = await collection.find({}).sort({ id: 1 }).toArray();
    return docs.map(serializeProduct);
  } catch (error) {
    console.error("Failed to fetch products from MongoDB:", error);
    return fallbackProducts;
  }
}

export async function getProductById(id: number): Promise<Product | null> {
  if (!process.env.MONGODB_URI) {
    return fallbackProducts.find((p) => p.id === id) ?? null;
  }

  try {
    const collection = await ensureProductsSeeded();
    const doc = await collection.findOne({ id });
    return doc ? serializeProduct(doc) : null;
  } catch (error) {
    console.error("Failed to fetch product by id:", error);
    return fallbackProducts.find((p) => p.id === id) ?? null;
  }
}

export async function createProduct(
  input: Omit<Product, "id">
): Promise<Product> {
  const collection = await ensureProductsSeeded();
  const last = await collection.find({}).sort({ id: -1 }).limit(1).toArray();
  const nextId = last.length > 0 ? last[0].id + 1 : 1;
  const now = new Date();

  const doc: ProductDoc = {
    ...input,
    id: nextId,
    createdAt: now,
    updatedAt: now,
  };

  await collection.insertOne(doc);
  return serializeProduct(doc);
}

export async function updateProduct(
  id: number,
  updates: Partial<Omit<Product, "id">>
): Promise<Product | null> {
  const collection = await ensureProductsSeeded();
  const result = await collection.findOneAndUpdate(
    { id },
    { $set: { ...updates, updatedAt: new Date() } },
    { returnDocument: "after" }
  );
  return result ? serializeProduct(result) : null;
}

export async function deleteProduct(id: number): Promise<boolean> {
  const collection = await ensureProductsSeeded();
  const res = await collection.deleteOne({ id });
  return res.deletedCount > 0;
}

export async function createOrder(params: {
  userId: string;
  userEmail: string;
  userName: string;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
}): Promise<Order> {
  const db = await getDb();
  const collection = db.collection<OrderDoc>("orders");

  const totalAmount = params.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const now = new Date();

  const doc: OrderDoc = {
    userId: params.userId,
    userEmail: params.userEmail,
    userName: params.userName,
    items: params.items,
    totalAmount,
    status: "pending",
    shippingAddress: params.shippingAddress,
    createdAt: now,
    updatedAt: now,
  };

  const result = await collection.insertOne(doc);
  return serializeOrder({ ...doc, _id: result.insertedId });
}

export async function getUserOrders(userId: string): Promise<Order[]> {
  const db = await getDb();
  const collection = db.collection<OrderDoc>("orders");
  const docs = await collection
    .find({ userId })
    .sort({ createdAt: -1 })
    .toArray();
  return docs.map(serializeOrder);
}

export async function getAllOrders(): Promise<Order[]> {
  const db = await getDb();
  const collection = db.collection<OrderDoc>("orders");
  const docs = await collection.find({}).sort({ createdAt: -1 }).toArray();
  return docs.map(serializeOrder);
}

export async function updateOrderStatus(params: {
  orderId: string;
  status: OrderStatus;
  userId?: string;
}): Promise<Order | null> {
  if (!ObjectId.isValid(params.orderId)) return null;
  const db = await getDb();
  const collection = db.collection<OrderDoc>("orders");
  const filter = params.userId
    ? { _id: new ObjectId(params.orderId), userId: params.userId }
    : { _id: new ObjectId(params.orderId) };
  const result = await collection.findOneAndUpdate(
    filter,
    { $set: { status: params.status, updatedAt: new Date() } },
    { returnDocument: "after" }
  );
  return result ? serializeOrder(result) : null;
}

export async function getDashboardSummary(userId: string, admin: boolean) {
  const db = await getDb();
  const orders = admin ? await getAllOrders() : await getUserOrders(userId);

  const totalAmount = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const pendingOrders = orders.filter(
    (o) => o.status === "pending" || o.status === "processing"
  ).length;

  if (!admin) {
    return {
      isAdmin: false as const,
      totalOrders: orders.length,
      pendingOrders,
      totalAmount,
      recentOrders: orders.slice(0, 5),
    };
  }

  const [products, usersCount] = await Promise.all([
    getProducts(),
    db.collection("user").countDocuments(),
  ]);

  return {
    isAdmin: true as const,
    totalOrders: orders.length,
    pendingOrders,
    totalAmount,
    totalProducts: products.length,
    inStockProducts: products.filter((p) => p.inStock).length,
    usersCount,
    recentOrders: orders.slice(0, 5),
  };
}

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  emailVerified: boolean;
  createdAt: string;
}

interface BetterAuthUserDoc {
  _id?: ObjectId | string;
  id?: string;
  name?: string;
  email?: string;
  role?: string | null;
  emailVerified?: boolean;
  createdAt?: Date | string;
}

function buildUserIdFilter(userId: string) {
  const filters: Record<string, unknown>[] = [{ id: userId }, { _id: userId }];
  if (ObjectId.isValid(userId)) {
    filters.push({ _id: new ObjectId(userId) });
  }
  return { $or: filters };
}

export async function getAllUsers(): Promise<AdminUserRecord[]> {
  const db = await getDb();
  const docs = await db
    .collection<BetterAuthUserDoc>("user")
    .find({})
    .sort({ createdAt: -1 })
    .toArray();

  return docs.map((doc) => ({
    id: doc.id ?? (doc._id ? doc._id.toString() : ""),
    name: doc.name ?? "Unnamed User",
    email: doc.email ?? "",
    role: normalizeRole(doc.role),
    emailVerified: Boolean(doc.emailVerified),
    createdAt:
      doc.createdAt instanceof Date
        ? doc.createdAt.toISOString()
        : typeof doc.createdAt === "string"
        ? doc.createdAt
        : new Date().toISOString(),
  }));
}

export async function updateUserRole(
  targetUserId: string,
  role: UserRole
): Promise<boolean> {
  const db = await getDb();
  const res = await db
    .collection("user")
    .updateOne(buildUserIdFilter(targetUserId), {
      $set: { role, updatedAt: new Date() },
    });
  return res.matchedCount > 0;
}

export async function deleteUserAccount(targetUserId: string): Promise<boolean> {
  const db = await getDb();
  const userRes = await db
    .collection("user")
    .deleteOne(buildUserIdFilter(targetUserId));

  if (userRes.deletedCount === 0) return false;

  const relationFilter = ObjectId.isValid(targetUserId)
    ? { $or: [{ userId: targetUserId }, { userId: new ObjectId(targetUserId) }] }
    : { userId: targetUserId };

  await Promise.all([
    db.collection("session").deleteMany(relationFilter),
    db.collection("account").deleteMany(relationFilter),
  ]);

  return true;
}
