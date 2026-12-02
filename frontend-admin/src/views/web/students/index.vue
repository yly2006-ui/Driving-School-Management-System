<template>
  <div class="student-view">
    <header-view :htext="'学员管理'">
      <template #info>
        <button class="add-btn" @click="add">
          <span>➕</span>
          添加学员
        </button>
      </template>
    </header-view>
    <sreach-view
      :key="searchKey"
      :item="dict.type.student_status"
      :subject="dict.type.subject_type"
      :content="'搜索学员姓名、手机号或身份证号'"
      :userWord.sync="userSearchContent.keyword"
      :state.sync="userSearchContent.status"
      :otherState.sync="userSearchContent.subjectId"
      @search="handleSearch"
    >
      <template #sreachbtn="{ search }">
        <button class="search-btn" @click="search">搜索</button>
        <button class="reset-btn" @click="reset">重置</button>
      </template>
    </sreach-view>
    <div class="students-table">
      <div class="table-header">
        <div class="table-title">学员列表</div>
        <div class="table-count">共 1,234 名学员</div>
      </div>
      <!-- 表格 -->
      <table class="table" ref="studentForm">
        <thead>
          <tr>
            <th>学员信息</th>
            <th>联系电话</th>
            <th>驾照类型</th>
            <th>当前科目</th>
            <th>课程学习进度</th>
            <th>教练</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in studentList" :key="index">
            <td>
              <div class="student-info">
                <div class="student-avatar">
                  {{ item.avatar }}
                </div>
                <div class="student-details">
                  <h4>{{ item.studentName }}</h4>
                  <p>身份证: {{ item.idNumber | maskSensitive }}</p>
                </div>
              </div>
            </td>
            <td>{{ item.phone | maskSensitive }}</td>
            <td>
              <span class="license-type">{{ item.driverLicenseCode }}</span>
            </td>
            <td>
              {{ item.subjectName }}
            </td>
            <td>
              <el-progress
                :percentage="Number(item.finishedHours)"
                :color="customColorMethod"
                :stroke-width="8"
              ></el-progress>
            </td>
            <td>
              {{ item.instructorName || "" }}
            </td>
            <td>
              <dict-tag
                :options="dict.type.student_status"
                :value="item.status"
              />
            </td>
            <td>
              <div class="action-buttons">
                <button
                  class="btn"
                  style="background: #27ae60"
                  @click="view(item)"
                >
                  查看
                </button>
                <button
                  class="btn"
                  style="background: #667eea"
                  @click="eidt(item)"
                >
                  编辑
                </button>
                <div style="border-radius: 6px">
                  <el-popconfirm
                    title="这是一段内容确定删除吗？"
                    @confirm="remove(item)"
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
      <el-dialog title="学员信息" :visible.sync="AllDialog" width="30%" center>
        <el-form
          label-position="right"
          label-width="80px"
          :model="studentInfo"
          :disabled="isuse"
        >
          <el-form-item label="姓名">
            <el-input v-model="studentInfo.studentName"></el-input>
          </el-form-item>
          <el-form-item label="身份证">
            <el-input v-model="studentInfo.idNumber"></el-input>
          </el-form-item>
          <el-form-item
            label="	学员ID"
            v-show="dialogType == 'add' ? false : true"
          >
            <el-input v-model="studentInfo.studentId"></el-input>
          </el-form-item>
          <el-form-item label="电话号码">
            <el-input v-model="studentInfo.phone"></el-input>
          </el-form-item>
          <el-form-item label="	紧急联系人电话">
            <el-input v-model="studentInfo.emergencyPhone"></el-input>
          </el-form-item>
          <el-form-item
            label="驾照ID"
            v-show="dialogType == 'view' ? false : true"
          >
            <el-input
              v-model="studentInfo.driverLicenseId"
              placeholder="请输入c1:1,c2:2...."
            ></el-input>
          </el-form-item>
          <el-form-item label="当前科目">
            <el-select v-model="studentInfo.subjectId" placeholder="当前科目">
              <el-option
                v-for="dict in dict.type.subject_type"
                :label="dict.label"
                :value="dict.value"
                :key="dict.value"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item
            label="教练ID"
            v-show="dialogType == 'view' ? false : true"
          >
            <el-input v-model="studentInfo.instructorId"></el-input>
          </el-form-item>
          <el-form-item
            label="状态"
            v-show="dialogType == 'add' ? false : true"
          >
            <el-select v-model="studentInfo.status" placeholder="当前状态">
              <el-option
                v-for="dict in dict.type.student_status"
                :label="dict.label"
                :value="dict.value"
                :key="dict.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-form>
        <span slot="footer" class="dialog-footer">
          <el-button @click="viewDialog = false">取 消</el-button>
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
  viewStudent,
  deleteStudent,
  modifyStudent,
  userSearch,
  addStudent,
} from "@/utils/project/students.js";
export default {
  dicts: ["student_status", "subject_type"],
  components: { HeaderView, SreachView },
  data() {
    return {
      searchKey:0,
      // 是否在搜索中
      isSearching: false,
      dialogType: "",
      // 是否可以编辑的判断
      isuse: false,
      // 编辑的弹窗信息
      studentInfo: {
        studentId: null,
        studentName: "",
        idNumber: "",
        phone: "",
        emergencyPhone: "",
        status: "",
        driverLicenseId: null,
        instructorId: null,
        subjectId: null,
        subjectName: "",
        idNumberFront: "",
        idNumberBack: "",
      },
      // 编辑的弹窗
      AllDialog: false,
      // 学员信息
      studentList: [],
      //   条数
      total: null,
      pageList: {
        pageNum: 1,
        pageSize: 3,
      },
      // 用户查询
      userSearchContent: {
        keyword: "",
        status: "",
        subjectId: "",
      },
    };
  },
  created() {
    this.getList();
  },
  methods: {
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
    // 查询
    getList() {
      viewStudent(this.pageList).then((res) => {
        console.log(res);
        this.total = res.total;
        this.studentList = res.rows.map((item) => ({
          ...item,
          avatar: item.studentName.slice(0, 1) || "",
        }));
      });
    },
    // 进度条
    customColorMethod(percentage) {
      if (percentage < 30) {
        return "#e74c3c";
      } else if (percentage < 80) {
        return "#e6a23c";
      } else {
        return "#67c23a";
      }
    },
    // 区别查看与编辑
    view(row) {
      this.dialogType = "view";
      this.AllDialog = true;
      this.isuse = true;
      this.studentInfo = { ...row, subjectId: String(row.subjectId) };
    },
    eidt(row) {
      this.AllDialog = true;
      this.dialogType = "edit";
      this.isuse = false;
      this.studentInfo = { ...row, subjectId: String(row.subjectId) };
    },
    // 添加学员
    add() {
      this.dialogType = "add";
      this.isuse = false;
      this.AllDialog = true;
      this.studentInfo = {
        studentId: null,
        studentName: "",
        idNumber: "",
        phone: "",
        emergencyPhone: "",
        status: "",
        driverLicenseId: null,
        instructorId: null,
        subjectId: null,
        subjectName: "",
        idNumberFront: "",
        idNumberBack: "",
      };
    },
    // 确定
    sure() {
      if (this.dialogType == "edit") {
        const {
          studentId,
          studentName,
          idNumber,
          phone,
          status,
          emergencyPhone,
          driverLicenseId,
          instructorId,
          subjectId,
          idNumberFront,
          idNumberBack,
        } = this.studentInfo;
        const params = {
          studentId: Number(studentId),
          studentName,
          idNumber,
          phone,
          status,
          emergencyPhone,
          driverLicenseId: driverLicenseId || undefined,
          "drivingInstructorStudent.instructorId": instructorId || undefined,
          "drivingInstructorStudent.subjectId": subjectId || undefined,
          idNumberFront,
          idNumberBack,
        };
        modifyStudent(params)
          .then((res) => {
            this.$message.success("修改成功");
            this.AllDialog = false;
            this.getList();
          })
          .catch((err) => {
            this.$message.error(err.msg || "修改失败");
          });
      } else if (this.dialogType == "add") {
        const {
          studentName,
          idNumber,
          phone,
          emergencyPhone,
          driverLicenseId,
          instructorId,
          subjectId,
          idNumberFront,
          idNumberBack,
        } = this.studentInfo;
        const list = {
          studentName,
          idNumber,
          phone,
          emergencyPhone,
          driverLicenseId: driverLicenseId || undefined,
          "drivingInstructorStudent.instructorId": instructorId || undefined,
          "drivingInstructorStudent.subjectId": subjectId || undefined,
          idNumberFront,
          idNumberBack,
        };
        addStudent(list)
          .then((res) => {
            this.$message.success("增加成功");
            this.AllDialog = false;
            this.getList();
          })
          .catch((err) => {
            console.log(err);
          });
      }
    },
    // 重置
    reset() {
      this.userSearchContent = {
        keyword: "",
        status: "",
        subjectId: "",
      };
      this.searchKey++
      this.getList()
    },
    // 删除
    remove(row) {
      const id = row.studentId;
      deleteStudent(id)
        .then((res) => {
          this.$message.success(res.msg);
          this.getList();
        })
        .catch((err) => {
          this.$message.warning(err.msg);
        });
    },
    // 用户自行搜索
    handleSearch() {
      this.isSearching = true;
      const list = {
        ...this.userSearchContent,
        pageNum: this.pageList.pageNum,
        pageSize: this.pageList.pageSize,
      };
      userSearch(list)
        .then((res) => {
          this.total = res.total;
          this.studentList = res.rows.map((item) => ({
            ...item,
            avatar: item.studentName.slice(0, 1) || "",
          }));
        })
        .catch((err) => {
          this.$message.warning("无此信息");
        });
    },
  },
};
</script>

<style lang="scss">
@import "@/assets/css/pulic.scss";
.student-view {
  .add-btn {
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    border: none;
    padding: 12px 20px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s;
    display: flex;
    align-items: center;
    gap: 8px;
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
    }
  }
  .search-btn {
    background: #667eea;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 8px;
    font-size: 14px;
    cursor: pointer;
  }
  .reset-btn {
    background: #f8f9fa;
    color: #666;
    border: 1px solid #e0e0e0;
    padding: 10px 20px;
    border-radius: 8px;
    font-size: 14px;
    cursor: pointer;
  }
  .students-table {
    background: white;
    border-radius: 12px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    .table-header {
      background: #f8f9fa;
      padding: 15px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid #e0e0e0;
      .table-title {
        font-size: 16px;
        font-weight: 600;
        color: #2c3e50;
      }
      .table-count {
        font-size: 14px;
        color: #7f8c8d;
      }
    }
    .table {
      width: 100%;
      border-collapse: collapse;
      tr:hover {
        background: #f8f9fa;
      }
      th {
        background: #f8f9fa;
        padding: 15px;
        text-align: left;
        font-size: 14px;
        font-weight: 600;
        color: #2c3e50;
        border-bottom: 1px solid #e0e0e0;
      }
      td {
        padding: 15px;
        border-bottom: 1px solid #f0f0f0;
        font-size: 14px;
        color: #333;
      }
      .student-info {
        display: flex;
        align-items: center;
        gap: 12px;
        .student-details {
          h4 {
            font-size: 14px;
            font-weight: 600;
            color: #2c3e50;
            margin-bottom: 2px;
          }
          p {
            font-size: 12px;
            color: #7f8c8d;
          }
        }
        .student-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea, #764ba2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          font-size: 14px;
        }
      }
      .el-button {
        padding: 10px 12px;
        border: none;
        border-radius: 6px !important;
        font-size: 12px;
        cursor: pointer;
        transition: all 0.3s;
        color: white;
        font-size: 12px;
        background: #e74c3c;
      }
      .license-type {
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 12px;
        font-weight: 500;
        background: #e3f2fd;
        color: #1976d2;
      }
      .el-progress {
        width: 120px;
      }

      .status {
        font-size: 12px;
        font-weight: 500;
        padding: 4px 12px;
        border-radius: 20px;
      }
      .active1 {
        background: #e8f5e8;
        color: #27ae60;
      }
      .active2 {
        background: #e3f2fd;
        color: #2196f3;
      }
      .active3 {
        background: #fff3e0;
        color: #f39c12;
      }
      .action-buttons {
        display: flex;
        gap: 8px;
      }
    }
  }
}
</style>
