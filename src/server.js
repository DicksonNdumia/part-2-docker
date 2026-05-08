import express, { json } from "express";
import chalk from "chalk";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.config.js";
import { myLogger } from "./middlewares/log/isLogged.js";
import { limiter } from "./middlewares/helper/rateLimiter.js";

dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(express.json());
app.use(cors());

pool
  .connect()
  .then(() => console.log(chalk.yellow("Db Connected")))
  .catch((err) => console.error(chalk.red("connection error", err)));

app.listen(port, () => {
  console.log(chalk.green(`App listening on Port ${port}`));
});
