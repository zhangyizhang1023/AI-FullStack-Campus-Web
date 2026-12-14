import Vue from 'vue'
import Router from 'vue-router'
import HomePage from '@/views/HomePage.vue'
import AboutPage from '@/views/AboutPage.vue'
import MajorPage from '@/views/MajorPage.vue'
import JobPage from '@/views/JobPage.vue'
import ContactPage from '@/views/ContactPage.vue'

Vue.use(Router)

const aboutKeys = [
  'school-overview',
  'educational-philosophy',
  'campus-history',
  'organization'
]

const majorKeys = [
  'overview',
  'training-goals',
  'curriculum',
  'training-base'
]

const jobKeys = [
  'employment-news',
  'cooperative-enterprises',
  'recruitment-info',
  'alumni-style'
]

const contactKeys = [
  'contact-info',
  'online-service',
  'traffic-guide',
  'feedback'
]

const router = new Router({
  mode: 'hash',
  routes: [
    {
      path: '/',
      name: 'HomePage',
      component: HomePage
    },
    {
      path: '/about/:aboutKey',
      name: 'AboutPage',
      component: AboutPage,
      props: route => ({ aboutKey: route.params.aboutKey })
    },
    {
      path: '/major/:majorKey',
      name: 'MajorPage',
      component: MajorPage,
      props: route => ({ majorKey: route.params.majorKey })
    },
    {
      path: '/job/:jobKey',
      name: 'JobPage',
      component: JobPage,
      props: route => ({ jobKey: route.params.jobKey })
    },
    {
      path: '/contact/:contactKey',
      name: 'ContactPage',
      component: ContactPage,
      props: route => ({ contactKey: route.params.contactKey })
    },
    {
      path: '*',
      redirect: '/'
    }
  ],
  scrollBehavior() {
    return { x: 0, y: 0 }
  }
})

router.beforeEach((to, from, next) => {
  if (to.name === 'AboutPage' && !aboutKeys.includes(to.params.aboutKey)) {
    next('/')
    return
  }

  if (to.name === 'MajorPage' && !majorKeys.includes(to.params.majorKey)) {
    next('/')
    return
  }

  if (to.name === 'JobPage' && !jobKeys.includes(to.params.jobKey)) {
    next('/')
    return
  }

  if (to.name === 'ContactPage' && !contactKeys.includes(to.params.contactKey)) {
    next('/')
    return
  }

  next()
})

router.afterEach(to => {
  const titleMap = {
    AboutPage: '学校介绍',
    MajorPage: '专业介绍',
    JobPage: '就业信息',
    ContactPage: '联系我们'
  }
  const pageTitle = titleMap[to.name] || '校园官网'
  document.title = `${pageTitle} | 计算机学院`
})

export default router
