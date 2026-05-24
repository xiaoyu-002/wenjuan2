import axios from "axios";
import { message } from "antd";
import { getToken, removeToken } from "../utils/user-token";

// 1. 【新增逻辑】优先读取环境变量中的云端地址，如果没有则为空（本地走代理）
const baseURL = process.env.REACT_APP_API_URL || "";

const instance = axios.create({
  timeout: 10 * 1000,
  baseURL: baseURL, // 2. 【新增逻辑】把地址配置给 axios 实例
});

// request 拦截 每次请求都带上token
instance.interceptors.request.use(
  (config) => {
    config.headers["Authorization"] = `Bearer ${getToken()}`; // JWT固定格式
    return config;
  },
  (error) => Promise.reject(error)
);

// response 拦截 统一处理errno和msg
instance.interceptors.response.use((res) => {
  const resData = (res.data || {}) as ResType;
  const { errno, data, msg } = resData;

  if (errno !== 0) {
    // 处理 401 未授权情况
    if (errno === 401) {
      message.error("未登录或登录已过期，请重新登录");
      removeToken(); // 清除本地失效的 token
      window.location.href = "/login"; // 强制跳转回登录页
      return Promise.reject(new Error("未授权")); // 阻断代码继续往下执行
    }
    if (msg) {
      message.error(msg);
    }
    throw new Error(msg);
  }
  return data as any;
});

export default instance;

export type ResType = {
  errno: number;
  data?: any;
  msg?: string;
};

export type ResDataType = {
  [key: string]: any;
};
