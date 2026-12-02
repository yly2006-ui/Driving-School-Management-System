<template>
    <div class="mine-view">
        <div class="mine-header">
            <div class="user-avatar">👤</div>
            <div class="user-name">张学员</div>
            <div class="user-info">学员编号：S2024001</div>
        </div>
        <div class="content">
            <!-- 预约管理 -->
            <div class="section">
                <div class="section-title">预约管理</div>
                <!--  -->
                <router-link class="menu-item" to="/myreservation" tag="div">
                    <div class="menu-icon icon-4">📅</div>
                    <div class="menu-info">
                        <div class="menu-title">我的预约</div>
                        <div class="menu-desc">查看预约记录</div>
                    </div>
                    <div class="menu-arrow">&gt;</div>
                </router-link>
                <!--  -->
                <router-link class="menu-item" to="/mycoach" tag="div">
                    <div class="menu-icon icon-5">👨‍🏫</div>
                    <div class="menu-info">
                        <div class="menu-title">我的教练</div>
                        <div class="menu-desc">查看教练信息</div>
                    </div>
                    <div class="menu-arrow">&gt;</div>
                </router-link>
            </div>
            <!-- 教练管理 -->
            <div class="section">
                <div class="section-title">账务管理</div>
                <!--  -->
                <router-link class="menu-item" to="/payment" tag="div">
                    <div class="menu-icon icon-6">💰</div>
                    <div class="menu-info">
                        <div class="menu-title">缴费记录</div>
                        <div class="menu-desc">查看缴费明细</div>
                    </div>
                    <div class="menu-arrow">&gt;</div>
                </router-link>
                <!--  -->
                <router-link class="menu-item" to="/pay" tag="div">
                    <div class="menu-icon icon-6">💳</div>
                    <div class="menu-info">
                        <div class="menu-title">缴费</div>
                        <div class="menu-desc">缴纳培训费用</div>
                    </div>
                    <div class="menu-arrow">&gt;</div>
                </router-link>
            </div>
            <!-- 设置 -->
            <div class="section">
                <div class="section-title">设置</div>
                <router-link class="menu-item" to="/person" tag="div">
                    <div class="menu-icon icon-7">👤</div>
                    <div class="menu-info">
                        <div class="menu-title">个人信息</div>
                        <div class="menu-desc">修改个人资料</div>
                    </div>
                    <div class="menu-arrow">&gt;</div>
                </router-link>
                <!--  -->
                <div class="menu-item">
                    <div class="menu-icon icon-4">📞</div>
                    <div class="menu-info">
                        <div class="menu-title">联系客服</div>
                        <div class="menu-desc">客服热线：400-123-4567</div>
                    </div>
                </div>
            </div>
            <!-- 退出登录  -->
            <div class="section" style="margin-bottom: 80px">
                <div class="menu-item">
                    <div class="menu-icon" style="    background: #e74c3c;">🚪</div>
                    <div class="menu-info">
                        <div class="menu-title">退出登录</div>
                        <div class="menu-desc">安全退出系统</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {};
    },
};
</script>

<style lang="scss">
.mine-view {
    .mine-header {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 30px 20px;
        text-align: center;
        .user-avatar {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.2);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 36px;
            margin: 0 auto 15px;
        }
        .user-name {
            font-size: 20px;
            font-weight: 600;
            margin-bottom: 5px;
        }
        .user-info {
            font-size: 14px;
            opacity: 0.8;
        }
    }
    .content {
        padding: 20px;
        .section {
            background: white;
            border-radius: 12px;
            margin-bottom: 20px;
            overflow: hidden;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            .section-title {
                padding: 15px 20px;
                font-size: 16px;
                font-weight: 600;
                color: #333;
                border-bottom: 1px solid #f0f0f0;
            }
            .menu-item {
                display: flex;
                align-items: center;
                padding: 15px 20px;
                border-bottom: 1px solid #f0f0f0;
                transition: background-color 0.3s;
                &:hover {
                    background: #f8f9fa;
                }
                .menu-icon {
                    width: 40px;
                    height: 40px;
                    border-radius: 8px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-right: 15px;
                    font-size: 18px;
                    color: white;
                    &.icon-4 {
                        background: linear-gradient(135deg, #ffa726, #ffb74d);
                    }
                    &.icon-5 {
                        background: linear-gradient(135deg, #ab47bc, #ce93d8);
                    }
                    &.icon-6 {
                        background: linear-gradient(135deg, #26a69a, #4db6ac);
                    }
                    &.icon-7 {
                        background: linear-gradient(135deg, #ff7043, #ff8a65);
                    }
                }
                .menu-info {
                    flex: 1;
                    .menu-title {
                        font-size: 14px;
                        font-weight: 500;
                        color: #333;
                        margin-bottom: 2px;
                    }
                    .menu-desc {
                        font-size: 12px;
                        color: #999;
                    }
                }
                .menu-arrow {
                    color: #ccc;
                    font-size: 16px;
                }
            }
        }
    }
}
</style>
