import { removeToken } from "@/utils/auth.js";
const user = {
    state: {
        id: "",
        name: "",
        avatar: "",
    },
    mutations: {
        SET_ID: (state, id) => {
            state.id = id;
        },
        SET_NAME: (state, name) => {
            state.name = name;
        },
        SET_AVATAR: (state, avatar) => {
            state.avatar = avatar;
        },
        // 清空用户信息
        CLEAR_USER: (state) => {
            state.id = "";
            state.name = "";
            state.avatar = "";
        },
    },
    actions: {
        // 设置用户ID
        SetId({ commit }, id) {
            commit("SET_ID", id);
        },
        // 退出系统
        LogOut({ commit, state }) {
            return new Promise((resolve, reject) => {
                removeToken();
                commit("CLEAR_USER");
                resolve();
            });
        },
    },
};

export default user;
