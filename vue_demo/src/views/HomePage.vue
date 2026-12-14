<template>
  <div class="home-page">
    <transition name="page-fade">
      <div v-if="isLoading" class="page-loader">
        <div class="loader-box">
          <i class="el-icon-loading"></i>
          <span>页面加载中...</span>
        </div>
      </div>
    </transition>

    <SiteHeader :ready="!isLoading" />

    <section class="hero-banner">
      <el-carousel
        height="600px"
        :interval="5000"
        arrow="hover"
        indicator-position="outside"
      >
        <el-carousel-item
          v-for="banner in banners"
          :key="banner.id"
        >
          <div class="hero-slide" :class="banner.type">
            <img :src="banner.image" :alt="banner.title" class="hero-image" />
            <div class="hero-mask"></div>
            <div
              class="hero-copy"
              :class="{
                'animate__animated animate__fadeInUp animate__slow': !isLoading
              }"
            >
              <span class="hero-tag">{{ banner.tag }}</span>
              <h1>{{ banner.title }}</h1>
              <p>{{ banner.desc }}</p>
              <div class="hero-actions">
                <el-button type="primary" round>立即了解</el-button>
                <el-button round>报考咨询</el-button>
              </div>
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </section>

    <section
      class="section major-section"
      data-animate="animate__fadeInUp"
    >
      <div class="major-grid">
        <article class="major-card intro-card">
          <div class="card-title">
            <span></span>专业介绍
          </div>
          <p class="intro-text">
            计算机科学与技术专业面向数字经济与人工智能产业发展，培养掌握程序设计、数据结构、操作系统、计算机网络、软件工程、数据库系统等核心知识的高级应用型人才。
          </p>
          <p class="intro-text">
            专业注重工程实践与创新能力培养，建有软件开发、网络安全、大数据分析与人工智能实训中心。
          </p>
          <div class="more-link">了解更多 ></div>
        </article>

        <article class="major-card news-carousel-card">
          <div class="card-title">
            <span></span>专业新闻
          </div>
          <el-carousel
            height="240px"
            indicator-position="outside"
            arrow="hover"
            :interval="4200"
          >
            <el-carousel-item
              v-for="item in majorNews"
              :key="item.id"
            >
              <img :src="item.image" :alt="item.title" class="news-slide-image" />
              <div class="carousel-caption">{{ item.title }}</div>
            </el-carousel-item>
          </el-carousel>
        </article>

        <article class="major-card industry-card">
          <div class="card-title">
            <span></span>业内新闻
          </div>
          <div class="industry-list">
            <div
              v-for="item in industryNews"
              :key="item.id"
              class="industry-item"
            >
              <span class="industry-title" :title="item.title">
                {{ truncateTitle(item.title) }}
              </span>
              <span class="industry-time">{{ item.time }}</span>
            </div>
          </div>
          <div class="more-link">更多新闻 ></div>
        </article>
      </div>
    </section>

    <section
      class="ad-banner"
      data-animate="animate__fadeInLeft"
    >
      <div class="ad-inner">
        <span class="ad-text">欢迎报考计算机专业，共建智慧未来</span>
        <el-button type="text" class="ad-link">查看详情 ></el-button>
      </div>
    </section>

    <section
      class="section gallery-section"
      data-animate="animate__fadeInUp"
    >
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Campus</span>
          <h2>校园风景</h2>
        </div>
        <div class="gallery-grid">
          <div
            v-for="(item, index) in campusScenes"
            :key="item.id"
            class="gallery-card"
            data-animate="animate__zoomIn"
            :data-delay="index * 90"
          >
            <img :src="item.image" :alt="item.title" class="scene-image" />
            <div class="scene-title">{{ item.title }}</div>
            <div class="scene-desc">{{ item.desc }}</div>
          </div>
        </div>
      </div>
    </section>

    <section
      class="section teacher-section"
      data-animate="animate__fadeInUp"
    >
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Teachers</span>
          <h2>教师团队</h2>
        </div>
        <div class="teacher-grid">
          <div
            v-for="(item, index) in teachers"
            :key="item.id"
            class="teacher-card"
            data-animate="animate__fadeInUp"
            :data-delay="index * 90"
          >
            <img :src="item.image" :alt="item.name" class="teacher-photo" />
            <h3>{{ item.name }}</h3>
            <div class="teacher-title">{{ item.title }}</div>
            <p class="teacher-bio">{{ item.bio }}</p>
          </div>
        </div>
      </div>
    </section>

    <section
      class="section news-section"
      data-animate="animate__fadeInUp"
    >
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">News</span>
          <h2>新闻专区</h2>
        </div>

        <el-tabs v-model="activeNewsTab" class="news-tabs">
          <el-tab-pane
            v-for="tab in newsTabs"
            :key="tab.name"
            :label="tab.label"
            :name="tab.name"
          >
            <div class="news-content">
              <div class="news-image">
                <img :src="tab.image" :alt="tab.label" class="news-tab-image" />
              </div>
              <div class="news-list">
                <div
                  v-for="item in tab.list"
                  :key="item.id"
                  class="news-item"
                >
                  <h4 class="news-title" :title="item.title">
                    {{ truncateTitle(item.title) }}
                  </h4>
                  <div class="news-meta">{{ item.time }} / {{ item.author }}</div>
                  <p class="news-summary">{{ item.summary }}</p>
                </div>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </section>

    <section
      class="section topic-section"
      data-animate="animate__fadeInUp"
    >
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Topics</span>
          <h2>专题栏目</h2>
        </div>
        <div class="topic-grid">
          <div
            v-for="(topic, index) in topics"
            :key="topic.id"
            class="topic-card"
            data-animate="animate__zoomIn"
            :data-delay="index * 90"
          >
            <el-carousel
              height="100px"
              :interval="2600"
              arrow="never"
              indicator-position="none"
            >
              <el-carousel-item
                v-for="slide in topic.slides"
                :key="slide.id"
              >
                <div class="topic-slide">
                  <img :src="slide.image" :alt="slide.title" class="topic-image" />
                  <span class="topic-caption">{{ slide.title }}</span>
                </div>
              </el-carousel-item>
            </el-carousel>
          </div>
        </div>
      </div>
    </section>

    <SiteFooter />
  </div>
</template>

<script>
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'

export default {
  name: 'HomePage',
  components: {
    SiteHeader,
    SiteFooter
  },
  data() {
    return {
      isLoading: true,
      activeNewsTab: 'news1',
      observer: null,
      banners: [
        {
          id: 1,
          type: 'slide-one',
          image: require('@/assets/images/hero-campus.png'),
          tag: 'Welcome',
          title: '智慧校园 走向未来',
          desc: '计算机专业欢迎你，在算法与工程实践中探索无限可能。'
        },
        {
          id: 2,
          type: 'slide-two',
          image: require('@/assets/images/campus-library.png'),
          tag: 'Innovation',
          title: '务实创新 笃行致远',
          desc: '培养具有工程能力与创新能力的高素质计算机人才。'
        },
        {
          id: 3,
          type: 'slide-three',
          image: require('@/assets/images/campus-lab.png'),
          tag: 'Code Future',
          title: '代码连接世界',
          desc: '深耕人工智能、大数据与网络安全，构建数字未来。'
        }
      ],
      majorNews: [
        {
          id: 1,
          title: '人工智能专业建设研讨会举行',
          image: require('@/assets/images/news-seminar.png')
        },
        {
          id: 2,
          title: '软件工程专业开展项目式教学',
          image: require('@/assets/images/news-competition.png')
        },
        {
          id: 3,
          title: '网络安全实训平台投入使用',
          image: require('@/assets/images/news-security.png')
        }
      ],
      industryNews: [
        { id: 1, title: '新一代人工智能发展趋势发布', time: '2026-11-18' },
        { id: 2, title: '网络安全人才需求持续增长', time: '2026-11-16' },
        { id: 3, title: '国产操作系统生态加速建设', time: '2026-11-12' },
        { id: 4, title: '云计算与边缘计算融合发展', time: '2026-11-08' },
        { id: 5, title: '大模型技术推动行业智能化升级', time: '2026-11-04' }
      ],
      campusScenes: [
        {
          id: 1,
          title: '图书馆',
          desc: '安静开放的学习空间',
          image: require('@/assets/images/campus-library.png')
        },
        {
          id: 2,
          title: '教学楼',
          desc: '智能化多媒体教学环境',
          image: require('@/assets/images/campus-teaching.png')
        },
        {
          id: 3,
          title: '实验中心',
          desc: '专业实践教学基地',
          image: require('@/assets/images/campus-lab.png')
        },
        {
          id: 4,
          title: '运动场',
          desc: '活力校园与课外活动',
          image: require('@/assets/images/campus-sports.png')
        }
      ],
      teachers: [
        {
          id: 1,
          name: '张明远',
          title: '教授 / 博导',
          bio: '长期从事人工智能与机器学习研究，主持多项科研项目。',
          image: require('@/assets/images/teacher-1.png')
        },
        {
          id: 2,
          name: '李思涵',
          title: '副教授',
          bio: '主要研究软件工程与微服务架构，具有丰富项目实践经验。',
          image: require('@/assets/images/teacher-2.png')
        },
        {
          id: 3,
          name: '陈嘉禾',
          title: '副教授',
          bio: '专注于网络安全、密码学与信息系统安全方向研究。',
          image: require('@/assets/images/teacher-3.png')
        },
        {
          id: 4,
          name: '王若溪',
          title: '讲师',
          bio: '主讲数据结构、数据库系统，曾指导学生获多项竞赛奖项。',
          image: require('@/assets/images/teacher-4.png')
        }
      ],
      newsTabs: [
        {
          label: '新闻专区1',
          name: 'news1',
          image: require('@/assets/images/news-seminar.png'),
          list: [
            {
              id: 1,
              title: '计算机学院召开人工智能专业建设研讨会',
              time: '2026-11-18',
              author: '学院办公室',
              summary: '会议围绕人才培养方案、课程体系和产学研合作展开讨论。'
            },
            {
              id: 2,
              title: '我校学生在全国程序设计竞赛中获奖',
              time: '2026-11-15',
              author: '学生工作处',
              summary: '参赛队伍经过激烈角逐，最终获得省级一等奖。'
            },
            {
              id: 3,
              title: '网络空间安全实训基地完成升级',
              time: '2026-11-10',
              author: '实验中心',
              summary: '新平台支持攻防演练、漏洞复现与安全运维教学。'
            },
            {
              id: 4,
              title: '校企合作单位来校开展专场招聘',
              time: '2026-11-06',
              author: '就业指导中心',
              summary: '多家企业提供软件开发、测试与运维岗位。'
            }
          ]
        },
        {
          label: '新闻专区2',
          name: 'news2',
          image: require('@/assets/images/news-competition.png'),
          list: [
            {
              id: 1,
              title: '大数据实验平台开展第二课堂活动',
              time: '2026-11-17',
              author: '数据科学系',
              summary: '学生围绕数据治理与可视化项目完成阶段性展示。'
            },
            {
              id: 2,
              title: '软件工程课程组推进项目式教学',
              time: '2026-11-13',
              author: '软件工程系',
              summary: '课程引入企业真实需求，强化工程实践能力。'
            },
            {
              id: 3,
              title: '计算机网络创新实验班完成选拔',
              time: '2026-11-09',
              author: '教务办公室',
              summary: '新实验班将开展网络攻防与运维自动化训练。'
            },
            {
              id: 4,
              title: '学生科技作品展吸引多家企业参观',
              time: '2026-11-05',
              author: '团委',
              summary: '作品展集中呈现智能应用与系统开发成果。'
            }
          ]
        },
        {
          label: '新闻专区3',
          name: 'news3a',
          image: require('@/assets/images/news-security.png'),
          list: [
            {
              id: 1,
              title: '人工智能实验室举办学术沙龙',
              time: '2026-11-16',
              author: '人工智能实验室',
              summary: '师生围绕大模型应用与算法优化进行交流。'
            },
            {
              id: 2,
              title: '数据库系统课程开展企业讲座',
              time: '2026-11-12',
              author: '课程组',
              summary: '企业工程师分享高并发场景下的数据库优化经验。'
            },
            {
              id: 3,
              title: '移动应用开发项目启动会举行',
              time: '2026-11-08',
              author: '软件工程系',
              summary: '项目组将围绕校园服务场景完成应用开发。'
            },
            {
              id: 4,
              title: '信息安全竞赛校内选拔赛落幕',
              time: '2026-11-03',
              author: '竞赛指导组',
              summary: '多支队伍进入下一阶段集训与实战演练。'
            }
          ]
        },
        {
          label: '新闻专区3',
          name: 'news3b',
          image: require('@/assets/images/news-career.png'),
          list: [
            {
              id: 1,
              title: '就业指导中心开展模拟面试活动',
              time: '2026-11-17',
              author: '就业指导中心',
              summary: '活动覆盖简历优化、技术面与综合素质面。'
            },
            {
              id: 2,
              title: '校企合作实习基地迎来新一批学生',
              time: '2026-11-14',
              author: '实训中心',
              summary: '学生将进入企业项目组参与开发与测试。'
            },
            {
              id: 3,
              title: '职业规划讲座聚焦行业发展趋势',
              time: '2026-11-11',
              author: '校友会',
              summary: '校友分享人工智能、云计算与安全方向职业路径。'
            },
            {
              id: 4,
              title: '创新创业项目申报正式启动',
              time: '2026-11-07',
              author: '创新创业学院',
              summary: '重点支持智能化应用与校园数字化服务方向。'
            }
          ]
        }
      ],
      topics: [
        {
          id: 1,
          slides: [
            { id: 1, title: '焦点项目', image: require('@/assets/images/topic-exhibition.png') },
            { id: 2, title: '一流课程建设', image: require('@/assets/images/campus-lab.png') },
            { id: 3, title: '学科竞赛成果', image: require('@/assets/images/news-competition.png') }
          ]
        },
        {
          id: 2,
          slides: [
            { id: 1, title: '学术前沿', image: require('@/assets/images/topic-lecture.png') },
            { id: 2, title: '人工智能讲座', image: require('@/assets/images/news-seminar.png') },
            { id: 3, title: '软件工程研讨', image: require('@/assets/images/campus-lab.png') }
          ]
        },
        {
          id: 3,
          slides: [
            { id: 1, title: '学生风采', image: require('@/assets/images/news-career.png') },
            { id: 2, title: '科技作品展', image: require('@/assets/images/topic-exhibition.png') },
            { id: 3, title: '志愿服务活动', image: require('@/assets/images/topic-volunteer.png') }
          ]
        },
        {
          id: 4,
          slides: [
            { id: 1, title: '就业服务', image: require('@/assets/images/office-service.png') },
            { id: 2, title: '企业宣讲会', image: require('@/assets/images/news-career.png') },
            { id: 3, title: '职业规划讲座', image: require('@/assets/images/topic-alumni.png') }
          ]
        }
      ]
    }
  },
  mounted() {
    setTimeout(() => {
      this.isLoading = false
      this.$nextTick(() => {
        this.setupAnimations()
      })
    }, 900)
  },
  beforeDestroy() {
    if (this.observer) {
      this.observer.disconnect()
      this.observer = null
    }
  },
  methods: {
    truncateTitle(text) {
      return text.length > 10 ? `${text.slice(0, 10)}...` : text
    },
    setupAnimations() {
      const nodes = this.$el.querySelectorAll('[data-animate]')

      if (!('IntersectionObserver' in window)) {
        nodes.forEach(node => {
          node.classList.add('animate__animated', node.dataset.animate)
        })
        return
      }

      this.observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          const node = entry.target
          const animation = node.dataset.animate || 'animate__fadeInUp'
          const delay = Number(node.dataset.delay || 0)

          setTimeout(() => {
            node.classList.add('animate__animated', animation)
            node.style.animationDelay = `${delay}ms`
          }, delay)

          observer.unobserve(node)
        })
      }, {
        threshold: .15,
        rootMargin: '0px 0px -8% 0px'
      })

      nodes.forEach(node => this.observer.observe(node))
    }
  }
}
</script>

<style scoped>
.page-loader {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #082f49 0%, #0e6ba8 55%, #00a6fb 100%);
}

.loader-box {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #ffffff;
  font-size: 18px;
  padding: 18px 30px;
  border-radius: 10px;
  background: rgba(255, 255, 255, .12);
  box-shadow: 0 12px 36px rgba(0, 0, 0, .22);
}

.loader-box i {
  font-size: 26px;
}

.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity .4s ease, transform .4s ease;
}

.page-fade-enter,
.page-fade-leave-to {
  opacity: 0;
  transform: scale(1.04);
}

.section {
  padding: 60px 0;
}

.container {
  width: 80%;
  max-width: 1200px;
  margin: 0 auto;
}

.section-head {
  margin-bottom: 32px;
}

.eyebrow {
  display: inline-block;
  color: #00a6fb;
  font-size: 14px;
  letter-spacing: 3px;
  text-transform: uppercase;
}

.section-head h2 {
  margin: 8px 0 0;
  color: #082f49;
  font-size: 28px;
}

.hero-banner {
  position: relative;
}

.hero-slide {
  position: relative;
  width: 100%;
  height: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.hero-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.slide-one {
  background: linear-gradient(135deg, #082f49 0%, #0e6ba8 55%, #00a6fb 100%);
}

.slide-two {
  background: linear-gradient(135deg, #0b3d5c 0%, #1273b5 50%, #2e9bd5 100%);
}

.slide-three {
  background: linear-gradient(135deg, #001d33 0%, #084b73 50%, #00a6fb 100%);
}

.hero-mask {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 18% 30%, rgba(0, 166, 251, .22) 0, transparent 34%),
    radial-gradient(circle at 82% 70%, rgba(255, 255, 255, .12) 0, transparent 30%),
    linear-gradient(to right, rgba(8, 47, 73, .78), rgba(8, 47, 73, .25));
}

.hero-copy {
  position: relative;
  width: 80%;
  max-width: 1200px;
  color: #ffffff;
}

.hero-tag {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 20px;
  background: rgba(0, 166, 251, .22);
  border: 1px solid rgba(0, 166, 251, .5);
  font-size: 13px;
  letter-spacing: 2px;
}

.hero-copy h1 {
  margin: 18px 0 12px;
  font-size: 56px;
  line-height: 1.2;
}

.hero-copy p {
  max-width: 640px;
  margin: 0 0 28px;
  font-size: 18px;
  line-height: 1.7;
  opacity: .9;
}

.hero-actions :deep(.el-button--primary) {
  background-color: #00a6fb;
  border-color: #00a6fb;
}

.major-section {
  height: 400px;
  padding: 40px 0;
  background: #ffffff;
}

.major-grid {
  width: 80%;
  max-width: 1200px;
  height: 100%;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 3fr 4fr 3fr;
  gap: 20px;
}

.major-card {
  height: 100%;
  padding: 22px;
  overflow: hidden;
  background: #ffffff;
  border: 1px solid #d8e6f0;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(8, 47, 73, .12);
}

.card-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
  color: #082f49;
  font-size: 20px;
  font-weight: 600;
}

.card-title span {
  width: 4px;
  height: 18px;
  background: #00a6fb;
  border-radius: 4px;
}

.intro-text {
  margin: 0 0 12px;
  font-size: 14px;
  line-height: 20px;
  color: #1f2937;
  text-align: justify;
}

.more-link {
  margin-top: 12px;
  color: #0e6ba8;
  font-size: 13px;
  cursor: pointer;
}

.more-link:hover {
  color: #00a6fb;
}

.news-slide-image {
  display: block;
  width: 100%;
  height: 190px;
  object-fit: cover;
}

.news-tab-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.carousel-caption {
  height: 50px;
  line-height: 50px;
  padding: 0 16px;
  color: #ffffff;
  background: rgba(8, 47, 73, .78);
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.industry-list {
  height: 220px;
  overflow-y: auto;
}

.industry-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px dashed #d8e6f0;
}

.industry-title {
  display: block;
  max-width: 10em;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: #1f2937;
  font-size: 14px;
}

.industry-title:hover {
  color: #00a6fb;
}

.industry-time {
  color: #64748b;
  font-size: 12px;
  white-space: nowrap;
}

.ad-banner {
  width: 100%;
  height: 50px;
  background-color: #0e6ba8;
}

.ad-inner {
  width: 80%;
  max-width: 1200px;
  height: 50px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #ffffff;
}

.ad-link {
  color: #ffffff;
}

.gallery-grid,
.teacher-grid,
.topic-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.gallery-card,
.teacher-card,
.topic-card {
  background: #ffffff;
  border: 1px solid #d8e6f0;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(8, 47, 73, .12);
  text-align: center;
  overflow: hidden;
  transition: transform .3s ease, box-shadow .3s ease;
}

.gallery-card:hover,
.teacher-card:hover {
  transform: translateY(-8px) scale(1.03);
  box-shadow: 0 16px 36px rgba(8, 47, 73, .24);
}

.scene-image {
  display: block;
  width: 100%;
  height: 180px;
  object-fit: cover;
}

.scene-one {
  background: linear-gradient(135deg, #2e9bd5, #082f49);
}

.scene-two {
  background: linear-gradient(135deg, #0e6ba8, #00a6fb);
}

.scene-three {
  background: linear-gradient(135deg, #084b73, #2e9bd5);
}

.scene-four {
  background: linear-gradient(135deg, #1273b5, #001d33);
}

.scene-title {
  padding: 14px 0 4px;
  font-size: 17px;
  font-weight: 600;
  color: #082f49;
}

.scene-desc {
  padding: 0 16px 18px;
  color: #64748b;
  font-size: 13px;
}

.teacher-card {
  padding: 26px 18px;
}

.teacher-photo {
  display: block;
  width: 120px;
  height: 120px;
  margin: 0 auto 16px;
  border-radius: 50%;
  border: 4px solid #e8f3fa;
  object-fit: cover;
  box-shadow: 0 6px 18px rgba(8, 47, 73, .18);
}

.teacher-one {
  background: linear-gradient(135deg, #0e6ba8, #00a6fb);
}

.teacher-two {
  background: linear-gradient(135deg, #082f49, #2e9bd5);
}

.teacher-three {
  background: linear-gradient(135deg, #1273b5, #0e6ba8);
}

.teacher-four {
  background: linear-gradient(135deg, #2e9bd5, #082f49);
}

.teacher-card h3 {
  margin: 0;
  color: #082f49;
  font-size: 20px;
}

.teacher-title {
  margin-top: 6px;
  color: #00a6fb;
  font-size: 13px;
}

.teacher-bio {
  margin: 14px 0 0;
  color: #64748b;
  font-size: 13px;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.news-tabs :deep(.el-tabs__header) {
  margin-bottom: 20px;
}

.news-tabs :deep(.el-tabs__item.is-active) {
  color: #0e6ba8;
  font-weight: 600;
}

.news-tabs :deep(.el-tabs__active-bar) {
  background-color: #00a6fb;
}

.news-content {
  width: 100%;
  height: 400px;
  display: grid;
  grid-template-columns: 40% 60%;
  gap: 20px;
}

.news-image {
  height: 100%;
  overflow: hidden;
  border-radius: 8px;
  border: 1px solid #d8e6f0;
}

.news-list {
  width: 100%;
  height: 300px;
  margin: auto;
  padding: 12px;
  border: 1px solid #d8e6f0;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(8, 47, 73, .12);
  text-align: center;
  overflow-y: auto;
  background: #ffffff;
}

.news-item {
  padding: 14px 10px;
  border-bottom: 1px dashed #d8e6f0;
}

.news-item:last-child {
  border-bottom: none;
}

.news-title {
  display: block;
  max-width: 10em;
  margin: 0 auto;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: #082f49;
  font-size: 15px;
}

.news-meta {
  margin-top: 6px;
  color: #64748b;
  font-size: 12px;
}

.news-summary {
  margin: 8px 0 0;
  color: #64748b;
  font-size: 13px;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.topic-card {
  height: 100px;
}

.topic-slide {
  position: relative;
  height: 100px;
  overflow: hidden;
  background: #082f49;
}

.topic-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.topic-caption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 14px 8px 8px;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  background: linear-gradient(to top, rgba(8, 47, 73, .9), transparent);
}

.topic-one {
  background: linear-gradient(135deg, #082f49, #0e6ba8);
}

.topic-two {
  background: linear-gradient(135deg, #1273b5, #2e9bd5);
}

.topic-three {
  background: linear-gradient(135deg, #0e6ba8, #00a6fb);
}

.topic-four {
  background: linear-gradient(135deg, #084b73, #00a6fb);
}

.topic-five {
  background: linear-gradient(135deg, #0b3d5c, #1273b5);
}

.topic-six {
  background: linear-gradient(135deg, #001d33, #084b73);
}

@media (max-width: 1200px) {
  .gallery-grid,
  .teacher-grid,
  .topic-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 900px) {
  .hero-copy h1 {
    font-size: 40px;
  }

  .major-section,
  .major-grid,
  .news-content {
    height: auto;
  }

  .major-grid {
    grid-template-columns: 1fr;
  }

  .news-content {
    grid-template-columns: 1fr;
  }

  .news-image {
    height: 220px;
  }

  .news-list {
    height: auto;
  }

  .gallery-grid,
  .teacher-grid,
  .topic-grid {
    grid-template-columns: 1fr;
  }

  .section {
    padding: 40px 0;
  }
}
</style>
