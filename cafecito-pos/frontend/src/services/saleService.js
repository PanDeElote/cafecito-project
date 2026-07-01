import { http } from "./http";

//Obtener ventas
export const getSales = async ({ q = "", page = 1, limit = 20} = {}) => {
  try {
    const response = await http.get("/sales", {
      params: { q, page, limit },
    });

    const {
      data,
      total,
      page: currentPage,
      limit: currentLimit,
    } = response.data;

    return {
      data,
      total,
      page: currentPage,
      limit: currentLimit,
    };
  } catch (error) {
    console.error(
      "Error fetching sales:",
      error.response?.data || error.message
    );

    throw error;
  }
};

//Obtener venta por id
export const getSaleById = async (saleId) => {
  try {
    if (!saleId) {
      throw new Error("saleId is required");
    }

    const response = await http.get(`/sales/${saleId}`);

    return response.data;
  } catch (error) {
    console.error(
      "Error fetching sale:",
      error.response?.data || error.message
    );

    throw error;
  }
};

//Crear venta
export const createSale = async ({
customerId = null,
paymentMethod = "cash",
items,
}) => {
  try {
    const payload = { paymentMethod, items,};

    if (customerId) {
      payload.customerId = customerId;
    }

    const response = await http.post( "/sales", payload);

    return response.data;
  } catch (error) {
    console.error(
      "Error creating sale:",
      error.response?.data || error.message
    );

    throw error;
  }
};