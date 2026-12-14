import axios from "axios";

const api = axios.create({
  baseURL: "/api",
});

api.interceptors.request.use((config) => {
  let token = localStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization =
      "Bearer " + token;
  }

  return config;
});

api.interceptors.response.use(
  (response) => {
    return response;
  },

  async (error) => {
    const oldRequest = error.config;

    if (
      error.response &&
      error.response.status === 401 &&
      !oldRequest._retry &&
      !oldRequest.url.includes("/auth/login") &&
      !oldRequest.url.includes("/auth/refresh")
    ) {
      oldRequest._retry = true;

      const refreshToken =
        localStorage.getItem("refreshToken");

      if (refreshToken) {
        try {
          const newToken = await axios.post(
            "/api/auth/refresh",
            {
              refreshToken,
            }
          );

          localStorage.setItem(
            "accessToken",
            newToken.data.accessToken
          );

          localStorage.setItem(
            "refreshToken",
            newToken.data.refreshToken
          );

          oldRequest.headers.Authorization =
            "Bearer " +
            newToken.data.accessToken;

          return api(oldRequest);
        } catch (err) {
          localStorage.clear();
          window.location.reload();
        }
      }
    }

    return Promise.reject(error);
  }
);
export default api;