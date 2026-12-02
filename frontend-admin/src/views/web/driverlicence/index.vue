<template>
  <div class="driverLicence-view">
    <header-view :htext="'驾照类型管理'">
      <template #info>
        <button class="add-btn" @click="add">
          <i class="el-icon-plus"></i>
          新增驾照类型
        </button>
      </template>
    </header-view>
    <sreach-view
      :content="'搜索驾照类型代码或名称...'"
      :item="dict.type.user_status"
      :subject="differentList"
      :userWord.sync="userSearchContent.driverLicenseCodeOrName"
      :state.sync="userSearchContent.status"
      :otherState.sync="userSearchContent.learningDifficulty"
      @search="handleSearch"
    >
      <template #sreachbtn="{ search }">
        <button class="search-btn" @click="search">搜索</button>
      </template>
    </sreach-view>
    <div class="table-container">
      <!-- 表格 -->
      <table class="table" ref="studentForm">
        <thead>
          <tr>
            <th>驾照代码</th>
            <th>驾照名称</th>
            <th>学习难度</th>
            <th>培训周期</th>
            <th>状态</th>
            <th>创建时间</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in licenseList" :key="index">
            <td>
              <span class="license-code">{{ item.driverLicenseCode }}</span>
            </td>
            <td>{{ item.driverLicenseName }}</td>
            <td>
              <div class="difficulty-level">
                <i
                  :class="`el-icon-star-on ${
                    item.learningDifficulty >= '1' ? 'el-active' : ''
                  }`"
                >
                </i>
                <i
                  :class="`el-icon-star-on ${
                    item.learningDifficulty >= '2' ? 'el-active' : ''
                  }`"
                >
                </i>
                <i
                  :class="`el-icon-star-on ${
                    item.learningDifficulty >= '3' ? 'el-active' : ''
                  }`"
                >
                </i>
                <i
                  :class="`el-icon-star-on ${
                    item.learningDifficulty >= '4' ? 'el-active' : ''
                  }`"
                >
                </i>
                <i
                  :class="`el-icon-star-on ${
                    item.learningDifficulty >= '5' ? 'el-active' : ''
                  }`"
                ></i>
              </div>
            </td>
            <td>{{ item.trainingCycle }}</td>
            <td>
              <dict-tag :options="dict.type.user_status" :value="item.status" />
            </td>
            <td>{{ item.createTime }}</td>
            <td>
              <div class="action-buttons">
                <button class="btn" @click="eidt(item)">
                  <i class="el-icon-edit-outline"></i>
                  编辑
                </button>
                <el-popconfirm title="这是一段内容确定删除吗？"  @confirm="remove(item)">
                  <el-button slot="reference">
                    <i class="el-icon-delete"></i>删除</el-button
                  >
                </el-popconfirm>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <!-- 分页器 -->
      <div class="pagination">
        <el-pagination
          background
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="pageList.pageNum"
          :page-size="pageList.pageSize"
          layout="prev, pager, next"
          :total="total"
        >
        </el-pagination>
      </div>
    </div>
    <!-- 对话框 -->
    <el-dialog title="编辑驾照类型" :visible.sync="dialogVisible" width="30%">
      <el-form
        label-position="top"
        label-width="80px"
        :model="dialogLicenceList"
      >
        <el-form-item label="驾照代码 *">
          <el-input
            v-model="dialogLicenceList.driverLicenseCode"
            placeholder="如：C1,C2,B2等"
          ></el-input>
        </el-form-item>
        <el-form-item label="驾照名称 *">
          <el-input
            v-model="dialogLicenceList.driverLicenseName"
            placeholder="如：小型汽车"
          ></el-input>
        </el-form-item>
        <el-form-item label="学习难度 *">
          <el-select
            v-model="dialogLicenceList.learningDifficulty"
            placeholder="请选择难度等级"
          >
            <el-option
              v-for="(item, index) in differentList"
              :label="item.label"
              :value="item.value"
              :key="index"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="培训周期">
          <el-input
            v-model="dialogLicenceList.trainingCycle"
            placeholder="如：3-6个月"
          ></el-input>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="dialogLicenceList.status" placeholder="启用">
            <el-option
              v-for="dict in dict.type.user_status"
              :label="dict.label"
              :value="dict.value"
              :key="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="备注说明">
          <el-input
            type="textarea"
            :autosize="{ minRows: 2, maxRows: 4 }"
            placeholder="驾照类型的详细说明"
            v-model="dialogLicenceList.remark"
          >
          </el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="save">保 存</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import HeaderView from "@/components/mycomponents/HeaderView.vue";
import SreachView from "@/components/mycomponents/SreachView.vue";
import {
  viewDriverLicence,
  getDriverLicence,
  modifyDriverLicence,
  removeDriverLicence,
} from "@/utils/project/driverlicence.js";
export default {
  components: { HeaderView, SreachView },
  dicts: ["user_status"],
  data() {
    return {
      // 是否在搜索
      isSearching:false,
      // 用户查询
      userSearchContent: {
      driverLicenseCodeOrName:'',
        status: "",
        diflearningDifficultyf: "",
      },
      // 对话框里的信息
      dialogLicenceList: {
        driverLicenseCode: "",
        driverLicenseName: "",
        learningDifficulty: "",
        trainingCycle: "",
        driverLicenseId: 0,
        status: "",
        remark: "",
      },
      dialogVisible: false,
      // 汽车的信息
      licenseList: [],
      // 条数
      total: null,
      pageList: {
        pageNum: 1,
        pageSize: 10,
      },
  
      //难度系数的映射表
      differentList: [
        { label: "全部难度", value: "" },
        { label: "★☆☆☆☆", value: "1" },
        { label: "★★☆☆☆", value: "2" },
        { label: "★★★☆☆", value: "3" },
        { label: "★★★★☆", value: "4" },
        { label: "★★★★★", value: "5" },
      ],
      dialogType: "",
    };
  },
  created() {
    // 获取表单信息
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
      viewDriverLicence(list).then((res) => {
        this.licenseList = res.rows; 
        this.total = res.total; 
      });
    },
    // 渲染数据
    getList() {
      viewDriverLicence(this.pageList).then((res) => {
        let { rows, total } = res;
        this.total = total;
        this.licenseList = rows;
      });
    },
    // 分页器的点击事件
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
    // 编辑
    eidt(item) {
      this.dialogType = "edit";
      this.dialogLicenceList = { ...item };
      this.dialogVisible = true;
    },

    // 新增
    add() {
      this.dialogType = "add";
      (this.dialogLicenceList = {
        driverLicenseCode: "",
        driverLicenseName: "",
        learningDifficulty: "",
        trainingCycle: "",
        driverLicenseId: 0,
        status: "",
        remark: "",
      }),
        (this.dialogVisible = true);
    },
    //删除
    remove(item) {
      removeDriverLicence(item.driverLicenseId).then((res) => {
        this.getList();
      });
    },
    //对话框的保存
    save() {
      if (
        !this.dialogLicenceList.driverLicenseCode ||
        !this.dialogLicenceList.driverLicenseName ||
        !this.dialogLicenceList.learningDifficulty
      ) {
        this.$message.warning("请填写所有必填字段！");
        return;
      }

      // 2. 区分新增/编辑
      if (this.dialogType === "edit") {
        modifyDriverLicence(this.dialogLicenceList).then((res) => {
          this.getList();
        });
        // 接口
      } else {
        const data = { ...this.dialogLicenceList };
        delete data.driverLicenseId;
        getDriverLicence(data).then((res) => {
          this.getList();
          this.$message.success(res.msg);
        });
      }
      this.dialogVisible = false;
    },
  },
  
};
</script>

<style lang="scss">
@import "@/assets/css/pulic.scss";
@import "@/assets/css/diverlicence.scss";
</style>
