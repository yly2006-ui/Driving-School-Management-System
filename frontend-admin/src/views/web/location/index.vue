<template>
  <div class="location-view">
    <header-view :htext="'地点管理'">
      <template #info>
        <button class="add-btn" @click="addLocation">
          <span>➕</span>
          添加地点
        </button>
      </template>
    </header-view>
    <sreach-view
      :key="searchKey"
      :item="dict.type.place_status"
      :subject="dict.type.place_type"
      :content="'搜索详细地址或地点信息或负责人'"
      @search="handleSearch"
      :userWord.sync="userSearchContent.addressOrMasterOrLocationName"
      :state.sync="userSearchContent.status"
      :otherState.sync="userSearchContent.locationTypeId"
    >
      <template #sreachbtn="{ search }">
        <button class="search-btn" @click="search">搜索</button>
        <button class="reset-btn" @click="reset">重置</button>
      </template>
    </sreach-view>
    <div class="locations-table">
      <div class="table-header">
        <div class="table-title">地点列表</div>
        <div class="table-count">共 15 个地点</div>
      </div>
      <!-- 表格 -->
      <table class="table" ref="studentForm">
        <thead>
          <tr>
            <th>地点信息</th>
            <th>地址</th>
            <th>类型</th>
            <th>容量</th>
            <th>负责人</th>
            <th>联系电话</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in locationList" :key="index">
            <td>
              <div class="location-info">
                <div class="location-icon">🏫</div>
                <div class="location-details">
                  <h4>{{ item.locationName }}</h4>
                  <p>编号: {{ item.locationNo }}</p>
                </div>
              </div>
            </td>
            <td>{{ item.location }}</td>
            <td>{{ item.locationTypeName }}</td>
            <td>{{ item.capacity }}</td>
            <td>{{ item.master }}</td>
            <td>{{ String(item.phoneNum) | maskSensitive }}</td>
            <td>
              <dict-tag
                :options="dict.type.place_status"
                :value="item.status"
              />
            </td>
            <td>
              <div class="action-buttons">
                <button
                  @click="view(item)"
                  class="btn"
                  style="background: #17a2b8"
                >
                  查看
                </button>
                <button
                  class="btn"
                  @click="edit(item)"
                  style="background: #ffc107; color: black"
                >
                  编辑
                </button>
                <div style="border-radius: 6px">
                  <el-popconfirm
                    @confirm="remove(item)"
                    title="这是一段内容确定删除吗？"
                  >
                    <el-button class="btn" slot="reference">删除</el-button>
                  </el-popconfirm>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <!-- 弹窗 -->
      <el-dialog
        title="编辑地点"
        :visible.sync="centerDialogVisible"
        width="30%"
        center
      >
        <el-form
          label-position="right"
          label-width="80px"
          :model="locationDialog"
          :disabled="isuse"
        >
          <el-form-item label="地点信息">
            <el-input v-model="locationDialog.locationName"></el-input>
          </el-form-item>
          <el-form-item label="地址编号">
            <el-input v-model="locationDialog.locationNo"></el-input>
          </el-form-item>
          <el-form-item label="地址">
            <el-input
              v-model="locationDialog.ProvinceLocation"
              @click.native="appendLocation"
            ></el-input>
            <div v-show="areaChooseShow" class="address-box">
              <div class="box-header">
                <span v-for="(item, index) in selectedAreas" :key="index">{{
                  item.name
                }}</span>
                <span style="color: #b0b0b0">选择区县</span>
              </div>
              <div class="box-body">
                <span
                  class="box-item"
                  @click="chooseAera(item)"
                  v-for="(item, index) in areaList"
                  :key="index"
                >
                  {{ item.name }}
                </span>
              </div>
              <i class="el-icon-close" @click="close"></i>
            </div>
          </el-form-item>
          <el-form-item label="详细地址">
            <el-input
              v-model="locationDialog.address"
              placeholder="请输入详细地址"
            ></el-input>
          </el-form-item>
          <el-form-item label="类型">
            <el-select
              v-model="locationDialog.locationTypeId"
              placeholder="当前场地"
            >
              <el-option
                v-for="dict in dict.type.place_type"
                :label="dict.label"
                :value="dict.value"
                :key="dict.value"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="容量">
            <el-input v-model="locationDialog.capacity"></el-input>
          </el-form-item>
          <el-form-item label="负责人">
            <el-input v-model="locationDialog.master"></el-input>
          </el-form-item>

          <el-form-item label="联系电话">
            <el-input v-model="locationDialog.phoneNum"></el-input>
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="locationDialog.status" placeholder="当前状态">
              <el-option
                v-for="dict in dict.type.place_status"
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
  </div>
</template>

<script>
import HeaderView from "@/components/mycomponents/HeaderView.vue";
import SreachView from "@/components/mycomponents/SreachView.vue";
import {
  viewLocation,
  modifyLocation,
  getOneAera,
  getTwoAera,
  getThreeAera,
  addAera,
  removeAera,
} from "@/utils/project/location.js";
export default {
  components: { HeaderView, SreachView },
  dicts: ["place_status", "place_type", "place_status"],
  data() {
    return {
      // 用户搜索的信息
      searchKey: 0,
      userSearchContent: {
        addressOrMasterOrLocationName: "",
        locationTypeId: "",
        status: "",
      },
      // 弹窗信息
      locationDialog: {
        locationName: "",
        locationNo: "",
        ProvinceLocation: "",
        locationTypeName: "",
        capacity: "",
        master: "",
        phoneNum: "",
        status: "",
        locationTypeId: "",
        locationId: null,
        areaId: "",
        address: "",
      },
      // 地点信息
      locationList: [],
      dialogType: "",
      // 弹窗
      centerDialogVisible: false,
      // 地址选择
      areaChooseShow: false,
      // 是否禁止输入
      isuse: false,
      //   条数
      total: null,
      pageList: {
        pageNum: 1,
        pageSize: 5,
      },
      //地区的数据
      areaList: [],
      // 选择的地区
      selectedAreas: [],
      // 是否在搜索状态
      isSearching:false
    };
  },
  created() {
    this.getList();
  },
  methods: {
    // 用户搜索
    handleSearch() {
      this.isSearching=true
      const list = {
        ...this.userSearchContent,
        pageNum: this.pageList.pageNum,
        pageSize: this.pageList.pageSize,
      };
      viewLocation(list).then((res) => {
        let { rows } = res;
        let list = rows.map((item) => ({
          ...item,
          location: `${item.province || ""}${item.city || ""}${
            item.county || ""
          }${item.address || ""}`,
          ProvinceLocation: `${item.province || ""}${item.city || ""}${
            item.county || ""
          }`,
        }));
        this.total = res.total;
        this.locationList = list;
      });
    },
    // 重置
    reset() {
      this.userSearchContent = {
        addressOrMasterOrLocationName: "",
        locationTypeId: "",
        status: "",
      };
      this.searchKey++; // 强制重新渲染子组件
      this.getList();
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

    // 查询数据
    getList() {
      viewLocation(this.pageList).then((res) => {
        let { rows } = res;
        let list = rows.map((item) => ({
          ...item,
          location: `${item.province || ""}${item.city || ""}${
            item.county || ""
          }${item.address || ""}`,
          ProvinceLocation: `${item.province || ""}${item.city || ""}${
            item.county || ""
          }`,
        }));
        this.total = res.total;
        this.locationList = list;
      });
    },
    // 区别查看与编辑
    view(row) {
      this.dialogType = "view";
      this.centerDialogVisible = true;
      this.isuse = true;
      this.locationDialog = row;
    },
    edit(row) {
      this.dialogType = "edit";
      this.centerDialogVisible = true;
      this.isuse = false;
      this.locationDialog = row;
    },
    // 删除
    remove(row) {
      removeAera(row.locationId)
        .then((res) => {
          this.getList();
        })
        .catch((err) => {
          console.log(err);
        });
    },
    // 添加学员
    addLocation() {
      this.dialogType = "add";
      this.isuse = false;
      this.centerDialogVisible = true;
      this.locationDialog = {
        locationName: "",
        locationNo: "",
        ProvinceLocation: "",
        locationTypeName: "",
        capacity: "",
        master: "",
        phoneNum: "",
        status: "",
        locationTypeId: "",
        locationId: null,
        areaId: "",
        address: "",
      };
      //添加接口
    },
    // 确定信息
    sure() {
      // 2. 区分新增/编辑
      if (this.dialogType === "edit") {
        modifyLocation(this.locationDialog).then((res) => {
          this.getList();
        });
      } else if (this.dialogType === "add") {
        addAera(this.locationDialog)
          .then((res) => {
            this.getList();
          })
          .catch((err) => {
            console.log(err);
          });
      }
      this.centerDialogVisible = false;
    },

    // 选择区域
    appendLocation() {
      this.areaChooseShow = true;
      this.selectedAreas = [];
      this.locationDialog.location = "";
      getOneAera(1).then((res) => {
        this.areaList = res.data;
      });
    },
    //根据层级调用不同接口
    chooseAera(item) {
      this.selectedAreas.push(item);
      // 更新输入框显示
      this.locationDialog.ProvinceLocation = this.selectedAreas
        .map((a) => a.name)
        .join("");
      const level = this.selectedAreas.length; // 1=选了省, 2=选了市, 3=选了区
      if (level === 1) {
        // 选了省，加载市
        getTwoAera(item.id).then((res) => {
          this.areaList = res.data;
        });
      } else if (level === 2) {
        // 选了市，加载区
        getThreeAera(item.id)
          .then((res) => {
            this.areaList = res.data;
          })
          .catch(() => {
            this.areaChooseShow = false;
            this.locationDialog.areaId = item.id;
          });
      } else {
        // 选了区，完成
        this.locationDialog.areaId = item.id;
        this.areaChooseShow = false;
      }
    },
    // 关闭地址的选区
    close() {
      this.areaChooseShow = false;
    },
  },
};
</script>

<style lang="scss">
@import "@/assets/css/pulic.scss";
@import "@/assets/css/location.scss";
</style>
