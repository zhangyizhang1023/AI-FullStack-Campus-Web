<template>
  <div class="major-page">
    <SiteHeader />

    <section class="hero-banner">
      <el-carousel
        height="520px"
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
            <div class="hero-copy">
              <span class="hero-tag">{{ banner.tag }}</span>
              <h1>{{ banner.title }}</h1>
              <p>{{ banner.desc }}</p>
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </section>

    <section
      class="section major-section"
      data-animate="animate__fadeInUp"
    >
      <div class="container">
        <div class="breadcrumb">
          <span>首页</span>
          <i class="el-icon-arrow-right"></i>
          <span>专业介绍</span>
          <i class="el-icon-arrow-right"></i>
          <span class="current">{{ majorInfo.title }}</span>
        </div>

        <div
          class="content-grid"
          :class="{ 'is-reverse': majorInfo.layout === 'carouselLeft' }"
        >
          <article
            class="content-card text-card"
            data-animate="animate__fadeInUp"
          >
            <div class="card-title">
              <span></span>{{ majorInfo.title }}
            </div>

            <p class="content-text">{{ majorInfo.desc }}</p>

            <div class="image-mixed">
              <img
                v-for="image in majorInfo.images"
                :key="image.id"
                :src="image.image"
                :alt="image.label"
                class="image-block"
              />
            </div>

            <div class="highlight-list">
              <div
                v-for="item in majorInfo.highlights"
                :key="item"
                class="highlight-item"
              >
                <i class="el-icon-success"></i>
                <span>{{ item }}</span>
              </div>
            </div>
          </article>

          <article
            class="content-card carousel-card"
            data-animate="animate__zoomIn"
          >
            <div class="card-title">
              <span></span>{{ majorInfo.carouselTitle }}
            </div>

            <el-carousel
              height="320px"
              :interval="4200"
              arrow="hover"
              indicator-position="outside"
            >
              <el-carousel-item
                v-for="image in majorInfo.images"
                :key="image.id"
              >
                <img :src="image.image" :alt="image.label" class="carousel-image" />
              </el-carousel-item>
            </el-carousel>
          </article>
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
  name: 'MajorPage',
  components: {
    SiteHeader,
    SiteFooter
  },
  props: {
    majorKey: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      observer: null,
      banners: [
        {
          id: 1,
          type: 'slide-one',
          image: require('@/assets/images/hero-campus.png'),
          tag: 'Major',
          title: '专业总览',
          desc: '面向数字经济发展，构建计算机类专业群与实践教学体系。'
        },
        {
          id: 2,
          type: 'slide-two',
          image: require('@/assets/images/campus-lab.png'),
          tag: 'Practice',
          title: '工程实践',
          desc: '以真实项目为驱动，提升学生工程实现与团队协作能力。'
        },
        {
          id: 3,
          type: 'slide-three',
          image: require('@/assets/images/news-career.png'),
          tag: 'Future',
          title: '职业发展',
          desc: '对接人工智能、大数据与网络安全等行业岗位需求。'
        }
      ],
      majorData: {
        overview: {
          title: '专业总览',
          layout: 'textLeft',
          carouselTitle: '专业建设轮播',
          desc: '学院现设计算机科学与技术、软件工程、网络工程、数据科学与大数据技术等专业，形成了以程序设计、系统能力与工程实践为核心的培养体系。',
          images: [
            { id: 1, image: require('@/assets/images/campus-lab.png'), label: '专业课堂图片位' },
            { id: 2, image: require('@/assets/images/campus-teaching.png'), label: '实训环境图片位' },
            { id: 3, image: require('@/assets/images/topic-exhibition.png'), label: '项目实践图片位' }
          ],
          highlights: [
            '覆盖软件开发、网络安全与数据方向',
            '课程体系强调基础能力与工程实践',
            '建设多类高水平专业实训平台',
            '持续推进产教融合与校企协同育人'
          ]
        },
        'training-goals': {
          title: '培养目标',
          layout: 'carouselLeft',
          carouselTitle: '培养场景轮播',
          desc: '专业培养具备扎实理论基础、较强工程能力和良好职业素养的高级应用型人才。学生能够运用计算机科学基本方法分析解决复杂工程问题，并具备持续学习与创新能力。',
          images: [
            { id: 1, image: require('@/assets/images/campus-teaching.png'), label: '课程学习图片位' },
            { id: 2, image: require('@/assets/images/topic-exhibition.png'), label: '项目训练图片位' },
            { id: 3, image: require('@/assets/images/campus-lab.png'), label: '竞赛指导图片位' }
          ],
          highlights: [
            '掌握计算机专业核心知识',
            '具备系统设计与软件开发能力',
            '具备团队协作与项目管理意识',
            '形成持续学习与技术创新能力'
          ]
        },
        curriculum: {
          title: '课程体系',
          layout: 'textLeft',
          carouselTitle: '课程成果轮播',
          desc: '课程体系由通识教育、专业基础、专业核心、方向选修和实践教学模块构成，覆盖程序设计、数据结构、操作系统、计算机网络、数据库系统、软件工程等关键课程。',
          images: [
            { id: 1, image: require('@/assets/images/topic-exhibition.png'), label: '核心课程图片位' },
            { id: 2, image: require('@/assets/images/campus-lab.png'), label: '方向课程图片位' },
            { id: 3, image: require('@/assets/images/campus-teaching.png'), label: '课程设计图片位' }
          ],
          highlights: [
            '通识教育与专业教育相互支撑',
            '核心课程与方向课程分层递进',
            '课程设计贯穿理论学习全过程',
            '引入企业案例与行业新技术'
          ]
        },
        'training-base': {
          title: '实训基地',
          layout: 'carouselLeft',
          carouselTitle: '实训环境轮播',
          desc: '学院建有软件开发、网络空间安全、大数据分析与人工智能等实训中心，为学生提供项目开发、系统部署、安全攻防和数据处理等综合实践环境。',
          images: [
            { id: 1, image: require('@/assets/images/campus-lab.png'), label: '软件实训图片位' },
            { id: 2, image: require('@/assets/images/campus-teaching.png'), label: '安全实训图片位' },
            { id: 3, image: require('@/assets/images/topic-exhibition.png'), label: '数据实训图片位' }
          ],
          highlights: [
            '软件开发实训中心',
            '网络空间安全实训平台',
            '大数据与人工智能实验环境',
            '校企合作实习实践基地'
          ]
        }
      }
    }
  },
  computed: {
    majorInfo() {
      return this.majorData[this.majorKey] || this.majorData.overview
    }
  },
  watch: {
    majorKey: {
      immediate: true,
      handler() {
        this.$nextTick(() => {
          this.setupAnimations()
          document.title = `${this.majorInfo.title} | 计算机学院`
          window.scrollTo({ top: 0, behavior: 'smooth' })
        })
      }
    }
  },
  beforeDestroy() {
    if (this.observer) {
      this.observer.disconnect()
      this.observer = null
    }
  },
  methods: {
    setupAnimations() {
      if (this.observer) {
        this.observer.disconnect()
        this.observer = null
      }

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
          node.classList.add('animate__animated', animation)
          observer.unobserve(node)
        })
      }, {
        threshold: .12,
        rootMargin: '0px 0px -8% 0px'
      })

      nodes.forEach(node => this.observer.observe(node))
    }
  }
}
</script>

<style scoped>
.hero-banner {
  position: relative;
}

.hero-slide {
  position: relative;
  width: 100%;
  height: 520px;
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
  font-size: 46px;
  line-height: 1.2;
}

.hero-copy p {
  max-width: 620px;
  margin: 0;
  font-size: 17px;
  line-height: 1.7;
  opacity: .9;
}

.section {
  padding: 50px 0;
}

.container {
  width: 80%;
  max-width: 1200px;
  margin: 0 auto;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
  color: #64748b;
  font-size: 13px;
}

.breadcrumb .current {
  color: #0e6ba8;
  font-weight: 600;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  align-items: start;
}

.content-grid.is-reverse .text-card {
  order: 2;
}

.content-grid.is-reverse .carousel-card {
  order: 1;
}

.content-card {
  padding: 24px;
  background: #ffffff;
  border: 1px solid #d8e6f0;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(8, 47, 73, .12);
  transition: transform .3s ease, box-shadow .3s ease;
}

.content-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 36px rgba(8, 47, 73, .2);
}

.card-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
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

.content-text {
  margin: 0 0 18px;
  font-size: 14px;
  line-height: 20px;
  color: #1f2937;
  text-align: justify;
}

.image-mixed {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 18px;
}

.image-block {
  display: block;
  width: 100%;
  height: 110px;
  border-radius: 8px;
  object-fit: cover;
}

.image-block:first-child {
  grid-column: span 2;
  height: 160px;
}

.image-block i {
  font-size: 22px;
}

.image-one {
  background: linear-gradient(135deg, #2e9bd5, #082f49);
}

.image-two {
  background: linear-gradient(135deg, #0e6ba8, #00a6fb);
}

.image-three {
  background: linear-gradient(135deg, #1273b5, #084b73);
}

.highlight-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.highlight-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 6px;
  background: #f4f8fb;
  border: 1px solid #d8e6f0;
  color: #1f2937;
  font-size: 13px;
}

.highlight-item i {
  color: #00a6fb;
}

.carousel-image {
  display: block;
  width: 100%;
  height: 320px;
  object-fit: cover;
}

@media (max-width: 900px) {
  .hero-slide {
    height: 420px;
  }

  .hero-copy h1 {
    font-size: 34px;
  }

  .content-grid {
    grid-template-columns: 1fr;
  }

  .content-grid.is-reverse .text-card,
  .content-grid.is-reverse .carousel-card {
    order: 0;
  }

  .highlight-list {
    grid-template-columns: 1fr;
  }

  .section {
    padding: 36px 0;
  }
}
</style>
