import axiosInstance from "./axiosInstance";

export const getAllUsers = async () => {
  const response = await axiosInstance.get("/Users");
  return response.data;
};

export const getUserById = async (userId) => {
  const response = await axiosInstance.get(`/Users/${userId}`);
  return response.data;
};

export const createUser = async (userData) => {
  const response = await axiosInstance.post("/Users", userData);
  return response.data;
};

export const updateUser = async (userId, userData) => {
  const response = await axiosInstance.put(
    `/Users/${userId}`,
    userData
  );
  return response.data;
};

export const deleteUser = async (userId) => {
  const response = await axiosInstance.delete(`/Users/${userId}`);
  return response.status;
};