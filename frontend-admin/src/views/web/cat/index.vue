<template>
  <div class="car-view">
    <header-view :htext="'车辆管理'">
      <template #info>
        <button class="add-coach-btn" @click="addCar">
          <span>➕</span>
          新增车辆
        </button>
      </template>
    </header-view>
    <div class="stats-grid">
      <div
        class="stats-card"
        v-for="(item, index) in carStateList"
        :key="index"
      >
        <div class="stats-header">
          <div class="stat-title">{{ item.title }}</div>
          <div class="stat-icon">{{ item.icon }}</div>
        </div>
        <div class="stat-value">{{ item.valu }}</div>
      </div>
    </div>
    <div class="vehicles-section">
      <div class="section-header">
        <div class="section-title">车辆列表</div>
        <div class="filter-controls" :key="searchKey">
          <div class="search-container">
            <el-input
              v-model="userSearchContent.plateNumber"
              placeholder="搜索车牌号..."
            ></el-input>
          </div>
          <el-select
            v-model="userSearchContent.status"
            placeholder="请选择车辆状态"
            id="filter-select"
          >
            <el-option
              v-for="dict in dict.type.cat_status"
              :label="dict.label"
              :value="dict.value"
              :key="dict.value"
            >
            </el-option>
          </el-select>

          <el-select
            id="filter-select"
            v-model="userSearchContent.carType"
            placeholder="请选择车辆型号"
          >
            <el-option
              v-for="dict in dict.type.cat_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
          <el-button
            type="primary"
            style="background-color: #667eea"
            @click="search"
            >搜索</el-button
          >
          <el-button
            type="primary"
            @click="reset"
            style="background: #f1f2f6; border: 1px solid #e0e0e0; color: #555"
            >重置</el-button
          >
        </div>
      </div>
      <!-- 表格 -->
      <div class="vehicles-list">
        <div
          class="vehicle-item"
          v-for="(item, index) in tableCarList"
          :key="index"
        >
          <div class="vehicle-icon">🚗</div>
          <div class="vehicle-info">
            <div class="vehicle-name">{{ item.plateNumber }}</div>
            <div class="vehicle-details">
              <div class="detail-item">
                <span>🏭</span>
                <span>{{ item.carBrand }}</span>
              </div>
              <div class="detail-item">
                <span>📅</span>
                <span>{{ item.buyDate }}</span>
              </div>
            </div>
          </div>
          <div>
            <dict-tag :options="dict.type.cat_status" :value="item.status" />
          </div>
          <div class="action-buttons">
            <button class="btn" style="background: #667eea" @click="edit(item)">
              编辑
            </button>
            <button
              class="btn"
              style="background: #27ae60"
              @click="carDetail(item)"
            >
              查看详情
            </button>
            <button
              class="btn"
              style="background: #f39c12"
              @click="handleMaintenance(item)"
            >
              保养/维修记录
            </button>
          </div>
        </div>
      </div>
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
    </div>
    <!-- 弹窗 -->
    <el-dialog
      title="编辑教练信息"
      :visible.sync="centerDialogVisible"
      width="30%"
      center
    >
      <el-form label-position="right" label-width="80px" :model="carDialog">
        <el-form-item label="车牌号">
          <el-input v-model="carDialog.plateNumber"></el-input>
        </el-form-item>
        <el-form-item label="车辆品牌">
          <el-input v-model="carDialog.carBrand"></el-input>
        </el-form-item>
        <el-form-item label="车辆名字">
          <el-input v-model="carDialog.carName"></el-input>
        </el-form-item>
        <el-form-item label="车辆类型">
          <el-input v-model="carDialog.carType"></el-input>
        </el-form-item>
        <el-form-item
          label="车辆ID"
          v-show="dialogTpye == 'add' ? false : true"
        >
          <el-input v-model="carDialog.carId"></el-input>
        </el-form-item>
        <el-form-item
          label="教练ID"
          v-show="dialogTpye == 'add' ? true : false"
        >
          <el-input v-model="carDialog.instructorId"></el-input>
        </el-form-item>
        <el-form-item
          label="购买时间"
          v-show="dialogTpye == 'add' ? true : false"
        >
          <el-input v-model="carDialog.buyDate" placeholder="请输入类似2025-5-6..."></el-input>
        </el-form-item>
        <el-form-item label="车辆颜色">
          <el-input v-model="carDialog.carColor"></el-input>
        </el-form-item>
        <el-form-item label="发动机号">
          <el-input v-model="carDialog.ein"></el-input>
        </el-form-item>
        <el-form-item label="车辆可载人数">
          <el-input v-model="carDialog.fullPersion"></el-input>
        </el-form-item>
        <el-form-item label="年检到期">
          <el-input v-model="carDialog.motExpires" placeholder="请输入类似2025-5-6..."></el-input>
        </el-form-item>
        <el-form-item label="变速箱">
          <el-input v-model="carDialog.transmissionType"></el-input>
        </el-form-item>
        <el-form-item label="vin码">
          <el-input v-model="carDialog.vin"></el-input>
        </el-form-item>
        <el-form-item
          label="车辆状态"
          v-show="dialogTpye == 'add' ? false : true"
        >
          <el-select v-model="carDialog.status" placeholder="全部状态">
            <el-option
              v-for="dict in dict.type.cat_status"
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
    <div class="carBaseDialog">
      <el-dialog
        :title="carDateilList.plateNumber"
        :visible.sync="baseDialog"
        width="55%"
      >
        <div class="vehicle-modal-content">
          <div class="vehicle-detail-section">
            <div class="vehicle-detail-title">🚗 基本信息</div>
            <div class="vehicle-detail-grid">
              <div class="vehicle-detail-item">
                <div class="vehicle-detail-label">车牌号</div>
                <div class="vehicle-detail-value">
                  {{ carDateilList.plateNumber }}
                </div>
              </div>
              <div class="vehicle-detail-item">
                <div class="vehicle-detail-label">车辆品牌</div>
                <div class="vehicle-detail-value">
                  {{ carDateilList.carBrand }}
                </div>
              </div>
              <div class="vehicle-detail-item">
                <div class="vehicle-detail-label">车辆型号</div>
                <div class="vehicle-detail-value">
                  {{ carDateilList.carType }}
                </div>
              </div>
              <div class="vehicle-detail-item">
                <div class="vehicle-detail-label">变速箱类型</div>
                <div class="vehicle-detail-value">
                  {{ carDateilList.transmissionType }}
                </div>
              </div>
              <div class="vehicle-detail-item">
                <div class="vehicle-detail-label">购买日期</div>
                <div class="vehicle-detail-value">
                  {{ carDateilList.buyDate }}
                </div>
              </div>
              <div class="vehicle-detail-item">
                <div class="vehicle-detail-label">车辆可载人数</div>
                <div class="vehicle-detail-value">
                  {{ carDateilList.fullPersion }}
                </div>
              </div>
              <div class="vehicle-detail-item">
                <div class="vehicle-detail-label">车辆状态</div>
                <div class="vehicle-detail-value">
                  <dict-tag
                    :options="vehicleStatusOptions"
                    :value="carDateilList.status"
                  />
                </div>
              </div>
              <div class="vehicle-detail-item">
                <div class="vehicle-detail-label">年检到期</div>
                <div class="vehicle-detail-value">
                  {{ carDateilList.motExpires }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </el-dialog>
    </div>
    <!-- 保养/维修记录 -->
    <div class="carMaintenance">
      <el-dialog
        :title="plateNumber"
        :visible.sync="maintenanceDialog"
        width="55%"
      >
        <div class="vehicle-detail-section">
          <div class="vehicle-detail-title">🔧 保养维修记录</div>
          <!-- 表格内容 -->
          <div class="maintenance-record-list">
            <div
              class="maintenance-record-item"
              v-for="(item, index) in maintenanceRecordList"
              :key="index"
            >
              <div class="maintenance-record-info">
                <div class="maintenance-record-type">
                  {{ item.chargeLtemName }}
                </div>
                <div class="maintenance-record-details">
                  {{ item.detailedExplanation }}
                </div>
              </div>
              <div>
                <div class="maintenance-record-date">
                  {{ item.createTimeFormat }}
                </div>
                <div class="maintenance-record-cost">¥{{ item.amount }}</div>
              </div>
            </div>
          </div>
          <!-- 分页器 -->
          <div class="maintenance-pagination">
            <el-pagination
              background
              layout="prev, pager, next"
              :total="totalMaintenance"
              @size-change="handleMaintenanceSizeChange"
              @current-change="handleMaintenanceCurrentChange"
              :current-page="maintenancePageList.pageNum"
              :page-size="maintenancePageList.pageSize"
            >
            </el-pagination>
          </div>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import HeaderView from "@/components/mycomponents/HeaderView.vue";
import {
  viewCat,
  MaintenanceRecord,
  userSearch,
  allCarStatus,
  addCar,
  modifyCar,
} from "@/utils/project/cat.js";
export default {
  dicts: ["cat_status", "cat_type"],
  data() {
    return {
      // 保养/维修的信息
      maintenanceRecordList: [],
      // 车牌号
      plateNumber: "",
      // 搜索内容
      userSearchContent: {
        plateNumber: "",
        carName: "",
        status: "",
        carType: "",
      },
      // 全部车辆的状态
      carStateList: [],
      // 弹窗信息
      carDialog: {
        plateNumber: "",
        status: "",
        carBrand: "",
        carName: "",
        instructorId: "",
        buyDate: "",
        carColor: "",
        ein: "",
        fullPersion: null,
        motExpires: "",
        transmissionType: "",
        vin: "",
        carType: "",
        carId: null,
      },
      // 车辆详情的信息
      carDateilList: {},
      // 表格信息
      tableCarList: [],
      //编辑与添加的弹窗
      centerDialogVisible: false,
      dialogTpye: "",
      // 基本信息的弹窗
      baseDialog: false,
      // 保养/维修的弹窗
      maintenanceDialog: false,
      //列表
      total: null,
      pageList: {
        pageNum: 1,
        pageSize: 5,
      },
      // 维修/保养
      totalMaintenance: null,
      maintenancePageList: {
        pageNum: 1,
        pageSize: 5,
      },
      currentCarId: null,
      searchKey: 0,
      // 是否在搜索状态
      isSearching:false
    };
  },
  created() {
    this.getList();
    allCarStatus().then((res) => {
      this.carStateList = [
        { title: "总车辆数", icon: "🚗", valu: res.total },
        { title: "可用车辆", icon: "✅", valu: res.available },
        { title: "保养中", icon: "🔧", valu: res.maintenance },
        { title: "维修中", icon: "⚠️", valu: res.repair },
      ];
    });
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
    // 保养/维修的分页器
    handleMaintenanceSizeChange(val) {
      this.maintenancePageList.pageSize = val;
      this.maintenancePageList.pageNum = 1;
      this.fetchMaintenanceRecord();
    },
    handleMaintenanceCurrentChange(val) {
      this.maintenancePageList.pageNum = val;
      this.fetchMaintenanceRecord();
    },

    // 保养/维修记录的点击事件
    handleMaintenance(row) {
      this.maintenanceDialog = true;
      this.currentCarId = row.carId;
      this.maintenancePageList.pageNum = 1;
      this.fetchMaintenanceRecord();
    },
    // 查询保养/维修记录
    fetchMaintenanceRecord() {
      const params = {
        carId: this.currentCarId,
        pageNum: this.maintenancePageList.pageNum,
        pageSize: this.maintenancePageList.pageSize,
      };
      MaintenanceRecord(params).then((res) => {
        this.totalMaintenance = res.total;
        this.maintenanceRecordList = res.rows.map((item) => ({
          ...item,
          createTimeFormat: new Date(item.createTime)
            .toISOString()
            .split("T")[0],
        }));
      });
    },
    // 车辆详情
    carDetail(row) {
      this.baseDialog = true;
      row.buyDate = new Date(row.buyDate).toISOString().split("T")[0];
      row.motExpires = new Date(row.motExpires).toISOString().split("T")[0];
      this.carDateilList = {
        ...row,
      };
    },
    // 查询
    getList() {
      viewCat(this.pageList).then((res) => {
        this.total = res.total;
        let list = res.rows;
        this.tableCarList = list.map((item) => {
          const date = new Date(item.buyDate);
          const yearDate = new Date(item.motExpires);
          return {
            ...item,
            buyDate: date.toISOString().split("T")[0],
            motExpires: yearDate.toISOString().split("T")[0],
          };
        });
      });
    },
    //用户自行搜索
    search() {
      this.isSearching=true
      // 查询车辆
      let params = {
        ...this.userSearchContent,
        pageNum: this.pageList.pageNum,
        pageSize: this.pageList.pageSize,
      };
      userSearch(params).then((res) => {
        this.total = res.total;
        let list = res.rows;
        this.tableCarList = list.map((item) => {
          const date = new Date(item.buyDate);
          return {
            ...item,
            buyDate: date.toISOString().split("T")[0],
          };
        });
      });
    },
    // 编辑
    edit(item) {
      this.centerDialogVisible = true;
      this.carDialog = item;
      this.dialogTpye = "edit";
    },
    // 增加
    addCar() {
      this.centerDialogVisible = true;
      this.carDialog = {
        plateNumber: "",
        carType: "",
        status: "",
        carBrand: "",
        carName: "",
        instructorId: "",
        buyDate: "",
        carColor: "",
        ein: "",
        fullPersion: "",
        motExpires: "",
        transmissionType: "",
        vin: "",
      };
      this.dialogTpye = "add";
    },
    // 重置
    reset() {
      // 搜索内容
      this.userSearchContent = {
        plateNumber: "",
        carName: "",
        status: "",
        carType: "",
      };
      this.searchKey++; // 强制重新渲染子组件
      this.getList();
    },
    // 确定
    sure() {
      if (this.dialogTpye == "add") {
        const list = { ...this.carDialog };
        list.instructorId = Number(list.instructorId);
        list.fullPersion = Number(list.fullPersion);
        addCar(list).then((res) => {
          this.getList();
          this.centerDialogVisible = false;
          this.$message.success(res.msg);
        });
      } else if (this.dialogTpye == "edit") {
        const params = { ...this.carDialog };
        modifyCar(params).then((res) => {
          this.getList();
          this.centerDialogVisible = false;
          this.$message.success(res.msg);
        });
      }
    },
  },
  components: { HeaderView },
  computed: {
    vehicleStatusOptions() {
      return this.dict.type.cat_status || [];
    },
  },
};
</script>

<style lang="scss">
@import "@/assets/css/pulic.scss";
@import "@/assets/css/car.scss";
</style>
