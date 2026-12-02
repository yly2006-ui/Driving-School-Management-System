<template>
    <div class="container">
        <div class="header">
            <div class="header-title">{{htext}}</div>
            <slot name="info"></slot>
        </div>
    </div>
</template>

<script>
export default {
     props: {
        htext: {
            type: String,
            default: '',
        },
    },
    data() {
        return {};
    },
};
</script>

<style lang="scss">
.container {
    .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 30px;
        padding: 20px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        .header-title {
            font-size: 24px;
            font-weight: 600;
            color: #2c3e50;
        }
    }
}
</style>
