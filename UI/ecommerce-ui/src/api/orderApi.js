import axiosInstance from "./axiosInstance";

export const getAllOrders = async () => {
  const response = await axiosInstance.get("/Orders");
  return response.data;
};

export const getOrderById = async (orderId) => {
  const response = await axiosInstance.get(`/Orders/${orderId}`);
  return response.data;
};

export const getOrderItems = async (orderId) => {
  const response = await axiosInstance.get(`/Orders/${orderId}/items`);
  return response.data;
};

export const createOrder = async (orderData) => {
  const response = await axiosInstance.post("/Orders", orderData);
  return response.data;
};

export const updateOrder = async (orderId, orderData) => {
  const response = await axiosInstance.put(
    `/Orders/${orderId}`,
    orderData
  );
  return response.data;
};

export const deleteOrder = async (orderId) => {
  const response = await axiosInstance.delete(`/Orders/${orderId}`);
  return response.status;
};