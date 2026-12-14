<template>
  <div class="contact-page">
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
      class="section contact-section"
      data-animate="animate__fadeInUp"
    >
      <div class="container">
        <div class="breadcrumb">
          <span>首页</span>
          <i class="el-icon-arrow-right"></i>
          <span>联系我们</span>
          <i class="el-icon-arrow-right"></i>
          <span class="current">{{ contactInfo.title }}</span>
        </div>

        <div
          class="content-grid"
          :class="{ 'is-reverse': contactInfo.layout === 'carouselLeft' }"
        >
          <article
            class="content-card text-card"
            data-animate="animate__fadeInUp"
          >
            <div class="card-title">
              <span></span>{{ contactInfo.title }}
            </div>

            <p class="content-text">{{ contactInfo.desc }}</p>

            <div class="image-mixed">
              <img
                v-for="image in contactInfo.images"
                :key="image.id"
                :src="image.image"
                :alt="image.label"
                class="image-block"
              />
            </div>

            <div class="highlight-list">
              <div
                v-for="item in contactInfo.highlights"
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
              <span></span>{{ contactInfo.carouselTitle }}
            </div>

            <el-carousel
              height="320px"
              :interval="4200"
              arrow="hover"
              indicator-position="outside"
            >
              <el-carousel-item
                v-for="image in contactInfo.images"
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
  name: 'ContactPage',
  components: {
    SiteHeader,
    SiteFooter
  },
  props: {
    contactKey: {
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
          image: require('@/assets/images/office-service.png'),
          tag: 'Contact',
          title: '联系我们',
          desc: '多种沟通渠道，及时回应师生、家长与社会关切。'
        },
        {
          id: 2,
          type: 'slide-two',
          image: require('@/assets/images/campus-gate.png'),
          tag: 'Service',
          title: '服务指南',
          desc: '提供咨询、反馈、交通与办公信息，让沟通更高效。'
        },
        {
          id: 3,
          type: 'slide-three',
          image: require('@/assets/images/hero-campus.png'),
          tag: 'Connection',
          title: '保持联系',
          desc: '欢迎来电、来信或到访，我们期待与你交流。'
        }
      ],
      contactData: {
        'contact-info': {
          title: '联系方式',
          layout: 'textLeft',
          carouselTitle: '办公环境轮播',
          desc: '学院办公室、教学秘书办公室和学生工作办公室均提供对外咨询服务。如需了解招生、培养、就业或合作交流事项，可通过电话、邮箱或现场方式与我们联系。',
          images: [
            { id: 1, image: require('@/assets/images/office-service.png'), label: '学院办公室图片位' },
            { id: 2, image: require('@/assets/images/campus-gate.png'), label: '服务窗口图片位' },
            { id: 3, image: require('@/assets/images/topic-volunteer.png'), label: '接待区域图片位' }
          ],
          highlights: [
            '学院电话：0000-1234567',
            '联系邮箱：cs@example.edu.cn',
            '办公地点：信息楼 A 座 5 层',
            '咨询时间：工作日 09:00 至 17:00'
          ]
        },
        'online-service': {
          title: '在线咨询',
          layout: 'carouselLeft',
          carouselTitle: '在线服务轮播',
          desc: '在线咨询渠道面向考生、家长、企业与合作单位开放，可在网站留言、发送邮件或通过线上会议方式完成问题咨询。我们将按事项类型转交相关办公室处理并及时反馈。',
          images: [
            { id: 1, image: require('@/assets/images/campus-gate.png'), label: '在线客服图片位' },
            { id: 2, image: require('@/assets/images/topic-volunteer.png'), label: '线上会议图片位' },
            { id: 3, image: require('@/assets/images/office-service.png'), label: '留言服务图片位' }
          ],
          highlights: [
            '支持招生与培养问题咨询',
            '支持校企合作事项沟通',
            '工作日两个工作日内回复',
            '复杂事项可预约线上会议'
          ]
        },
        'traffic-guide': {
          title: '交通指南',
          layout: 'textLeft',
          carouselTitle: '校园交通轮播',
          desc: '学院位于校园信息大道北侧，交通便捷。可乘坐公共交通至校园东门站或图书馆站，也可通过导航搜索学校名称前往。来访车辆请按照校园管理要求登记入校。',
          images: [
            { id: 1, image: require('@/assets/images/topic-volunteer.png'), label: '校园东门图片位' },
            { id: 2, image: require('@/assets/images/office-service.png'), label: '公交线路图片位' },
            { id: 3, image: require('@/assets/images/campus-gate.png'), label: '停车区域图片位' }
          ],
          highlights: [
            '公交：校园东门站或图书馆站',
            '自驾：导航搜索学校东门',
            '来访车辆需登记后入校',
            '校内可步行至信息楼 A 座'
          ]
        },
        feedback: {
          title: '意见反馈',
          layout: 'carouselLeft',
          carouselTitle: '反馈流程轮播',
          desc: '意见反馈栏目用于收集师生、家长和社会公众对学院教学、管理、服务与环境建设的建议。我们将对反馈内容进行分类办理，并在处理后通过原渠道回应。',
          images: [
            { id: 1, image: require('@/assets/images/office-service.png'), label: '意见收集图片位' },
            { id: 2, image: require('@/assets/images/campus-gate.png'), label: '分类办理图片位' },
            { id: 3, image: require('@/assets/images/topic-volunteer.png'), label: '结果反馈图片位' }
          ],
          highlights: [
            '支持匿名与实名反馈',
            '按教学、管理、服务分类办理',
            '重要意见提交学院会议讨论',
            '处理结果及时向反馈人说明'
          ]
        }
      }
    }
  },
  computed: {
    contactInfo() {
      return this.contactData[this.contactKey] || this.contactData['contact-info']
    }
  },
  watch: {
    contactKey: {
      immediate: true,
      handler() {
        this.$nextTick(() => {
          this.setupAnimations()
          document.title = `${this.contactInfo.title} | 计算机学院`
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
