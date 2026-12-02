<template>
    <div class="container">
        <div class="main-container"><router-view></router-view>
        </div>
        <!-- 底部 -->
        <div class="bottom-nav">
            <router-link class="nav-item" to="home" tag="span">
                <div class="nav-icon">🏠</div>
                <div>首页</div>
            </router-link>
            <router-link class="nav-item" to="reservation" tag="span">
                <div class="nav-icon">📅</div>
                <div>预约</div>
            </router-link>
            <router-link class="nav-item" to="study" tag="span"
                ><div class="nav-icon">📚</div>
                <div>学习</div></router-link
            >
            <router-link class="nav-item" to="mine" tag="span"
                ><div class="nav-icon">👤</div>
                <div>我的</div></router-link
            >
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
* {
    margin: 0;
    padding: 0;
}
body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
        sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    color: #333;
}
.container {
    max-width: 375px;
    margin: 0 auto;
    background: #fff;
    min-height: 100vh;
    position: relative;
    box-shadow: 0 0 25px rgba(0, 0, 0, 0.1);
    animation: fadeIn 0.8s ease-out;
    @keyframes fadeIn {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
    }
    .bottom-nav {
        position: fixed;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 100%;
        max-width: 375px;
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        border-top: 1px solid rgba(240, 240, 240, 0.8);
        display: flex;
        padding: 12px 0 8px;
        box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
        z-index: 100;
        border-top-left-radius: 20px;
        border-top-right-radius: 20px;
        .nav-icon {
            font-size: 20px;
            margin-bottom: 2px;
            transition: all 0.3s ease;
            &:hover {
                transform: translateY(-3px);
            }
        }
        .nav-item {
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
            font-size: 12px;
            color: #666;
            cursor: pointer;
        }
        .router-link-active {
            color: #667eea;
            font-weight: 500;
        }
    }
}

</style>
