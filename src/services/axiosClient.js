import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:8080/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT automatically
axiosClient.interceptors.request.use(
  (config) => {
    try {
      const storedAuth = localStorage.getItem(
        "footware_auth"
      );

      if (storedAuth) {
        const auth = JSON.parse(storedAuth);

        if (auth?.accessToken) {
          config.headers.Authorization =
            `${auth.tokenType || "Bearer"} ${auth.accessToken}`;
        }
      }
    } catch (error) {
      console.error(
        "Unable to attach authentication token",
        error
      );
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosClient;