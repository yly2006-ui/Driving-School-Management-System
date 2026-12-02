<template>
    <div class="couseStudy-view all" v-loading="loading">
        <div class="header">
            <router-link to="study" tag="div" class="back-btn">←</router-link>
            <div class="header-title">{{ courseDetailList.attributeName }}</div>
            <div class="header-right">📚</div>
        </div>
        <div class="course-info">
            <div class="course-header">
                <div class="course-icon">
                    <i class="fas fa-traffic-light"></i>
                </div>
                <div class="course-details">
                    <div class="course-name">
                        {{ courseDetailList.attributeName }}
                    </div>
                    <div class="course-type">
                        {{ getCourseLable(courseDetailList.type) }}
                    </div>
                    <div class="course-stats">
                        <span
                            >{{ courseDetailList.courseCount }}课时 ·
                            {{ courseDetailList.totalTime }}小时</span
                        >
                        <span
                            >{{ courseDetailList.studyPersonTotal }}人学习</span
                        >
                    </div>
                </div>
            </div>
            <div class="progress-section">
                <div class="progress-header">
                    <div class="progress-title">学习进度</div>
                    <el-progress
                        :percentage="courseDetailList.percentage"
                    ></el-progress>
                    <div class="progress-text">
                        已完成 {{ courseDetailList.finish }}/{{
                            courseDetailList.courseCount
                        }}
                        个小节
                    </div>
                </div>
            </div>
        </div>
        <!-- 章节 -->
        <div class="chapters-section">
            <div class="section-title">课程内容</div>
            <div>
                <div
                    class="chapter-item"
                    v-for="(
                        chapter, index
                    ) in courseDetailList.drivingCourseLableVoList"
                    :key="'chapter' + index"
                >
                    <div class="chapter-header">
                        {{ chapter.lableName }}
                    </div>
                    <div class="sections-list">
                        <div
                            :class="`section-item ${getStatusClass(
                                section.finishStatus,
                            )}`"
                            v-for="(section, index) in chapter.list"
                            :key="'section' + index"
                            @click="tochapter(section)"
                        >
                            <div
                                :class="`section-status ${getStatusClass(
                                    section.finishStatus,
                                )}`"
                            >
                                {{ getStatusIcon(section.finishStatus) }}
                            </div>
                            <div class="section-content">
                                <div class="section-name">
                                    {{ section.contectName }}
                                </div>
                                <div class="section-duration">
                                    {{ section.contentTime }}分钟
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!-- 按钮 -->
        <div class="bottom-actions">
            <button class="action-btn btn-continue" @click="tocontinue">
                <i class="el-icon-caret-right"></i>
                <span>继续学习</span>
            </button>
        </div>
    </div>
</template>

<script>
import { courseDetail } from "@/utils/project/study.js";
import { getDicts } from "@/api/dict/data.js";
export default {
    data() {
        return {
            attributeId: null,
            courseDetailList: {},
            courseMap: {},
            loading: true,
            // 小节完成状态（0已学，1正在学，2未学）
            finishStatus: "",
        };
    },
    created() {
        // 课程详情
        this.attributeId = this.$route.query.attributeId;
        // 同步获取字典和渲染数据
        Promise.all([getDicts("course_type"), courseDetail(this.attributeId)])
            .then(([dictRes, courseRes]) => {
                this.loading = false;
                // 构建 courseMap
                const dictData = dictRes.data;
                this.courseMap = {};
                dictData.forEach((item) => {
                    this.courseMap[item.dictValue] = item.dictLabel;
                });

                // 设置课程详情
                console.log(courseRes);
                const { data } = courseRes;
                this.courseDetailList = {
                    ...data,
                    percentage: Number(data.percentage.slice(0, 1)),
                };
            })
            .catch((err) => {
                console.error(err);
            });
    },
    methods: {
        // 字典查询
        getCourseLable(value) {
            return this.courseMap[value] || value;
        },
        tochapter(section) {
            console.log(section);
            const contentId = section.contentId;
            this.$router.push({
                path: "/chapterdetail",
                query: { contentId },
            });
        },
        // 小节学习状态
        getStatusClass(status) {
            const statusMap = {
                0: "completed",
                1: "current",
                2: "pending",
            };
            return statusMap[status] || "pending";
        },
        // 获取状态图标
        getStatusIcon(status) {
            const iconMap = {
                0: "✓",
                1: "▶",
                2: "10",
            };
            return iconMap[status] || "10";
        },
        // 跳转到继续学习的章节
        tocontinue() {
            const chapters =this.courseDetailList.drivingCourseLableVoList || [];

            // 扁平化所有小节
            const allSections = chapters.flatMap((chapter) => chapter.list || []);

            // 找正在学的
            const learning = allSections.find((item) => item.finishStatus === "1");
            if (learning) {
                this.tochapter(learning);
                return;
            }
            // 没有正在学的，进第一节
            if (allSections.length > 0) {
                this.tochapter(allSections[0]);
            } else {
                this.$message.warning("暂无课程内容");
            }
        },
    },
    computed: {},
};
</script>

<style lang="scss">
@import "@/assets/css/public.scss";
.couseStudy-view {
    .course-info {
        padding: 20px;
        background: white;
        border-bottom: 8px solid #f5f5f5;
        .course-header {
            display: flex;
            align-items: center;
            margin-bottom: 15px;
            .course-icon {
                width: 60px;
                height: 60px;
                border-radius: 12px;
                background: linear-gradient(135deg, #667eea, #764ba2);
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-size: 24px;
                margin-right: 15px;
                .fa-traffic-light:before {
                    content: "\f637";
                }
            }
        }
        .course-details {
            flex: 1;
            .course-name {
                font-size: 18px;
                font-weight: 600;
                margin-bottom: 5px;
            }
            .course-type {
                font-size: 14px;
                color: #666;
                margin-bottom: 8px;
            }
        }
        .course-stats {
            display: flex;
            gap: 15px;
            font-size: 12px;
            color: #999;
        }
        .progress-section {
            margin-top: 15px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 8px;
            .progress-header {
                margin-bottom: 10px;
                .progress-title {
                    font-size: 14px;
                    font-weight: 600;
                    color: #333;
                }
                .progress-percentage {
                    font-size: 16px;
                    font-weight: 700;
                    color: #667eea;
                }
                .progress-text {
                    font-size: 12px;
                    color: #666;
                }
            }
        }
    }
    .chapters-section {
        padding: 20px;
        .section-title {
            font-size: 16px;
            font-weight: 600;
            margin-bottom: 15px;
            color: #333;
        }
        .chapter-item {
            margin-bottom: 15px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
            overflow: hidden;
            .chapter-header {
                padding: 15px;
                background: linear-gradient(135deg, #667eea, #764ba2);
                color: white;
                font-weight: 600;
                font-size: 14px;
            }
            .sections-list {
                padding: 10px;
                .section-item {
                    display: flex;
                    align-items: center;
                    padding: 12px;
                    border-radius: 8px;
                    margin-bottom: 8px;
                    cursor: pointer;
                    transition: all 0.3s;
                    border: 1px solid #f0f0f0;
                    &.completed {
                        background: #e8f5e8;
                        border-color: #27ae60;
                    }

                    &.current {
                        background: #fff3e0;
                        border-color: #f39c12;
                    }
                    &.pending {
                        color: #666;
                        border: 2px solid #dee2e6;
                    }
                    &:hover {
                        transform: translateX(5px);
                    }
                    // 状态
                    .section-status {
                        width: 20px;
                        height: 20px;
                        border-radius: 50%;
                        margin-right: 12px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 12px;
                        font-weight: 600;
                        &.completed {
                            background: #27ae60;
                            color: white;
                        }
                        &.current {
                            background: #f39c12;
                            color: white;
                        }
                        &.pending {
                            background: #e9ecef;
                            color: #666;
                            border: 2px solid #dee2e6;
                        }
                    }
                    .section-content {
                        flex: 1;
                        .section-name {
                            font-size: 14px;
                            font-weight: 500;
                            margin-bottom: 2px;
                        }
                        .section-duration {
                            font-size: 12px;
                            color: #666;
                        }
                    }
                }
            }
        }
    }
    .btn-continue {
        background: #667eea;
        color: white;
        &:hover {
            background: #5a70d4;
            transform: translateY(-2px);
        }
    }
}
</style>
