import cors from "cors";
import express from "express";

import { bootstrapDatabase } from "./bootstrap";
import { config } from "./config";
import { router } from "./routes";

const app = express();

app.use(cors());
app.use(express.json());
app.use(router);

async function start() {
  await bootstrapDatabase();

  app.listen(config.port, () => {
    console.log(`${config.appName} running on port ${config.port}`);
  });
}

void start();
