<template>
    <div class="myReservation-view all">
        <div class="header">
            <router-link to="/mine" tag="div" class="back-btn">←</router-link>
            <div class="header-title">我的预约</div>
            <div class="header-right">📋</div>
        </div>
        <div class="content">
            <div class="tabs">
                <div
                    :class="`tab ${isactive == index ? 'active' : ''}`"
                    v-for="(item, index) in tabList"
                    :key="index"
                    @click="handleType(index)"
                >
                    {{ item }}
                </div>
            </div>
            <div class="appointment-list">
                <!-- 数据  -->
                <div class="appointment-card">
                    <div class="appointment-header">
                        <div class="appointment-type">
                            <div class="type-icon icon-practice">🚗</div>
                            <div class="type-info">
                                <h3>科目二练习</h3>
                                <p>场地驾驶训练</p>
                            </div>
                        </div>
                        <div class="status-badge status-confirmed">已确认</div>
                    </div>
                    <!-- //TODO数据  -->
                    <div class="appointment-details">
                        <!-- //TODO数据  -->
                        <div class="detail-row">
                            <span class="detail-label">教练</span>
                            <span class="detail-value">李教练</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">时间</span>
                            <span class="detail-value"
                                >2024-01-15 10:00-11:00</span
                            >
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">车辆</span>
                            <span class="detail-value"
                                >京A·12345 (大众朗逸)</span
                            >
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">地点</span>
                            <span class="detail-value">驾校训练场</span>
                        </div>
                        <div class="action-buttons">
                            <button class="btn btn-secondary">联系教练</button>
                            <button class="btn btn-danger">取消联系</button>
                        </div>
                    </div>
                    <!--  -->
                </div>
                <!-- 第二个 -->
                <div class="appointment-card">
                    <div class="appointment-header">
                        <div class="appointment-type">
                            <div class="type-icon icon-practice">🚗</div>
                            <div class="type-info">
                                <h3>科目二练习</h3>
                                <p>场地驾驶训练</p>
                            </div>
                        </div>
                        <div class="status-badge status-completed">已完成</div>
                    </div>
                    <!-- //TODO数据  -->
                    <div class="appointment-details">
                        <!-- //TODO数据  -->
                        <div class="detail-row">
                            <span class="detail-label">教练</span>
                            <span class="detail-value">李教练</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">时间</span>
                            <span class="detail-value"
                                >2024-01-15 10:00-11:00</span
                            >
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">车辆</span>
                            <span class="detail-value"
                                >京A·12345 (大众朗逸)</span
                            >
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">地点</span>
                            <span class="detail-value">驾校训练场</span>
                        </div>
                        <!-- //TODO判断  -->
                        <!-- <div v-if="item.status!=='已完成'" class="action-buttons">
                            <button class="btn btn-secondary">联系教练</button>
                            <button class="btn btn-danger">取消联系</button>
                        </div> -->
                        <div class="action-buttons">
                          <button class="btn btn-pj">评价教练</button>
                        </div>
                    </div>
                    <!--  -->
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            tabList: ["全部", "待确认", "已确认", "已完成"],
            isactive: 0,
        };
    },
    methods: {
        handleType(index) {
            this.isactive = index;
        },
    },
    components: {
        // statusWorkMap() {
        //       return Object.fromEntries(
        //           this.workStateList.map(({ value, lable }) => [value, lable])
        //       );
        //   },
    },
};
</script>

<style lang="scss">
@import "@/assets/css/public.scss";
.myReservation-view {
    .content {
        padding: 20px;
        .tabs {
            display: flex;
            background: #f8f9fa;
            border-radius: 12px;
            padding: 4px;
            margin-bottom: 20px;
            .tab {
                flex: 1;
                padding: 12px;
                text-align: center;
                border-radius: 8px;
                font-size: 14px;
                color: #666;
                cursor: pointer;
                transition: all 0.3s;
                &.active {
                    background: white;
                    color: #667eea;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                }
            }
        }
        .appointment-list {
            display: flex;
            flex-direction: column;
            gap: 15px;
            .appointment-card {
                background: #fff;
                border-radius: 12px;
                padding: 20px;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
                border: 1px solid #f0f0f0;
                .appointment-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 15px;
                    .appointment-type {
                        display: flex;
                        align-items: center;
                        .type-icon {
                            width: 40px;
                            height: 40px;
                            border-radius: 10px;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            font-size: 18px;
                            color: white;
                            margin-right: 12px;
                            &.icon-practice {
                                background: linear-gradient(
                                    135deg,
                                    #4caf50,
                                    #66bb6a
                                );
                            }
                        }
                        .type-info {
                            h3 {
                                font-size: 16px;
                                font-weight: 600;
                                color: #333;
                                margin-bottom: 4px;
                            }
                            p {
                                font-size: 12px;
                                color: #666;
                            }
                        }
                    }
                    .status-badge {
                        padding: 6px 12px;
                        border-radius: 20px;
                        font-size: 12px;
                        font-weight: 500;
                        &.status-confirmed {
                            background: #e8f5e8;
                            color: #4caf50;
                        }
                        &.status-pending {
                            background: #fff3e0;
                            color: #ff9800;
                        }
                        &.status-completed {
                            background: #e3f2fd;
                            color: #2196f3;
                        }
                    }
                }
                .appointment-details {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    .detail-row {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        padding: 8px 0;
                        border-bottom: 1px solid #f0f0f0;
                        .detail-label {
                            font-size: 14px;
                            color: #666;
                        }
                        .detail-value {
                            font-size: 14px;
                            color: #333;
                            font-weight: 500;
                        }
                    }
                    .action-buttons {
                        display: flex;
                        gap: 10px;
                        margin-top: 15px;
                        .btn {
                            flex: 1;
                            padding: 10px;
                            border-radius: 8px;
                            font-size: 14px;
                            font-weight: 500;
                            border: none;
                            cursor: pointer;
                            transition: all 0.3s;
                            &.btn-secondary {
                                background: #f8f9fa;
                                color: #666;
                                border: 1px solid #e0e0e0;
                            }
                            &.btn-danger {
                                background: #ff4757;
                                color: white;
                            }
                            &.btn-pj {
                                background: #4caf50;
                                color: white;
                            }
                        }
                    }
                }
            }
        }
    }
}
</style>
