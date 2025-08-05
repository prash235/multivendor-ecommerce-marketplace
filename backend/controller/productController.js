import Product from "../model/productModel.js";

export const createProducts = async (req, res) => {
  try {
    console.log("req", req.body);
    const product = await Product.create(req.body);
    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to create product",
      error: error.message,
    });
  }
};
export const getAllProducts = (req, res) => {
  res.status(200).json({
    message: "all products",
  });
};
export const getSingleProduct = (req, res) => {
  res.status(200).json({
    message: "single product",
  });
};
