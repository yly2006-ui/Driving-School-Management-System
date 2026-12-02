<template>
    <div class="login-view">
        <div class="container">
            <div class="header-login">
                <div class="logo">🚗</div>
                <h1 class="app-title">驾校培训管理系统</h1>
                <p class="app-subtitle">Driving School Management</p>
            </div>
            <div class="content">
                <h2 class="welcome-text">欢迎使用</h2>
                <p class="welcome-desc">请选择登录方式，开始您的学车之旅</p>
                <div class="features">
                    <div class="feature">
                        <span class="feature-icon">📱</span>
                        <div class="feature-text">便捷预约</div>
                    </div>
                    <div class="feature">
                        <span class="feature-icon">👨‍🏫</span>
                        <div class="feature-text">专业教练</div>
                    </div>
                    <div class="feature">
                        <span class="feature-icon">📊</span>
                        <div class="feature-text">学习跟踪</div>
                    </div>
                </div>
                <div class="login-section">
                    <el-form
                        label-position="right"
                        label-width="80px"
                        :model="loginList"
                        :rules="rules"
                        ref="loginForm"
                    >
                        <el-form-item label="邮箱号" prop="email">
                            <el-input
                                v-model="loginList.email"
                                placeholder="请输入邮箱号"
                            ></el-input>
                        </el-form-item>
                        <el-form-item
                            label="验证码"
                            class="code-item"
                            prop="code"
                        >
                            <el-input
                                v-model="loginList.code"
                                placeholder="请输入验证码"
                            ></el-input>
                            <div class="login-code">
                                <span @click="obtainCode" v-if="isSending"
                                    >发送验证码</span
                                >
                                <span class="count" v-else
                                    >剩余{{ countDown }}秒</span
                                >
                            </div>
                        </el-form-item>
                    </el-form>
                    <button @click="cheek" class="login-btn">登录</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { login, getCode } from "@/utils/project/login.js";
import { setToken } from "@/utils/auth.js";
export default {
    data() {
        var validateEmail = (rule, value, callback) => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (value && !emailRegex.test(value)) {
                callback(new Error("请输入有效的邮箱地址"));
            } else {
                callback();
            }
        };
        return {
            // 输入框内容
            loginList: { email: "", code: "" },
            rules: {
                email: [
                    {
                        required: true,
                        message: "请输入邮箱",
                        trigger: "blur",
                    },
                    {
                        validator: validateEmail,
                        trigger: ["blur", "change"],
                    },
                ],
                code: [
                    {
                        required: true,
                        message: "请输入验证码",
                        trigger: "blur",
                    },
                ],
            },
            isSending: true,
            countDown: 300,
            timer: null,
        };
    },
    methods: {
        // 登录
        cheek() {
            this.$refs["loginForm"].validate((valid) => {
                if (valid) {
                    login(this.loginList)
                        .then((res) => {
                            const token = res.token;
                            setToken(token);
                            this.$message.success("登录成功");
                            this.$router.push("/home");
                        })
                        .catch((err) => {
                            console.error("登录失败:", err);
                        });
                } else {
                    return false;
                }
            });
        },
        // 获取验证码
        obtainCode() {
            if (!this.isSending) return;
            const email = this.loginList.email;
            if (!email) {
                this.$message.warning("请先输入邮箱号");
                return;
            }
            getCode(email)
                .then((res) => {
                    this.isSending = false;
                    this.countDown = 300;

                    this.timer = setInterval(() => {
                        this.countDown--;
                        if (this.countDown <= 0) {
                            clearInterval(this.timer);
                            this.isSending = true;
                        }
                    }, 1000);

                    this.$message.success(res.msg);
                })
                .catch((err) => {
                    this.$message.error("发送失败，请重试");
                    this.isSending = true;
                });
        },
    },
};
</script>

<style lang="scss">
body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
        sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #333;
}
.login-view {
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .container {
        max-width: 375px;
        width: 100%;
        background: #fff;
        border-radius: 20px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        overflow: hidden;
        animation: fadeIn 0.8s ease-out;
        .header-login {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 40px 20px 30px;
            text-align: center;
            position: relative;
            .logo {
                width: 80px;
                height: 80px;
                background: rgba(255, 255, 255, 0.15);
                border-radius: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 40px;
                margin: 0 auto 20px;
                animation: float 3s ease-in-out infinite;
                backdrop-filter: blur(10px);
                border: 2px solid rgba(255, 255, 255, 0.2);
                @keyframes float {
                    0% {
                        transform: translateY(0px);
                    }
                    50% {
                        transform: translateY(-01px);
                    }
                    100% {
                        transform: translateY(0px);
                    }
                }
            }
            .app-title {
                font-size: 24px;
                font-weight: 600;
                margin-bottom: 8px;
                text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            }
            .app-subtitle {
                font-size: 14px;
                opacity: 0.9;
                letter-spacing: 0.5px;
            }
        }
        .content {
            padding: 40px 30px;
            text-align: center;
            .welcome-text {
                font-size: 20px;
                font-weight: 600;
                color: #333;
                margin-bottom: 10px;
            }
            .welcome-desc {
                font-size: 14px;
                color: #666;
                margin-bottom: 40px;
                line-height: 1.5;
            }
            .features {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 20px;
                margin: 30px 0;
                .feature {
                    text-align: center;
                    padding: 15px;
                    background: #f8f9fa;
                    border-radius: 12px;
                    transition: all 0.3s ease;
                    cursor: pointer;
                    &:hover {
                        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                    }
                    animation: 0.6s ease-out 0s 1 normal forwards running fadeIn;
                    .feature-icon {
                        font-size: 24px;
                        margin-bottom: 8px;
                        display: block;
                    }
                }
                .feature-text {
                    font-size: 12px;
                    color: #666;
                    font-weight: 500;
                }
            }
            .login-section {
                .code-item {
                    .el-form-item__content {
                        display: flex;
                        align-items: center;
                        line-height: normal;
                        justify-items: flex-start;
                    }
                }
                .login-code {
                    margin-left: 10px;
                    width: 122px;
                    height: 38px;
                    cursor: pointer;
                    text-align: center;
                    line-height: 38px;
                    background: #f8f9fa;
                    border-radius: 8px;
                    color: black;
                    &:hover {
                        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                    }
                    .count {
                        color: #07c160;
                    }
                }
                .login-btn {
                    width: 100%;
                    height: 50px;
                    background: linear-gradient(
                        135deg,
                        #07c160 0%,
                        #00d976 100%
                    );
                    border: none;
                    border-radius: 25px;
                    color: white;
                    font-size: 16px;
                    font-weight: 600;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    box-shadow: 0 4px 15px rgba(7, 193, 96, 0.3);
                    margin-bottom: 20px;
                    &:hover {
                        box-shadow: 0 6px 20px rgba(7, 193, 96, 0.4);
                        transform: translateY(-2px) scale(1.01);
                    }
                }
            }
        }
    }
}
</style>
