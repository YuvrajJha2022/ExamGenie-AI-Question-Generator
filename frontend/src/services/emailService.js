import { API } from "./api";

export const sendEmail = (payload) => API.post("/email/send", payload);
