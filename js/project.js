/* ==========================================================
   独立项目子页面渲染脚本
   根据地址栏 project.html?id=项目编号，从 projects-data.js 读取数据
   一般不需要修改；新增项目只需改 projects-data.js
   ========================================================== */

(function () {
  const page = document.getElementById('projectPage');
  const empty = document.getElementById('projectEmpty');
  const titleEl = document.getElementById('projectTitle');
  const metaEl = document.getElementById('projectMeta');
  const descEl = document.getElementById('projectDesc');
  const galleryEl = document.getElementById('projectGallery');
  const prevLink = document.getElementById('prevLink');
  const nextLink = document.getElementById('nextLink');

  // 读取地址栏 ?id=
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const index = PROJECTS.findIndex((p) => p.id === id);

  // 找不到项目：显示空状态
  if (index === -1) {
    page.hidden = true;
    empty.hidden = false;
    document.title = '项目不存在 — YOUR NAME';
    return;
  }

  const project = PROJECTS[index];

  // ---------- 渲染文字信息 ----------
  document.title = `${project.title} — YOUR NAME`;
  titleEl.textContent = project.title;
  metaEl.textContent = project.meta;
  descEl.textContent = project.desc;

  // ---------- 渲染画廊：封面 + 补充大图 ----------
  galleryEl.innerHTML = '';
  const images = [project.cover, ...(project.gallery || [])].filter(Boolean);
  images.forEach((src, i) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = `${project.title} 作品图 ${i + 1}`;
    img.loading = 'lazy';
    galleryEl.appendChild(img);
  });

  // ---------- 渲染视频（本地 mp4 或外部嵌入） ----------
  if (project.video) {
    if (project.video.type === 'embed') {
      const frame = document.createElement('iframe');
      frame.src = project.video.src;
      frame.title = project.title;
      frame.frameborder = '0';
      frame.allowfullscreen = true;
      galleryEl.appendChild(frame);
    } else {
      const video = document.createElement('video');
      video.controls = true;
      video.src = project.video.src;
      if (project.video.poster) video.poster = project.video.poster;
      video.playsInline = true;
      galleryEl.appendChild(video);
    }
  }

  // ---------- 上一个 / 下一个项目（循环切换） ----------
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  prevLink.href = `project.html?id=${prev.id}`;
  nextLink.href = `project.html?id=${next.id}`;
  prevLink.innerHTML = `← ${prev.title}`;
  nextLink.innerHTML = `${next.title} →`;

  // 切换项目后回到页面顶部
  window.scrollTo(0, 0);
})();
