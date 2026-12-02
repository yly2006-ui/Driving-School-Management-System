<template>
    <div class="pay-view">
        <div class="header-other">
            <router-link to="/mine" tag="div" class="back-btn">←</router-link>
            <div class="header-title">缴费</div>
        </div>
        <div class="form-container">
            <!-- 缴费项目 -->
            <div class="form-group">
                <label class="form-label">缴费项目</label>
                <div class="payment-items">
                    <div
                        :class="`payment-item ${
                            payAtive === index ? 'selected' : ''
                        }`"
                        @click="whetherselected(index,paymentType[index].price)"
                        v-for="(item, index) in paymentType"
                        :key="index"
                    >
                        <div class="payment-item-icon">{{ item.icon }}</div>
                        <div class="payment-item-title">{{ item.title }}</div>
                        <div class="payment-item-price">¥{{ item.price }}</div>
                    </div>
                    
                </div>
            </div>
            <!-- 自定义输入 -->
            <div class="custom-item" v-show="customshow">
                <div class="form-group">
                    <label for="" class="form-label">自定义项目名称</label>
                    <el-input
                        v-model="input1"
                        size="medium"
                        placeholder="请输入项目名称"
                    ></el-input>
                </div>
                <div class="form-group">
                    <label for="" class="form-label">自定义金额</label>
                    <el-input
                        size="medium"
                        v-model="input2"
                        type="number"
                        @input="price = input2"
                        placeholder="请输入金额"
                    ></el-input>
                </div>
            </div>
            <!-- 金额显示 -->
            <div class="amount-display">
                <div class="amount-label">应缴金额</div>
                <div class="amount-value">¥{{price}}</div>
            </div>
            <!-- 详细说明 -->
            <div class="form-group">
                <label class="form-label">详细说明</label>
                <textarea
                    class="form-textarea"
                    placeholder="请输入缴费详细说明（选填）"
                ></textarea>
            </div>
            <button class="pay-btn" :disabled="btnisuse">立即缴费</button>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            paymentType: [
                { icon: "🚗", title: "学车费用", price: "3800" },
                { icon: "⛽", title: "油费", price: "200" },
                { icon: "📝", title: "考试费", price: "500" },
                { icon: "✏️", title: "自定义", price: "自定义金额" },
            ],
            // 缴费的高度状态
            payAtive: null,
            // 费用
            price:'0',
            input1: "",
            input2: "",
            // 自定义
            customshow:false,
            // 按钮是否被禁用
            btnisuse:true
        };
    },
    methods: {
        whetherselected(index,p) {
            this.btnisuse=false
            this.payAtive = index;
            this.price=index==3?'0':p
            if(index==3){
                this.customshow=true
            }else{
                this.customshow=false
            }
        },
    },
};
</script>

<style lang="scss">
@import "@/assets/css/public.scss";
.pay-view {
    .form-container {
        padding: 20px;
        padding-bottom: 100px;
        .form-group {
            margin-bottom: 20px;
            .form-label {
                display: block;
                font-size: 14px;
                color: #2c3e50;
                margin-bottom: 8px;
            }
            .payment-items {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 10px;
                margin-bottom: 20px;
                .payment-item {
                    border: 2px solid #e0e0e0;
                    border-radius: 8px;
                    padding: 15px;
                    text-align: center;
                    cursor: pointer;
                    transition: all 0.3s;
                    background: white;
                    &.selected {
                        border-color: #667eea;
                        background: #f8f9ff;
                    }
                    .payment-item-icon {
                        font-size: 24px;
                        margin-bottom: 8px;
                    }
                    .payment-item-title {
                        font-size: 14px;
                        font-weight: 500;
                        color: #2c3e50;
                        margin-bottom: 4px;
                    }
                }
            }
            .form-textarea {
                width: 100%;
                padding: 12px;
                border: 1px solid #e0e0e0;
                border-radius: 8px;
                font-size: 14px;
                color: #2c3e50;
                resize: vertical;
                box-sizing: border-box;
                min-height: 80px;
                transition: border-color 0.3s;
                &:focus {
                    outline: none;
                    border-color: #667eea;
                }
            }
        }
        .amount-display {
            background: linear-gradient(135deg, #667eea, #764ba2);
            border-radius: 12px;
            padding: 20px;
            text-align: center;
            color: white;
            margin-bottom: 20px;
            .amount-value {
                font-size: 32px;
                font-weight: 700;
            }
            .amount-label {
                font-size: 14px;
                opacity: 0.8;
                margin-bottom: 5px;
            }
        }
        .pay-btn {
            display: block;
            width: 100%;
            padding: 16px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
            margin-top: 20px;
            &:disabled {
                background: #bdc3c7;
                cursor: not-allowed;
                transform: none;
                box-shadow: none;
            }
        }
        .custom-item {
            background: #f8f9fa;
            border-radius: 8px;
            padding: 15px;
            margin-bottom: 20px;
            .form-group {
                margin-bottom: 20px;
                .form-label {
                    display: block;
                    font-size: 14px;
                    color: #2c3e50;
                    margin-bottom: 8px;
                    font-weight: 500;
                }
                .el-input__inner {
                    border-radius: 8px;
                }
            }
        }
    }
}
</style>
