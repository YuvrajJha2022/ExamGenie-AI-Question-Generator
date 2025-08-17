import { API } from "./api";

export const listTopics = () => API.get("/topics");
export const createTopic = (payload) => API.post("/topics", payload);
