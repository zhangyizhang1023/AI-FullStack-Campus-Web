<template>
  <header
    class="site-nav"
    :class="{
      'is-scrolled': isScrolled,
      'animate__animated animate__fadeInDown': ready
    }"
  >
    <div class="nav-inner">
      <div class="brand" @click="handleHome">
        <i class="el-icon-cpu"></i>
        <span>计算机学院</span>
      </div>

      <el-menu
        class="site-menu"
        mode="horizontal"
        :default-active="$route.path"
        background-color="transparent"
        text-color="#ffffff"
        active-text-color="#00A6FB"
        @select="handleSelect"
      >
        <template v-for="menu in menus">
          <el-menu-item
            v-if="!menu.children.length"
            :key="menu.index"
            :index="menu.index"
          >
            {{ menu.title }}
          </el-menu-item>

          <el-submenu
            v-else
            :key="menu.index"
            :index="menu.index"
            popper-class="nav-submenu"
          >
            <template slot="title">{{ menu.title }}</template>
            <el-menu-item
              v-for="(item, index) in menu.children"
              :key="`${menu.index}-${index}`"
              :index="item.path || `${menu.index}-${index + 1}`"
            >
              {{ item.label }}
            </el-menu-item>
          </el-submenu>
        </template>
      </el-menu>
    </div>
  </header>
</template>

<script>
export default {
  name: 'SiteHeader',
  props: {
    ready: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      isScrolled: false,
      ticking: false,
      menus: [
        { title: '首页', index: '/', children: [] },
        {
          title: '学校介绍',
          index: 'about',
          children: [
            { label: '学校概况', path: '/about/school-overview' },
            { label: '办学理念', path: '/about/educational-philosophy' },
            { label: '校园历史', path: '/about/campus-history' },
            { label: '组织机构', path: '/about/organization' }
          ]
        },
        {
          title: '专业介绍',
          index: 'major',
          children: [
            { label: '专业总览', path: '/major/overview' },
            { label: '培养目标', path: '/major/training-goals' },
            { label: '课程体系', path: '/major/curriculum' },
            { label: '实训基地', path: '/major/training-base' }
          ]
        },
        {
          title: '就业信息',
          index: 'job',
          children: [
            { label: '就业动态', path: '/job/employment-news' },
            { label: '合作企业', path: '/job/cooperative-enterprises' },
            { label: '招聘信息', path: '/job/recruitment-info' },
            { label: '校友风采', path: '/job/alumni-style' }
          ]
        },
        {
          title: '联系我们',
          index: 'contact',
          children: [
            { label: '联系方式', path: '/contact/contact-info' },
            { label: '在线咨询', path: '/contact/online-service' },
            { label: '交通指南', path: '/contact/traffic-guide' },
            { label: '意见反馈', path: '/contact/feedback' }
          ]
        }
      ]
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll, { passive: true })
    this.handleScroll()
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    handleScroll() {
      if (this.ticking) return
      this.ticking = true
      window.requestAnimationFrame(() => {
        this.isScrolled = window.scrollY > 40
        this.ticking = false
      })
    },
    handleHome() {
      this.$router.push('/').catch(() => {})
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    handleSelect(index) {
      if (index === '/') {
        this.handleHome()
        return
      }

      const item = this.menus
        .flatMap(menu => menu.children)
        .find(child => child.path === index)

      if (item && item.path) {
        this.$router.push(item.path).catch(() => {})
      }
    }
  }
}
</script>

<style>
.site-nav {
  position: fixed;
  top: 0;
  left: 50%;
  z-index: 1000;
  width: 80%;
  max-width: 1200px;
  height: 60px;
  transform: translateX(-50%);
  background-color: rgba(14, 107, 168, .7);
  backdrop-filter: blur(10px);
  border-radius: 0 0 8px 8px;
  box-shadow: 0 8px 24px rgba(8, 47, 73, .18);
  transition: width .25s ease, left .25s ease, transform .25s ease,
    background-color .25s ease, border-radius .25s ease, box-shadow .25s ease;
}

.site-nav.is-scrolled {
  left: 0;
  width: 100%;
  max-width: none;
  transform: none;
  background-color: #082f49;
  border-radius: 0;
  box-shadow: 0 4px 18px rgba(8, 47, 73, .28);
}

.nav-inner {
  width: 100%;
  height: 60px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 132px;
  color: #ffffff;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}

.brand i {
  font-size: 22px;
  color: #00A6FB;
}

.site-menu {
  flex: 1;
  height: 60px;
  background-color: transparent !important;
  border-bottom: none !important;
}

.site-menu .el-menu-item,
.site-menu .el-submenu__title {
  height: 60px;
  line-height: 60px;
  color: #ffffff !important;
  background-color: transparent !important;
  border-bottom: none !important;
  font-size: 15px;
}

.site-menu .el-menu-item:hover,
.site-menu .el-submenu__title:hover {
  background-color: rgba(255, 255, 255, .14) !important;
}

.site-menu .el-menu-item.is-active {
  color: #00A6FB !important;
  border-bottom: 2px solid #00A6FB !important;
}

.site-menu .el-submenu__icon-arrow {
  color: #ffffff !important;
}

.nav-submenu {
  border: none !important;
  background-color: #082f49 !important;
  box-shadow: 0 10px 28px rgba(8, 47, 73, .28) !important;
}

.nav-submenu .el-menu {
  background-color: #082f49 !important;
  padding: 4px 0;
}

.nav-submenu .el-menu-item {
  color: #ffffff !important;
  background-color: transparent !important;
}

.nav-submenu .el-menu-item:hover {
  background-color: rgba(255, 255, 255, .12) !important;
}

.nav-submenu .el-menu-item.is-active {
  color: #00A6FB !important;
}

@media (max-width: 900px) {
  .brand span {
    display: none;
  }

  .nav-inner {
    padding: 0 12px;
  }
}
</style>
