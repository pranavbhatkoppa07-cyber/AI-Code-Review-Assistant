import api from "./api";

export const getDashboardStats = () => {
  return api.get("/dashboard/stats");
};

export const getRecentReviews = () => {
  return api.get("/dashboard/recent");
};