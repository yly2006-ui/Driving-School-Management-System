<template>
  <div class="course-content">
    <div class="content-container">
      <div class="content-item">
        <div class="content-header">
          <!-- 动态渲染提取的标题 -->
          <div class="content-title">{{ displayTitle }}</div>
          <div class="content-subtitle">{{ displaySubtitle }}</div>
        </div>
        <div class="content-body">
          <!-- 左侧：只渲染 h3 和 p，不渲染 h1/h2 -->
          <div class="content-text" v-if="section.sectionExplain">
            <div v-if="filteredContent.length > 0">
              <div v-for="(item, index) in filteredContent" :key="index">
                <h3 v-if="item.type === 'h3'" class="content-h3">
                  {{ item.text }}
                </h3>
                <p v-else-if="item.type === 'p'" class="content-p">
                  {{ item.text }}
                </p>
              </div>
            </div>
          </div>
          <div v-else>
            <p>暂无教学说明</p>
          </div>
          <!-- 右侧 -->
          <div class="content-media">
            <div class="media-placeholder">
              <img
                v-if="section && section.picture"
                :src="baseUrl + section.picture"
                alt=""
              />
              <div v-else>
                <i>📷</i>
                <div>教学图片</div>
              </div>
            </div>
            <div class="media-caption">{{ section.pictureExplain || "" }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      baseUrl: process.env.VUE_APP_BASE_API,
    };
  },
  props: {
    section: {
      type: Object,
      default: () => ({}),
    },
  },
  computed: {
    parsedContent() {
      const text = this.section.sectionExplain || "";
      const regex = /([#]{1,4})([^#\n\r]+)/g;
      const blocks = [];
      let match;
      while ((match = regex.exec(text)) !== null) {
        const hashes = match[1];
        const content = match[2].trim();
        if (!content) continue;

        if (hashes === "#") {
          blocks.push({ type: "h1", text: content });
        } else if (hashes === "##") {
          blocks.push({ type: "h2", text: content });
        } else if (hashes === "###") {
          blocks.push({ type: "h3", text: content });
        } else if (hashes === "####") {
          blocks.push({ type: "p", text: content });
        }
      }

      return blocks;
    },

    // 提取 h1 作为标题
    displayTitle() {
      const h1 = this.parsedContent.find((item) => item.type === "h1");
      return h1?.text || "";
    },

    // 提取 h2 作为副标题
    displaySubtitle() {
      const h2 = this.parsedContent.find((item) => item.type === "h2");
      return h2?.text || "";
    },

    // 过滤掉 h1 和 h2，只保留 h3 和 p 用于内容区域渲染
    filteredContent() {
      return this.parsedContent.filter(
        (item) => item.type !== "h1" && item.type !== "h2"
      );
    },
  },
};
</script>

<style lang="scss">
.course-content {
  min-height: 400px;

  .content-container {
    background: #fff;
    border-radius: 12px;
    padding: 25px;
    border: 1px solid #e9ecef;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

    .content-item {
      animation: fadeIn 0.5s ease-in-out;
    }

    .content-header {
      margin-bottom: 25px;
      text-align: center;
    }

    .content-title {
      font-size: 1.4rem;
      font-weight: 600;
      color: #333;
      margin-bottom: 10px;
    }

    .content-subtitle {
      color: #6c757d;
      font-size: 1rem;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    .content-body {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
      align-items: start;

      .content-text {
        line-height: 1.8;
        color: #495057;

        .content-h3 {
          color: #333;
          margin-bottom: 15px;
          font-size: 1.1rem;
          font-weight: 600;
        }

        .content-p {
          margin-bottom: 12px;
        }

        ul {
          padding-left: 20px;
          margin-bottom: 20px;

          li {
            margin-bottom: 8px;
          }
        }
      }

      .content-media {
        text-align: center;

        .media-placeholder {
          width: 100%;
          height: 250px;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          border: 2px dashed #dee2e6;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: #6c757d;
          font-size: 1rem;
          margin-bottom: 15px;
          overflow: hidden;

          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 12px;
          }

          i {
            font-size: 3rem;
            margin-bottom: 10px;
            opacity: 0.5;
          }
        }

        .media-caption {
          font-size: 0.9rem;
          color: #6c757d;
          font-style: italic;
        }
      }
    }
  }
}
</style>
