import axios from "axios";

// The backend is reached through this site's own address, so that the login cookie
// belongs to it (Safari blocks it otherwise). vercel.json forwards /api to the backend
// in production, and vite.config.js does the same during development.
const API = axios.create({ baseURL: "/api" });
export default API;

let signedOutListener = () => {};

/** Called when the backend says the person is no longer logged in. */
export function onSignedOut(listener) {
  signedOutListener = listener;
}

API.interceptors.response.use(undefined, (error) => {
  if (error.response?.status === 401) signedOutListener();
  return Promise.reject(error);
});

export function errorMessage(error) {
  return error.response?.data?.message || "Something went wrong. Please try again.";
}

export const scheduleReminder = (id) =>
  API.post(`/schedule/set/${id}`);

export const reminderStatus = (id) =>
  API.get(`/schedule/reminders/${id}`);
