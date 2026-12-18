import axios from "axios";
import { getToken, logout } from "../auth";

const baseUrl = process.env.REACT_APP_API_URL || "http://localhost:4000/";

// Instance axios commune : ajoute le jeton JWT et renvoie vers /login s'il est expiré
export const http = axios.create({ baseURL: baseUrl });

http.interceptors.request.use(config => {
  const token = getToken();
  if (token) config.headers.Authorization = "Bearer " + token;
  return config;
});

http.interceptors.response.use(
  res => res,
  err => {
    if (err.response && err.response.status === 401 && getToken()) {
      logout();
      window.location.assign("/login");
    }
    return Promise.reject(err);
  }
);

export default {
  Template(url = "Template/") {
    return {
      fetchAll: () => http.get(url),
      fetchById: id => http.get(url + id),
      create: newRecord => http.post(url, newRecord),
      update: (id, updatedRecord) => http.put(url + id, updatedRecord),
      delete: id => http.delete(url + id)
    };
  },
  login: (username, password) => http.post("auth/login", { username, password }),
  contracts: () => http.get("Contract"),
  users: () => http.get("auth/users")
};
