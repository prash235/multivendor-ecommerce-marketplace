import Product from "../model/productModel.js";
import mongoose from "mongoose";
import HandleError from "../utils/handleError.js";
import { applySearchFilter } from "../utils/searchFeatures.js";

export const createProducts = async (req, res, next) => {
  try {
    console.log("req", req.body);
    const product = await Product.create(req.body);
    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((el) => el.message);
      next(
        HandleError.badRequest(`Validation error: ${messages.join(". ")}`, {
          validationErrors: messages,
        })
      );
    } else if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      next(HandleError.conflict(`${field} already exists`));
    } else {
      next(HandleError.internal(error.message));
    }
  }
};

export const getAllProducts = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const resultPerPage = Number(req.query.limit) || 2;

    let query = Product.find();

    query = applySearchFilter(query, req.query);

    const productCount = await Product.countDocuments(query.getQuery());

    if (productCount <= resultPerPage) {
      const products = await query;
      return res.status(200).json({
        success: true,
        results: products.length,
        productCount,
        totalPages: 1,
        resultPerPage,
        currentPage: 1,
        showPagination: false,
        products,
      });
    }

    const totalPages = Math.ceil(productCount / resultPerPage);
    if (page > totalPages) {
      return res.status(404).json({
        success: false,
        message: `Page ${page} does not exist. Total pages: ${totalPages}`,
      });
    }

    const skip = (page - 1) * resultPerPage;
    query = query.skip(skip).limit(resultPerPage);

    const products = await query;

    res.status(200).json({
      success: true,
      results: products.length,
      productCount,
      totalPages,
      resultPerPage,
      currentPage: page,
      showPagination: true,
      products,
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
    });
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw HandleError.badRequest("Invalid product ID format");
    }

    if (!updateData || Object.keys(updateData).length === 0) {
      throw HandleError.badRequest("No data provided for update");
    }

    const updatedProduct = await Product.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedProduct) {
      throw HandleError.notFound("Product not found");
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((el) => el.message);
      next(HandleError.badRequest(`Validation error: ${messages.join(". ")}`));
    } else {
      next(error);
    }
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw HandleError.badRequest("Invalid product ID format");
    }

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      throw HandleError.notFound("Product not found");
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      product: deletedProduct,
    });
  } catch (error) {
    next(HandleError.internal("Failed to delete product"));
  }
};

export const getSingleProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw HandleError.badRequest("Invalid product ID format");
    }

    const product = await Product.findById(id);

    if (!product) {
      throw HandleError.notFound("Product not found");
    }

    res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    next(HandleError.internal("Failed to get product"));
  }
};
