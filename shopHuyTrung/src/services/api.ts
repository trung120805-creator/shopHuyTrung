import axios from "axios";

export const TOKEN_KEY = "shopmini-token";

// Một instance axios dùng chung: địa chỉ API đọc từ file .env
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

// Tự gắn token vào MỌI request nếu đã đăng nhập
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Lấy câu thông báo lỗi dễ hiểu từ lỗi axios
export function getErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as
      | { message?: string; errors?: { message: string }[] }
      | undefined;
    if (data?.errors?.length) {
      return data.errors.map((e) => e.message).join("; ");
    }
    if (data?.message) return data.message;
    if (err.code === "ERR_NETWORK") {
      return "Không kết nối được máy chủ. Back-end đã chạy chưa?";
    }
    return err.message;
  }
  return "Đã có lỗi xảy ra";
}
