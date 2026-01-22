import axios from "axios";
import Cookies from "js-cookie";
// import { Message } from 'element-ui'
import { ElMessage } from "element-plus";
// import store from "@/store";
// import { getToken } from "@/utils/auth";
import { getToken } from "@/utils/auth";

const service = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  // baseURL: process.env.VUE_APP_BASE_API,
  timeout: 30000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json;charset=UTF-8"
  }
});

// request interceptor
service.interceptors.request.use(
  config => {
    // do something before request is sent

    const token = getToken();
    if (token) {
      // let each request carry token
      // ['X-Token'] is a custom headers key
      // please modify it according to the actual situation
      // config.headers['X-Token'] = getToken()
      config.headers.Authorization = getToken();
    }
    return config;
  },
  error => {
    // do something with request error
    console.log(error); // for debug
    return Promise.reject(error);
  }
);

// response interceptor
service.interceptors.response.use(
  response => {
    const res = response.data;
    if (res.success) {
      return Promise.resolve(res);
    } else {
      ElMessage({
        ElMessage: res.errorMsg,
        type: "error",
        duration: 5 * 1000
      });
      return Promise.reject(res);
    }
  },
  error => {
    console.log("err" + error); // for debug
    if (error && error.response) {
      debugger;
      // 根据状态码做不同处理，例如401未授权、403禁止访问、404未找到等
      switch (error.response.status) {
        case 401:
          // 未授权的处理逻辑
          console.error("登录失效，请重新登录");
          Cookies.remove("token");
          window.location.href = "/";
          localStorage.clear();
          break;
        case 403:
          // 禁止访问的处理逻辑
          console.error("没有权限");
          break;
        case 404:
          // 未找到的处理逻辑
          console.error("资源未找到");
          break;
        case 500:
          // 未找到的处理逻辑
          console.error("服务器错误");
          break;
        default:
          // 其他错误的处理逻辑
          console.error(error.response.data);
          break;
      }
    }
    ElMessage({
      ElMessage: error.response.data.errorMsg || "系统繁忙，请联系管理员",
      type: "error",
      duration: 5 * 1000
    });
    return Promise.reject(error);
  }
);

export default service;
