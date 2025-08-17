import { API } from "./api";

export const listQuestions = (params) => API.get("/questions", { params });
export const saveQuestions = (questions) => API.post("/questions", { questions });
export const updateQuestion = (id, payload) => API.put(`/questions/${id}`, payload);
export const deleteQuestion = (id) => API.delete(`/questions/${id}`);
