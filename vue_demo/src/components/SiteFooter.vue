<template>
  <footer
    class="site-footer"
    data-animate="animate__fadeInUp"
  >
    <div class="footer-inner">
      <div class="footer-left">
        <strong>联系我们</strong>
        <p>电话：0000-1234567 | 邮箱：cs@example.edu.cn</p>
        <p>地址：校园路与信息大道交汇处 计算机学院</p>
      </div>

      <div class="footer-right">
        <span>© 2026 计算机学院</span>
        <span>隐私政策 | 网站地图 | 意见反馈</span>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'SiteFooter'
}
</script>

<style scoped>
.site-footer {
  width: 100%;
  height: 100px;
  background-color: #0e6ba8;
  color: #ffffff;
  box-shadow: 0 -8px 24px rgba(8, 47, 73, .18);
}

.footer-inner {
  width: 80%;
  max-width: 1200px;
  height: 100px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.footer-left strong {
  font-size: 18px;
}

.footer-left p {
  margin: 4px 0 0;
  font-size: 13px;
  opacity: .9;
}

.footer-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  font-size: 13px;
  opacity: .9;
}

@media (max-width: 900px) {
  .footer-inner {
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    padding: 12px 0;
  }

  .footer-right {
    align-items: flex-start;
  }
}
</style>
