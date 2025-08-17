import { API } from "./api";

// payload: { topics: [...], num_mcq: 5, num_subj: 2, difficulty: 'medium' }
export const generate = (payload) => API.post("/ai/generate", payload);
