import { createServer } from "http";
import { app } from "./app";

/**
 * @param {}
 * @returns {}
 */
export const bootstrapRest = () => {
  const port = (process.env.PORT as unknown as number) || 3000;

  const server = createServer(app);

  server.listen(port, () => {
    console.info(`Listening on ${port}...`);
  });

  process.on("SIGINT", () => {
    server.close(() => {
      console.warn(`Server is closing`);
    });
  });
};
