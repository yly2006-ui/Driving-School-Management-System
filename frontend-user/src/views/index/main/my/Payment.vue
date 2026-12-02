<template>
    <div class="payment-view">
        <div class="header-other">
            <router-link to="/mine" tag="div" class="back-btn">←</router-link>
            <div class="header-title">缴费记录</div>
        </div>
        <div class="stats-container">
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-value">¥4,530</div>
                    <div class="stat-label">总缴费金额</div>
                </div>
                <div class="stat-card secondary">
                    <div class="stat-value">6</div>
                    <div class="stat-label">缴费次数</div>
                </div>
            </div>
        </div>
        <div class="records-container">
            <!-- //TODO数据 -->
            <div class="record-item" @click="detail">
                <div class="record-header">
                    <div class="record-title">🚗 学车费用</div>
                    <div class="record-amount">¥3,800</div>
                </div>
                <div class="record-detail">
                    <span>订单号：</span>
                    <span>PAY202401150001 </span>
                </div>
                <div class="record-footer">
                    <div class="record-date">2024-01-15 14:30</div>
                    <div class="status-badge status-success">已完成</div>
                </div>
            </div>
        </div>
        <!-- 弹窗 -->
        <div class="payDialog">
            <!-- //TODO数据 -->
            <el-dialog title="缴费详情" :visible.sync="payVisible" width="20%">
                <div>
                    <div class="modal-detail-item">
                        <div class="modal-detail-label">缴费项目</div>
                        <div class="modal-detail-value">考试费</div>
                    </div>
                    <div class="modal-detail-item">
                        <div class="modal-detail-label">缴费金额</div>
                        <div class="modal-detail-value">¥200</div>
                    </div>
                    <div class="modal-detail-item">
                        <div class="modal-detail-label">订单号</div>
                        <div class="modal-detail-value">PAY202401150001</div>
                    </div>
                    <div class="modal-detail-item">
                        <div class="modal-detail-label">缴费时间</div>
                        <div class="modal-detail-value">2024-01-15 14:30</div>
                    </div>
                    <div class="modal-detail-item">
                        <div class="modal-detail-label">状态</div>
                        <div class="modal-detail-value">已完成</div>
                    </div>
                    <div class="modal-detail-item">
                        <div class="modal-detail-label">详细说明</div>
                        <div class="modal-detail-value">科目二、科目三培训费用</div>
                    </div>
                </div>
            </el-dialog>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            payVisible: false,
            // 弹窗的信息
            payDialogList:[],
            // 信息
            list:[]
        };
    },
    methods:{
        detail(){
            this.payVisible=true
        }
    }
};
</script>

<style lang="scss">
.payment-view {
    .stats-container {
        padding: 20px;
        background: white;
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
            margin-bottom: 20px;
            .stat-card {
                background: linear-gradient(135deg, #667eea, #764ba2);
                border-radius: 12px;
                padding: 15px;
                text-align: center;
                color: white;
                &.stat-card.secondary {
                    background: linear-gradient(135deg, #4ecdc4, #44a08d);
                }
                .stat-value {
                    font-size: 20px;
                    font-weight: 700;
                    margin-bottom: 5px;
                }
                .stat-label {
                    font-size: 12px;
                    opacity: 0.9;
                }
            }
        }
    }
    .records-container {
        padding: 20px;
        padding-bottom: 100px;
        .record-item {
            background: white;
            border-radius: 12px;
            padding: 16px;
            margin-bottom: 12px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            transition: transform 0.2s;
            &:hover {
                transform: translateY(-1px);
            }
            .record-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 12px;
                .record-title {
                    font-size: 16px;
                    font-weight: 600;
                    color: #2c3e50;
                }
                .record-amount {
                    font-size: 18px;
                    font-weight: 700;
                    color: #667eea;
                }
            }
            .record-detail {
                font-size: 12px;
                color: #7f8c8d;
            }
            .record-footer {
                display: flex;
                justify-content: space-between;
                align-items: center;
                .record-date {
                    font-size: 12px;
                    color: #95a5a6;
                }
                .status-badge {
                    padding: 4px 8px;
                    border-radius: 12px;
                    font-size: 11px;
                    font-weight: 500;
                    &.status-success {
                        background: #d4edda;
                        color: #155724;
                    }
                }
            }
        }
    }
    // 弹窗
    .payDialog {
        .el-dialog__header {
            border-bottom: 1px solid #f0f0f0;
        }
        .modal-detail-item {
            display: flex;
            justify-content: space-between;
            padding: 12px 0;
            border-bottom: 1px solid #f8f9fa;
        }
        .modal-detail-label {
            font-size: 14px;
            color: #7f8c8d;
            font-weight: 500;
        }
        .modal-detail-value {
            font-size: 14px;
            color: #2c3e50;
            font-weight: 500;
        }
    }
}
</style>
