import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import Tools from "./utils/tools";

// 数字脱敏
Vue.filter("maskSensitive", function (value) {
    if (!value || typeof value !== "string") return value;
    const len = value.length;
    if (len === 18) {
        return value.replace(/(\d{6})\d{8}(\d{4})/, "$1********$2");
    } else if (len === 11) {
        return value.replace(/(\d{3})\d{4}(\d{4})/, "$1****$2");
    } else {
        const maskLen = Math.max(0, len - 3);
        return "*".repeat(maskLen) + value.slice(-3);   
    }
});

/* 引入ElementUI */
import ElementUI from "element-ui";
import "element-ui/lib/theme-chalk/index.css";
Vue.use(ElementUI);

Vue.config.productionTip = false;
Vue.prototype.$Tools = new Tools();

new Vue({
    router,
    store,
    render: (h) => h(App),
}).$mount("#app");
