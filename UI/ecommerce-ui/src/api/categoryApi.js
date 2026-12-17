import axiosInstance from "./axiosInstance";

export const getAllCategories = async () => {
  const response = await axiosInstance.get("/Category");
  return response.data;
};

export const getCategoryById = async (categoryId) => {
  const response = await axiosInstance.get(`/Category/${categoryId}`);
  return response.data;
};

export const createCategory = async (categoryData) => {
  const response = await axiosInstance.post("/Category", categoryData);
  return response.data;
};

export const updateCategory = async (categoryId, categoryData) => {
  const response = await axiosInstance.put(
    `/Category/${categoryId}`,
    categoryData
  );
  return response.data;
};

export const deleteCategory = async (categoryId) => {
  const response = await axiosInstance.delete(`/Category/${categoryId}`);
  return response.status;
};