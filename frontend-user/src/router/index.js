import Vue from "vue";
import VueRouter from "vue-router";
import { getToken } from "@/utils/auth.js";

import Study from "@/views/index/main/Study";
import Home from "@/views/index/main/Home";
import Reservation from "@/views/index/main/Reservation";
import Mine from "@/views/index/main/Mine";

import MyCoach from "@/views/index/main/my/MyCoach";
import Pay from "@/views/index/main/my/Pay";
import Payment from "@/views/index/main/my/Payment";
import CouseStudy from "@/views/index/main/my/CouseStudy";
import MoreCoach from "@/views/index/main/my/MoreCoach"

Vue.use(VueRouter);

const routes = [
    {
        path: "/login",
        name: "login",
        component: () => import("@/views/index/Login.vue"),
    },
    {
        path: "/",
        component: () => import("@/views/index/Index.vue"),
        meta: {
            title: "首页",
        },
        children: [
            { path: "", redirect: "home" },
            { path: "study", name: "study", component: Study },
            {
                path: "Mine",
                name: "Mine",
                component: Mine,
            },
            {
                path: "reservation",
                name: "reservation",
                component: Reservation,
            },
            {
                path: "home",
                name: "home",
                component: Home,
            },
        ],
    },
    {
        path: "/mycoach",
        component: () => import("@/views/index/Index.vue"),
        children: [{ path: "", name: "mycoach", component: MyCoach }],
    },
    {
        path: "/myreservation",
        name: "myreservation",
        component: () => import("@/views/index/main/my/MyReservation"),
    },
    {
        path: "/morecoach",
        name: "morecoach",
        component: MoreCoach,
    },
    {
        path: "/pay",
        component: () => import("@/views/index/Index.vue"),
        children: [{ path: "", name: "pay", component: Pay }],
    },
    {
        path: "/payment",
        component: () => import("@/views/index/Index.vue"),
        children: [{ path: "", name: "payment", component: Payment }],
    },
    {
        path: "/cousestudy",
        name: "cousestudy",
        component: CouseStudy,
    },
    {
        path: "/chapterdetail",
        name: "chapterdetail",
        component: () => import("@/views/index/main/my/ChapterDetail"),
    },
    {
        // path: "/person",
        // component: () => import("@/views/index/Index.vue"),
        // children: [
        //     {
        //         path: "",
        //         name: "person",
        //         component: () => import("@/views/index/main/my/Person"),
        //     },
        // ],
        path: "/person",
        name: "person",
        component: () => import("@/views/index/main/my/Person"),
    },
    {
        path: "/404",
        name: "404",
        component: () =>
            import(/* webpackChunkName: "about" */ "../views/error/404.vue"),
    },
];

const router = new VueRouter({
    routes,
});
// 路由守卫
const whiteList = ["/login"];
router.beforeEach((to, from, next) => {
    const hasToken = getToken(); // ← 改成这个，从 Cookies 读

    if (whiteList.includes(to.path)) {
        next();
    } else {
        if (!hasToken) {
            next("/login");
        } else {
            next();
        }
    }
});

export default router;
