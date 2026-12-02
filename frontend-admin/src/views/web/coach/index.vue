<template>
  <div class="coach-view">
    <header-view :htext="'教练管理'">
      <template #info>
        <button class="add-coach-btn" @click="addCoach">
          <span>➕</span>
          新增教练
        </button>
      </template>
    </header-view>
    <div class="stats-grid">
      <div
        class="stats-card"
        v-for="(item, index) in coachStateList"
        :key="index"
      >
        <div class="stats-header">
          <div class="stat-title">{{ item.title }}</div>
          <div class="stat-icon">{{ item.icon }}</div>
        </div>
        <div class="stat-value">{{ item.valu }}</div>
      </div>
    </div>
    <div class="coaches-section">
      <div class="section-header">
        <div class="section-title">车辆列表</div>
        <div class="filter-controls" :key="searchKey">
          <div class="search-container">
            <el-input
              v-model="userSearchContent.instructorName"
              placeholder="搜索教练姓名..."
            ></el-input>
            <el-button
              type="primary"
              style="background-color: #667eea"
              @click="search"
              >搜索</el-button
            >
            <el-button
              type="primary"
              style="
                background: #f1f2f6;
                border: 1px solid #e0e0e0;
                color: #555;
              "
              @click="reset"
              >重置</el-button
            >
          </div>
        </div>
      </div>
      <!-- 表格内容-->
      <div class="coaches-list">
        <div
          class="coach-item"
          v-for="(item, index) in tableContentList"
          :key="index"
        >
          <div class="coach-avatar">{{ item.avatar }}</div>
          <div class="coach-info">
            <div class="coach-name">{{ item.instructorName }}</div>
            <div class="coach-details">
              <div class="detail-item">
                <span>📱</span>
                <span>{{ item.phone | maskSensitive }}</span>
              </div>
              <div class="detail-item">
                <span>📅</span>
                <span> 入职：{{ item.entryDate }} </span>
              </div>
            </div>
            <div class="vehicle-types">
              <span class="vehicle-type-tag">{{ item.driverLicenseCode }}</span>
            </div>
            <div class="rating-stars">
              <div class="difficulty-level">
                <i
                  :class="`el-icon-star-on ${
                    item.score > 0 ? 'active-stars' : ''
                  }`"
                >
                </i>
                <i
                  :class="`el-icon-star-on ${
                    item.score > 1 ? 'active-stars' : ''
                  }`"
                >
                </i>
                <i
                  :class="`el-icon-star-on ${
                    item.score > 2 ? 'active-stars' : ''
                  }`"
                >
                </i>
                <i
                  :class="`el-icon-star-on ${
                    item.score > 3 ? 'active-stars' : ''
                  }`"
                >
                </i>
                <i
                  :class="`el-icon-star-on ${
                    item.score > 4 ? 'active-stars' : ''
                  }`"
                >
                </i>
                <span class="score">{{ item.score || 0 }}分</span>
              </div>
            </div>
          </div>

          <div class="coach-stats">
            <div class="stat-item">
              <div class="stat-label">学员数</div>
              <div class="stat-value">{{ item.studentNum }}</div>
            </div>
          </div>
          <dict-tag :options="dict.type.coach_status" :value="item.status" />
          <div class="action-buttons"></div>
          <!-- 按钮 -->
          <div class="action-buttons">
            <button class="btn" style="background: #667eea" @click="edit(item)">
              编辑
            </button>
            <button
              class="btn"
              style="background: #27ae60"
              @click="handleBaseInfo(item)"
            >
              基本信息
            </button>
            <button
              class="btn"
              style="background: #3498db"
              @click="handleTime(item)"
            >
              时段安排
            </button>
            <button
              class="btn"
              style="background: #f39c12"
              @click="handleEvaluate(item)"
            >
              评价列表
            </button>
          </div>
        </div>
      </div>
      <!-- 弹窗 -->
      <el-dialog
        title="编辑教练信息"
        :visible.sync="centerDialogVisible"
        width="30%"
        center
      >
        <el-form label-position="right" label-width="80px" :model="coachDialog">
          <el-form-item label="姓名">
            <el-input v-model="coachDialog.instructorName"></el-input>
          </el-form-item>
          <el-form-item
            label="教练ID"
            v-show="dialogType == 'edit' ? false : true"
          >
            <el-input v-model="coachDialog.instructorId"></el-input>
          </el-form-item>
          <el-form-item label="身份证">
            <el-input v-model="coachDialog.idNumber"></el-input>
          </el-form-item>
          <el-form-item label="擅长科目">
            <el-input v-model="coachDialog.goodSubject"></el-input>
          </el-form-item>
          <el-form-item
            label="教练证件"
            v-show="dialogType == 'edit' ? false : true"
          >
            <el-input v-model="coachDialog.certificate"></el-input>
          </el-form-item>
          <el-form-item label="电话">
            <el-input v-model="coachDialog.phone"></el-input>
          </el-form-item>
          <el-form-item label="教学年限">
            <el-input v-model="coachDialog.teachingYears"></el-input>
          </el-form-item>
          <el-form-item
            label="准教车型"
            v-show="dialogType == 'edit' ? false : true"
          >
            <el-select v-model="coachDialog.status" placeholder="请选择车型">
              <el-option
                v-for="dict in dict.type.car_teach__type"
                :label="dict.label"
                :value="dict.value"
                :key="dict.value"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item
            label="工作状态"
            v-show="dialogType == 'add' ? false : true"
          >
            <el-select v-model="coachDialog.status" placeholder="工作状态">
              <el-option
                v-for="dict in dict.type.coach_status"
                :label="dict.label"
                :value="dict.value"
                :key="dict.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-form>
        <span slot="footer" class="dialog-footer">
          <el-button @click="centerDialogVisible = false">取 消</el-button>
          <el-button type="primary" @click="sure">确 定</el-button>
        </span>
      </el-dialog>
      <!-- 基本信息的弹窗 -->
      <div class="baseDialog">
        <el-dialog title="教练详情" :visible.sync="baseDialog" width="45%">
          <div class="modal-body">
            <!-- 基本信息 -->
            <div class="detail-section">
              <div class="detail-section-title">基本信息</div>
              <div class="detail-grid">
                <div class="detail-field">
                  <div class="field-label">姓名</div>
                  <div class="field-value">{{ baseInfo.instructorName }}</div>
                </div>
                <div class="detail-field">
                  <div class="field-label">手机号码</div>
                  <div class="field-value">{{ baseInfo.phone }}</div>
                </div>
                <div class="detail-field">
                  <div class="field-label">身份证号</div>
                  <div class="field-value">{{ baseInfo.idNumber }}</div>
                </div>
                <div class="detail-field">
                  <div class="field-label">入职时间</div>
                  <div class="field-value">{{ baseInfo.entryDate }}</div>
                </div>
                <div class="detail-field">
                  <div class="field-label">教练证号</div>
                  <div class="field-value">{{ baseInfo.certificate }}</div>
                </div>
                <div class="detail-field">
                  <div class="field-label">教学科目</div>
                  <div class="field-value">{{ baseInfo.goodSubject }}</div>
                </div>
                <div class="detail-field">
                  <div class="field-label">准考车型</div>
                  <div class="field-value">
                    {{ baseInfo.driverLicenseCode }}
                  </div>
                </div>
                <div class="detail-field">
                  <div class="field-label">工作状态</div>
                  <div class="field-value">
                    <dict-tag
                      :options="dict.type.coach_status"
                      :value="baseInfo.status"
                    />
                  </div>
                </div>
                <div class="detail-field">
                  <div class="field-label">当前学员教</div>
                  <div class="field-value">{{ baseInfo.studentNum }}</div>
                </div>
              </div>
            </div>
            <!-- 教学评价统计 -->
            <div class="detail-section">
              <div class="detail-section-title">教学评价统计</div>
              <div class="evaluation-summary">
                <div class="evaluation-stats">
                  <div class="eval-stat">
                    <div class="eval-stat-value">
                      {{ baseInfo.overAllRating }}
                    </div>
                    <div class="eval-stat-label">综合评分</div>
                  </div>
                  <div class="eval-stat">
                    <div class="eval-stat-value">{{ baseInfo.ratingNum }}</div>
                    <div class="eval-stat-label">总评价数</div>
                  </div>
                  <div class="eval-stat">
                    <div class="eval-stat-value">{{ baseInfo.studentNum }}</div>
                    <div class="eval-stat-label">教学学员</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </el-dialog>
      </div>
      <!-- 评价列表的弹窗 -->
      <div class="recommendDialog">
        <el-dialog
          title="教练评价列表"
          :visible.sync="recommendDialog"
          width="45%"
        >
          <div class="modal-body">
            <!-- 头部 -->
            <div class="evaluations-filter">
              <select
                v-model="evaluateSearchContent.score"
                name=""
                id="filter-select"
              >
                <option
                  v-for="(item, index) in scoreList"
                  :key="index"
                  :label="item.label"
                  :value="item.value"
                >
                  {{ item.label }}
                </option>
              </select>
              <select
                v-model="evaluateSearchContent.timeFilter"
                id="filter-select"
              >
                <option
                  v-for="dict in dict.type.coach_recommend_time"
                  :label="dict.label"
                  :value="dict.value"
                  :key="dict.value"
                >
                  {{ dict.label }}
                </option>
              </select>
              <button class="search-btn" @click="sift">筛选</button>
            </div>
            <!-- 主要内容 -->
            <div class="evaluations-content">
              <div
                class="evaluation-item-full"
                v-for="(item, index) in recommendList"
                :key="index"
              >
                <div class="evaluation-meta">
                  <div class="student-info">
                    <div class="student-avatar">{{ item.avatar }}</div>
                    <div class="student-details">
                      <div class="student-name">{{ item.instructorName }}</div>
                      <div class="lesson-info">
                        {{ item.subjectName }}练习 · 学员编号:
                        {{ item.instructorId }}
                      </div>
                    </div>
                  </div>
                  <div class="evaluation-time">{{ item.createTime }}</div>
                </div>
                <div class="evaluation-rating">
                  <i
                    :class="`el-icon-star-on ${
                      item.score > 0 ? 'active-stars' : ''
                    }`"
                  >
                  </i>
                  <i
                    :class="`el-icon-star-on ${
                      item.score > 1 ? 'active-stars' : ''
                    }`"
                  >
                  </i>
                  <i
                    :class="`el-icon-star-on ${
                      item.score > 2 ? 'active-stars' : ''
                    }`"
                  >
                  </i>
                  <i
                    :class="`el-icon-star-on ${
                      item.score > 3 ? 'active-stars' : ''
                    }`"
                  >
                  </i>
                  <i
                    :class="`el-icon-star-on ${
                      item.score > 4 ? 'active-stars' : ''
                    }`"
                  >
                  </i>
                  <span class="score">{{ item.score || 0 }}分</span>
                </div>
                <div class="evaluation-comment">
                  {{ item.contanct }}
                </div>
              </div>
            </div>
            <div class="pagination">
              <el-pagination
                @size-change="handleSizeChangeEvaluate"
                @current-change="handleCurrentChangeEvaluate"
                :current-page="pageListEvaluate.pageNum"
                :page-size="pageListEvaluate.pageSize"
                background
                layout="prev, pager, next"
                :total="totalEvaluate"
              >
              </el-pagination>
            </div>
          </div>
        </el-dialog>
      </div>
      <!-- 时段安排的弹窗 -->
      <div class="tiemDialog">
        <el-dialog title="教练时段安排" :visible.sync="tiemDialog" width="60%">
          <div class="modal-body">
            <!-- 时间表说明 -->
            <div class="schedule-legend">
              <div class="legend-item">
                <div class="legend-color legend-available"></div>
                <span>可预约</span>
              </div>
              <div class="legend-item">
                <div class="legend-color legend-unavailable"></div>
                <span>不可预约</span>
              </div>
              <div class="legend-item">
                <div class="legend-color legend-default"></div>
                <span>未设置</span>
              </div>
            </div>
            <!-- 时间表容器 -->
            <div class="schedule-container" v-if="weekSlots.length > 0">
              <table class="coach-schedule-table">
                <thead>
                  <tr>
                    <th class="time-header">时间</th>
                    <th v-for="(item, index) in weekDays" :key="index">
                      {{ item }}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(t, indexi) in timeAxis" :key="t.index">
                    <td class="coach-time-label">
                      {{ t.label }}
                    </td>
                    <td v-for="(item, indexj) in 7" :key="item">
                      <button
                        :class="`coach-time-slot
                                                    ${
                                                      weekSlots[indexi][indexj]
                                                        ? 'available'
                                                        : 'unavailable'
                                                    }
                                                `"
                        :disabled="istimeuse"
                        @click="toggle(indexi, indexj)"
                      ></button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <!-- 操作按钮 -->
            <div class="schedule-actions">
              <button
                v-show="compile"
                class="btn btn-edit-schedule"
                @click="editTime"
              >
                编辑时段
              </button>
              <button
                v-show="stores"
                class="btn btn-save-schedule"
                @click="storeTime"
              >
                保存设置
              </button>
              <button
                v-show="cancels"
                class="btn btn-cancel-schedule"
                @click="cancelEdit"
              >
                取消编辑
              </button>
            </div>
          </div>
        </el-dialog>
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
  </div>
</template>

<script>
import HeaderView from "@/components/mycomponents/HeaderView.vue";
import {
  viewCoach,
  arrangeTime,
  evaluate,
  modityCoach,
  addCoach,
  baseInfoCoach,
  updateTime,
  allCoachStatus,
  userSearch,
} from "@/utils/project/coach.js";
export default {
  dicts: ["coach_status", "coach_recommend_time"],
  data() {
    return {
      //评分的映射表
      scoreList: [
        { label: "全部评分", value: "all" },
        { label: "★☆☆☆☆", value: "one" },
        { label: "★★☆☆☆", value: "two" },
        { label: "★★★☆☆", value: "three" },
        { label: "★★★★☆", value: "four" },
        { label: "★★★★★", value: "five" },
      ],
      // 评价中
      evaluateSearchContent: {
        timeFilter: "all",
        score: "all",
      },
      // 教练车辆的状态
      coachStateList: [],
      // 弹窗信息
      coachDialog: {
        instructorName: "",
        status: "",
        goodSubject: "",
        phone: "",
        idNumber: "",
        teachingYears: "",
        score: null,
        instructorId: null,
      },
      // 表格内容
      tableContentList: [],
      // 编辑与新增
      centerDialogVisible: false,
      dialogType: "",
      // 基本信息
      baseDialog: false,
      baseInfo: {},
      // 评价
      recommendDialog: false,
      recommendList: [],
      // 评价的分页器
      totalEvaluate: null,
      pageListEvaluate: {
        pageNum: 1,
        pageSize: 5,
      },
      // 时段
      tiemDialog: false,
      //二维数组
      weekSlots: [],
      originalWeekSlots: [],
      // 星期
      weekDays: [],
      // 时间是否被禁用
      istimeuse: true,
      // 按钮的显示
      compile: true,
      stores: false,
      cancels: false,
      // 列表的分页器
      total: null,
      pageList: {
        pageNum: 1,
        pageSize: 10,
      },
      // 是否在搜索状态
      isSearching: false,
      // 教练id
      instructorId: null,
      // 用于教练评介
      instructorIdEvaluate: null,
      // 用户搜索
      userSearchContent: {
        instructorName: "",
      },
      searchKey: 0,
    };
  },
  methods: {
    // 列表分页器
    handleSizeChange(val) {
      this.pageList.pageSize = val;
      this.pageList.pageNum = 1;
      if (this.isSearching) {
        this.search();
      } else {
        this.getList();
      }
    },
    handleCurrentChange(val) {
      this.pageList.pageNum = val;
      if (this.isSearching) {
        this.search();
      } else {
        this.getList();
      }
    },
    // 评价列表的分页器
    handleSizeChangeEvaluate(val) {
      this.pageListEvaluate.pageSize = val;
      this.pageListEvaluate.pageNum = 1;
      this.getEvaluateL();
    },
    handleCurrentChangeEvaluate(val) {
      this.pageListEvaluate.pageNum = val;
      this.getEvaluate();
    },
    // 时段安排
    toggle(hourIndex, dayIndex) {
      this.$set(
        this.weekSlots[hourIndex],
        dayIndex,
        !this.weekSlots[hourIndex][dayIndex]
      );
    },
    handleTime(row) {
      this.instructorId = row.instructorId;
      this.tiemDialog = true;
      arrangeTime(this.instructorId).then((res) => {
        const { weekDays, scheduleMatrix } = res;
        this.weekDays = weekDays;
        // 将数字转化为布尔值
        this.originalWeekSlots = scheduleMatrix.map((row) =>
          row.map((val) => val === 1)
        );
        this.weekSlots = this.originalWeekSlots.map((row) => [...row]); // 深拷贝
      });
    },
    // 基本信息
    handleBaseInfo(row) {
      this.baseDialog = true;
      const instructorId = row.instructorId;
      console.log(instructorId);
      baseInfoCoach(instructorId).then((res) => {
        this.baseInfo = {
          ...res.data,
          entryDate:
            new Date(res.data.entryDate).toISOString().split("T")[0] || "",
        };
      });
    },
    // 评价列表
    handleEvaluate(row) {
      this.recommendDialog = true;
      this.instructorIdEvaluate = row.instructorId;
      this.getEvaluate();
    },
    // 查询
    getList() {
      viewCoach(this.pageList).then((res) => {
        console.log(res);
        let { rows } = res;
        this.total = res.total;
        this.tableContentList = rows.map((item) => ({
          avatar: item.instructorName.slice(0, 1) || "",
          ...item,
          entryDate: new Date(item.entryDate).toISOString().split("T")[0] || "",
        }));
      });
    },
    // 评价的查询
    getEvaluate() {
      const { instructorIdEvaluate, pageListEvaluate, evaluateSearchContent } =
        this;
      const params = {
        instructorId: instructorIdEvaluate,
        ...pageListEvaluate,
        timeFilter:evaluateSearchContent.timeFilter,
        scoreLevel: evaluateSearchContent.score,
      };
      evaluate(params).then((res) => {
        const { rows, total } = res;
        this.totalEvaluate = total;
        this.recommendList = rows.map((item) => ({
          ...item,
          avatar: item.instructorName.slice(0, 1),
          createTime: new Date(item.createTime).toISOString().split("T")[0],
        }));
      });
    },
    // 评价筛选
    sift() {
      this.getEvaluate();
    },
    // 编辑
    edit(item) {
      console.log(item);
      this.centerDialogVisible = true;
      this.coachDialog = {
        instructorId: item.instructorId,
        instructorName: item.instructorName,
        phone: item.phone,
        idNumber: item.idNumber,
        teachingYears: item.teachingYears,
        goodSubject: item.goodSubject,
        photo: item.photo || "",
        driverLicenseCode: item.driverLicenseCode,
        status: item.status,
      };
      this.dialogType = "edit";
    },
    // 增加教练
    addCoach() {
      this.centerDialogVisible = true;
      this.dialogType = "add";
      this.coachDialog = {
        instructorName: "",
        status: "",
        goodSubject: "",
        entryDate: "",
        phone: "",
        idNumber: "",
        score: null,
      };
    },
    // 确定按钮
    sure() {
      if (this.dialogType === "edit") {
        const submitData = {
          instructorId: this.coachDialog.instructorId,
          instructorName: this.coachDialog.instructorName,
          phone: this.coachDialog.phone,
          idNumber: this.coachDialog.idNumber,
          teachingYears: this.coachDialog.teachingYears,
          photo: this.coachDialog.photo || "",
          goodSubject: this.coachDialog.goodSubject,
          status: this.coachDialog.status,
        };
        console.log("提交的数据:", submitData);
        console.log(
          "status 类型:",
          typeof submitData.status,
          "值:",
          submitData.status
        );
        modityCoach(submitData)
          .then((res) => {
            this.$message.success("修改成功");
            this.getList();
          })
          .catch((err) => {
            console.log(err);
          });
      } else if (this.dialogType === "add") {
        const submitData = {
          instructorName: this.coachDialog.instructorName,
          phone: this.coachDialog.phone,
          idNumber: this.coachDialog.idNumber,
          teachingYears: this.coachDialog.teachingYears,
          photo: this.coachDialog.photo || "",
          certificate: this.coachDialog.certificate,
          goodSubject: this.coachDialog.goodSubject,
          driverLicenseIds: this.coachDialog.status,
        };
        console.log(submitData);
        addCoach(submitData)
          .then((res) => {
            this.$message.success("增加成功");
            this.getList();
          })
          .catch((err) => {
            this.$message.warning("增加失败");
          });
      }
      this.centerDialogVisible = false;
    },
    // 编辑时段
    editTime() {
      this.compile = false;
      this.stores = true;
      this.cancels = true;
      this.istimeuse = false;
    },
    // 保存时段
    storeTime() {
      const { instructorId, weekSlots, originalWeekSlots } = this;
      // 找出所有变化的格子，并记录新状态
      const changes = [];
      for (let h = 0; h < weekSlots.length; h++) {
        for (let d = 0; d < 7; d++) {
          const oldVal = originalWeekSlots[h][d];
          const newVal = weekSlots[h][d];
          if (oldVal !== newVal) {
            changes.push({
              hourIndex: h,
              dayIndex: d,
              newStatus: newVal ? 1 : 0,
            });
          }
        }
      }
      // 按 status 分组
      const enableList = changes.filter((item) => item.newStatus === 1);
      const disableList = changes.filter((item) => item.newStatus === 0);

      const requests = [];

      // status=1
      if (enableList.length > 0) {
        const timeSlots = enableList.map((item) => item.hourIndex).join(",");
        const weekDays = enableList.map((item) => item.dayIndex + 1).join(",");
        requests.push(
          updateTime({
            instructorId,
            status: 1,
            timeSlot: timeSlots,
            weekDay: weekDays,
          })
        );
      }
      // status=0
      if (disableList.length > 0) {
        const timeSlots = disableList.map((item) => item.hourIndex).join(",");
        const weekDays = disableList.map((item) => item.dayIndex + 1).join(",");
        requests.push(
          updateTime({
            instructorId,
            status: 0,
            timeSlot: timeSlots,
            weekDay: weekDays,
          })
        );
      }
      console.log(requests);
      // 批量发送
      Promise.all(requests)
        .then(() => {
          this.$message.success("保存成功");
          this.originalWeekSlots = weekSlots.map((row) => [...row]);
          this.cancelEdit();
        })
        .catch((err) => {
          this.$message.error("保存失败");
          console.error(err);
        });
    },
    // 取消编辑
    cancelEdit() {
      this.compile = true;
      this.stores = false;
      this.cancels = false;
      this.istimeuse = true;
    },
    // 用户自行搜索
    search() {
      const params = {
        pageNum: this.pageList.pageNum,
        pageSize: this.pageList.pageSize,
        instructorName: this.userSearchContent.instructorName,
      };
      this.isSearching = true;
      userSearch(params).then((res) => {
        const { rows, total } = res;
        this.total = total;
        this.tableContentList = rows.map((item) => ({
          avatar: item.instructorName.slice(0, 1) || "",
          ...item,
          entryDate: new Date(item.entryDate).toISOString().split("T")[0] || "",
        }));
      });
    },
    // 重置
    reset() {
      this.userSearchContent = {
        instructorName: "",
        status: null,
      };
      this.searchKey++;
      this.getList();
    },
  },
  created() {
    this.getList();
    // 所有教练的状态
    allCoachStatus().then((res) => {
      console.log(res);
      const { averageWorkload, ratingAvg, onJobNuml, instructorNum } = res.data;
      this.coachStateList = [
        { title: "总教练数", icon: "👨‍🏫", valu: instructorNum },
        { title: "在职教练", icon: "✅", valu: onJobNuml },
        { title: "平均分", icon: "⭐", valu: ratingAvg },
        { title: "平均工作量", icon: "📊", valu: averageWorkload },
      ];
    });
  },
  components: { HeaderView },
  computed: {
    // 时段
    timeAxis() {
      const arr = [];
      for (let h = 4; h < 23; h++) {
        const start = `${String(h).padStart(2, "0")}:00`;
        const end = `${String(h + 1).padStart(2, "0")}:00`;
        arr.push({ label: `${start}-${end}`, index: h - 4 });
      }
      return arr;
    },
  },
};
</script>

<style lang="scss">
@import "@/assets/css/pulic.scss";
@import "@/assets/css/coach.scss";
</style>
