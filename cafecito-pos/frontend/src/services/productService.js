import { http } from "./http";

// GET PRODUCTS
export const getProducts = async ({
  q = "",
  page = 1,
  limit = 10,
} = {}) => {
  try {
    const response = await http.get("/products", {
      params: { q,  page,  limit },
    });

    const {
      data,
      total,
      page: currentPage,
      limit: currentLimit,
    } = response.data;

    return {
      data: data || [], 
      total: total || 0,
      page: currentPage || 1,
      limit: currentLimit || limit,
    };
  } catch (error) {
    console.error(
      "Error fetching products:",
      error.response?.data || error.message
    );

    throw error;
  }
};


// GET PRODUCT BY ID
export const getProductById = async (id) => {
  try {
    const response = await http.get(`/products/${id}`);

    return response.data;
  } catch (error) {
    console.error(
      "Error fetching product:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// CREATE PRODUCT
export const createProduct = async (productData) => {
  try {
    const response = await http.post("/products", productData);

    return response.data;
  } catch (error) {
    console.error(
      "Error creating product:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// UPDATE PRODUCT
export const updateProduct = async (id, productData) => {
  try {
    const response = await http.put(`/products/${id}`, productData);

    return response.data;
  } catch (error) {
    console.error(
      "Error updating product:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// DELETE PRODUCT
export const deleteProduct = async (id) => {
  try {
    const response = await http.delete(`/products/${id}`);

    return response.data;
  } catch (error) {
    console.error(
      "Error deleting product:",
      error.response?.data || error.message
    );

    throw error;
  }
};