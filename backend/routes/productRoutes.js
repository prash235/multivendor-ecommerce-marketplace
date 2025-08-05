import {
  getAllProducts,
  getSingleProduct,
} from "../controller/productController.js";
import express from "express";

const router = express.Router();

router.route("/products").get(getAllProducts);
router.route("/product").get(getSingleProduct);

export default router;
