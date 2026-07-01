import { http } from "./http";

// GET CUSTOMERS
export const getCustomers = async ({
  q = "",
  page = 1,
  limit = 20,
} = {}) => {
  try {
    const response = await http.get("/customers", {
      params: {  q,  page,  limit,},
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
      "Error fetching customers:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// GET CUSTOMER BY ID
export const getCustomerById = async (customerId) => {
  try {
    const response = await http.get(`/customers/${customerId}`);

    return response.data;
  } catch (error) {
    console.error(
      "Error fetching customer:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// CREATE CUSTOMER
export const createCustomer = async ({
  name,
  phoneOrEmail,
}) => {
  try {
    const response = await http.post(
  "/customers",
  {
    name,
    phoneOrEmail,
  }
);

    return response.data;
  } catch (error) {
    console.error(
      "Error creating customer:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// UPDATE CUSTOMER
export const updateCustomer = async (
  customerId,
  customerData
) => {
  try {
    const response = await http.put(
      `/customers/${customerId}`,
      customerData
    );
    return response.data;
  } catch (error) {
    console.error(
      "Error updating customer:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// DELETE CUSTOMER
export const deleteCustomer = async (
  customerId
) => {
  try {
    const response = await http.delete(
      `/customers/${customerId}`
    );

    return response.data;
  } catch (error) {
    console.error(
      "Error deleting customer:",
      error.response?.data || error.message
    );

    throw error;
  }
};