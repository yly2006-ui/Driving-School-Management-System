import axios from "axios";
import { getToken } from "./auth";
import store from "@/store"; 
import { Notification, MessageBox, Message, Loading } from "element-ui";

// 是否显示重新登录
export let isRelogin = { show: false };

// 实例
const ins = axios.create({
    baseURL: process.env.VUE_APP_BASE_API,
});

// 请求拦截
ins.interceptors.request.use(
    (config) => {
        const { isToken = true } = config;
        if (isToken && getToken()) {
            config.headers["Authorization"] = "Bearer " + getToken();
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    },
); // 顶部先定义
const errorCode = {
    400: "请求参数错误",
    401: "未授权，请重新登录",
    403: "无权限访问",
    404: "请求地址不存在",
    500: "服务器内部错误",
    502: "网关错误",
    default: "系统未知错误，请反馈管理员",
};

// 响应拦截
ins.interceptors.response.use(
    (xhr) => {
        // 未设置状态码则默认成功状态
        const code = xhr.data.code || 200;
        // 获取错误信息
        const msg = errorCode[code] || xhr.data.msg || errorCode["default"];
        // 二进制数据则直接返回
        if (
            xhr.request.responseType === "blob" ||
            xhr.request.responseType === "arraybuffer"
        ) {
            return xhr.data;
        }
        if (code === 401) {
            if (!isRelogin.show) {
                isRelogin.show = true;
                MessageBox.confirm(
                    "登录状态已过期，您可以继续留在该页面，或者重新登录",
                    "系统提示",
                    {
                        confirmButtonText: "重新登录",
                        cancelButtonText: "取消",
                        type: "warning",
                    },
                )
                    .then(() => {
                        isRelogin.show = false;
                        store.dispatch("LogOut").then(() => {
                            location.href = "/login";
                        });
                    })
                    .catch(() => {
                        isRelogin.show = false;
                    });
            }
            return Promise.reject("无效的会话，或者会话已过期，请重新登录。");
        } else if (code === 500) {
            console.error('500错误详情:', xhr.data);
            Message({ message: msg, type: "error" });
            return Promise.reject(new Error(msg));
        } else if (code === 601) {
            Message({ message: msg, type: "warning" });
            return Promise.reject("error");
        } else if (code !== 200) {
            Notification.error({ title: msg });
            return Promise.reject("error");
        } else {
            return xhr.data;
        }
    },
    (error) => {
        console.log("err" + error);
        let { message } = error;
        if (message == "Network Error") {
            message = "后端接口连接异常";
        } else if (message.includes("timeout")) {
            message = "系统接口请求超时";
        } else if (message.includes("Request failed with status code")) {
            message = "系统接口" + message.substr(message.length - 3) + "异常";
        }
        Message({ message: message, type: "error", duration: 5 * 1000 });
        return Promise.reject(error);
    },
);

export default ins;
