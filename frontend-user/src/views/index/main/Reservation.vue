<template>
    <div class="reservation-view">
        <div class="header">
            <router-link to="home" tag="div" class="back-btn">←</router-link>
            <div class="header-title">预约练车</div>
            <div class="header-right">📋</div>
        </div>
        <!-- 内容 -->
        <div class="content">
            <div class="section">
                <div class="section-title">选择科目</div>
                <div class="subject-selector">
                    <div
                        :class="`subject-btn ${
                            activeSubject == 'k2' ? 'active' : ''
                        }`"
                        @click="showactive('k2')"
                    >
                        <span class="subject-icon">🚗</span>
                        <span>科目二</span>
                    </div>
                    <div
                        :class="`subject-btn ${
                            activeSubject == 'k3' ? 'active' : ''
                        }`"
                        @click="showactive('k3')"
                    >
                        <span class="subject-icon">🛣️</span>
                        <span>科目三</span>
                    </div>
                </div>
            </div>
            <div class="section">
                <div class="section-title">选择教练</div>
                <div class="coach-list">
                    <!-- 教练 -->
                    <div class="coach-card selected">
                        <div class="coach-avatar">李</div>
                        <div class="coach-info">
                            <div class="coach-name">李教练（我的教练）</div>
                            <div class="coach-details">
                                3年教学经验 | 科目二、科目三专长
                            </div>
                            <div class="coach-rating">
                                <span class="star">
                                    <!-- //TODO -->
                                    <i class="el-icon-star-on"></i>
                                    <i class="el-icon-star-on"></i>
                                    <i class="el-icon-star-on"></i>
                                    <i class="el-icon-star-on"></i>
                                    <i class="el-icon-star-on"></i>
                                    <!-- <i :class="`el-icon-star-on ${item.score>0?'el-star':''}`"></i>
                                  <i :class="`el-icon-star-on ${item.score>0?'el-star':''}`"></i>
                                  <i :class="`el-icon-star-on ${item.score>0?'el-star':''}`"></i>
                                  <i :class="`el-icon-star-on ${item.score>0?'el-star':''}`"></i>
                                  <i :class="`el-icon-star-on ${item.score>0?'el-star':''}`"></i> -->
                                </span>
                                <span class="rating-text">4.8分</span>
                            </div>
                        </div>
                    </div>
                    <!-- ai -->
                    <div class="ai-recommend-btn">
                        <span class="ai-title" @click="aiVisible = true">
                            <span>🤖 AI智能推荐</span>
                            <span class="llicon">✨</span>
                        </span>
                    </div>
                    <div class="more-coaches">
                        <span class="more-title">
                            <router-link tag="span" to="/morecoach"> 👥 查看更多教练 </router-link>
                            <span class="llicon">→</span>
                        </span>
                    </div>
                </div>
            </div>
            <div class="section">
                <div class="section-title">选择日期</div>
                <div class="date-selector">
                    <div class="date-tabs">
                        <div
                            :class="`date-tab ${
                                activeIndex === index ? 'active' : ''
                            }`"
                            v-for="(item, index) in dateList"
                            :key="index"
                            @click="isactive(index)"
                        >
                            <div style="font-weight: 600">{{ item.label }}</div>
                            <div style="font-size: 12px">{{ item.date }}</div>
                        </div>
                    </div>
                    <div class="time-slots">
                        <div
                            :class="[
                                'time-slot',
                                {
                                    selected: resTime.some(
                                        (r) => r.dateTimeIndex === index
                                    ),
                                },
                            ]"
                            v-for="(item, index) in timeAiax"
                            @click="toggletime(index)"
                            :key="index"
                        >
                            {{ item.label }}
                        </div>
                    </div>
                </div>
            </div>
            <div class="section">
                <div class="section-title">车辆信息</div>
                <div class="vehicle-info">
                    <div class="vehicle-item">
                        <span class="vehicle-label">车牌号</span>
                        <span class="vehicle-value">京A·12345</span>
                    </div>
                    <div class="vehicle-item">
                        <span class="vehicle-label">车型</span>
                        <span class="vehicle-value">大众朗逸</span>
                    </div>
                    <div class="vehicle-item">
                        <span class="vehicle-label">颜色</span>
                        <span class="vehicle-value">白色</span>
                    </div>
                    <div class="vehicle-item">
                        <span class="vehicle-label">状态</span>
                        <span class="vehicle-value">
                            <span class="vehicle-status status-available"
                                >正常使用</span
                            >
                        </span>
                    </div>
                </div>
            </div>
            <div class="summary-card">
                <div class="summary-title">预约摘要</div>
                <div class="summary-item">
                    <div class="summary-label">科目：</div>
                    <div class="highlight">科目二</div>
                </div>
                <div class="summary-item">
                    <div class="summary-label">教练：</div>
                    <div class="highlight">李教练</div>
                </div>
                <div class="summary-item">
                    <div class="summary-label">时间：</div>
                    <div class="highlight">12月20日 08:00-09:00</div>
                </div>
                <div class="summary-item">
                    <div class="summary-label">车辆：</div>
                    <div class="highlight">京A·12345 (大众朗逸)</div>
                </div>
            </div>
            <button class="submit-btn">确认预约</button>
        </div>
        <!-- ai弹窗 -->
        <div class="ai-dialog">
            <el-dialog
                title="🤖 AI智能推荐"
                :visible.sync="aiVisible"
                width="24%"
                :lock-scroll="true"
            >
                <div class="dialog-body-scroll">
                    <div class="ai-step">
                        <div class="ai-step-title">1. 选择预约日期</div>
                        <div class="ai-date-grid">
                            <div
                                :class="`ai-date-item ${
                                    activeAiIndex === index ? 'selected' : ''
                                }`"
                                v-for="(item, index) in dateList"
                                :key="index"
                                @click="toggleAiTime(index)"
                            >
                                <div>{{ item.label }}</div>
                                <div>{{ item.date }}</div>
                            </div>
                        </div>
                    </div>
                    <div class="ai-step" v-show="isdisplay1">
                        <div class="ai-step-title">2. 选择时段方式</div>
                        <div class="ai-time-options">
                            <div
                                :class="`ai-time-option ${
                                    selectedType == 'cus' ? 'selected' : ''
                                }`"
                                @click="definition('cus')"
                            >
                                <span>🕐 自定义选择时段</span>
                                <span>→</span>
                            </div>
                            <div
                                :class="`ai-time-option ${
                                    selectedType == 'ai' ? 'selected' : ''
                                }`"
                                @click="definition('ai')"
                            >
                                <span>🤖 AI智能生成低峰时段</span>
                                <span>→</span>
                            </div>
                        </div>
                    </div>
                    <div class="ai-step" v-if="selectedType == 'cus'">
                        <div class="ai-step-title">3. 选择时段</div>
                        <div class="ai-time-slots">
                            <div
                                :class="[
                                    'ai-time-slot',
                                    {
                                        selected: aiTime.some(
                                            (r) => r.aiTimeIndex === index
                                        ),
                                    },
                                ]"
                                v-for="(item, index) in timeAiax"
                                @click="airecommendTime(index, 'cus')"
                                :key="index"
                            >
                                {{ item.label }}
                            </div>
                        </div>
                    </div>
                    <div class="ai-step" v-if="selectedType == 'ai'">
                        <div class="ai-step-title">3. AI推荐低峰时段</div>
                        <div @click="aiperiod">
                            <button class="ai-generate-btn" v-if="status === 0">
                                🤖 生成推荐时段
                            </button>
                            <button
                                class="ai-generate-btn"
                                v-else-if="status == 1"
                            >
                                🤖 正在生成...
                            </button>
                            <button class="ai-generate-btn" v-else>
                                ✅ 已生成推荐时段
                            </button>
                        </div>
                        <div class="ai-time-slots" v-if="status == 2">
                            <div
                                :class="[
                                    'ai-time-slot',
                                    {
                                        selected: aiLowTime.some(
                                            (r) => r.aiTimeIndex === index
                                        ),
                                    },
                                ]"
                                @click="airecommendTime(index, 'ai')"
                                v-for="(item, index) in aiTimeAias"
                                :key="index"
                            >
                                {{ item.label }}
                            </div>
                        </div>
                    </div>
                </div>
                <span slot="footer" class="dialog-footer">
                    <button
                        class="ai-confirm-btn"
                        @click="sureRecommend"
                        :disabled="
                            aiTime.length === 0 && aiLowTime.length === 0
                        "
                    >
                        确定推荐
                    </button>
                </span>
            </el-dialog>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            // 科目
            activeSubject: "k2",
            // ai弹窗
            aiVisible: false,
            // 日期的高度状态
            activeIndex: 0,
            // ai日期
            activeAiIndex: null,
            activeDate: null,
            // 预约时间的数组
            resTime: [],
            //时段方式的show
            isdisplay1: false,
            // 选择的时段方式
            selectedType: "",

            status: 0,
            t1: null,
            // ai推荐的自定义的时段的数组
            aiTime: [],
            // ai推荐的时段低风时段的数组
            aiLowTime: [],
            // 临时的数据
            aiTimeAias: [{ label: "09:00-10:00", index: 0 }],
        };
    },
    methods: {
        // 科目
        showactive(item) {
            this.activeSubject = item;
        },
        // 日期
        isactive(index) {
            this.activeIndex = index;
            this.activeDate = this.dateList[index];
        },
        // 时间
        toggletime(index) {
            const alreadySelected = this.resTime.some(
                (r) => r.dateTimeIndex === index
            );
            if (!alreadySelected && this.willBreakContinuous(index)) {
                this.$message.warning("请选择连续时段！");
                return;
            }

            if (alreadySelected) {
                // 如果已存在就取消选中，删掉
                this.resTime = this.resTime.filter(
                    (item) => item.dateTimeIndex !== index
                );
            } else {
                this.resTime.push({ dateTimeIndex: index });
            }
        },
        // 判断点击的时间是否连续
        willBreakContinuous(idx) {
            if (this.resTime.length === 0) return false;
            // 取出已选的最小、最大下标
            const idxs = this.resTime.map((r) => r.dateTimeIndex);
            const min = Math.min(...idxs);
            const max = Math.max(...idxs);

            // 新点下标必须“紧贴”左侧或右侧才算连续
            return idx !== min - 1 && idx !== max + 1;
        },
        // ai的时间点击事件
        toggleAiTime(index) {
            this.activeAiIndex = index;
            this.isdisplay1 = true;
        },
        // 自定义的时段
        definition(text) {
            this.selectedType = text;
            if (text == "cus") {
                this.isdisplay2 = true;
            }
        },
        //ai生成按钮
        aiperiod() {
            if (this.status !== 0) return;
            this.status = 1;
            this.t1 = setTimeout(() => {
                this.status = 2;
            }, 2000);
        },
        // ai生成的时段
        airecommendTime(index, text) {
            if (text == "cus") {
                const alreadySelected = this.aiTime.some(
                    (r) => r.aiTimeIndex === index
                );
                if (alreadySelected) {
                    this.aiTime = this.aiTime.filter(
                        (item) => item.aiTimeIndex !== index
                    );
                } else {
                    this.aiTime.push({ aiTimeIndex: index });
                }
            } else if (text == "ai") {
                const alreadySelected = this.aiLowTime.some(
                    (r) => r.aiTimeIndex === index
                );
                if (alreadySelected) {
                    this.aiTime = this.aiLowTime.filter(
                        (item) => item.aiTimeIndex !== index
                    );
                } else {
                    this.aiLowTime.push({ aiTimeIndex: index });
                }
            }
        },
        // 确定推荐
        sureRecommend() {
            this.$message({
                message: "AI推荐成功",
                type: "success",
            });
            this.aiVisible=false
        },
    },
    computed: {
        // 日期
        dateList() {
            let days = [];
            for (let i = 1; i <= 6; i++) {
                const d = new Date();
                d.setDate(d.getDate() + i);
                const week = [
                    "周日",
                    "周一",
                    "周二",
                    "周三",
                    "周四",
                    "周五",
                    "周六",
                ];
                const month = String(d.getMonth() + 1).padStart(2, "0");
                const date = String(d.getDate()).padStart(2, "0");
                days.push({
                    label:
                        i === 1 ? "明天" : i === 2 ? "后天" : week[d.getDay()],
                    date: `${month}/${date}`,
                });
            }
            return days;
        },
        // 时段
        timeAiax() {
            const arr = [];
            for (let h = 8; h < 20; h++) {
                const start = `${String(h).padStart(2, "0")}:00`;
                const end = `${String(h + 1).padStart(2, "0")}:00`;
                arr.push({ label: `${start}-${end}`, index: h - 8 });
            }
            return arr;
        },
    },
};
</script>

<style lang="scss">
@import "@/assets/css/public.scss";
@import "@/assets/css/reservation.scss";


</style>
