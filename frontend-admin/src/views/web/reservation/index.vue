<template>
  <div class="reservation-view">
    <header-view :htext="'预约管理'"></header-view>
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-title">待审核预约</div>
          <div class="stat-icon">⏳</div>
        </div>
        <div class="stat-value">{{ pending }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-title">已确认预约</div>
          <div class="stat-icon">✅</div>
        </div>
        <div class="stat-value">{{ confirm }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-title">今日完成</div>
          <div class="stat-icon">📋</div>
        </div>
        <div class="stat-value">{{ finish }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-title">已取消预约</div>
          <div class="stat-icon">❌</div>
        </div>
        <div class="stat-value">{{ cancel }}</div>
      </div>
    </div>
    <!-- 数据分析 -->
    <div class="analysis-section">
      <div class="analysis-header">
        <div class="analysis-title">📊 历史数据分析</div>
        <div class="analysis-actions" @click="nextStatus">
          <button v-if="status === 0" class="analysis-btn primary">
            AI智能分析
          </button>
          <button v-else-if="status === 1" class="analysis-btn analyzing">
            分析中...
          </button>
          <button v-else class="analysis-btn finish">分析完成</button>
        </div>
      </div>
      <!-- 主体部分 -->
      <div class="analysis-content">
        <div class="peak-time-grid">
          <!-- 左边 -->
          <div class="peak-time-card">
            <div class="peak-time-title">📈 本周预约高峰</div>
            <ul class="peak-time-list">
              <li class="peak-time-item">
                <span class="time-slot">周一 09:00-11:00</span>
                <span class="peak-level level-high">高峰</span>
              </li>
              <li class="peak-time-item">
                <span class="time-slot">周二 09:00-11:00</span>
                <span class="peak-level level-medium">高峰</span>
              </li>
            </ul>
          </div>
          <!-- 右边 -->
          <div class="peak-time-card">
            <div class="peak-time-title">📅 下周预测（AI更新）</div>
            <ul class="peak-time-list">
              <li class="peak-time-item">
                <span class="time-slot">周一 09:00-11:00</span>
                <span class="peak-level level-high">高峰</span>
              </li>
              <li class="peak-time-item">
                <span class="time-slot">周二 09:00-11:00</span>
                <span class="peak-level level-medium">高峰</span>
              </li>
            </ul>
          </div>
        </div>
        <div class="ai-recommendation">
          <div class="ai-recommendation-title">🤖 AI智能推荐</div>
          <div class="ai-recommendation-content">
            <p v-for="(item, index) in aiAnalysisContent" :key="index">
              {{ item }}
            </p>
          </div>
        </div>
      </div>
    </div>
    <!-- 标签页 -->
    <div class="tabs">
      <div
        :class="`tab ${activeIndex === index ? 'active' : ''}`"
        v-for="(item, index) in tabs"
        :key="index"
        @click="tab(index)"
      >
        {{ item }}
      </div>
    </div>
    <div class="appointments-section">
      <div class="section-header">
        <div class="section-title">预约列表</div>
        <div class="filter-controls">
          <el-input
            v-model="input"
            placeholder="搜索学员姓名或手机号..."
          ></el-input>
          <el-button type="primary" style="background-color: #667eea"
            >搜索</el-button
          >
          <el-button
            type="primary"
            style="background: #f1f2f6; border: 1px solid #e0e0e0; color: #555"
            >重置</el-button
          >
          <select name="" id="filter-select">
            <option
              :value="item.value"
              :label="item.lable"
              v-for="(item, index) in coachList"
              :key="index"
            >
              {{ item.lable }}
            </option>
          </select>
          <select name="" id="filter-select">
            <option
              :value="item.value"
              v-for="(item, index) in subjectList"
              :key="index"
              :label="item.lable"
            >
              {{ item.lable }}
            </option>
          </select>
        </div>
      </div>
      <!-- 表格内容 -->
      <div class="appointment-list">
        <div
          class="appointment-item"
          v-for="(item, index) in reservationTableList"
          :key="index"
        >
          <div class="appointment-info">
            <div class="student-avatar">{{ item.avatar }}</div>
            <div class="appointment-details">
              <h4>
                <span> {{ item.studentName }}-{{ item.subjectName }}</span>
                <span class="subject-badge">{{ item.tag }}</span>
              </h4>
              <p>
                教练：{{ item.instructorName }} 地点：{{ item.locationName }}
              </p>
              <div class="appointment-meta">
                <div class="meta-item">
                  <span>📱</span>
                  <span>{{ item.phone || maskSensitive }}</span>
                </div>
                <div class="meta-item">
                  <span>📅</span>
                  <span>{{ item.createTime }}</span>
                </div>
              </div>
            </div>
            <div class="appointment-time">{{ item.startTime }}<br /></div>
            <div :class="`status-badge ${mapStateRe(item.state)}`">
              {{ item.status }}
            </div>
            <div class="action-buttons">
              <button
                v-show="item.state == '已确认' ? false : true"
                class="btn"
                style="background: #27ae60"
                @click="pass"
              >
                通过
              </button>
              <button
                v-show="item.state == '已确认' ? false : true"
                class="btn"
                style="background: #e74c3c"
                @click="reject"
              >
                拒绝
              </button>
              <button
                class="btn"
                style="background: #667eea"
                @click="view(item)"
              >
                查看详情
              </button>
            </div>
          </div>
        </div>
        <!-- 分页器 -->
        <div class="pagination">
          <el-pagination
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :current-page="pageList.pageNum"
            :page-size="pageList.pageSize"
            background
            layout="prev, pager, next"
            :total="total"
          >
          </el-pagination>
        </div>
      </div>
      <!-- 弹窗 -->
      <el-dialog
        title="编辑教练信息"
        :visible.sync="centerDialogVisible"
        width="30%"
        center
      >
        <el-form
          label-position="right"
          label-width="80px"
          :model="reservationDialog"
          disabled
        >
          <el-form-item label="科目类型">
            <el-input v-model="reservationDialog.coachNameTpye"></el-input>
          </el-form-item>
          <el-form-item label="车辆">
            <el-input v-model="reservationDialog.coach"></el-input>
          </el-form-item>
          <el-form-item label="场地">
            <el-input v-model="reservationDialog.location"></el-input>
          </el-form-item>
          <el-form-item label="课程状态">
            <el-input v-model="reservationDialog.state"></el-input>
          </el-form-item>
          <el-form-item label="手机号码">
            <el-input v-model="reservationDialog.phoneNum"></el-input>
          </el-form-item>
          <el-form-item label="报名时间">
            <el-input v-model="reservationDialog.enrolTime"></el-input>
          </el-form-item>
          <el-form-item label="预约时间">
            <el-input v-model="reservationDialog.appointmentTime"></el-input>
          </el-form-item>
        </el-form>
        <span slot="footer" class="dialog-footer">
          <el-button @click="centerDialogVisible = false">取 消</el-button>
          <el-button type="primary" @click="centerDialogVisible = false"
            >确 定</el-button
          >
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import HeaderView from "@/components/mycomponents/HeaderView.vue";
import {
  pendingReview,
  confirmReview,
  finishReview,
  cancelReview,
  aiAnalysis,
  viewReview,
} from "@/utils/project/reservation.js";
export default {
  components: { HeaderView },
  data() {
    return {
      // 预约数据
      pending: "",
      confirm: "",
      finish: "",
      cancel: "",
      //   ai分析的内容
      aiAnalysisContent: [],
      // 列表的分页器
      total: null,
      pageList: {
        pageNum: 1,
        pageSize: 10,
      },
      // 表格内容
      reservationTableList: [],
      // 用户自行搜索的内容
      userSearchContent: {
        
      },

      // 教练的映射表
      coachList: [
        { lable: "全部教练", value: "" },
        { lable: "李教练", value: "李教练" },
        { lable: "李教练", value: "李教练" },
        { lable: "李教练", value: "李教练" },
      ],
      // 科目折映射表
      subjectList: [
        { lable: "全部科目", value: "" },
        { lable: "科目一练车", value: "科目一练车" },
        { lable: "科目二练车", value: "科目二练车" },
      ],
      // 导航栏
      tabs: ["全部预约", "待审核", "已确认", "已完成", "已取消"],
      activeIndex: 0,
      //弹窗的内容
      reservationDialog: [
        {
          coachNameTpye: "",
          coach: "",
          location: "",
          phoneNum: "",
          enrolTime: "",
          appointmentTime: "",
          state: "",
        },
      ],
      input: "",
      // 分析状态
      status: 0,
      t1: null,
      t2: null,
      centerDialogVisible: false,
    };
  },
  created() {
    // 预约数据
    pendingReview().then((res) => (this.pending = res.data));
    confirmReview().then((res) => (this.confirm = res.data));
    finishReview().then((res) => (this.finish = res.data));
    cancelReview().then((res) => (this.cancel = res.data));
    // 列表查询
    this.getList();
  },
  methods: {
    // 分页器的点击事件
    handleSizeChange(val) {
      this.pageList.pageSize = val;
      this.pageList.pageNum = 1;
      this.getList();
    },
    handleCurrentChange(val) {
      this.pageList.pageNum = val;
      this.getList();
    },
    // 查询预约列表
    getList() {
      viewReview(this.pageList).then((res) => {
        const { total, rows } = res;
        this.total = total;
        this.reservationTableList = rows.map((item) => ({
          ...item,
          avatar: item.studentName.slice(0, 1) || "",
        }));
        console.log(this.reservationTableList);
      });
    },

    tab(index) {
      this.activeIndex = index;
    },
    mapStateRe(state) {
      const map = {
        待审核: "status-pending1",
        已确认: "status-pending2",
        已完成: "status-pending3",
      };
      return map[state] || "status-pending2";
    },
    // ai分析
    nextStatus() {
      if (this.status !== 0) return;
      this.status = 1;
      // 清空内容
      this.aiAnalysisContent = [];
      // 请求数据
      const apiPromise = aiAnalysis().then((res) => {
        return res.data.split("\n").map((line) => line.trim());
      });
      // 最少动画时间（2秒）
      const minDelayPromise = new Promise((resolve) => {
        this.t1 = setTimeout(resolve, 2000);
      });
      Promise.all([apiPromise, minDelayPromise])
        .then(([content]) => {
          //解构赋值
          this.aiAnalysisContent = content;
          this.status = 2;
          // 2秒后自动重置，可再次分析
          this.t2 = setTimeout(() => {
            this.status = 0;
          }, 2000);
        })
        .catch((err) => {
          this.status = 0;
          alert("分析失败，请重试");
        });
    },
    beforeDestroy() {
      clearTimeout(this.t1);
      clearTimeout(this.t2);
    },
    // 预约通过
    pass() {
      this.$message({
        message: "已通过",
        type: "success",
      });
    },
    // 预约拒绝
    reject() {
      this.$message({
        message: "已拒绝",
        type: "warning",
      });
    },
    // 查看详情
    view(item) {
      this.reservationDialog = item;
      this.centerDialogVisible = true;
    },
  },
};
</script>

<style lang="scss">
@import "@/assets/css/pulic.scss";
.reservation-view {
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    margin-bottom: 30px;
    .stat-card {
      background: white;
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      border-left: 4px solid;
      &:nth-child(1) {
        border-left-color: #f39c12;
      }
      &:nth-child(2) {
        border-left-color: #27ae60;
      }
      &:nth-child(3) {
        border-left-color: #3498db;
      }
      &:nth-child(4) {
        border-left-color: #e74c3c;
      }
      .stat-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
        .stat-title {
          font-size: 14px;
          color: #7f8c8d;
          font-weight: 500;
        }
        .stat-icon {
          font-size: 20px;
          opacity: 0.7;
        }
      }
      .stat-value {
        font-size: 28px;
        font-weight: 700;
        color: #2c3e50;
      }
    }
  }
  .analysis-section {
    background: white;
    border-radius: 12px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    margin-bottom: 30px;
    overflow: hidden;
    .analysis-header {
      padding: 20px;
      border-bottom: 1px solid #f0f0f0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      .analysis-title {
        font-size: 18px;
        font-weight: 600;
        color: #2c3e50;
      }
      .analysis-actions {
        display: flex;
        gap: 10px;
        .analysis-btn {
          padding: 8px 16px;
          border: none;
          border-radius: 6px;
          font-size: 12px;
          cursor: pointer;
          transition: all 0.3s;
          color: white;
          &.primary {
            background: #667eea;
          }
          &.analyzing {
            background: #667eea;
          }
          &.finish {
            background: rgb(39, 174, 96);
          }
        }
      }
    }
    .analysis-content {
      padding: 20px;
      .peak-time-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin-bottom: 20px;
        .peak-time-card {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 15px;
          border-left: 4px solid #667eea;
          .peak-time-title {
            font-size: 14px;
            font-weight: 600;
            color: #333;
            margin-bottom: 10px;
          }
          .peak-time-list {
            list-style: none;
            .peak-time-item {
              display: flex;
              justify-content: space-between;
              align-items: center;
              padding: 8px 0;
              border-bottom: 1px solid #e0e0e0;
              .time-slot {
                font-size: 14px;
                color: #333;
              }
            }
            .peak-level {
              font-size: 12px;
              padding: 4px 8px;
              border-radius: 12px;
              font-weight: 500;
              &.level-high {
                background: #ffebee;
                color: #e74c3c;
              }
              &.level-medium {
                background: #fff3e0;
                color: #f39c12;
              }
            }
          }
        }
      }
      .ai-recommendation {
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        border-radius: 8px;
        padding: 15px;
        margin-top: 15px;
        .ai-recommendation-title {
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .ai-recommendation-content {
          font-size: 13px;
          line-height: 1.4;
          opacity: 0.9;
        }
      }
    }
  }
  .tabs {
    display: flex;
    background: white;
    border-radius: 12px;
    padding: 4px;
    margin-bottom: 20px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    .tab {
      flex: 1;
      padding: 12px 20px;
      text-align: center;
      border-radius: 8px;
      font-size: 14px;
      color: #666;
      cursor: pointer;
      transition: all 0.3s;
      &.active {
        background: #667eea;
        color: white;
      }
    }
  }
  .appointments-section {
    background: white;
    border-radius: 12px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    .section-header {
      padding: 20px;
      border-bottom: 1px solid #f0f0f0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      .section-title {
        font-size: 18px;
        font-weight: 600;
        color: #2c3e50;
      }
    }
    .filter-controls {
      display: flex;
      gap: 10px;
      align-items: center;
      .el-button + .el-button,
      .el-checkbox.is-bordered + .el-checkbox.is-bordered {
        margin-left: 0px;
      }
    }
    .appointment-list {
      padding: 20px;
      .appointment-item {
        display: flex;
        align-items: center;
        padding: 20px;
        border: 1px solid #f0f0f0;
        border-radius: 8px;
        margin-bottom: 15px;
        transition: all 0.3s;
        .appointment-info {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 15px;
          .student-avatar {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: linear-gradient(135deg, #667eea, #764ba2);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: 600;
            font-size: 16px;
          }
          .appointment-details {
            flex: 1;
            h4 {
              font-size: 16px;
              font-weight: 600;
              color: #2c3e50;
              margin-bottom: 5px;
            }
            .subject-badge {
              padding: 4px 8px;
              border-radius: 12px;
              font-size: 10px;
              font-weight: 500;
              margin-left: 8px;
              background: #e3f2fd;
              color: #2196f3;
            }
            p {
              font-size: 14px;
              color: #7f8c8d;
              margin-bottom: 3px;
            }
            .appointment-meta {
              display: flex;
              gap: 20px;
              margin-top: 8px;
              .meta-item {
                display: flex;
                align-items: center;
                gap: 5px;
                font-size: 12px;
                color: #7f8c8d;
              }
            }
          }
          .appointment-time {
            background: #f8f9fa;
            padding: 8px 12px;
            border-radius: 6px;
            font-size: 14px;
            color: #2c3e50;
            font-weight: 500;
            text-align: center;
            min-width: 120px;
          }
          .status-badge {
            padding: 6px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 500;
            margin-left: 15px;
            &.status-pending1 {
              background: #fff3e0;
              color: #f39c12;
            }
            &.status-pending2 {
              background: #e8f5e8;
              color: #27ae60;
            }
            &.status-pending3 {
              background: #e3f2fd;
              color: #2196f3;
            }
          }
          .action-buttons {
            display: flex;
            gap: 10px;
            margin-left: 20px;
          }
        }
      }
    }
  }
}
</style>
