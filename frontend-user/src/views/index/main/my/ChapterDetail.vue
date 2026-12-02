<template>
    <div class="all chapterDetail-view">
        <div class="header">
            <div class="back-btn" @click="goBack">←</div>
            <div class="header-title">{{ sectionDetailList.contectName }}</div>
            <div class="header-right">📖</div>
        </div>
        <!-- 内容 -->
        <div class="section-info">
            <div class="section-header">
                <div class="section-icon">📖</div>
                <div class="section-details">
                    <div class="section-name">
                        {{ sectionDetailList.contectName }}
                    </div>
                    <div class="section-meta">
                        <span>{{ sectionDetailList.contentTime }}分钟</span>
                        <span>
                            <span class="completed-badge">
                                <i class="el-icon-view"></i>
                                <span>已查看</span>
                            </span>
                        </span>
                    </div>
                </div>
            </div>
        </div>
        <div class="content-section">
            <div class="content-header">
                <div class="content-title">
                    {{ parsedContent[0]?.content || "" }}
                </div>
                <div class="content-subtitle">
                    {{ parsedContent[1]?.content || "" }}
                </div>
            </div>
            <div class="content-body">
                <div class="content-text">
                    <div
                        v-for="(item, index) in parsedContent.slice(2)"
                        :key="index"
                    >
                        <h4 v-if="item.type === 'h1'">{{ item.content }}</h4>
                        <p v-else-if="item.type === 'h2'">
                            {{ item.content }}
                        </p>
                        <p v-else-if="item.type === 'p'">{{ item.content }}</p>
                    </div>
                </div>
                <div class="content-media">
                    <div class="media-placeholder">
                        <img
                            v-if="mediaType === 'image'"
                            :src="mediaUrl"
                            alt=""
                        />
                        <video
                            v-else-if="mediaType === 'video'"
                            :src="mediaUrl"
                            controls
                            preload="metadata"
                            style="width: 100%; border-radius: 8px"
                        >
                            您的浏览器不支持视频播放。
                        </video>
                        <i v-else>📷</i>
                    </div>
                    <div class="media-caption">
                        {{ sectionDetailList.videoExplain }}
                    </div>
                </div>
            </div>
        </div>
        <!-- 按钮 -->
        <div class="bottom-actions detail">
            <button class="action-btn btn-back" @click="backPreviouPage">
                ←上一页
            </button>
            <button class="action-btn btn-next" @click="toNextPage">
                →下一节
            </button>
        </div>
    </div>
</template>

<script>
import { sectionDetail } from "@/utils/project/study.js";
export default {
    data() {
        return {
            contentId: null,
            sectionDetailList: [],
            // 文本
            parsedContent: [],
            // 图片与视频的区分
            mediaType: "",
            mediaUrl: "",
            // 上一页的id
            prevContentId: null,
            // 下一页的id
            nextContentId: null,
        };
    },
    created() {
        this.contentId = this.$route.query.contentId;
        this.obtainDetail(this.contentId);
    },
    methods: {
        // 小节详情
        obtainDetail(contentId) {
            sectionDetail(contentId)
                .then((res) => {
                    const baseUrl =
                        "http://mashang.eicp.vip:5555/ms_stu_pro339";
                    let { data } = res;
                    this.sectionDetailList = data;
                    this.prevContentId = data.prevContentId;
                    this.nextContentId = data.nextContentId;
                    this.parsedContent = this.parseMarkdown(data.courseContect);
                    const url = data.ipstructionalVideo;
                    const urlDisplay = baseUrl + url;
                    this.mediaUrl = urlDisplay || "";
                    this.mediaType = this.getMediaType(url);
                })
                .catch((err) => {
                    console.log(err);
                });
        },
        // 返回上一页
        backPreviouPage() {
            if (this.prevContentId == null) {
                this.$message.warning("当前已是第一节");
            } else {
                this.obtainDetail(this.prevContentId);
            }
        },
        // 去下一页
        toNextPage() {
            if (this.nextContentId == null) {
                this.$message.warning("当前已是最后一节");
            } else {
                this.obtainDetail(this.nextContentId);
            }
        },
        // 解析文本
        parseMarkdown(text) {
            if (!text) return [];
            const lines = text.replace(/\\n/g, "\n").split("\n");
            const result = [];

            lines.forEach((line) => {
                line = line.trim();
                if (!line) return;
                const headerMatch = line.match(/^(#{1,2})\s+(.+)$/);

                if (headerMatch) {
                    const hashes = headerMatch[1];
                    const title = headerMatch[2];
                    if (hashes.length === 1) {
                        result.push({ type: "h1", content: title });
                    } else {
                        result.push({ type: "h2", content: title });
                    }
                } else {
                    result.push({ type: "p", content: line });
                }
            });
            return result;
        },
        // 解析媒体
        getMediaType(url) {
            if (!url) return "";
            const lowerUrl = url.toLowerCase();
            if (
                lowerUrl.endsWith(".mp4") ||
                lowerUrl.endsWith(".avi") ||
                lowerUrl.endsWith(".mov") ||
                lowerUrl.endsWith(".m3u8") ||
                lowerUrl.includes("video") ||
                lowerUrl.includes(".flv")
            ) {
                return "video";
            }

            if (
                lowerUrl.endsWith(".jpg") ||
                lowerUrl.endsWith(".jpeg") ||
                lowerUrl.endsWith(".png") ||
                lowerUrl.endsWith(".gif") ||
                lowerUrl.endsWith(".webp")
            ) {
                return "image";
            }

            return "image";
        },
        //返回上一页
        goBack() {
            this.$router.go(-1);
        },
    },
};
</script>

<style lang="scss">
@import "@/assets/css/public.scss";
.chapterDetail-view {
    .section-info {
        padding: 20px;
        background: white;
        border-bottom: 8px solid #f5f5f5;
        .section-header {
            display: flex;
            align-items: center;
            margin-bottom: 15px;
            .section-icon {
                width: 50px;
                height: 50px;
                border-radius: 10px;
                background: linear-gradient(135deg, #667eea, #764ba2);
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-size: 20px;
                margin-right: 15px;
            }
            .section-details {
                flex: 1;
                .section-name {
                    font-size: 16px;
                    font-weight: 600;
                    margin-bottom: 5px;
                }
                .section-meta {
                    display: flex;
                    gap: 15px;
                    font-size: 12px;
                    color: #999;
                    .completed-badge {
                        display: inline-flex;
                        align-items: center;
                        gap: 5px;
                        background: #e8f5e8;
                        color: #27ae60;
                        padding: 4px 8px;
                        border-radius: 12px;
                        font-size: 12px;
                        font-weight: 500;
                    }
                }
            }
        }
    }
    .detail {
        display: flex;
        gap: 10px;
        .btn-back {
            background: #6c757d;
            color: white;
            &:hover {
                background: #5a6268;
                transform: translateY(-2px);
            }
        }
        .btn-next {
            background: #667eea;
            color: white;
            &:hover {
                background: #5a70d4;
                transform: translateY(-2px);
            }
        }
    }
    .content-section {
        padding: 20px;
        padding-bottom: 100px;
        .content-header {
            margin-bottom: 20px;
            .content-title {
                font-size: 18px;
                font-weight: 600;
                color: #333;
                margin-bottom: 8px;
            }
            .content-subtitle {
                font-size: 14px;
                color: #666;
                margin-bottom: 15px;
            }
        }
        .content-body {
            line-height: 1.6;
            .content-text {
                font-size: 14px;
                color: #333;
                margin-bottom: 20px;
                h4 {
                    font-size: 16px;
                    font-weight: 600;
                    color: #333;
                    margin: 15px 0 10px 0;
                }
                ul {
                    margin: 10px 0;
                    padding-left: 20px;
                    li {
                        margin-bottom: 8px;
                        color: #555;
                    }
                }
            }
            .content-media {
                background: #f8f9fa;
                border-radius: 12px;
                padding: 20px;
                text-align: center;
                margin: 20px 0;
                .media-placeholder {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    height: 150px;
                    background: #e9ecef;
                    border-radius: 8px;
                    margin-bottom: 10px;
                    color: #666;
                }
                i {
                    font-size: 48px;
                    margin-bottom: 10px;
                }

                .media-caption {
                    font-size: 12px;
                    color: #666;
                    font-style: italic;
                }
            }
        }
    }
}
</style>
