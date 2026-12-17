import axiosInstance from "./axiosInstance";

export const getAllProducts = async () => {
  const response = await axiosInstance.get("/Product");
  return response.data;
};

export const getProductById = async (productId) => {
  const response = await axiosInstance.get(`/Product/${productId}`);
  return response.data;
};

export const createProduct = async (productData) => {
  const response = await axiosInstance.post("/Product", productData);
  return response.data;
};

export const updateProduct = async (productId, productData) => {
  const response = await axiosInstance.put(
    `/Product/${productId}`,
    productData
  );
  return response.data;
};

export const deleteProduct = async (productId) => {
  const response = await axiosInstance.delete(`/Product/${productId}`);
  return response.status;
};