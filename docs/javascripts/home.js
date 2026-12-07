// 首页：从三张插画中随机选一张作为背景
(() => {
  if (!document.querySelector('.home-hero')) return;
  const images = ['bg1.jpg', 'bg2.jpg', 'bg3.jpg'];
  const pick = images[Math.floor(Math.random() * images.length)];
  const base = new URL('assets/home/', location.href);
  document.body.style.setProperty('--home-bg', `url("${new URL(pick, base).href}")`);
  document.body.classList.add('home-page');
})();
