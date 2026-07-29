import mongoose from 'mongoose';

/**
 * Serverless-safe MongoDB connection with global caching.
 * Without caching, every serverless invocation would open a new
 * connection to MongoDB, quickly exhausting the Atlas connection pool.
 */
let cached = global._mongooseCache;

if (!cached) {
  cached = global._mongooseCache = { conn: null, promise: null };
}

export async function connectDB() {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI environment variable is not set.');
  }

  // Return existing connection if available
  if (cached.conn) {
    return cached.conn;
  }

  // Create a new connection promise if one doesn't exist
  if (!cached.promise) {
    const opts = {
      bufferCommands: false,    // Fail fast if not connected
      maxPoolSize: 10,          // Max concurrent connections
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };
    cached.promise = mongoose.connect(process.env.MONGO_URI, opts);
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;     // Reset so it retries on next request
    throw err;
  }

  return cached.conn;
}
