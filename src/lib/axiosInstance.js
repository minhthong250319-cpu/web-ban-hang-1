import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    timeout: 5000,
    headers: {
        "Content-Type": "application/json"
    }
});
console.log("Axios baseURL =", process.env.NEXT_PUBLIC_API_URL);
// Gắn Token vào Header cho mỗi Request
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Xử lý dữ liệu trả về và bắt lỗi [cite: 430-440]
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        const errorData = {
            message: error.response?.data?.message || "Server error",
            status: error.response?.status || 500,
            data: error.response?.data || null
        };
        return Promise.reject(errorData);
    }
);

export default axiosInstance;