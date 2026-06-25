import { app } from "./app.js";
import { env } from "./config/env.js";
import { testDatabase } from "./config/db.js";

try {
  await testDatabase();
  app.listen(env.port, env.host, () => {
    console.log(`Enviroon backend listening on ${env.host}:${env.port}`);
    console.log(`Public backend URL: ${env.appUrl}`);
  });
} catch (error) {
  console.error("Unable to start: MySQL connection failed.", error.message);
  process.exitCode = 1;
}
