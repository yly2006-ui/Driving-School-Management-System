<template>
    <div class="study-view"  v-loading="loading">
        <div class="header">
            <router-link to="home" tag="div" class="back-btn">←</router-link>
            <div class="header-title">学习资料</div>
            <div class="header-right">📚</div>
        </div>
        <div class="search-container">
            <el-input
                @keyup.enter.native="handleSearch"
                placeholder="请输入内容"
                v-model="searchKeyword"
            >
                <i slot="prefix" class="el-input__icon el-icon-search"></i>
            </el-input>
        </div>
        <div class="courses-section">
            <div class="courses-list">
                <div
                    class="course-card"
                    v-for="(item, index) in courseList"
                    :key="index"
                    @click="toDetail(item)"
                >
                    <div class="course-thumb">
                        <i class="fas fa-traffic-light"></i>
                    </div>
                    <div class="course-content">
                        <div class="course-title">
                            <span>{{ item.attributeName }}</span>
                        </div>
                        <div class="course-description">
                            {{ item.introduction }}
                        </div>
                        <div class="course-meta">
                            <span
                                >{{ item.courseCount }}课时 ·
                                {{ item.totalTime }}小时</span
                            >
                            <span>{{ item.studyPersonTotal }}人学习</span>
                        </div>
                        <div class="course-progress">
                            <div class="progress-label">
                                <span>学习进度</span>
                            </div>
                            <el-progress
                                :percentage="item.percentage"
                            ></el-progress>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { courseInfo } from "@/utils/project/study.js";
export default {
    data() {
        return {
            loading:true,
            // 用户搜索的内容
            searchKeyword: "",
            // 课程列表的内容
            courseList: [],
        };
    },
    created() {
        this.getCourse(null);
    },
    methods: {
        // 课程查询
        getCourse(content) {
            courseInfo(content)
                .then((res) => {
                    this.loading=false
                    this.courseList = res.rows.map((item) => ({
                        ...item,
                        percentage: Number(item.percentage.slice(0, 1)),
                    }));
                })
                .catch((err) => {
                    console.log(err);
                });
        },
        // 用户自行搜索
        handleSearch() {
            // 去除首尾空格
            const keyword = this.searchKeyword.trim();
            this.getCourse(keyword);
        },
        // 跳转到详情页面
        toDetail(row) {
            const attributeId = row.attributeId;
            this.$router.push({
                path: "/cousestudy",
                query: { attributeId },
            });
        },
    },
};
</script>

<style lang="scss">
@import "@/assets/css/public.scss";
.study-view {
    .search-container {
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        padding: 15px;
        margin-bottom: 20px;
        position: relative;
    }
    .courses-list {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }
    .course-card {
        background: white;
        border-radius: 12px;
        padding: 15px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        border: 1px solid #f0f0f0;
        display: flex;
        transition: transform 0.3s;
        &:hover {
            transform: translateY(-3px);
        }
        .course-thumb {
            width: 80px;
            height: 80px;
            border-radius: 10px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 24px;
            margin-right: 15px;
            flex-shrink: 0;
            .fa-traffic-light:before {
                content: "\f637";
            }
            .fas {
                font-family: "Font Awesome 6 Free";
                font-weight: 600px;
            }
        }
        .course-content {
            flex: 1;
        }
        .course-title {
            font-size: 16px;
            font-weight: 600;
            margin-bottom: 6px;
            display: flex;
            align-items: center;
            .course-badge {
                background: #4caf50;
                color: white;
                font-size: 10px;
                padding: 2px 6px;
                border-radius: 10px;
                margin-left: 8px;
            }
        }
        .course-description {
            font-size: 12px;
            color: #666;
            margin-bottom: 10px;
            line-height: 1.4;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
        }
        .course-meta {
            display: flex;
            justify-content: space-between;
            font-size: 11px;
            color: #999;
            margin-bottom: 8px;
        }
        .course-progress {
            margin-top: 8px;
        }
        .progress-label {
            font-size: 11px;
            color: #666;
            margin-bottom: 4px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
    }
}
</style>
