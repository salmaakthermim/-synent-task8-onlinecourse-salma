import mongoose from 'mongoose';
import { env } from './env.js';

const cached = globalThis.__skillforgeMongoose || { conn: null, promise: null };
globalThis.__skillforgeMongoose = cached;

/**
 * Connect to MongoDB using Mongoose and cache the connection across serverless invocations.
 */
export const connectDatabase = async () => {
  if (!env.mongodbUri) {
    throw new Error('MONGODB_URI is missing in environment configuration.');
  }

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    mongoose.set('strictQuery', true);
    cached.promise = mongoose
      .connect(env.mongodbUri, {
        serverSelectionTimeoutMS: 15000
      })
      .then((conn) => {
        console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
        return conn;
      })
      .catch((err) => {
        cached.promise = null;
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
};

export const getDatabaseStatus = () => {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  };
  return states[mongoose.connection.readyState] || 'unknown';
};
