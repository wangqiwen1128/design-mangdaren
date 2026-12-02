/* ==========================================================
   作品集交互：分类筛选 + 作品详情弹窗
   一般不需要修改；如需调整弹窗行为，改下面对应函数即可
   ========================================================== */

// ---------- 分类筛选 ----------
const filterBtns = document.querySelectorAll('.filter__btn');
const cards = document.querySelectorAll('.card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const filter = btn.dataset.filter;

    cards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.display = match ? '' : 'none';
    });
  });
});

// ---------- 作品详情弹窗（长页面滚动） ----------
const modal = document.getElementById('modal');
const modalScroll = document.getElementById('modalScroll');
const modalMedia = document.getElementById('modalMedia');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalMeta = document.getElementById('modalMeta');

function openModal(card) {
  modalTitle.textContent = card.dataset.title || '';
  modalDesc.textContent = card.dataset.desc || '';
  modalMeta.textContent = card.dataset.meta || '';

  modalMedia.innerHTML = '';
  const img = card.querySelector('img');
  const video = card.querySelector('video');
  const iframe = card.querySelector('iframe');

  // 1) 先放卡片里的主媒体（视频 / 嵌入 / 封面图）
  if (video) {
    const clone = video.cloneNode(true);
    clone.controls = true;
    clone.muted = false;
    clone.autoplay = false;
    modalMedia.appendChild(clone);
  } else if (iframe) {
    modalMedia.appendChild(iframe.cloneNode(true));
  } else if (img) {
    modalMedia.appendChild(img.cloneNode(true));
  }

  // 2) data-gallery 里的补充大图，逗号分隔，依次追加到长页面
  const gallery = (card.dataset.gallery || '')
    .split(',').map((s) => s.trim()).filter(Boolean);
  gallery.forEach((src) => {
    const gImg = document.createElement('img');
    gImg.src = src;
    gImg.alt = card.dataset.title || '作品详情图';
    gImg.loading = 'lazy';
    modalMedia.appendChild(gImg);
  });

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');  // 锁住背景主页
  modalScroll.scrollTop = 0;                   // 每次打开回到顶部
}

function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open'); // 解锁背景主页
  // 停止弹窗内视频播放并清空内容
  const v = modalMedia.querySelector('video');
  if (v) v.pause();
  modalMedia.innerHTML = '';
}

cards.forEach((card) => {
  card.addEventListener('click', () => {
    // 配置了 data-href：跳转到独立项目子页面；否则打开详情弹窗
    if (card.dataset.href) {
      window.location.href = card.dataset.href;
    } else {
      openModal(card);
    }
  });
});

modal.querySelectorAll('[data-close]').forEach((el) => {
  el.addEventListener('click', closeModal);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
});
