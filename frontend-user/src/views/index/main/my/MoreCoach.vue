<template>
    <div class="more-coach-view all">
        <div class="header">
            <router-link to="reservation" tag="div" class="back-btn"
                >←</router-link
            >
            <div class="header-title">更多教练</div>
            <div class="header-right">📋</div>
        </div>
        <div
            class="coach-card selected"
            v-for="(coach, index) in moreCoachList"
            :key="index"
        >
            <div class="coach-avatar">{{coach.avatar}}</div>
            <div class="coach-info">
                <div class="coach-name">{{ coach.instructorName }}</div>
                <div class="coach-details">
                    教龄：{{ coach.teachingYears }} | {{ coach.goodSubject }}专长
                </div>
                <div class="coach-rating">
                    <span class="star">
                        <!-- //TODO -->
                        <i class="el-icon-star-on"></i>
                        <i class="el-icon-star-on"></i>
                        <i class="el-icon-star-on"></i>
                        <i class="el-icon-star-on"></i>
                        <i class="el-icon-star-on"></i>
                        <!-- <i :class="`el-icon-star-on ${coach.score>0?'el-star':''}`"></i>
                                  <i :class="`el-icon-star-on ${coach.score>0?'el-star':''}`"></i>
                                  <i :class="`el-icon-star-on ${coach.score>0?'el-star':''}`"></i>
                                  <i :class="`el-icon-star-on ${coach.score>0?'el-star':''}`"></i>
                                  <i :class="`el-icon-star-on ${coach.score>0?'el-star':''}`"></i> -->
                    </span>
                    <span class="rating-text">4.8分</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { moreCoachInfo } from "@/utils/project/moreCoach.js";
export default {
    data() {
        return {
            moreCoachList: [],
        };
    },
    methods: {},
    created() {
        moreCoachInfo()
            .then((res) => {
                this.moreCoachList = res.data.map(item=>({
                    ...item,
                    avatar:item.instructorName.slice(0,1)
                }));
            })
            .catch((err) => {
                alert(err);
            });
    },
};
</script>

<style lang="scss">
@import "@/assets/css/public.scss";
.coach-card {
    margin-top: 12px;
    background: #fff;
    border: 2px solid #f0f0f0;
    border-radius: 12px;
    padding: 15px;
    display: flex;
    align-items: center;
    transition: all 0.3s;
    position: relative;
    &:hover {
        transform: translateY(-3px);
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
    }
    &.selected {
        border-color: #667eea;
        background: #f8f9ff;
    }
    .coach-avatar {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #667eea, #764ba2);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 20px;
        margin-right: 15px;
        flex-shrink: 0;
    }
    .coach-info {
        flex: 1;
        .coach-name {
            font-size: 16px;
            font-weight: 600;
            color: #333;
            margin-bottom: 5px;
        }
        .coach-details {
            font-size: 12px;
            color: #666;
            line-height: 1.4;
        }
        .coach-rating {
            display: flex;
            align-items: center;
            margin-top: 5px;
            .star {
                .el-star {
                    color: #ffd700;
                }
            }
            .rating-text {
                font-size: 12px;
                color: #666;
            }
        }
    }
}
</style>
