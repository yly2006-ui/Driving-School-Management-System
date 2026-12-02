<template>
  <div class="class-view">
    <header-view :htext="'课程管理'">
      <template #info>
        <button class="add-course-btn" @click="add">
          <span>➕</span>
          新增课程
        </button>
      </template>
    </header-view>
    <!-- 总数据 -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-title">理论课程</div>
          <div class="stat-icon">📖</div>
        </div>
        <div class="stat-value">{{ theory }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-title">实操课程</div>
          <div class="stat-icon">🚗</div>
        </div>
        <div class="stat-value">{{ practical }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-title">进行中</div>
          <div class="stat-icon">▶️</div>
        </div>
        <div class="stat-value">{{ perform }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-title">已结束</div>
          <div class="stat-icon">×</div>
        </div>
        <div class="stat-value">{{ ended }}</div>
      </div>
    </div>
    <!-- 表格 -->
    <div class="courses-section">
      <!-- 表格头 -->
      <div class="section-header">
        <div class="section-title">课程列表</div>
        <div class="filter-controls" :key="searchKey">
          <el-input
            v-model="userSearchContent.courseName"
            placeholder="搜索课程名称..."
          ></el-input>
          <el-select v-model="userSearchContent.type" placeholder="课程类型">
            <el-option
              v-for="dict in dict.type.course_type"
              :label="dict.label"
              :value="dict.value"
              :key="dict.value"
            ></el-option>
          </el-select>
          <el-select v-model="userSearchContent.status" placeholder="课程状态">
            <el-option
              v-for="dict in dict.type.course_status"
              :label="dict.label"
              :value="dict.value"
              :key="dict.value"
            ></el-option>
          </el-select>
          <el-button
            type="primary"
            style="background-color: #667eea"
            @click="search"
            >搜索</el-button
          >
          <el-button
            type="primary"
            style="background: #f1f2f6; border: 1px solid #e0e0e0; color: #555"
            @click="reset"
            >重置</el-button
          >
        </div>
      </div>
      <!-- 表格内容 -->
      <div class="courses-list">
        <div
          class="course-item"
          v-for="(item, index) in classContentList"
          :key="'course' + index"
          @contextmenu.prevent="remove(item)"
        >
          <div class="course-icon">{{ icon2(item.type) }}</div>
          <div class="course-info">
            <div class="course-name">{{ item.courseName }}</div>
            <div class="course-details">
              <div class="detail-item">
                <span>{{ icon1(item.type) }}</span>
                <dict-tag :options="dict.type.course_type" :value="item.type" />
              </div>
              <div class="detail-item">
                <span>⏱️</span>
                <span>课时{{ item.allHours }}小时</span>
              </div>
            </div>
            <div class="course-categories">
              <span
                class="category-tag theory"
                v-for="(s, i) in item.drivingLearningMaterialsVos"
                :key="'theory' + i"
                >{{ s.materialsName }}</span
              >
            </div>
          </div>
          <dict-tag :options="dict.type.course_status" :value="item.status" />
          <div class="action-buttons">
            <button class="btn" style="background: #667eea" @click="edit(item)">
              编辑
            </button>
            <button
              class="btn"
              style="background: #27ae60"
              @click="checkDetail(item)"
            >
              查看详情
            </button>
            <button
              class="btn"
              style="background: #f39c12"
              @click="addChapterSection(item)"
            >
              新增章节
            </button>
            <!-- <el-popconfirm
              title="该课程确定删除吗？"
              @confirm=""
            >
              <el-button slot="reference">
                <i class="el-icon-delete"></i>删除</el-button
              >
            </el-popconfirm> -->
          </div>
        </div>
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
    <!-- 编辑的弹窗 -->
    <div class="modal-content">
      <el-dialog title="编辑章节" :visible.sync="editDialog" width="60%">
        <div class="modal-body">
          <!-- 课程分类 -->
          <div class="course-tabs">
            <div class="tabs-container">
              <!-- 循环 -->
              <div
                class="chapter-container"
                v-for="(chapter, index) in classDetailList.chapterDtlVos"
                :key="'chapter' + index"
              >
                <div
                  class="chapter-item"
                  @contextmenu.prevent="removeChapter(chapter)"
                  @click="editChapter(chapter)"
                >
                  <span>{{ chapter.chapterName }}</span>
                </div>
                <div class="sections-container">
                  <!-- 小节循环 -->
                  <div
                    :class="[
                      'section-item',
                      { active: currentId === section.sectionId },
                    ]"
                    v-for="(section, index) in chapter.drivingSectionDtlVos"
                    :key="'section' + index"
                    @contextmenu.prevent="removeSection(section)"
                    @click="editSection(section)"
                  >
                    {{ section.sectionName }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </el-dialog>
    </div>
    <!-- 增加课程的弹窗 -->
    <el-dialog
      title="新增课程"
      :visible.sync="classAddDialog"
      width="30%"
      center
    >
      <el-form label-position="right" label-width="80px" :model="addDialogList">
        <el-form-item label="课程名称">
          <el-input v-model="addDialogList.courseName"></el-input>
        </el-form-item>
        <el-form-item label="课程类型">
          <el-select v-model="addDialogList.type" placeholder="课程状态">
            <el-option
              v-for="dict in dict.type.course_type"
              :label="dict.label"
              :value="dict.value"
              :key="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="课时">
          <el-input
            v-model="addDialogList.allHours"
            placeholder="请输入数字:1,2..."
          ></el-input>
        </el-form-item>
        <el-form-item label="课程状态">
          <el-select v-model="addDialogList.status" placeholder="课程状态">
            <el-option
              v-for="dict in dict.type.course_status"
              :label="dict.label"
              :value="dict.value"
              :key="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="classAddDialog = false">取 消</el-button>
        <el-button type="primary" @click="confirmAdd">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 增加章节的弹窗 -->
    <div class="modal-content">
      <el-dialog
        title="增加章节"
        :visible.sync="chatperSectionDialog"
        width="60%"
      >
        <div class="modal-body">
          <!-- 课程分类 -->
          <div class="course-tabs">
            <div class="tabs-container">
              <!-- 循环 -->
              <div
                class="chapter-container"
                v-for="(chapter, index) in classDetailList.chapterDtlVos"
                :key="'chapter' + index"
              >
                <div class="chapter-item" @click="addSection(chapter)">
                  <span>{{ chapter.chapterName }}</span>
                </div>
                <div class="sections-container">
                  <!-- 小节循环 -->
                  <div
                    :class="[
                      'section-item',
                      { active: currentId === section.sectionId },
                    ]"
                    v-for="(section, index) in chapter.drivingSectionDtlVos"
                    :key="'section' + index"
                    @click="handleSection(section)"
                  >
                    {{ section.sectionName }}
                  </div>
                </div>
              </div>
              <div class="chapter-container">
                <div class="chapter-add" @click="addChapter">
                  <span>新增章</span>
                  <i class="el-icon-plus"></i>
                </div>
              </div>
            </div>
          </div>
          <!-- 课程内容 -->
          <course-dialog :section="sectionDetailContent"></course-dialog>
        </div>
      </el-dialog>
    </div>
    <!-- 增加节的弹窗 -->
    <el-dialog
      title="章节的增加"
      :visible.sync="sectionDialog"
      width="36%"
      center
    >
      <el-form label-position="top" label-width="80px" :model="addSectionForm">
        <el-form-item label="小节名称">
          <el-input
            v-model="addSectionForm.sectionName"
            placeholder="例如：第一节 行车规范"
          ></el-input>
        </el-form-item>
        <el-form-item label="小节详情" prop="sectionExplain">
          <el-input
            type="textarea"
            :autosize="{ minRows: 2, maxRows: 4 }"
            v-model="addSectionForm.sectionExplain"
            placeholder="请输入该小节的详情：例如#道路交通安全法基本原则##了解交通安全法的基本原则和适用范围###基本原则：####依法管理、方便群众的原则####保障道路交通有序、安全、畅通的原则..."
          />
        </el-form-item>
        <el-form-item label="章节ID" prop="chapterId">
          <el-input-number
            disabled
            v-model="addSectionForm.chapterId"
            :min="1"
            label="描述文字"
          ></el-input-number>
        </el-form-item>
        <el-form-item label="教学图片">
          <div>
            <image-upload
              class="section-picture"
              v-model="addSectionForm.picture"
              :limit="1"
              :fileSize="5"
              :fileType="['png', 'jpg', 'jpeg']"
            />
          </div>
        </el-form-item>
        <el-form-item label="教学图片解释">
          <el-input
            v-model="addSectionForm.pictureExplain"
            placeholder="例如：道路交通安全法基本原则图解"
          ></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="sectionDialog = false">取 消</el-button>
        <el-button type="primary" @click="confirmAddSection">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 修改节的弹窗 -->
    <el-dialog
      title="章节的增加"
      :visible.sync="sectionEditDialog"
      width="36%"
      center
    >
      <el-form label-position="top" label-width="80px" :model="sectionEditList">
        <el-form-item label="小节名称">
          <el-input
            v-model="sectionEditList.sectionName"
            placeholder="例如：第三章 驾驶规范"
          />
        </el-form-item>
        <el-form-item label="章节ID">
          <el-input-number
            v-model="sectionEditList.chapterId"
            disabled
            :min="1"
            label="描述文字"
          ></el-input-number>
        </el-form-item>
        <el-form-item label="小节ID">
          <el-input-number
            v-model="sectionEditList.sectionId"
            disabled
            :min="1"
            label="描述文字"
          ></el-input-number>
        </el-form-item>
        <el-form-item label="小节详情">
          <el-input
            type="textarea"
            :autosize="{ minRows: 2, maxRows: 4 }"
            v-model="sectionEditList.sectionExplain"
            placeholder="请输入该小节的详情：例如#道路交通安全法基本原则##了解交通安全法的基本原则和适用范围###基本原则：####依法管理、方便群众的原则####保障道路交通有序、安全、畅通的原则..."
          />
        </el-form-item>
        <el-form-item label="教学图片解释">
          <el-input
            v-model="sectionEditList.pictureExplain"
            placeholder="例如：第三章 驾驶规范"
          />
        </el-form-item>
        <el-form-item label="教学图片">
          <div>
            <image-upload
              class="section-picture"
              v-model="sectionEditList.picture"
              :limit="1"
              :fileSize="5"
              :fileType="['png', 'jpg', 'jpeg']"
            />
          </div>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="sectionEditDialog = false">取 消</el-button>
        <el-button type="primary" @click="sureSectionEdit">确 定</el-button>
      </span>
    </el-dialog>

    <!-- 课程详情弹窗 -->
    <div class="modal-content">
      <el-dialog
        :title="contentDetail"
        :visible.sync="classVisible"
        width="60%"
      >
        <div class="modal-body">
          <!-- 基本信息 -->
          <div class="course-basic-info">
            <div class="info-grid">
              <div class="info-item">
                <span class="info-label">课程名称</span>
                <span class="info-value">{{ classDetailList.courseName }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">课程类型</span>
                <span class="info-value"
                  ><dict-tag
                    :options="dict.type.course_type"
                    :value="classDetailList.type"
                /></span>
              </div>
              <div class="info-item">
                <span class="info-label">总课时</span>
                <span class="info-value"
                  >{{ classDetailList.allHours }}小时</span
                >
              </div>
              <div class="info-item">
                <span class="info-label">报名人数</span>
                <span class="info-value">{{
                  classDetailList.personCount
                }}</span>
              </div>
            </div>
          </div>
          <!-- 课程分类 -->
          <div class="course-tabs">
            <div class="tabs-container">
              <!-- 循环 -->
              <div
                class="chapter-container"
                v-for="(chapter, index) in classDetailList.chapterDtlVos"
                :key="'chapter' + index"
              >
                <div class="chapter-item">
                  <span>{{ chapter.chapterName }}</span>
                </div>
                <div class="sections-container">
                  <!-- 小节循环 -->
                  <div
                    :class="[
                      'section-item',
                      { active: currentId === section.sectionId },
                    ]"
                    v-for="(section, index) in chapter.drivingSectionDtlVos"
                    :key="'section' + index"
                    @click="handleSection(section)"
                  >
                    {{ section.sectionName }}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- 课程内容 -->
          <course-dialog :section="sectionDetailContent"></course-dialog>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import HeaderView from "@/components/mycomponents/HeaderView.vue";
import {
  courseProgress,
  courseTheory,
  courseHondsOn,
  courseEnded,
  viewClass,
  classDetail,
  classAdd,
  chapterAdd,
  sectionAdd,
  courseDelete,
  chapterDelete,
  sectionDelete,
  chapterEdit,
  sectionEdit,
} from "@/utils/project/class.js";
import ImageUpload from "@/components/ImageUpload";
import CourseDialog from "../../../components/mycomponents/CourseDialog.vue";
export default {
  dicts: ["course_status", "course_type"],
  data() {
    return {
      // 理论课程
      theory: 0,
      // 实操课程
      practical: 0,
      // 进行中
      perform: 0,
      // 已结束
      ended: 0,
      // 列表的分页器
      total: null,
      pageList: {
        pageNum: 1,
        pageSize: 10,
      },
      // 表格内容
      classContentList: [],
      // 表头
      contentDetail: "",
      // 课程详情内容
      classDetailList: {},
      // 课程详情的小节内容
      classDetailSection: [],
      // 增加的弹窗开关
      classAddDialog: false,
      // 增加弹窗的内容
      addDialogList: {
        courseName: "",
        type: "",
        allHours: "",
      },
      // 用户自行搜索的内容
      userSearchContent: {
        courseName: "",
        allHours: "",
        status: "",
        type: "",
      },
      searchKey: 0,
      dialogTpye: "",
      //新章节的开关
      chatperSectionDialog: false,
      // 课程详情弹窗的开关
      classVisible: false,
      // 小节修改的弹窗开关
      sectionEditDialog: false,
      // 小节修改的内容
      sectionEditList: {
        chapterId: null,
        picture: "",
        pictureExplain: "",
        sectionExplain: "",
        sectionId: null,
        sectionName: "",
      },
      // 用新增
      courseId: null,
      //用编辑
      courseIdEdit: null,
      // 增加小节的弹窗开关
      sectionDialog: false,
      // 增加小节的弹窗内容
      addSectionForm: {
        chapterId: null,
        picture: "",
        pictureExplain: "",
        sectionExplain: "",
        sectionName: "",
      },
      // 小节的详细解释内容
      sectionDetailContent: {},
      // 小节的点击样式
      currentId: 1,
      // 编辑的弹窗开关
      editDialog: false,
    };
  },
  created() {
    // 分页查询
    this.getList();
    courseProgress()
      .then((res) => (this.perform = res.data))
      .catch((err) => console.error("进行中课程加载失败", err));

    courseEnded()
      .then((res) => (this.ended = res.data))
      .catch((err) => console.error("已结束课程加载失败", err));

    courseTheory()
      .then((res) => (this.theory = res.data))
      .catch((err) => console.error("理论课程加载失败", err));

    courseHondsOn() // ⚠️ 再次提醒：确认这个函数名是否拼写正确！
      .then((res) => (this.practical = res.data))
      .catch((err) => console.error("实操课程加载失败", err));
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
    // 查询
    getList() {
      viewClass(this.pageList).then((res) => {
        const { rows, total } = res;
        this.total = total;
        this.classContentList = rows;
      });
    },
    // 查询课程详情
    checkDetail(row) {
      this.classVisible = true;
      this.contentDetail = row.courseName + " - " + "详情";
      const id = row.courseId;
      this.checkCourseDetail(id);
    },
    // 查询课程详情
    checkCourseDetail(id) {
      classDetail(id).then((res) => {
        let { data } = res;
        this.classDetailList = data;
        this.selectFirstSection(data);
      });
    },
    // 初值
    selectFirstSection(courseData) {
      // 遍历所有章节，找到第一个有小节的章节，并取其第一个小节
      // 语法for..of..
      for (const chapter of courseData.chapterDtlVos || []) {
        const firstSection = chapter.drivingSectionDtlVos?.[0];
        if (firstSection) {
          this.handleSection(firstSection);
          return;
        }
      }
      // 如果没有小节，清空内容
      this.sectionDetailContent = {};
      this.currentId = null;
    },
    // 新增章节
    addChapterSection(row) {
      this.chatperSectionDialog = true;
      this.courseId = row.courseId;
      // 查询课程详情
      this.checkCourseDetail(this.courseId);
    },
    // 小节的点击事件
    handleSection(section) {
      this.currentId = section.sectionId;
      this.sectionDetailContent = JSON.parse(
        JSON.stringify({
          picture: section.picture,
          sectionExplain: section.sectionExplain || "",
          pictureExplain: section.pictureExplain,
          sectionName: section.sectionName,
        })
      );
    },
    // 用户自行搜索
    search() {
      const params = {
        ...this.pageList,
        ...this.userSearchContent,
      };
      viewClass(params).then((res) => {
        const { rows, total } = res;
        this.total = total;
        this.classContentList = rows;
      });
    },
    // 重置
    reset() {
      this.userSearchContent = {
        courseName: "",
        status: "",
        type: "",
      };
      this.searchKey++;
      this.getList();
    },
    // 增加课程
    add() {
      this.classAddDialog = true;
      this.userSearchContent = {
        courseName: "",
        allHours: "",
        status: "",
        type: "",
      };
    },
    // 增加章节
    addChapter() {
      this.$prompt("请输入新的章节名称", "修改章节", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        inputValue: "",
        inputValidator: (value) => {
          if (!value || value === "") {
            return "章节名称不能为空";
          }
          return true;
        },
      })
        .then(({ value }) => {
          const data = {
            courseId: this.courseId,
            chapterName: value,
          };
          chapterAdd(data).then((res) => {
            this.getList();
            this.checkCourseDetail(this.courseId);
            this.$message.success("新增成功");
          });
        })
        .catch(() => {
          this.$message.info("已取消修改");
        });
    },
    // 增加小节
    addSection(chapter) {
      this.sectionDialog = true;
      this.addSectionForm = {
        chapterId: chapter.chapterId,
        picture: "",
        pictureExplain: "",
        sectionExplain: "",
        sectionName: "",
      };
    },
    // 新增小节的确定
    confirmAddSection() {
      sectionAdd(this.addSectionForm).then((res) => {
        this.sectionDialog = false;
        this.checkCourseDetail(this.courseId);
        this.$message.success("新增成功");
      });
    },
    // 课程新增
    confirmAdd() {
      const data = this.addDialogList;
      classAdd(data).then((res) => {
        this.$message.success("课程新增成功");
        this.classAddDialog = false;
        this.getList();
      });
    },
    // 删除课程
    remove(course) {
      this.$confirm("确定要删除这个课程吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          const id = course.courseId;
          courseDelete(id)
            .then((res) => {
              this.$message.success("操作成功");
              this.getList();
            })
            .catch((err) => {});
        })
        .catch(() => {
          this.$message.info("已取消删除");
        });
    },
    // 编辑
    edit(item) {
      this.editDialog = true;
      this.courseIdEdit = item.courseId;
      this.checkCourseDetail(this.courseIdEdit);
    },
    // 删除章节
    removeChapter(chapter) {
      this.$confirm("确定要删除这个章节吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          chapterDelete(chapter.chapterId).then((res) => {
            this.$message.success("删除成功");
            this.getList();
            this.checkCourseDetail(this.courseIdEdit);
          });
        })
        .catch(() => {
          this.$message.info("已取消删除");
        });
    },
    // 修改章节
    editChapter(chapter) {
      this.$prompt("请输入新的章节名称", "修改章节", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        inputValue: chapter.title,
        inputValidator: (value) => {
          if (!value) {
            return "章节名称不能为空";
          }
          return true;
        },
      })
        .then(({ value }) => {
          const data = {
            chapterId: chapter.chapterId,
            courseId: this.courseIdEdit,
            chapterName: value,
          };
          chapterEdit(data)
            .then((res) => {
              this.checkCourseDetail(this.courseIdEdit);
              this.getList();
              this.$message.success("修改成功");
            })
            .catch((err) => {
              this.$message.warning("修改失败");
            });
        })
        .catch(() => {
          this.$message.info("已取消修改");
        });
    },
    // 删除小节
    removeSection(section) {
      this.$confirm("确定删除这一小节吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          sectionDelete(section.sectionId).then(() => {
            this.$message.success("删除成功");
            this.getList();
            this.checkCourseDetail(this.courseIdEdit);
          });
        })
        .catch(() => {
          this.$message.info("已取消删除");
        });
    },
    // 修改小节
    editSection(section) {
      this.sectionEditDialog = true;
      this.sectionEditList = section;
    },
    // 确定修改
    sureSectionEdit() {
      sectionEdit(this.sectionEditList).then((res) => {
        this.$message.success("删除成功");
        this.getList();
        this.checkCourseDetail(this.courseIdEdit);
      });
    },
  },
  components: { HeaderView, CourseDialog, ImageUpload },
  computed: {
    icon1() {
      return (type) => {
        if (type == "1") return "🚗";
        if (type == "0") return "📚";
        return "";
      };
    },
    icon2() {
      return (type) => {
        if (type == "1") return "🚗";
        if (type == "0") return "📖";
        return "";
      };
    },
  },
};
</script>

<style lang="scss">
@import "@/assets/css/pulic.scss";
@import "@/assets/css/class.scss";
</style>
