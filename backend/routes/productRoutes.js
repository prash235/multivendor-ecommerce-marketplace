import {
  createProducts,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
} from "../controller/productController.js";
import express from "express";

const router = express.Router();

router.route("/products").get(getAllProducts).post(createProducts);

router
  .route("/products/:id")
  .get(getSingleProduct)
  .put(updateProduct)
  .delete(deleteProduct);

router.route("/product/:id").get(getSingleProduct);

export default router;
