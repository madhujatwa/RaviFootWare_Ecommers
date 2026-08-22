import axios from "axios";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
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