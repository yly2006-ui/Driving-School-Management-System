<template>
    <div class="search-section">
        <div class="search-row">
            <input
                type="text"
                :placeholder="content"
                class="search-input"
                @input="$emit('update:userWord',$event.target.value)"
            />
            <select name="state" id="" class="filter-select"  @change="$emit('update:state', $event.target.value)">
                <option
                    v-for="(s, index) in item"
                    :key="index"
                    :value="s.value"
                >
                    {{ s.label }}
                </option>
            </select>
            <select name="subject" id="" class="filter-select" @change="$emit('update:otherState',$event.target.value)">
                 <option
                    v-for="(m, index) in subject"
                    :key="index"
                    :value="m.value"
                >
                    {{ m.label }}
                </option>
            </select>
            <slot name="sreachbtn" :search='handleSearch'></slot>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        content:{
            type:String,
            default:''
        },
        item: {
            type: Array,
            default:() => ([])
        },
        subject:{
            type:Array,
            default:() => ([])
        },
        userWord:{
            type:String,
            default:''
        },
        state:{
            type:String,
            default:''
        },
        otherState:{
            type:String,
            default:""
        }
    },
    data() {
        return {};
    },
    methods:{
        handleSearch(){
            this.$emit('search')
        }
    }
};
</script>

<style lang="scss">
.search-section {
    background: white;
    border-radius: 12px;
    padding: 20px;
    margin-bottom: 20px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    .search-row {
        display: flex;
        gap: 15px;
        align-items: center;
        .search-input {
            flex: 1;
            padding: 10px 15px;
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            font-size: 14px;
        }
    }
    .filter-select {
        padding: 10px 15px;
        border: 1px solid #e0e0e0;
        border-radius: 8px;
        font-size: 14px;
        background: white;
    }
    
}
</style>
