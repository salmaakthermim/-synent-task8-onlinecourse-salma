import { connectDatabase } from './config/db.js';
import { env } from './config/env.js';
import { createApp } from './app.js';

const startServer = async () => {
  try {
    await connectDatabase();
    const app = createApp();

    app.listen(env.port, () => {
      console.log(`SkillForge API listening on http://localhost:${env.port} (${env.nodeEnv})`);
      console.log(
        `Razorpay mode: ${
          env.razorpay.isLiveConfigured
            ? 'Live Test API (rzp_test_*)'
            : 'Local Test Sandbox (set RAZORPAY_KEY_ID & RAZORPAY_KEY_SECRET for live test API)'
        }`
      );
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
};

startServer();
