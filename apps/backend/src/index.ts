import { createApp } from "./app";
import { env } from "./config/env";
import { connectDb, initDb } from "./db";

const start = async () => {
  await connectDb();

  const app = createApp();
  await initDb();

  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
  });
};

start();
