// server.js – starts the API:  npm run dev   (or  npm start)
import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { ensureDefaults } from "./config/bootstrap.js";
import app from "./app.js";

async function start() {
  try {
    await connectDB(env.mongoUri);
    await ensureDefaults();
    const server = app.listen(env.port, () => console.log(`✔ API running on http://localhost:${env.port}/api  (${env.nodeEnv})`));

    const shutdown = (signal) => {
      console.log(`\n${signal} received – shutting down`);
      server.close(() => process.exit(0));
    };
    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (err) {
    console.error("✘ Could not start the server:", err.message);
    process.exit(1);
  }
}

start();
