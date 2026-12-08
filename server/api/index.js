import { createApp } from '../src/app.js';
import { connectDatabase } from '../src/config/db.js';

const app = createApp();

export default async function handler(req, res) {
  try {
    await connectDatabase();
    return app(req, res);
  } catch (err) {
    console.error('Serverless initialization error:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Server failed to connect to database.'
    });
  }
}
