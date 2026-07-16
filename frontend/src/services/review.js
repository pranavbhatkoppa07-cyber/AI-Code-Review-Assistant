import api from "./api";

export const getFullReview = (fileId) => {
  return api.get(`/review/full/${fileId}`);
};

export const downloadPDF = (reviewId) => {
  return api.get(`/review/pdf/${reviewId}`, {
    responseType: "blob",
  });
};