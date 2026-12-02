<template>
    <div class="mycoach-view">
        <div class="header-other">
            <router-link to="/mine" tag="div" class="back-btn">←</router-link>
            <div class="header-title">我的教练</div>
        </div>
        <!-- 教练 -->
        <div class="coach-card">
            <div class="coach-header">
                <div class="coach-avatar">{{ coachInfoList.avatar }}</div>
                <div class="coach-info">
                    <div class="coach-name">
                        {{ coachInfoList.instructorName }}
                    </div>
                    <div class="coach-rating">
                        <i
                            :class="`el-icon-star-on ${
                                coachInfoList.score > 0 ? 'star' : ''
                            }`"
                        >
                        </i>
                        <i
                            :class="`el-icon-star-on ${
                                coachInfoList.score > 1 ? 'star' : ''
                            }`"
                        >
                        </i>
                        <i
                            :class="`el-icon-star-on ${
                                coachInfoList.score > 2 ? 'star' : ''
                            }`"
                        >
                        </i>
                        <i
                            :class="`el-icon-star-on ${
                                coachInfoList.score > 3 ? 'star' : ''
                            }`"
                        >
                        </i>
                        <i
                            :class="`el-icon-star-on ${
                                coachInfoList.score > 4 ? 'star' : ''
                            }`"
                        >
                        </i>
                        <div class="rating-score">
                            {{ coachInfoList.score }}分
                        </div>
                    </div>
                    <div class="coach-status">
                        {{ getCoachLable(coachInfoList.status) }}
                    </div>
                </div>
            </div>
            <div class="coach-details">
                <div class="detail-item">
                    <span class="detail-icon">📱</span>
                    <span>{{ coachInfoList.phone }}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-icon">📅</span>
                    <span> 教龄：{{ coachInfoList.teachingYears }}年 </span>
                </div>
                <div class="detail-item">
                    <span class="detail-icon">🎯</span>
                    <span> 主教科目：{{ coachInfoList.goodSubject }} </span>
                </div>
            </div>
        </div>
        <!-- 卡片 -->
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-value">{{ coachInfoList.studentNum }}</div>
                <div class="stat-label">当前学员数</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">{{ coachInfoList.score }}</div>
                <div class="stat-label">评分</div>
            </div>
        </div>
        <!-- 预约时间 -->
        <div class="schedule-section">
            <div class="schedule-header">可预约时间段</div>
            <table class="schedule-table">
                <thead>
                    <tr>
                        <th style="width: 60px">时间</th>
                        <th v-for="(item, index) in week" :key="index">
                            {{ item }}
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(item, indexi) in timeAiax" :key="indexi">
                        <td>{{ item.label }}</td>
                        <td v-for="(item, indexj) in week" :key="item">
                            <button
                                :class="`time-slot ${
                                    schedule[indexi][indexj]
                                        ? 'available'
                                        : 'unavailable'
                                }`"
                            >
                                {{
                                    schedule[indexi][indexj] ? "可约" : "不可约"
                                }}
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script>
import { coachInfo, appointmentTime } from "@/utils/project/mycoach.js";
import { getDicts } from "@/api/dict/data.js";
export default {
    data() {
        return {
            // 教练信息
            coachInfoList: {},
            // 学生id(临时)//TODO后端首页的信息未完善
            studentId: 2,
            week: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
            //时段二维数组
            schedule: Array(19).fill(null).map(() => Array(7).fill(false)),
            // 字典信息
            coachMap: {},
        };
    },
    created() {
        // 获取字典信息
        getDicts("coach_status")
            .then((res) => {
                res.data.forEach((element) => {
                    this.coachMap[element.dictValue] = element.dictLabel;
                });
            })
            .catch((err) => {
                console.log(err);
            });
        // 教练基础信息
        coachInfo(this.studentId)
            .then((res) => {
                this.coachInfoList = {
                    ...res.data,
                    avatar: res.data.instructorName.slice(0, 1),
                };
            })
            .catch((err) => {
                console.log(err);
            });
        // 可预约时段
        appointmentTime(this.studentId)
            .then((res) => {
                let { scheduleMatrix } = res;
                this.schedule = scheduleMatrix.map((row) =>
                    row.map((val) => val === 1),
                );
            })
            .catch((err) => {
                console.log(err);
            });
    },
    methods: {
        // 字典查询
        getCoachLable(value) {
            return this.coachMap[value] || value;
        },
    },
    computed: {
        // //TODO后端数据问题
        // 取id
        // studentId() {
        //     return this.$store.state.user.id;
        // },

        // 获取时间段
        timeAiax() {
            const arr = [];
            for (let h = 4; h < 23; h++) {
                const start = `${String(h).padStart(2, "0")}:00`;
                const end = `${String(h + 1).padStart(2, "0")}:00`;
                arr.push({ label: `${start}-${end}`, index: h - 4 });
            }
            return arr;
        },
    },
};
</script>

<style lang="scss">
@import "@/assets/css/public.scss";
.mycoach-view {
    .coach-card {
        margin: 20px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        overflow: hidden;
        .coach-header {
            padding: 20px;
            display: flex;
            align-items: center;
            border-bottom: 1px solid #f0f0f0;
            .coach-avatar {
                width: 60px;
                height: 60px;
                border-radius: 50%;
                background: linear-gradient(135deg, #667eea, #764ba2);
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-weight: 600;
                font-size: 24px;
                margin-right: 15px;
            }
            .coach-info {
                flex: 1;
                .coach-name {
                    font-size: 18px;
                    font-weight: 600;
                    color: #2c3e50;
                    margin-bottom: 5px;
                }
                .coach-rating {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    margin-bottom: 5px;
                    .rating-score {
                        color: #7f8c8d;
                        font-size: 14px;
                    }
                    .star {
                        color: #f39c12;
                    }
                }
            }
            .coach-status {
                display: inline-block;
                padding: 4px 8px;
                background: #e8f5e8;
                color: #27ae60;
                border-radius: 4px;
                font-size: 12px;
                font-weight: 500;
            }
        }
        .coach-details {
            padding: 20px;
            .detail-item {
                display: flex;
                align-items: center;
                margin-bottom: 15px;
                font-size: 14px;
                color: #2c3e50;
                .detail-icon {
                    width: 24px;
                    margin-right: 10px;
                    opacity: 0.7;
                }
            }
        }
    }
    .stats-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
        padding: 0 20px 20px;
        .stat-card {
            background: #f8f9fa;
            border-radius: 8px;
            padding: 15px;
            text-align: center;
            .stat-value {
                font-size: 24px;
                font-weight: 700;
                color: #667eea;
                margin-bottom: 5px;
            }
            .stat-label {
                font-size: 12px;
                color: #7f8c8d;
            }
        }
    }
    .schedule-section {
        margin: 20px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        overflow: hidden;
        .schedule-header {
            padding: 15px 20px;
            background: #f8f9fa;
            border-bottom: 1px solid #f0f0f0;
            font-size: 16px;
            font-weight: 600;
            color: #333;
        }
        .schedule-table {
            width: 100%;
            border-collapse: collapse;
            th {
                background: #f8f9fa;
                font-weight: 600;
                color: #666;
            }
            td {
                padding: 8px 4px;
                text-align: center;
                border-bottom: 1px solid #f0f0f0;
                font-size: 12px;
            }
            .time-slot {
                width: 30px;
                height: 30px;
                border: none;
                border-radius: 4px;
                font-size: 10px;
                cursor: default;
                margin: 1px;
                &.unavailable {
                    background: #ffebee;
                    color: #e74c3c;
                }
                &.available {
                    background: #e8f5e8;
                    color: #27ae60;
                }
            }
        }
    }
}
</style>
