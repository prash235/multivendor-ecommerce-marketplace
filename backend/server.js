import app from "./app.js";
import dotenv from "dotenv";
import { connectMongo } from "./config/db.js";
import fs from "fs";

dotenv.config({ path: "backend/config/config.env" });

connectMongo();

const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.status(200).json({
    message: "all products",
  });
});

const server = app.listen(8000, () => {
  console.log(`Server is running on PORT ${port}`);
});

process.on("unhandledRejection", (err) => {
  console.error(`❌ Unhandled Promise Rejection: ${err.message}`);
  console.error("💥 Shutting down server...");
  server.close(() => {
    process.exit(1);
  });
});

process.on("uncaughtException", (err) => {
  console.error(`❌ Uncaught Exception: ${err.message}`);
  console.error("💥 Shutting down server...");
  server.close(() => {
    process.exit(1);
  });
});

const envPath = "backend/config/config.env";
fs.watchFile(envPath, (curr, prev) => {
  console.warn(`⚠️  ${envPath} changed. Restarting server...`);
  server.close(() => {
    process.exit(0);
  });
});
