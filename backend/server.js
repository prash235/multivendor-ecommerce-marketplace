import app from "./app.js";
import dotenv from "dotenv";
import { connectMongo } from "./config/db.js";

dotenv.config({ path: "backend/config/config.env" });
connectMongo();

const port = process.env.PORT || 3000;
app.get("/", (req, res) => {
  res.status(200).json({
    message: "all products",
  });
});
app.listen(8000, () => {
  console.log(`server is running on PORT ${port}`);
});
