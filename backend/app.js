import express from "express";
import product from "./routes/productRoutes.js";
import error from "./middleware/errorHandlerMiddleware.js";
const app = express();

app.use(express.json());

app.use("/api/v1/", product);
app.use(error);

export default app;
