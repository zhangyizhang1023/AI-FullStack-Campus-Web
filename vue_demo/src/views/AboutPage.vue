<template>
  <div class="about-page">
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
      class="section about-section"
      data-animate="animate__fadeInUp"
    >
      <div class="container">
        <div class="breadcrumb">
          <span>首页</span>
          <i class="el-icon-arrow-right"></i>
          <span>学校介绍</span>
          <i class="el-icon-arrow-right"></i>
          <span class="current">{{ aboutInfo.title }}</span>
        </div>

        <div
          class="about-grid"
          :class="{ 'is-reverse': aboutInfo.layout === 'carouselLeft' }"
        >
          <article
            class="about-card text-card"
            data-animate="animate__fadeInUp"
          >
            <div class="card-title">
              <span></span>{{ aboutInfo.title }}
            </div>

            <p class="about-text">{{ aboutInfo.desc }}</p>

            <div class="image-mixed">
              <img
                v-for="image in aboutInfo.images"
                :key="image.id"
                :src="image.image"
                :alt="image.label"
                class="image-block"
              />
            </div>

            <div class="highlight-list">
              <div
                v-for="item in aboutInfo.highlights"
                :key="item"
                class="highlight-item"
              >
                <i class="el-icon-success"></i>
                <span>{{ item }}</span>
              </div>
            </div>
          </article>

          <article
            class="about-card carousel-card"
            data-animate="animate__zoomIn"
          >
            <div class="card-title">
              <span></span>{{ aboutInfo.carouselTitle }}
            </div>

            <el-carousel
              height="320px"
              :interval="4200"
              arrow="hover"
              indicator-position="outside"
            >
              <el-carousel-item
                v-for="image in aboutInfo.images"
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
  name: 'AboutPage',
  components: {
    SiteHeader,
    SiteFooter
  },
  props: {
    aboutKey: {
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
          tag: 'About School',
          title: '了解学校',
          desc: '从办学理念到组织架构，全面了解计算机学院的发展脉络。'
        },
        {
          id: 2,
          type: 'slide-two',
          image: require('@/assets/images/campus-library.png'),
          tag: 'Campus',
          title: '校园风貌',
          desc: '打造开放、创新、数字化的学习与研究环境。'
        },
        {
          id: 3,
          type: 'slide-three',
          image: require('@/assets/images/campus-lab.png'),
          tag: 'Development',
          title: '面向未来',
          desc: '持续推进产学研融合，培养高水平计算机专业人才。'
        }
      ],
      aboutData: {
        'school-overview': {
          title: '学校概况',
          layout: 'textLeft',
          carouselTitle: '校园实景轮播',
          desc: '计算机学院坚持应用型人才培养定位，围绕人工智能、大数据、网络安全等方向建设专业群，形成了教学、科研、实训一体化的育人体系。',
          images: [
            { id: 1, image: require('@/assets/images/campus-teaching.png'), label: '教学楼图片位' },
            { id: 2, image: require('@/assets/images/campus-lab.png'), label: '实验中心图片位' },
            { id: 3, image: require('@/assets/images/campus-library.png'), label: '图书馆图片位' }
          ],
          highlights: [
            '专业方向覆盖人工智能、大数据与网络安全',
            '建有软件开发与网络安全实训中心',
            '推行项目化教学与企业导师培养',
            '持续深化产教融合与校企合作'
          ]
        },
        'educational-philosophy': {
          title: '办学理念',
          layout: 'carouselLeft',
          carouselTitle: '教学活动轮播',
          desc: '学院以“厚基础、强实践、重创新”为育人理念，鼓励学生在真实项目中锻炼工程能力，形成以学生为中心、以成果为导向的教学体系。',
          images: [
            { id: 1, image: require('@/assets/images/campus-lab.png'), label: '教学场景图片位' },
            { id: 2, image: require('@/assets/images/campus-library.png'), label: '实践活动图片位' },
            { id: 3, image: require('@/assets/images/campus-teaching.png'), label: '创新活动图片位' }
          ],
          highlights: [
            '以学生发展为中心',
            '以工程能力为导向',
            '以课程体系建设为支撑',
            '以创新创业训练为特色'
          ]
        },
        'campus-history': {
          title: '校园历史',
          layout: 'textLeft',
          carouselTitle: '历史影像轮播',
          desc: '学院伴随信息产业发展不断成长，从基础计算机教学起步，逐步建设成为涵盖多个专业方向、具有较强实践特色的计算机人才培养基地。',
          images: [
            { id: 1, image: require('@/assets/images/campus-library.png'), label: '发展历程图片位' },
            { id: 2, image: require('@/assets/images/campus-teaching.png'), label: '早期校园图片位' },
            { id: 3, image: require('@/assets/images/campus-lab.png'), label: '现代校园图片位' }
          ],
          highlights: [
            '持续优化专业结构与课程体系',
            '逐步完善实践教学环境',
            '形成稳定的校企合作网络',
            '积累丰富的学生竞赛成果'
          ]
        },
        'organization': {
          title: '组织机构',
          layout: 'carouselLeft',
          carouselTitle: '学院风采轮播',
          desc: '学院设置教学管理、学生工作、实验实训、科研服务等机构，协同推进教学组织、专业建设、学生发展和就业服务等工作。',
          images: [
            { id: 1, image: require('@/assets/images/campus-teaching.png'), label: '教学机构图片位' },
            { id: 2, image: require('@/assets/images/campus-lab.png'), label: '实验中心图片位' },
            { id: 3, image: require('@/assets/images/campus-library.png'), label: '学生工作图片位' }
          ],
          highlights: [
            '教学管理团队统筹课程建设',
            '实验实训中心支撑项目教学',
            '学生工作团队服务成长发展',
            '就业指导团队对接行业资源'
          ]
        }
      }
    }
  },
  computed: {
    aboutInfo() {
      return this.aboutData[this.aboutKey] || this.aboutData['school-overview']
    }
  },
  watch: {
    aboutKey: {
      immediate: true,
      handler() {
        this.$nextTick(() => {
          this.setupAnimations()
          document.title = `${this.aboutInfo.title} | 计算机学院`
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

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  align-items: start;
}

.about-grid.is-reverse .text-card {
  order: 2;
}

.about-grid.is-reverse .carousel-card {
  order: 1;
}

.about-card {
  padding: 24px;
  background: #ffffff;
  border: 1px solid #d8e6f0;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(8, 47, 73, .12);
  transition: transform .3s ease, box-shadow .3s ease;
}

.about-card:hover {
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

.about-text {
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

  .about-grid {
    grid-template-columns: 1fr;
  }

  .about-grid.is-reverse .text-card,
  .about-grid.is-reverse .carousel-card {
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
