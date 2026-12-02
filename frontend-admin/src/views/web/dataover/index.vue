<template>
    <div class="dataover-view">
        <header-view :htext="'数据概述'">
            <template #info>
                <div class="user-info">
                    <div class="user-avater">管</div>
                    <div class="user-details">
                        <h4>管理员</h4>
                        <p>系统管理员</p>
                    </div>
                </div>
            </template>
        </header-view>
        <!-- 顶部 -->
        <div class="stats-grid">
            <div class="stat-card primary">
                <div class="stat-header">
                    <div class="stat-title">总学员数</div>
                    <div class="stat-icon">👥</div>
                </div>
                <div class="stat-vale">1,234</div>
                <div class="stat-change">
                    <!-- TODO 若+则向上，若-则向下-->
                    <span>↗</span>
                    <span>+12% 较上月</span>
                </div>
            </div>
            <div class="stat-card success">
                <div class="stat-header">
                    <div class="stat-title">在学学员</div>
                    <div class="stat-icon">📚</div>
                </div>
                <div class="stat-vale">1,234</div>
                <div class="stat-change">
                    <span>↗</span>
                    <span>+12% 较上月</span>
                </div>
            </div>
            <div class="stat-card warning">
                <div class="stat-header">
                    <div class="stat-title">本月收入</div>
                    <div class="stat-icon">💰</div>
                </div>
                <div class="stat-vale">1,234</div>
                <div class="stat-change">
                    <span>↗</span>
                    <span>+12% 较上月</span>
                </div>
            </div>
            <div class="stat-card danger">
                <div class="stat-header">
                    <div class="stat-title">待处理预约</div>
                    <div class="stat-icon">📅</div>
                </div>
                <div class="stat-vale">1,234</div>
                <div class="stat-change">
                    <span>↗</span>
                    <span>+12% 较上月</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import HeaderView from "@/components/mycomponents/HeaderView.vue";

export default {
    components: { HeaderView },

    data() {
        return {
            actullyList: [],
            noticeList: [],   
        };
    },

    created() {
        this.handleNotice();
    },
    methods: {
        handleNotice() {
            if (this.noticeList.length > 5) {
                this.actullyList = this.noticeList.slice(0, 5);
            } else {
                this.actullyList = this.noticeList;
            }
        },
        more() {
            if (this.noticeList.length < 5) {
                this.$message({
                    message: "无更多通知",
                    type: "warning",
                });
            } else {
                this.actullyList = this.noticeList;
            }
        },
    },
};
</script>

<style lang="scss" scoped>
@import '@/assets/css/pulic.scss';
.dataover-view {
    .user-info {
        display: flex;
        align-items: center;
        gap: 10px;
        .user-avater {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: linear-gradient(135deg, #667eea, #764ba2);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: 600;
        }
        .user-details {
            h4 {
                font-size: 14px;
                color: #2c3e50;
            }
            p {
                font-size: 12px;
                color: #7f8c8d;
            }
        }
    }

    .stats-grid {
        display: flex;
        width: 100%;
        height: auto;
        justify-content: space-between;
        margin-top: 130px;
        .stat-card {
            background: white;
            border-radius: 12px;
            padding: 25px;
            width: 279.5px;
            // height: 112px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            border-left: 4px solid;
            .stat-header {
                display: flex;
                justify-content: space-between;
                align-items: center;

                margin-bottom: 15px;
                .stat-title {
                    font-size: 14px;
                    color: #7f8c8d;
                    font-weight: 500;
                }
                .stat-icon {
                    font-size: 24px;
                    opacity: 0.7;
                }
            }
            .stat-vale {
                font-size: 32px;
                font-weight: 700;
                color: #2c3e50;
                margin-bottom: 5px;
            }
            .stat-change {
                font-size: 12px;
                display: flex;
                align-items: center;
                gap: 5px;
                color: #27ae60;
            }
        }
        .stat-card.primary {
            border-left-color: #667eea;
        }
        .stat-card.success {
            border-left-color: #27ae60;
        }
        .stat-card.warning {
            border-left-color: #f39c12;
        }
        .stat-card.danger {
            border-left-color: #e74c3c;
        }
    }
 
}
</style>
