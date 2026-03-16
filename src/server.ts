import { app } from "./app";
import { env } from "./config/env";
import { connectMongo } from "./database/mongo";

const bootstrap = async (): Promise<void> => {
  await connectMongo();

  app.listen(env.PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server running on http://localhost:${env.PORT}`);
  });
};

bootstrap().catch((error) => {
  // eslint-disable-next-line no-console
  console.error("Failed to start server:", error);
  process.exit(1);
});
