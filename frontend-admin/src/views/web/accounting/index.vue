<template>
  <div class="accounting-view">
    <header-view :htext="'财务管理'">
      <template #info>
        <div class="header-actions">
          <button
            class="export-btn"
            style="background: linear-gradient(135deg, #e74c3c, #c0392b)"
            @click="generateOverallTable"
          >
            <span>📊</span>
            <span> 导出Excel报表 </span>
          </button>
          <button
            class="export-btn"
            style="background: linear-gradient(135deg, #27ae60, #2ecc71)"
            @click="addPayCount"
          >
            <span>➕</span>
            <span> 添加账单记录 </span>
          </button>
        </div>
      </template>
    </header-view>
    <!-- 添加弹窗 -->
    <el-dialog title="添加账单" :visible.sync="addDialog" center>
      <el-table :data="payCountList">
        <el-table-column width="100" label="操作">
          <template slot-scope="scope">
            <el-radio v-model="selectedId" :label="scope.row.payId"> </el-radio>
          </template>
        </el-table-column>
        <el-table-column property="payNo" label="账单编号"></el-table-column>
        <el-table-column property="payId" label="账单Id"></el-table-column>
        <el-table-column
          property="createTimeFormat"
          label="创建时间"
        ></el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="addDialog = false">取 消</el-button>
        <el-button @click="entry">确定</el-button>
      </div>
    </el-dialog>
    <div class="finance-overview">
      <!-- 数据  -->
      <!-- 收入 -->
      <div class="finance-card">
        <div class="finance-header">
          <div class="finance-title">本月收入</div>
          <div class="finance-icon">💰</div>
        </div>
        <div class="finance-value">{{ monthTable.totalIncome }}</div>
        <div class="finance-change positive">
          <span>{{ monthTable.incomeGrowth }} 较上月</span>
        </div>
      </div>
      <!-- 支出 -->
      <div class="finance-card">
        <div class="finance-header">
          <div class="finance-title">本月支出</div>
          <div class="finance-icon">💸</div>
        </div>
        <div class="finance-value">¥{{ monthTable.totalExpense }}</div>
        <div class="finance-change positive">
          <span>{{ monthTable.expenseGrowth }} 较上月</span>
        </div>
      </div>
      <!-- 利润 -->
      <div class="finance-card">
        <div class="finance-header">
          <div class="finance-title">本月利润</div>
          <div class="finance-icon">📈</div>
        </div>
        <div class="finance-value">¥{{ monthTable.netProfit }}</div>
        <div class="finance-change positive">
          <span>{{ monthTable.profitGrowth }} 较上月</span>
        </div>
      </div>
    </div>
    <!-- 报表 -->
    <div class="finance-reports">
      <!-- 月度 -->
      <div class="report-card">
        <div class="report-header">
          <h3>📈 月度财务报表</h3>
          <div class="report-actions">
            <select
              name=""
              v-model="selectedMonth"
              id="report-select"
              @change="handleMonthChange"
            >
              <!-- 数据  -->
              <option value="2025年01月">2025年01月</option>
              <option value="2025年02月">2025年02月</option>
              <option value="2025年07月">2025年07月</option>
              <option value="2025年12月">2025年12月</option>
            </select>
            <button class="report-btn">
              <span>🔄</span>
              <span @click="generateMonthTable">生成报表</span>
            </button>
          </div>
        </div>
        <div class="report-stats">
          <div
            class="stat-item"
            v-for="(item, index) in monthTableList"
            :key="index"
          >
            <div class="stat-label">{{ item.statLabel }}</div>
            <div class="stat-value income">¥{{ item.income }}</div>
            <div class="stat-detail">{{ item.detail }}</div>
          </div>
        </div>
      </div>
      <!-- 年度 -->
      <div class="report-card">
        <div class="report-header">
          <h3>📊 年度财务汇总</h3>
          <div class="report-actions">
            <select
              name=""
              id="report-select"
              v-model="selectedYear"
              @change="handleYearChange"
            >
              <!-- 数据  -->
              <option value="2025年">2025年</option>
              <option value="2024年">2024年</option>
              <option value="2023年">2023年</option>
            </select>
            <button class="report-btn">
              <span>🔄</span>
              <span @click="generateYearTable">生成报表</span>
            </button>
          </div>
        </div>
        <div class="report-stats">
          <div
            class="stat-item"
            v-for="(item, index) in yearTable"
            :key="index"
          >
            <div class="stat-label">{{ item.statLabel }}</div>
            <div class="stat-value income">¥{{ item.income }}</div>
            <div class="stat-detail">{{ item.detail }}</div>
          </div>
        </div>
      </div>
    </div>
    <!-- 图表 -->
    <div class="chart-card">
      <div class="chart-title">收入趋势（{{ selectedYear }}）</div>
      <div id="chart-container"></div>
    </div>
    <!-- 表格 -->
    <div class="payment-records">
      <!-- 头部 -->
      <div class="records-header">
        <div class="records-title">账单记录</div>
        <div class="filter-controls" :key="searchKey">
          <el-input
            v-model="userSearchContent.userName"
            placeholder="请输入用户姓名"
          ></el-input>
          <el-date-picker
            v-model="userSearchContent.beginTime"
            type="date"
            placeholder="选择日期"
          >
          </el-date-picker>
          <el-date-picker
            v-model="userSearchContent.endTime"
            type="date"
            placeholder="选择日期"
          >
          </el-date-picker>
          <el-select
            v-model="userSearchContent.roleId"
            placeholder="请选择角色"
          >
            <el-option
              v-for="dict in dict.type.sys_role_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
          <button class="search-btn" @click="handleSearch">🔍 搜索</button>
          <button class="reset-btn" @click="reset">🔄 重置</button>
        </div>
      </div>
      <!-- 表格 -->
      <table class="records-table">
        <thead>
          <tr>
            <th>用户</th>
            <th>收费项目</th>
            <th>金额</th>
            <th>角色</th>
            <th>时间</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in debtList" :key="index">
            <td>{{ item.userName }}</td>
            <td>{{ item.chargeItem }}</td>
            <td>
              <span :class="item.sign == -1 ? 'negative' : 'positive'">{{
                item.finalAmount
              }}</span>
            </td>
            <td>{{ item.roleName }}</td>
            <td>{{ item.paymentTime }}</td>
            <td>
              <button
                @click="view(item)"
                class="btn btn-view"
                style="background: #27ae60"
              >
                查看
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      <!-- 分页器 -->
      <div class="pagination">
        <el-pagination
          background
          layout="prev, pager, next"
          :total="total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="pageList.pageNum"
          :page-size="pageList.pageSize"
        >
        </el-pagination>
      </div>
      <!-- 弹窗 -->
      <el-dialog
        title="账单信息"
        :visible.sync="centerDialogVisible"
        width="30%"
        center
      >
        <el-form
          label-position="right"
          label-width="80px"
          disabled
          :model="debtDialog"
        >
          <el-form-item label="用户">
            <el-input v-model="debtDialog.userName"></el-input>
          </el-form-item>
          <el-form-item label="收费项目">
            <el-input v-model="debtDialog.chargeItem"></el-input>
          </el-form-item>
          <el-form-item label="金额">
            <el-input v-model="debtDialog.amount"></el-input>
          </el-form-item>
          <el-form-item label="角色">
            <el-input v-model="debtDialog.roleName"></el-input>
          </el-form-item>
          <el-form-item label="支付时间">
            <el-input v-model="debtDialog.paymentTime"></el-input>
          </el-form-item>
        </el-form>
        <span slot="footer" class="dialog-footer">
          <el-button @click="centerDialogVisible = false">取 消</el-button>
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import * as echarts from "echarts";
import HeaderView from "@/components/mycomponents/HeaderView.vue";
import {
  viewAccounting,
  monthDebt,
  yearDebt,
  incomeTrend,
  generateYear,
  payCount,
  addPayCount,
  generateMonth,
  generateOverall,
} from "@/utils/project/accounting.js";

export default {
  dicts: ["sys_role_type"],
  components: { HeaderView },
  data() {
    return {
      // 月
      selectedMonth: "2025年12月",
      // 年
      selectedYear: "2025年",
      // 用户搜索的信息
      searchKey: 0,
      // 查看弹窗
      centerDialogVisible: false,
      // 添加账单的弹窗
      addDialog: false,
      // 月度报表
      monthTable: {},
      monthTableList: [],
      //年度报表
      yearTable: [],
      // 账单记录
      debtList: [],
      // 弹窗信息
      debtDialog: {
        userName: "",
        chargeItem: "",
        amount: "",
        roleName: "",
      },
      // 用户自行查询
      userSearchContent: {
        beginTime: null,
        endTime: null,
        userName: "",
        roleId: "",
      },
      // 符号
      sign: 1,
      // 分页器
      total: null,
      pageList: {
        pageNum: 1,
        pageSize: 10,
      },
      //  月收入的趋势
      monthTrend: [],
      // chart
      myChart: null,
      // 支付记录
      payCountList: [],
      // 选中的要入账的id
      selectedId: null,
      // 是否在搜索中
      isSearching: false,
    };
  },
  created() {
    this.getList();
    // let year = "2025年";
    // 月度报表
    this.fetchMonthData(this.selectedMonth);
    // 年度报表
    this.fetchYearData(this.selectedYear);
    // 收入趋势
    this.fetchIncomeTrend(this.selectedYear);
  },
  methods: {
    // 下拉框的数据变化时
    handleMonthChange() {
      this.fetchMonthData(this.selectedMonth);
    },
    handleYearChange() {
      this.fetchYearData(this.selectedYear);
      this.fetchIncomeTrend(this.selectedYear);
    },
    fetchMonthData(month) {
      monthDebt(month).then((res) => {
        let { data } = res;
        this.monthTable = data;
        this.monthTableList = [
          {
            statLabel: "总收入",
            income: data.totalIncome,
            detail: "较上月" + data.incomeGrowth,
          },
          {
            statLabel: "总支出",
            income: data.totalExpense,
            detail: "较上月" + data.expenseGrowth,
          },
          {
            statLabel: "净利润",
            income: data.netProfit,
            detail: "较上月" + data.profitGrowth,
          },
          {
            statLabel: "学员缴费",
            income: data.studentPayment,
            detail: data.paymentRatio + "占比",
          },
          {
            statLabel: "其他收入",
            income: data.otherIncome,
            detail: data.otherIncomeRatio + "占比",
          },
          {
            statLabel: "平均客单价",
            income: data.avgCustomerPrice,
            detail: "较上月" + data.priceGrowth,
          },
        ];
      });
    },
    fetchYearData(year) {
      yearDebt(year).then((res) => {
        let { data } = res;
        this.yearTable = [
          {
            statLabel: "年度总收入",
            income: data.annualTotalIncome,
            detail: "较去年" + data.annualTotalIncomelastYear,
          },
          {
            statLabel: "年度总支出",
            income: data.annualTotalExpenditure,
            detail: "较去年" + data.annualTotalExpenditurelastYear,
          },
          {
            statLabel: "年度净利润",
            income: data.annualNetProfit,
            detail: "较去年" + data.annualNetProfitlastYear,
          },
          {
            statLabel: "学员总数",
            income: data.totalStudents,
            detail: "较去年" + data.totalStudentslastYear,
          },
          {
            statLabel: "完成培训",
            income: data.completedTraining,
            detail: data.completedTrainingFinsh + "完成率",
          },
          {
            statLabel: "利润率",
            income: data.profitMargin,
            detail: "较去年" + data.profitMarginlastYear,
          },
        ];
      });
    },
    fetchIncomeTrend(year) {
      incomeTrend(year).then((res) => {
        let { rows } = res;
        this.monthTrend = rows.map((item) => item.monthIncome);
        this.$nextTick(() => {
          this.updateChart();
        });
      });
    },
    // chart
    initChart() {
      this.myChart = echarts.init(document.getElementById("chart-container"));
      let options = {
        tooltip: {
          trigger: "axis",
        },
        xAxis: {
          data: [
            "1月",
            "2月",
            "3月",
            "4月",
            "5月",
            "6月",
            "7月",
            "8月",
            "9月",
            "10月",
            "11月",
            "12月",
          ],
        },
        yAxis: {
          type: "value",
          name: "收入(¥)",
          interval: 1500, // 步长
        },

        series: [
          {
            name: "收入",
            type: "bar",
            data: this.monthTrend,
          },
        ],
      };
      this.myChart.setOption(options);
    },

    // 手动更新图表
    updateChart() {
      if (this.myChart) {
        this.myChart.setOption({
          series: [
            {
              data: this.monthTrend,
            },
          ],
        });
      } else {
        // 初始化
        this.initChart();
      }
    },
    // 分页器
    handleSizeChange(val) {
      this.pageList.pageSize = val;
      this.pageList.pageNum = 1;
      if (this.isSearching) {
        this.handleSearch();
      } else {
        this.getList();
      }
    },
    handleCurrentChange(val) {
      this.pageList.pageNum = val;
      if (this.isSearching) {
        this.handleSearch();
      } else {
        this.getList();
      }
    },
    // 用户自行查询
    handleSearch() {
      this.isSearching=true
      let list = {
        userName: this.userSearchContent.userName,
        roleId: this.userSearchContent.roleId||0,
        // 手动格式化日期
        beginTime: this.userSearchContent.beginTime
          ? this.userSearchContent.beginTime.toISOString().split("T")[0]
          : null,
        endTime: this.userSearchContent.endTime
          ? this.userSearchContent.endTime.toISOString().split("T")[0]
          : null,
        pageNum: this.pageList.pageNum,
        pageSize: this.pageList.pageSize,
      };
      viewAccounting(list)
        .then((res) => {
          let list = res.rows;
          this.total = res.total;
          this.debtList = list.map((item) => ({
            ...item,
            sign: Math.sign(Number(item.finalAmount)),
          }));
        })
        .catch((error) => {
          console.error(error);
        });
    },
    // 查询
    getList() {
      const params = {
        ...this.pageList,
        roleId: 0,
      };
      viewAccounting(params).then((res) => {
        let list = res.rows;
        this.total = res.total;
        this.debtList = list.map((item) => ({
          ...item,
          sign: Math.sign(Number(item.finalAmount)),
        }));
      });
    },
    // 查看
    view(row) {
      this.debtDialog = row;
      this.centerDialogVisible = true;
    },
    // 入账的点击事件
    entry() {
      addPayCount(this.selectedId).then((res) => {
        this.getList();
        this.$message.success(res.msg);
        this.addDialog = false;
      });
    },
    // 生成年度报表
    generateYearTable() {
      generateYear(this.selectedYear)
        .then((res) => {
          this.$notify({
            title: "",
            message: "成功生成年度报表",
            type: "success",
          });
        })
        .catch((err) => {
          this.$message.error("请重新生成");
        });
    },
    // 生成月度报表
    generateMonthTable() {
      generateMonth(this.selectedMonth)
        .then((res) => {
          this.$notify({
            title: "",
            message: "成功生成月度报表",
            type: "success",
          });
        })
        .catch((err) => {
          this.$message.error("请重新生成");
        });
    },
    // 总报表
    generateOverallTable() {
      generateOverall()
        .then((res) => {
          this.$notify({
            title: "",
            message: "成功生成报表",
            type: "success",
          });
        })
        .catch((err) => {
          this.$message.error("请重新生成");
        });
    },
    // 添加账单记录
    addPayCount() {
      this.addDialog = true;
      payCount(this.pageList).then((res) => {
        this.payCountList = res.rows.map((item) => ({
          ...item,
          createTimeFormat: new Date(item.createTime)
            .toISOString()
            .split("T")[0],
        }));
      });
    },
    // 重置
    reset() {
      this.userSearchContent = {
        beginTime: null,
        endTime: null,
        userName: "",
        roleId: "",
      };
      this.searchKey++; // 强制重新渲染子组件
      this.getList();
    },
  },
  mounted() {
    this.updateChart();
  },
};
</script>

<style lang="scss">
@import "@/assets/css/pulic.scss";
@import "@/assets/css/accounting.scss";
</style>
