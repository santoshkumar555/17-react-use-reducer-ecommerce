import axios from "axios";

const newAxios = axios.create({
    baseURL: "https://69565820b9b81bad7af2c2a5.mockapi.io/",
});

newAxios.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem("authToken");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        console.log("Request Error:", error);
        return Promise.reject(error);
    }
);

export default newAxios;
