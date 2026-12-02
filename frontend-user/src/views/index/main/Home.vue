<template>
    <div class="home-view">
        <div class="header">
            <div class="user-info">
                <div class="avatar">👤</div>
                <div class="welcome">
                    <h2>张学员</h2>
                    <p style="font-size: 14px; margin-top: 4px; color: #e0e0e0">
                        当前学习科目：科目二
                    </p>
                </div>
            </div>
        </div>
        <!-- 内容 -->
        <div class="content">
            <div class="section-title">快捷功能</div>
            <div class="grid">
                <router-link class="card" tag="span" to="reservation">
                    <div class="card-icon icon-1">📅</div>
                    <div class="card-title">预约练车</div>
                    <div class="card-desc">选择教练和时段</div>
                </router-link>
                <router-link class="card" tag="span" to="/myreservation">
                    <div class="card-icon icon-2">📝</div>
                    <div class="card-title">我的预约</div>
                    <div class="card-desc">查看预约</div>
                </router-link>
                <router-link class="card" tag="span" to="study">
                    <div class="card-icon icon-3">📚</div>
                    <div class="card-title">学习资料</div>
                    <div class="card-desc">理论课程资料</div>
                </router-link>
                <router-link class="card" tag="span" to="/mycoach">
                    <div class="card-icon icon-4">👨‍🏫</div>
                    <div class="card-title">我的教练</div>
                    <div class="card-desc">查看教练信息</div>
                </router-link>
            </div>
            <!-- 最新信息 -->
            <div class="section-title">最新通知</div>
            <div class="notifications-container">
                <!-- 信息内容 -->
                <div
                    class="notification-card"
                    v-for="(item, index) in arr"
                    :key="index"
                >
                    <div class="card-box">
                        <div class="notification-icon">
                            <span style="font-size: 18px">{{ item.icon }}</span>
                        </div>
                        <div style="flex: 1">
                            <span
                                style="
                                    font-size: 15px;
                                    font-weight: 600;
                                    color: #333;
                                "
                                >{{ item.type }}</span
                            >
                            <span
                                style="
                                    margin-left: auto;
                                    font-size: 12px;
                                    color: #999;
                                    display: block;
                                "
                                >{{ item.time }}</span
                            >
                        </div>
                    </div>
                    <p class="notification-content">
                        {{ item.content }}
                    </p>
                </div>
                <!-- 按钮 -->
                <div class="view-more-button">
                    <button @click="view">
                        {{ showAll ? "收起通知" : "查看更多信息" }}
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { getHomeStudent, getMyCoach } from "@/utils/project/home.js";
import { removeToken } from "@/utils/auth.js";
export default {
    data() {
        return {
            news: [
                {
                    icon: "📣",
                    type: "系统通知",
                    time: "2小时前",
                    content:
                        " 您的科目二练车时间已预约成功，练车时间：2024年1月15日上午9:00，请提前30分钟到达考场。",
                },
                {
                    icon: "📣",
                    type: "系统通知",
                    time: "2小时前",
                    content:
                        " 您的科目二练车时间已预约成功，练车时间：2024年1月15日上午9:00，请提前30分钟到达考场。",
                },
                {
                    icon: "📣",
                    type: "系统通知",
                    time: "2小时前",
                    content:
                        " 您的科目二练车时间已预约成功，练车时间：2024年1月15日上午9:00，请提前30分钟到达考场。",
                },
                {
                    icon: "📣",
                    type: "系统通知",
                    time: "2小时前",
                    content:
                        " 您的科目二练车时间已预约成功，练车时间：2024年1月15日上午9:00，请提前30分钟到达考场。",
                },
            ],
            showAll: false,
        };
    },
    computed: {
        arr() {
            return this.showAll ? this.news : this.news.slice(0, 3);
        },
    },
    created() {
        getHomeStudent()
            .then((res) => {
                // 存入 Vuex
                // const userId = res.data.id;
                // this.$store.dispatch("user/SetId", userId);
                console.log(res);
            })
            .catch((err) => {
                console.log(err);
            });
        getMyCoach(1)
            .then((res) => {
                console.log(res);
            })
            .catch((err) => {
                console.log(err);
            });
    },
    methods: {
        view() {
            this.showAll = !this.showAll;
            removeToken("tokenKey");
        },
    },
};
</script>

<style lang="scss">
@import "@/assets/css/home.scss";
</style>
