import axios from "axios";
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true,
});
export const analytics = () => api.get("/user/analytics");
export const savePin = (fields) => api.post("/student/pin", fields);
export const stream = () =>
  new EventSource(api.defaults.baseURL + "/user/notifications", {
    withCredentials: true,
  });
let csrfToken;
api.interceptors.request.use((config) => {
  if (csrfToken && config.method !== "get")
    config.headers["X-CSRF-Token"] = csrfToken;
  return config;
});
api.interceptors.response.use(
  (response) => {
    if (response.data.csrfToken) csrfToken = response.data.csrfToken;
    return response.data;
  },
  (error) => {
    if (error.response?.status === 401) {
      csrfToken = null;
      window.dispatchEvent(new Event("session-ended"));
    }
    throw error;
  },
);
export const session = () => api.get("/user/getuser");
export const signIn = (mode, body) => api.post("/auth/" + mode, body);
export const signOut = () => api.post("/auth/logout");
export const wallet = () => api.get("/wallet/getwallet");
export const devices = () => api.get("/device/getdevices");
export const register = (body) => api.post("/device/register", body);
export const merchants = (admin) =>
  api.get("/merchant/" + (admin ? "getmerchants" : "active"));
export const addMerchant = (body) => api.post("/merchant/addmerchant", body);
export const editMerchant = (id, body) =>
  api.patch("/merchant/" + encodeURIComponent(id), body);
export const pay = (body) => api.post("/transaction/pay", body);
export const transactions = (admin, params) =>
  api.get(admin ? "/admin/transactions" : "/transaction/history", { params });
export const dashboard = () => api.get("/admin/dashboard");
export const alerts = (params) => api.get("/fraud-alert/getalerts", { params });
export const alertDetail = (id) =>
  api.get("/fraud-alert/" + encodeURIComponent(id));
export const review = (id, review_outcome) =>
  api.patch("/fraud-alert/" + encodeURIComponent(id) + "/review", {
    review_outcome,
  });
