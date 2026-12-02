<template>
  <div class="person-view">
    <header-view :htext="'个人中心'"></header-view>
    <div class="role-selector">
      <label for="userRole">当前角色：</label>
      <select name="" id="userRole">
        <option value="教练">教练</option>
        <option value="管理员">管理员</option>
      </select>
    </div>
    <div class="schedule-card">
      <div class="schedule-title">时间规则安排</div>
      <div class="schedule-controls">
        <div class="month-selector">
          <button class="month-nav" @click="changeMonth(-1)">&lt;上月</button>
          <div class="current-month">{{ year }}年{{ month }}月</div>
          <button class="month-nav" @click="changeMonth(1)">下月&gt;</button>
        </div>
        <div class="copy-schedule-btn">延续上月安排</div>
      </div>
      <div class="schedule-legend">
        <div class="legend-item">
          <div class="legend-color" style="background: #27ae60"></div>
          <span>可预约时段</span>
        </div>
        <div class="legend-item">
          <div class="legend-color" style="background: #e74c3c"></div>
          <span>已有预约时段</span>
        </div>
        <div class="legend-item">
          <div
            class="legend-color"
            style="background: white; border: 1px solid #e1e8ed"
          ></div>
          <span>不可预约时段</span>
        </div>
        <div style="margin-left: 20px; font-size: 12px; color: #7f8c8d">
          提示：拖拽选择时间段，点击已选时间段可删除
        </div>
      </div>
      <div class="table-wrapper">
        <table class="schedule-table">
          <thead>
            <tr>
              <th class="time-label">时间</th>
              <th v-for="d in daysInMonth" :key="d">
                {{ d }}<br />{{ weekDay(d) }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="t in timeAxis" :key="t.index">
              <td class="time-label">{{ t.label }}</td>
              <!-- //TODO:画板的拖动效果 -->
              <td
                v-for="d in daysInMonth"
                :key="cellKey(t.index, d - 1)"
                :class="cellClass(t.index, d - 1)"
                @click="toggleCell(t.index, d - 1)"
              ></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import HeaderView from "@/components/mycomponents/HeaderView.vue";
import { arrangeTime } from "@/utils/project/person.js";
export default {
  data() {
    return {
      today: new Date(2026, 0),
      todayFormat: "",
      selecting: false,
      selectStart: null,
      // 选择可预约的数组
      selected: [], // 改成数组
      // 已预约的数组
      booked: [0, 32, 64, 128], // 也改成数组
      // 不可预约的数组
      disabled: [],
    };
  },
  created() {
    // 初始化 todayFormat
    this.todayFormat = this.formatYearMonth(this.today);
    this.fetchSchedule();
  },

  methods: {
    // 获取时间安排
    fetchSchedule() {
      arrangeTime(this.todayFormat).then((res) => {
        console.log(res);
      });
    },
    // 时间转化
    formatYearMonth(timeStr) {
      const date = new Date(timeStr);
      return `${date.getFullYear()}年${date.getMonth() + 1}月`;
    },
    // 二维转一维key=行号 × 总列数 + 列号
    cellKey(timeIdx, dayIdx) {
      return timeIdx * this.daysInMonth + dayIdx; // 唯一键
    },
    // 单元格的取消与确定
    toggleCell(tIdx, dIdx) {
      const key = this.cellKey(tIdx, dIdx);
      const index = this.selected.indexOf(key);
      if (index > -1) {
        this.selected.splice(index, 1); // 响应式删除
      } else {
        this.selected.push(key); // 响应式添加
      }
    },
    // 为单元格加上类名
    cellClass(tIdx, dIdx) {
      const key = this.cellKey(tIdx, dIdx);
      if (this.booked.includes(key)) return "booked";
      if (this.disabled.includes(key)) return "disabled";
      if (this.selected.includes(key)) return "selected";
      return "can";
    },
    // 月份的点击事件
    changeMonth(d) {
      this.today = new Date(
        this.today.getFullYear(),
        this.today.getMonth() + d
      );
      this.todayFormat = this.formatYearMonth(this.today);
      this.selected = [];
      this.fetchSchedule();
    },
    // 返回 “一/二/三…”
    weekDay(d) {
      const wd = ["日", "一", "二", "三", "四", "五", "六"];
      return wd[new Date(this.year, this.month - 1, d).getDay()];
    },
  },
  computed: {
    year() {
      return this.today.getFullYear();
    },
    month() {
      return this.today.getMonth() + 1;
    },
    daysInMonth() {
      return new Date(this.year, this.month, 0).getDate();
    },

    // 计算时间段
    timeAxis() {
      const arr = [];
      for (let h = 4; h < 24; h++) {
        const start = `${String(h).padStart(2, "0")}:00`;
        const end = `${String(h + 1).padStart(2, "0")}:00`;
        arr.push({ label: `${start}-${end}`, index: h - 4 });
      }
      return arr;
    },
  },
  components: { HeaderView },
};
</script>

<style lang="scss">
.person-view {
  .role-selector {
    margin-bottom: 20px;
    #userRole {
      padding: 8px 12px;
      border: 1px solid #e1e8ed;
      border-radius: 6px;
      font-size: 14px;
    }
  }
  .schedule-card {
    background: white;
    border-radius: 12px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    padding: 30px;
    overflow: auto;
    margin-bottom: 30px;
  }
  .schedule-title {
    font-size: 18px;
    font-weight: 600;
    color: #2c3e50;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .schedule-controls {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    .month-selector {
      display: flex;
      align-items: center;
      gap: 10px;
      .month-nav {
        background: #3498db;
        color: white;
        border: none;
        border-radius: 6px;
        padding: 8px 12px;
        cursor: pointer;
        font-size: 14px;
        transition: background 0.3s;
      }
      .current-month {
        font-size: 16px;
        font-weight: 600;
        color: #2c3e50;
        min-width: 120px;
        text-align: center;
      }
    }
    .copy-schedule-btn {
      background: #f39c12;
      color: white;
      border: none;
      border-radius: 6px;
      padding: 8px 16px;
      cursor: pointer;
      font-size: 14px;
      transition: background 0.3s;
    }
  }
  .schedule-legend {
    display: flex;
    gap: 20px;
    margin-bottom: 15px;
    font-size: 12px;
    .legend-item {
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .legend-color {
      width: 16px;
      height: 16px;
      border-radius: 3px;
    }
  }
  .table-wrapper {
    overflow: auto; // 横向滚动条只在这里出现
    max-height: 60vh;
  }
  .schedule-table {
    .time-slot {
      width: 100%;
      height: 35px;
      border: none;
      background: white;
      cursor: pointer;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    table-layout: fixed;
    min-width: 1200px;
    width: 100%;
    border-collapse: collapse;
    margin-top: 15px;
    font-size: 12px;
    user-select: none;
    td {
      padding: 0;
      border: 1px solid #e1e8ed;
      text-align: center;
      position: relative;
      height: 35px;
      cursor: pointer;
      &.booked {
        background: rgb(231, 76, 60);
        cursor: not-allowed;
      }
      &.disabled {
        background: white;
        cursor: not-allowed;
      }
      &.selected {
        background: rgb(39, 174, 96);
        color: #fff;
      }
      &.can {
        background: #fff;
        cursor: pointer;
      }
    }
    th {
      width: 45px;
      background: #f8f9fa;
      padding: 10px 8px;
      text-align: center;
      font-weight: 600;
      color: #2c3e50;
      border: 1px solid #e1e8ed;
      position: sticky;
      top: 0;
      z-index: 10;
    }
    .time-label {
      background: #f8f9fa;
      font-weight: 600;
      color: #2c3e50;
    }
  }
}
</style>
