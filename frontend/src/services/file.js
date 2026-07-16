import api from "./api";

export const uploadFile = (projectId, formData) => {
  return api.post(`/files/upload/${projectId}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const getProjectFiles = (projectId) => {
  return api.get(`/files/project/${projectId}`);
};