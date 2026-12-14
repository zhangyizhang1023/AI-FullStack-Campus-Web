<template>
  <div class="job-page">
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
      class="section job-section"
      data-animate="animate__fadeInUp"
    >
      <div class="container">
        <div class="breadcrumb">
          <span>首页</span>
          <i class="el-icon-arrow-right"></i>
          <span>就业信息</span>
          <i class="el-icon-arrow-right"></i>
          <span class="current">{{ jobInfo.title }}</span>
        </div>

        <div
          class="content-grid"
          :class="{ 'is-reverse': jobInfo.layout === 'carouselLeft' }"
        >
          <article
            class="content-card text-card"
            data-animate="animate__fadeInUp"
          >
            <div class="card-title">
              <span></span>{{ jobInfo.title }}
            </div>

            <p class="content-text">{{ jobInfo.desc }}</p>

            <div class="image-mixed">
              <img
                v-for="image in jobInfo.images"
                :key="image.id"
                :src="image.image"
                :alt="image.label"
                class="image-block"
              />
            </div>

            <div class="highlight-list">
              <div
                v-for="item in jobInfo.highlights"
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
              <span></span>{{ jobInfo.carouselTitle }}
            </div>

            <el-carousel
              height="320px"
              :interval="4200"
              arrow="hover"
              indicator-position="outside"
            >
              <el-carousel-item
                v-for="image in jobInfo.images"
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
  name: 'JobPage',
  components: {
    SiteHeader,
    SiteFooter
  },
  props: {
    jobKey: {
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
          image: require('@/assets/images/news-career.png'),
          tag: 'Employment',
          title: '就业信息',
          desc: '连接行业需求与人才培养，助力学生高质量就业。'
        },
        {
          id: 2,
          type: 'slide-two',
          image: require('@/assets/images/topic-alumni.png'),
          tag: 'Opportunity',
          title: '职业机会',
          desc: '汇集优质企业岗位、招聘活动与就业服务资源。'
        },
        {
          id: 3,
          type: 'slide-three',
          image: require('@/assets/images/office-service.png'),
          tag: 'Future',
          title: '职启未来',
          desc: '从职业规划到岗位实践，为成长全程赋能。'
        }
      ],
      jobData: {
        'employment-news': {
          title: '就业动态',
          layout: 'textLeft',
          carouselTitle: '就业活动轮播',
          desc: '学院持续发布就业政策、招聘会安排、企业宣讲和就业指导活动信息，帮助学生及时掌握行业趋势与岗位机会，形成从低年级职业规划到毕业季求职冲刺的全程服务体系。',
          images: [
            { id: 1, image: require('@/assets/images/news-career.png'), label: '宣讲会图片位' },
            { id: 2, image: require('@/assets/images/topic-alumni.png'), label: '双选会图片位' },
            { id: 3, image: require('@/assets/images/office-service.png'), label: '就业指导图片位' }
          ],
          highlights: [
            '定期发布校园招聘与宣讲信息',
            '开展简历制作与面试辅导',
            '组织专场双选会和线上招聘',
            '跟踪毕业生就业质量与反馈'
          ]
        },
        'cooperative-enterprises': {
          title: '合作企业',
          layout: 'carouselLeft',
          carouselTitle: '企业合作轮播',
          desc: '学院与多家信息技术企业建立长期合作关系，围绕实习实践、项目实训、课程共建和人才招聘开展深度协同，推动学生在真实业务场景中提升工程能力与职业素养。',
          images: [
            { id: 1, image: require('@/assets/images/topic-alumni.png'), label: '企业访问图片位' },
            { id: 2, image: require('@/assets/images/office-service.png'), label: '校企合作图片位' },
            { id: 3, image: require('@/assets/images/news-career.png'), label: '实习基地图片位' }
          ],
          highlights: [
            '共建实习实训基地',
            '企业导师参与项目教学',
            '联合开展技术讲座与沙龙',
            '优先推荐优秀毕业生'
          ]
        },
        'recruitment-info': {
          title: '招聘信息',
          layout: 'textLeft',
          carouselTitle: '岗位信息轮播',
          desc: '招聘信息栏目集中展示软件开发、测试运维、网络安全、数据分析等方向的岗位需求，提供企业名称、岗位职责、任职要求与投递方式，方便学生快速匹配适合自己的职业机会。',
          images: [
            { id: 1, image: require('@/assets/images/office-service.png'), label: '开发岗位图片位' },
            { id: 2, image: require('@/assets/images/news-career.png'), label: '安全岗位图片位' },
            { id: 3, image: require('@/assets/images/topic-alumni.png'), label: '数据岗位图片位' }
          ],
          highlights: [
            '覆盖多个计算机相关岗位方向',
            '提供线上投递与宣讲预约入口',
            '按专业方向和企业类型分类展示',
            '及时更新岗位状态与招聘进度'
          ]
        },
        'alumni-style': {
          title: '校友风采',
          layout: 'carouselLeft',
          carouselTitle: '校友故事轮播',
          desc: '校友风采栏目展示毕业生在技术研发、项目管理、创新创业等领域的成长经历，通过真实案例激励在校学生明确职业目标，增强专业认同感与发展信心。',
          images: [
            { id: 1, image: require('@/assets/images/news-career.png'), label: '校友访谈图片位' },
            { id: 2, image: require('@/assets/images/topic-alumni.png'), label: '成长故事图片位' },
            { id: 3, image: require('@/assets/images/office-service.png'), label: '返校分享图片位' }
          ],
          highlights: [
            '分享优秀校友成长路径',
            '展示不同岗位的发展经验',
            '组织校友返校交流活动',
            '搭建在校生与校友沟通桥梁'
          ]
        }
      }
    }
  },
  computed: {
    jobInfo() {
      return this.jobData[this.jobKey] || this.jobData['employment-news']
    }
  },
  watch: {
    jobKey: {
      immediate: true,
      handler() {
        this.$nextTick(() => {
          this.setupAnimations()
          document.title = `${this.jobInfo.title} | 计算机学院`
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
