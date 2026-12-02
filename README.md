# 驾校学员预约管理系统

面向驾校的学员预约与教务管理系统，分为学员端和管理端，覆盖报名建档、教练排班、练车预约、缴费账单、教学进度与评价的完整业务链。

> 团队协作项目，本人负责后端核心模块：预约排班、财务账单、教学管理与权限体系。

## 技术栈

| 层 | 技术 |
| --- | --- |
| 后端 | Java 17、Spring Boot 2.7、MyBatis、Druid、Redis、JWT、MySQL |
| 管理端 | Vue 2、Element UI、Vuex、Vue Router |
| 学员端 | Vue 2、Element UI |
| 其他 | 邮件验证码登录、支付回调、Excel 导入导出 |

## 目录结构

```
.
├── backend/                 # Spring Boot 后端
│   ├── ruoyi-admin/         # 启动模块与配置
│   ├── ruoyi-common/        # 公共工具
│   ├── ruoyi-framework/     # 安全、拦截器、数据权限
│   ├── ruoyi-system/        # 系统管理
│   ├── ruoyi-driving/       # ★ 驾校业务模块
│   ├── ruoyi-quartz/        # 定时任务
│   ├── ruoyi-generator/     # 代码生成
│   └── sql/                 # 数据库脚本
├── frontend-admin/          # 管理端（Vue 2）
└── frontend-user/           # 学员端（Vue 2）
```

## 主要功能

- 基础数据：学员、教练、车辆、车型、课程、场地、标签
- 预约排班：教练时间段排班，学员按时段预约 / 取消，冲突与名额校验
- 财务：缴费项目、账单记录、支付回调、财务报表
- 教学：科目、章节、学习资料、课程记录、学员评分
- 系统：角色菜单权限、邮箱验证码登录、操作日志

## 快速开始

后端：

```bash
cd backend
mvn -DskipTests clean package
java -jar ruoyi-admin/target/ruoyi-admin.jar --server.port=8080
```

前端：

```bash
cd frontend-admin && npm install && npm run dev
cd frontend-user   && npm install && npm run serve
```

数据库脚本位于 `backend/sql`，导入后即可使用。

## 环境变量

见 `.env.example`：

| 变量 | 说明 |
| --- | --- |
| `MYSQL_HOST` / `MYSQL_PASSWORD` | 数据库地址与密码 |
| `JWT_SECRET` | 令牌签名密钥 |
| `DRUID_PASSWORD` | Druid 监控台登录密码 |
| `MAIL_PASSWORD` | 邮箱验证码发送授权码 |
| `DASHSCOPE_API_KEY` | AI 预约高峰预测所用的模型 Key |
