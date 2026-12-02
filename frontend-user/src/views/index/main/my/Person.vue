<template>
    <div class="person-view all">
        <div class="header-other">
            <router-link to="/mine" tag="div" class="back-btn">←</router-link>
            <div class="header-title">个人中心</div>
        </div>
        <div class="form-container">
            <div class="avatar-section">
                <div class="avatar-container">
                    <el-upload
                        class="uploader"
                        :show-file-list="false"
                        :before-upload="beforeUpload"
                        :http-request="doUpload"
                        action=""
                    >
                        <div class="avatar-placeholder">
                            <img
                                v-if="avatarDisplayUrl"
                                :src="avatarDisplayUrl"
                                alt=""
                            />
                            <span v-else>👤</span>
                        </div>
                    </el-upload>
                </div>
                <div class="avatar-hint">点击更换头像</div>
            </div>
            <div class="form-group">
                <label class="form-label">姓名</label>
                <el-input
                    size=" small "
                    v-model="modifiableInfo.studentName"
                    placeholder="请输入姓名"
                ></el-input>
            </div>
            <div class="form-group">
                <label class="form-label">学员编号</label>
                <el-input
                    disabled
                    size=" small "
                    v-model="personList.studentCode"
                ></el-input>
            </div>
            <div class="form-group">
                <label class="form-label">电话号码</label>
                <el-input
                    size="small"
                    v-model="modifiableInfo.phone"
                ></el-input>
            </div>
            <div class="form-group">
                <label class="form-label">邮箱号</label>
                <el-input
                    disabled
                    size=" small "
                    placeholder="请输入邮箱"
                    :value="personList.email"
                ></el-input>
            </div>
            <div class="form-group">
                <label class="form-label">身份证号</label>
                <el-input
                    disabled
                    size=" small "
                    :value="personList.idNumber | maskSensitive"
                ></el-input>
            </div>
            <div class="form-group">
                <label class="form-label">报考驾照类型</label>
                <el-input
                    size=" small "
                    disabled
                    :value="personList.driverLicenseCode"
                ></el-input>
            </div>
            <div class="form-group">
                <label class="form-label">报名时间</label>
                <el-input
                    size=" small "
                    disabled
                    :value="personList.createTime"
                ></el-input>
            </div>
            <button class="save-btn" @click="update">保存修改</button>
        </div>
    </div>
</template>

<script>
import { uploadFile } from "@/api/file.js";
import { getPersonInfo, modifyPerson } from "@/utils/project/person.js";
export default {
    data() {
        return {
            // 可修改的信息
            modifiableInfo: {
                // 用户上传的图片
                avatar: "",
                // 姓名
                studentName: "",
                // 手机号码
                phone: "",
            },
            // 显示的头像
            avatarDisplayUrl: "",
            //
            uploading: false,
            ID: "1578562332",
            // 学生ID(临时)
            studentId: 2,
            // 个人信息
            personList: {},
        };
    },
    created() {
        // 获取个人信息
        this.getList();
    },
    methods: {
        // 获取个人信息
        getList() {
            getPersonInfo(this.studentId).then((res) => {
                const { data } = res;
                console.log(res)
                this.personList = { ...data };
                const relativePath = data.avatar || "";
                const baseUrl = "http://mashang.eicp.vip:5555/ms_stu_pro339";
                this.modifiableInfo = {
                    avatar: relativePath,
                    studentName: data.studentName || "",
                    phone: data.phone || "",
                };
                this.avatarDisplayUrl = relativePath
                    ? baseUrl + relativePath
                    : "";
            });
        },
        // 保存修改
        update() {
            const data = { ...this.modifiableInfo, studentId: this.studentId };
            modifyPerson(data)
                .then((res) => {
                    console.log(data);
                    this.$message.success(res.msg);
                    this.getList();
                })
                .catch((err) => {
                    alert(err);
                });
        },
        // 判断用户上传的类型
        beforeUpload(file) {
            const isImg = ["image/jpeg", "image/jpg", "image/png"].includes(
                file.type,
            );
            if (!isImg) this.$message.error("仅限 jpg/png");
            return isImg;
        },
        // 把筛选通过的文件送到服务器并回显
        doUpload({ file }) {
            if (this.uploading) return;
            this.uploading = true;

            const loading = this.$loading({
                target: ".avatar-container",
                text: "上传中...",
                background: "rgba(255, 255, 255, 0.8)",
            });
            const fd = new FormData();
            fd.append("file", file);
            uploadFile(fd)
                .then((res) => {
                    console.log(res);
                    this.modifiableInfo.avatar = res.fileName;
                    this.avatarDisplayUrl = res.url;
                    this.$message.success("头像上传成功");
                })
                .catch((err) => {
                    this.$message.error("上传失败");
                    console.error(err);
                })
                .finally(() => {
                    loading.close();
                    this.uploading = false;
                });
        },
    },
    computed: {
        // //TODO后端数据问题
        // 取id
        // studentId() {
        //     return this.$store.state.user.id;
        // },
        fullAvatarUrl() {
            if (!this.modifiableInfo.avatar) return "";
            // 如果后端返回的 avatar 是完整 URL（旧数据），直接用
            if (this.modifiableInfo.avatar.startsWith("http")) {
                return this.modifiableInfo.avatar;
            }
            // 否则拼接 base（兼容未来变化）
            const baseUrl = "http://mashang.eicp.vip:5555/ms_stu_pro339";
            const path = this.modifiableInfo.avatar.startsWith("/")
                ? this.modifiableInfo.avatar
                : "/" + this.modifiableInfo.avatar;
            return baseUrl + path;
        },
    },
};
</script>

<style lang="scss">
@import "@/assets/css/public.scss";
.person-view {
    .form-container {
        padding: 20px;
        .avatar-section {
            text-align: center;
            margin-bottom: 30px;

            .avatar-container {
                width: 100px;
                height: 100px;
                border-radius: 50%;
                background: linear-gradient(135deg, #667eea, #764ba2);
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 0 auto 10px;
                color: white;
                font-size: 36px;
                cursor: pointer;
                position: relative;
                overflow: hidden;
                .avatar-placeholder {
                    width: 100%;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    img {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                    }
                }
            }
            .avatar-hint {
                font-size: 12px;
                color: #7f8c8d;
            }
        }
        .form-group {
            margin-bottom: 20px;
            .form-label {
                display: block;
                font-size: 14px;
                color: #2c3e50;
                margin-bottom: 8px;
                font-weight: 500;
            }
        }
    }
    .save-btn {
        display: block;
        width: 100%;
        padding: 14px;
        background: #667eea;
        color: white;
        border: none;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s;
        margin-top: 30px;
        &:hover {
            background: #5a70d4;
            transform: translateY(-1px);
        }
    }
}
</style>
