/* ============================================================
   超级码力 - 交互逻辑脚本 (Enhanced)
   ============================================================ */

// ────────────────────────────────────────────
// 页面切换
// ────────────────────────────────────────────
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(pageId);
  if (target) target.classList.add('active');

  if (pageId === 'page-home') initStarCanvas('star-canvas', 120, 'multi');
  if (pageId === 'page-volunteer-login') initStarCanvas('vol-canvas', 60, 'purple');
  if (pageId === 'page-student-login') {
    initStarCanvas('stu-canvas', 80, 'green');
    initCaptcha();
  }
}

// ────────────────────────────────────────────
// 星空粒子画布
// ────────────────────────────────────────────
const canvasInstances = {};

function initStarCanvas(id, count, theme) {
  if (canvasInstances[id]) {
    canvasInstances[id].destroy();
    delete canvasInstances[id];
  }

  const canvas = document.getElementById(id);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let animId;
  let stars = [];

  const themes = {
    multi:  ['rgba(167,139,250,', 'rgba(96,165,250,',  'rgba(52,211,153,',  'rgba(251,191,36,'],
    purple: ['rgba(167,139,250,', 'rgba(139,92,246,',  'rgba(99,102,241,',  'rgba(196,181,253,'],
    green:  ['rgba(52,211,153,',  'rgba(16,185,129,',  'rgba(56,189,248,',  'rgba(167,243,208,'],
  };
  const palette = themes[theme] || themes.multi;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createStar() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r:  Math.random() * 1.8 + 0.3,
      a:  Math.random(),
      da: (Math.random() - 0.5) * 0.005,
      dx: (Math.random() - 0.5) * 0.15,
      dy: (Math.random() - 0.5) * 0.15,
      color: palette[Math.floor(Math.random() * palette.length)],
    };
  }

  resize();
  for (let i = 0; i < count; i++) stars.push(createStar());

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.x += s.dx; s.y += s.dy;
      s.a += s.da;
      if (s.a < 0.1) s.da =  Math.abs(s.da);
      if (s.a > 1)   s.da = -Math.abs(s.da);
      if (s.x < 0) s.x = canvas.width;
      if (s.x > canvas.width)  s.x = 0;
      if (s.y < 0) s.y = canvas.height;
      if (s.y > canvas.height) s.y = 0;

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.color + s.a.toFixed(2) + ')';
      ctx.fill();

      if (s.r > 1.5 && s.a > 0.8) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = s.color + '0.08)';
        ctx.fill();
      }
    });
    animId = requestAnimationFrame(draw);
  }

  draw();
  window.addEventListener('resize', resize);

  canvasInstances[id] = {
    destroy() {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    }
  };
}

// ────────────────────────────────────────────
// 验证码
// ────────────────────────────────────────────
let currentCaptcha = '';

function initCaptcha() { refreshCaptcha(); }

function refreshCaptcha() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
  currentCaptcha = code;
  const el = document.getElementById('captcha-text');
  if (el) {
    el.textContent = code;
    el.style.letterSpacing = (3 + Math.random() * 3) + 'px';
  }
  const box = document.getElementById('captcha-display');
  if (box) {
    box.style.transform = 'scale(0.95)';
    setTimeout(() => { box.style.transform = ''; }, 150);
  }
}

// ────────────────────────────────────────────
// 密码显示/隐藏
// ────────────────────────────────────────────
function togglePwd(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';
  const eyeIcon = btn.querySelector('.eye-icon');
  if (eyeIcon) {
    eyeIcon.innerHTML = isHidden
      ? `<path fill-rule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clip-rule="evenodd" /><path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />`
      : `<path d="M10 12a2 2 0 100-4 2 2 0 000 4z" /><path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />`;
  }
}

// ────────────────────────────────────────────
// 登录处理
// ────────────────────────────────────────────
function handleLogin(e, role) {
  e.preventDefault();
  const form = e.target;
  const inputs = form.querySelectorAll('.form-input');
  let allFilled = true;

  inputs.forEach(inp => {
    if (!inp.value.trim()) {
      allFilled = false;
      inp.style.borderColor = '#EF4444';
      inp.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.15)';
      setTimeout(() => { inp.style.borderColor = ''; inp.style.boxShadow = ''; }, 2000);
    }
  });

  if (!allFilled) { showToast('请填写所有必填项', 'error'); return; }

  const btn = form.querySelector('.submit-btn');
  const btnText = btn.querySelector('.btn-text');
  const originalText = btnText.textContent;
  btn.disabled = true;
  btnText.textContent = '登录中...';
  btn.style.opacity = '0.8';

  setTimeout(() => {
    btn.disabled = false;
    btnText.textContent = originalText;
    btn.style.opacity = '';
    if (role === 'volunteer') showToast('志愿者登录成功！欢迎回来 😊', 'success');
    else showToast('登录成功！出发去冒险吧 🚀', 'success');
  }, 1500);
}

// ────────────────────────────────────────────
// Toast 通知
// ────────────────────────────────────────────
let toastTimer = null;
function showToast(msg, type = 'info') {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toast-msg');
  if (!toast || !msgEl) return;
  msgEl.textContent = msg;
  toast.style.borderColor = type === 'success'
    ? 'rgba(16,185,129,0.4)'
    : type === 'error'
    ? 'rgba(239,68,68,0.4)'
    : 'rgba(255,255,255,0.1)';
  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

function showRegisterHint() {
  showToast('志愿者申请审核中，请联系管理员', 'info');
}

// ────────────────────────────────────────────
// 数字滚动动画
// ────────────────────────────────────────────
function animateNumbers() {
  document.querySelectorAll('.stu-stat-num').forEach(el => {
    const text = el.textContent;
    const num = parseInt(text.replace(/,/g, ''));
    if (isNaN(num)) return;
    let start = 0;
    const step = num / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= num) { start = num; clearInterval(timer); }
      el.textContent = Math.floor(start).toLocaleString() + (text.includes('+') ? '+' : '');
    }, 25);
  });
}

// ────────────────────────────────────────────
// 波纹点击效果
// ────────────────────────────────────────────
document.addEventListener('click', (e) => {
  const card = e.target.closest('.stu-module-card, .role-card, .module-item');
  if (!card) return;

  const rect = card.getBoundingClientRect();
  const ripple = document.createElement('div');
  const size = Math.max(rect.width, rect.height) * 2;
  ripple.style.cssText = `
    position:absolute; width:${size}px; height:${size}px;
    left:${e.clientX - rect.left - size / 2}px;
    top:${e.clientY - rect.top - size / 2}px;
    background:radial-gradient(circle,rgba(255,255,255,0.15) 0%,transparent 70%);
    border-radius:50%; pointer-events:none;
    transform:scale(0); animation:rippleExpand 0.5s ease forwards; z-index:10;`;

  if (!document.getElementById('ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = '@keyframes rippleExpand { to { transform:scale(1); opacity:0; } }';
    document.head.appendChild(style);
  }
  card.style.position = 'relative';
  card.style.overflow = 'hidden';
  card.appendChild(ripple);
  setTimeout(() => ripple.remove(), 500);
});

document.addEventListener('DOMContentLoaded', () => {
  showPage('page-home');
  document.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('focus', () => input.closest('.input-wrap')?.classList.add('focused'));
    input.addEventListener('blur',  () => input.closest('.input-wrap')?.classList.remove('focused'));
  });
  animateNumbers();
});

// ============================================================
//   志愿者模块弹窗系统
// ============================================================

// ── 弹窗开关 ──────────────────────────────────
function openVolModule(type) {
  const overlay = document.getElementById('vol-modal-overlay');
  const content = document.getElementById('vol-modal-content');
  if (!overlay || !content) return;

  const renderers = {
    duration:    renderDurationModule,
    courses:     renderCoursesModule,
    help:        renderHelpModule,
    leaderboard: renderLeaderboardModule,
    forum:       renderForumModule,
    skills:      renderSkillsModule,
  };

  const renderer = renderers[type];
  if (renderer) {
    content.innerHTML = renderer();
    overlay.classList.add('open');
    // 触发进场动画
    if (type === 'duration') setTimeout(() => renderBars(), 50);
    if (type === 'leaderboard') {
      document.querySelectorAll('.lb-tab').forEach((t, i) => {
        t.onclick = () => switchLeaderboard(i === 0 ? 'duration' : 'answer');
      });
    }
  }
}

function closeVolModal(e) {
  if (e.target === document.getElementById('vol-modal-overlay')) closeVolModalDirect();
}
function closeVolModalDirect() {
  document.getElementById('vol-modal-overlay')?.classList.remove('open');
}

// ESC 关闭
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeVolModalDirect();
});

// ──────────────────────────────────────────────
// 模块1 - 志愿时长统计
// ──────────────────────────────────────────────
// 模拟数据
const durationData = {
  months: ['1月','2月','3月','4月','5月','6月','7月'],
  upload:  [12, 18, 15, 22, 20, 28, 25],   // 上传视频时长(小时)
  offline: [8,  14,  10, 16, 12, 20, 18],   // 线下授课时长(小时)
};

function renderDurationModule() {
  const totalUpload  = durationData.upload.reduce((a, b) => a + b, 0);
  const totalOffline = durationData.offline.reduce((a, b) => a + b, 0);
  const totalAll     = totalUpload + totalOffline;

  return `
  <div class="mod-header">
    <div class="mod-header-icon">
      <svg viewBox="0 0 24 24" fill="none" width="26" height="26">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" stroke="#A78BFA" stroke-width="1.5"/>
        <path d="M12 6v6l4 2" stroke="#A78BFA" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    </div>
    <div>
      <h2>志愿时长统计</h2>
      <p>记录你每一份付出与贡献</p>
    </div>
  </div>

  <div class="duration-summary">
    <div class="dur-stat-card">
      <div class="dur-stat-num">${totalAll}</div>
      <div class="dur-stat-unit">总志愿时长（小时）</div>
    </div>
    <div class="dur-stat-card">
      <div class="dur-stat-num">${totalUpload}</div>
      <div class="dur-stat-unit">视频上传时长（小时）</div>
    </div>
    <div class="dur-stat-card">
      <div class="dur-stat-num">${totalOffline}</div>
      <div class="dur-stat-unit">线下授课时长（小时）</div>
    </div>
  </div>

  <div class="chart-section">
    <div class="chart-section-title">上传课程视频时长（近7个月）</div>
    <div class="bar-chart" id="upload-chart">
      ${durationData.months.map((m, i) => `
        <div class="bar-wrap">
          <div class="bar-col upload-bar" id="bar-upload-${i}"
               data-val="${durationData.upload[i]}h"
               style="height:0" title="${m}: ${durationData.upload[i]}小时"></div>
          <div class="bar-label">${m}</div>
        </div>
      `).join('')}
    </div>
    <div class="chart-legend">
      <div class="legend-item"><div class="legend-dot legend-upload"></div>上传视频时长 (小时)</div>
    </div>
  </div>

  <div class="chart-section">
    <div class="chart-section-title">线下授课时长（近7个月）</div>
    <div class="bar-chart" id="offline-chart">
      ${durationData.months.map((m, i) => `
        <div class="bar-wrap">
          <div class="bar-col offline-bar" id="bar-offline-${i}"
               data-val="${durationData.offline[i]}h"
               style="height:0" title="${m}: ${durationData.offline[i]}小时"></div>
          <div class="bar-label">${m}</div>
        </div>
      `).join('')}
    </div>
    <div class="chart-legend">
      <div class="legend-item"><div class="legend-dot legend-offline"></div>线下授课时长 (小时)</div>
    </div>
  </div>
  `;
}

function renderBars() {
  const maxUpload  = Math.max(...durationData.upload);
  const maxOffline = Math.max(...durationData.offline);
  const chartH = 128; // px 可用高度

  durationData.months.forEach((m, i) => {
    const ub = document.getElementById(`bar-upload-${i}`);
    const ob = document.getElementById(`bar-offline-${i}`);
    if (ub) {
      const h = Math.round((durationData.upload[i] / maxUpload) * chartH);
      setTimeout(() => { ub.style.height = h + 'px'; }, i * 60);
    }
    if (ob) {
      const h = Math.round((durationData.offline[i] / maxOffline) * chartH);
      setTimeout(() => { ob.style.height = h + 'px'; }, i * 60);
    }
  });
}

// ──────────────────────────────────────────────
// 模块2 - 我的课程
// ──────────────────────────────────────────────
let courseList = [
  { id: 1, emoji: '🤖', title: 'Scratch入门：制作你的第一个动画', age: '6-8岁', subject: 'AI编程基础', duration: 45, date: '2026-03-15', views: 312 },
  { id: 2, emoji: '🚗', title: '智能小车循迹算法详解', age: '10-12岁', subject: '智能车编程', duration: 60, date: '2026-03-28', views: 198 },
  { id: 3, emoji: '🎨', title: '3D建模从零开始 — TinkerCAD实战', age: '8-10岁', subject: '3D打印', duration: 50, date: '2026-04-02', views: 245 },
];

function renderCoursesModule() {
  return `
  <div class="mod-header">
    <div class="mod-header-icon">
      <svg viewBox="0 0 24 24" fill="none" width="26" height="26">
        <rect x="3" y="3" width="7" height="7" rx="1" stroke="#A78BFA" stroke-width="1.5"/>
        <rect x="14" y="3" width="7" height="7" rx="1" stroke="#A78BFA" stroke-width="1.5"/>
        <rect x="3" y="14" width="7" height="7" rx="1" stroke="#A78BFA" stroke-width="1.5"/>
        <path d="M17.5 14v7M14 17.5h7" stroke="#A78BFA" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    </div>
    <div>
      <h2>我的课程</h2>
      <p>管理和上传你的教学视频内容</p>
    </div>
  </div>

  <div class="courses-toolbar">
    <div class="courses-stats">
      <span class="cstat">课程数 <strong>${courseList.length}</strong></span>
      <span class="cstat">总时长 <strong>${courseList.reduce((a,c)=>a+c.duration,0)}</strong> 分钟</span>
    </div>
    <button class="btn-upload-trigger" onclick="toggleUploadPanel()">
      <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
        <path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clip-rule="evenodd" />
      </svg>
      上传新课程
    </button>
  </div>

  <div class="upload-panel" id="upload-panel">
    <div class="upload-drop-zone" onclick="document.getElementById('video-file-input').click()">
      <input type="file" id="video-file-input" accept="video/*" onchange="handleVideoFile(this)" />
      <div class="upload-drop-icon">
        <svg viewBox="0 0 48 48" fill="none" width="48" height="48">
          <circle cx="24" cy="24" r="22" fill="rgba(124,58,237,0.1)" stroke="rgba(124,58,237,0.4)" stroke-width="1.5" stroke-dasharray="4 3"/>
          <path d="M24 14v14M18 20l6-6 6 6" stroke="#A78BFA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M16 34h16" stroke="#A78BFA" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="upload-drop-title">点击选择视频文件 或拖拽至此</div>
      <div class="upload-drop-sub">支持 MP4、MOV、AVI · 系统将自动读取视频时长</div>
    </div>

    <div class="upload-meta-row" id="video-meta-row" style="display:none">
      <div class="upload-meta-item">📹 文件名：<strong id="meta-filename">—</strong></div>
      <div class="upload-meta-item">⏱ 视频时长：<strong id="meta-duration">—</strong></div>
      <div class="upload-meta-item">📦 文件大小：<strong id="meta-size">—</strong></div>
      <div class="upload-meta-item">📅 上传日期：<strong id="meta-date">${new Date().toLocaleDateString('zh-CN')}</strong></div>
    </div>

    <div class="upload-form-grid">
      <div class="form-group">
        <label class="form-label">课程标题</label>
        <input type="text" class="form-input" id="course-title-input" placeholder="请输入课程标题" />
      </div>
      <div class="form-group">
        <label class="form-label">适配年龄范围</label>
        <select class="form-select" id="age-range-select">
          <option value="">请选择年龄段</option>
          <option value="4-6岁">4-6岁（幼儿园）</option>
          <option value="6-8岁">6-8岁（小学低年级）</option>
          <option value="8-10岁">8-10岁（小学中年级）</option>
          <option value="10-12岁">10-12岁（小学高年级）</option>
          <option value="12-15岁">12-15岁（初中）</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">课程主题</label>
        <select class="form-select" id="course-subject-select">
          <option value="">请选择主题</option>
          <option value="AI编程基础">AI编程基础</option>
          <option value="Scratch编程">Scratch编程</option>
          <option value="Python入门">Python入门</option>
          <option value="智能车编程">智能车编程</option>
          <option value="3D打印">3D打印</option>
          <option value="机器人">机器人</option>
          <option value="算法思维">算法思维</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">预计课时（分钟）</label>
        <input type="number" class="form-input" id="manual-duration" placeholder="视频时长将自动填入" min="1" />
      </div>
      <div class="form-group full">
        <label class="form-label">志愿者简介（本课程背景说明）</label>
        <textarea class="form-textarea" id="course-intro" placeholder="简要介绍本课程的教学目标、主要内容、适合哪类学生学习..."></textarea>
      </div>
    </div>

    <button class="btn-submit-upload" onclick="submitCourse()">
      确认上传课程
    </button>
  </div>

  <div class="course-list" id="course-list">
    ${courseList.map(c => renderCourseCard(c)).join('')}
  </div>
  `;
}

function renderCourseCard(c) {
  return `
  <div class="course-card" id="course-${c.id}">
    <div class="course-thumb">${c.emoji}</div>
    <div class="course-info">
      <div class="course-title">${c.title}</div>
      <div class="course-meta">
        <span class="course-tag">${c.age}</span>
        <span class="course-tag">${c.subject}</span>
      </div>
      <div class="course-duration">⏱ ${c.duration} 分钟 &nbsp;·&nbsp; 📅 ${c.date} &nbsp;·&nbsp; 👁 ${c.views} 次观看</div>
    </div>
    <button onclick="deleteCourse(${c.id})" style="background:none;border:none;color:var(--text-dim);cursor:pointer;padding:6px;border-radius:6px;transition:all 0.2s;flex-shrink:0" title="删除课程">
      <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
        <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
      </svg>
    </button>
  </div>`;
}

function toggleUploadPanel() {
  const panel = document.getElementById('upload-panel');
  if (!panel) return;
  panel.classList.toggle('visible');
}

function handleVideoFile(input) {
  const file = input.files[0];
  if (!file) return;
  const metaRow = document.getElementById('video-meta-row');
  if (metaRow) metaRow.style.display = 'flex';

  document.getElementById('meta-filename').textContent = file.name.length > 28 ? file.name.slice(0, 28) + '...' : file.name;
  document.getElementById('meta-size').textContent = (file.size / 1024 / 1024).toFixed(1) + ' MB';
  document.getElementById('meta-date').textContent = new Date().toLocaleDateString('zh-CN');

  // 读取视频时长
  const video = document.createElement('video');
  video.preload = 'metadata';
  video.src = URL.createObjectURL(file);
  video.onloadedmetadata = () => {
    const mins = Math.round(video.duration / 60);
    const secs = Math.round(video.duration % 60);
    document.getElementById('meta-duration').textContent =
      (mins > 0 ? mins + ' 分 ' : '') + secs + ' 秒';
    // 自动填入课时
    const manualInput = document.getElementById('manual-duration');
    if (manualInput) manualInput.value = mins > 0 ? mins : 1;
    URL.revokeObjectURL(video.src);
  };
}

function submitCourse() {
  const title    = document.getElementById('course-title-input')?.value.trim();
  const age      = document.getElementById('age-range-select')?.value;
  const subject  = document.getElementById('course-subject-select')?.value;
  const duration = parseInt(document.getElementById('manual-duration')?.value) || 0;

  if (!title || !age || !subject) {
    showToast('请填写课程标题、年龄范围和主题', 'error'); return;
  }

  const emojis = ['📱','💻','🤖','🎮','🚀','🎨','🔬','⚡'];
  const newCourse = {
    id: Date.now(),
    emoji: emojis[Math.floor(Math.random() * emojis.length)],
    title, age, subject,
    duration: duration || 30,
    date: new Date().toLocaleDateString('zh-CN').replace(/\//g, '-'),
    views: 0,
  };
  courseList.unshift(newCourse);

  const listEl = document.getElementById('course-list');
  if (listEl) {
    const el = document.createElement('div');
    el.innerHTML = renderCourseCard(newCourse);
    const card = el.firstElementChild;
    card.style.opacity = '0'; card.style.transform = 'translateY(-10px)';
    listEl.prepend(card);
    setTimeout(() => { card.style.transition = 'all 0.4s ease'; card.style.opacity = '1'; card.style.transform = ''; }, 20);
  }

  document.getElementById('upload-panel')?.classList.remove('visible');
  showToast('课程上传成功！🎉', 'success');

  // 更新统计
  document.querySelector('.courses-toolbar .cstat:first-child strong').textContent = courseList.length;
  document.querySelector('.courses-toolbar .cstat:last-child strong').textContent = courseList.reduce((a,c)=>a+c.duration,0);
}

function deleteCourse(id) {
  const card = document.getElementById(`course-${id}`);
  if (card) { card.style.opacity = '0'; card.style.transform = 'translateX(20px)'; setTimeout(() => card.remove(), 300); }
  courseList = courseList.filter(c => c.id !== id);
  showToast('已删除课程', 'info');
}

// ──────────────────────────────────────────────
// 模块3 - 我的帮助
// ──────────────────────────────────────────────
let helpReplies = [
  { id: 1, tag: 'AI编程', question: '为什么我的 Scratch 小猫不会跳跃，明明已经按了空格键？', answer: '你好！请检查"按下空格键"事件是否挂载在角色上，还有跳跃的 Y 坐标变化方向——向上应该是增加 Y 值。试试加一个"等待 0.3 秒"后再还原位置，效果会更自然。', time: '2026-04-05 14:22', likes: 12, myLiked: false },
  { id: 2, tag: '智能车', question: '智能小车在转弯时总是偏一边，巡线传感器应该如何校准？', answer: '传感器偏差问题可以通过"阈值校准"来解决。把小车放在白线上，读取两个传感器的ADC值并取平均，以此作为基准值。建议每次使用前重新校准一次，光线变化会影响读数。', time: '2026-04-06 09:15', likes: 8, myLiked: false },
  { id: 3, tag: '3D打印', question: '用 TinkerCAD 设计的模型导出 STL 后，在切片软件里出现了很多孔洞，怎么修复？', answer: '这通常是模型存在"非流形几何体"导致的。在 TinkerCAD 中，确保所有实体是完整合并的，不要有悬空的面片。可以用 Meshmixer 的 Analysis > Inspector 功能自动检测和修复。', time: '2026-04-06 16:40', likes: 15, myLiked: true },
  { id: 4, tag: 'Python', question: 'Python 的 for 循环和 while 循环有什么区别，什么时候用哪个？', answer: '简单来说：当你知道循环次数时用 for（如遍历列表、重复固定次数），当你不确定循环次数、只知道结束条件时用 while。新手推荐先掌握 for，更不容易写出死循环。', time: '2026-04-07 10:08', likes: 22, myLiked: false },
];

function renderHelpModule() {
  const totalReplies = helpReplies.length;
  const totalLikes   = helpReplies.reduce((a,r)=>a+r.likes,0);

  return `
  <div class="mod-header">
    <div class="mod-header-icon">
      <svg viewBox="0 0 24 24" fill="none" width="26" height="26">
        <path d="M8 12l3 3 5-6" stroke="#F59E0B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="#A78BFA" stroke-width="1.5"/>
      </svg>
    </div>
    <div>
      <h2>我的帮助</h2>
      <p>你对学生的每一次解答都弥足珍贵</p>
    </div>
  </div>

  <div class="help-stats-row">
    <div class="help-stat-card">
      <div class="help-stat-num">${totalReplies}</div>
      <div class="help-stat-label">总回帖数</div>
    </div>
    <div class="help-stat-card">
      <div class="help-stat-num">${totalLikes}</div>
      <div class="help-stat-label">获赞总数</div>
    </div>
    <div class="help-stat-card">
      <div class="help-stat-num">${Math.round(totalLikes / totalReplies * 10) / 10}</div>
      <div class="help-stat-label">平均获赞</div>
    </div>
    <div class="help-stat-card">
      <div class="help-stat-num">98%</div>
      <div class="help-stat-label">好评率</div>
    </div>
  </div>

  <div class="reply-list">
    ${helpReplies.map(r => `
    <div class="reply-card" id="reply-card-${r.id}">
      <div class="reply-question">
        <span class="reply-question-tag">${r.tag}</span>
        ${r.question}
      </div>
      <div class="reply-answer">${r.answer}</div>
      <div class="reply-footer">
        <span class="reply-time">回复时间：${r.time}</span>
        <div class="reply-actions">
          <button class="reply-action-btn ${r.myLiked ? 'liked' : ''}" onclick="toggleHelpLike(${r.id}, this)">
            <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14">
              <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
            </svg>
            <span id="help-like-${r.id}">${r.likes}</span>
          </button>
          <button class="reply-action-btn">
            <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14">
              <path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clip-rule="evenodd" />
            </svg>
            追加回复
          </button>
        </div>
      </div>
    </div>
    `).join('')}
  </div>
  `;
}

function toggleHelpLike(id, btn) {
  const reply = helpReplies.find(r => r.id === id);
  if (!reply) return;
  reply.myLiked = !reply.myLiked;
  reply.likes += reply.myLiked ? 1 : -1;
  btn.classList.toggle('liked', reply.myLiked);
  document.getElementById(`help-like-${id}`).textContent = reply.likes;
}

// ──────────────────────────────────────────────
// 模块4 - 贡献榜
// ──────────────────────────────────────────────
const lbData = {
  duration: [
    { name: '张明辉', avatar: '👨‍💻', val: 128, unit: '小时', sub: '已服务 3 年' },
    { name: '李晓雪', avatar: '👩‍🏫', val: 115, unit: '小时', sub: '已服务 2 年' },
    { name: '王大勇', avatar: '🧑‍💻', val: 98,  unit: '小时', sub: '已服务 4 年' },
    { name: '赵文静', avatar: '👩‍💻', val: 87,  unit: '小时', sub: '已服务 1 年' },
    { name: '陈浩然', avatar: '🧑‍🏫', val: 76,  unit: '小时', sub: '已服务 2 年' },
    { name: '你（我）', avatar: '⭐', val: 63,  unit: '小时', sub: '当前榜位' },
    { name: '刘子涵', avatar: '👦', val: 54,  unit: '小时', sub: '已服务 1 年' },
  ],
  answer: [
    { name: '李晓雪', avatar: '👩‍🏫', val: 342, unit: '条', sub: '好评率 99%' },
    { name: '陈浩然', avatar: '🧑‍🏫', val: 289, unit: '条', sub: '好评率 97%' },
    { name: '张明辉', avatar: '👨‍💻', val: 256, unit: '条', sub: '好评率 98%' },
    { name: '你（我）', avatar: '⭐', val: 215, unit: '条', sub: '当前榜位' },
    { name: '王大勇', avatar: '🧑‍💻', val: 198, unit: '条', sub: '好评率 96%' },
    { name: '赵文静', avatar: '👩‍💻', val: 167, unit: '条', sub: '好评率 95%' },
    { name: '刘子涵', avatar: '👦', val: 143, unit: '条', sub: '好评率 94%' },
  ]
};

let currentLbType = 'duration';

function renderLeaderboardModule() {
  return `
  <div class="mod-header">
    <div class="mod-header-icon">
      <svg viewBox="0 0 24 24" fill="none" width="26" height="26">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="#F59E0B" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>
    </div>
    <div>
      <h2>贡献榜</h2>
      <p>感谢每一位志愿者的付出与奉献</p>
    </div>
  </div>

  <div class="lb-tabs">
    <button class="lb-tab active" id="lb-tab-duration" onclick="switchLeaderboard('duration')">
      🕐 时长榜（上传视频时长）
    </button>
    <button class="lb-tab" id="lb-tab-answer" onclick="switchLeaderboard('answer')">
      💬 解答榜（回帖数量）
    </button>
  </div>

  <div class="lb-table" id="lb-table">
    ${renderLbRows('duration')}
  </div>
  `;
}

function renderLbRows(type) {
  return lbData[type].map((item, i) => {
    const rankClass = i === 0 ? 'rank-1' : i === 1 ? 'rank-2' : i === 2 ? 'rank-3' : 'rank-n';
    const medals = ['🥇','🥈','🥉'];
    const isMe = item.name.includes('你（我）');
    return `
    <div class="lb-row" style="${isMe ? 'background:rgba(124,58,237,0.12);border-color:rgba(124,58,237,0.4)' : ''}">
      <div class="lb-rank ${rankClass}">${i < 3 ? medals[i] : i + 1}</div>
      <div class="lb-avatar" style="background:rgba(124,58,237,0.15)">${item.avatar}</div>
      <div style="flex:1">
        <div class="lb-name" style="${isMe ? 'color:#A78BFA' : ''}">${item.name}${isMe ? ' ← 你' : ''}</div>
        <div class="lb-sub">${item.sub}</div>
      </div>
      <div style="text-align:right">
        <div class="lb-value">${item.val}</div>
        <div class="lb-unit">${item.unit}</div>
      </div>
    </div>`;
  }).join('');
}

function switchLeaderboard(type) {
  currentLbType = type;
  document.getElementById('lb-tab-duration')?.classList.toggle('active', type === 'duration');
  document.getElementById('lb-tab-answer')?.classList.toggle('active', type === 'answer');
  const tableEl = document.getElementById('lb-table');
  if (tableEl) {
    tableEl.style.opacity = '0';
    setTimeout(() => {
      tableEl.innerHTML = renderLbRows(type);
      tableEl.style.transition = 'opacity 0.3s ease';
      tableEl.style.opacity = '1';
    }, 150);
  }
}

// ──────────────────────────────────────────────
// 模块5 - 志愿者论坛
// ──────────────────────────────────────────────
let forumPosts = [
  {
    id: 1, author: '张明辉', avatar: '👨‍💻', time: '2026-04-06 10:20',
    cat: '教学心得', title: '分享：如何让小学生爱上 Python？我的5个秘诀',
    preview: '教了三年编程，发现让孩子有成就感是最关键的。第一节课就让他们做出一个会说话的程序，比讲语法有效一百倍…',
    likes: 34, bookmarks: 12, comments: [
      { author: '李晓雪', avatar: '👩‍🏫', text: '太认同了！游戏化教学效果最好', time: '2小时前' },
      { author: '陈浩然', avatar: '🧑‍🏫', text: '请问第3个秘诀可以详细说说吗？', time: '1小时前' },
    ],
    liked: false, bookmarked: false, showComments: false, views: 156,
  },
  {
    id: 2, author: '李晓雪', avatar: '👩‍🏫', time: '2026-04-05 15:45',
    cat: '资源共享', title: '免费教具推荐：适合6-9岁的Scratch配套练习册（附PDF）',
    preview: '整理了一套和Scratch官方课程配套的练习题，包含基础概念检验、创意小项目和趣味挑战三个部分。适合课后巩固使用…',
    likes: 58, bookmarks: 31, comments: [
      { author: '王大勇', avatar: '🧑‍💻', text: '感谢分享！已收藏', time: '昨天' },
    ],
    liked: true, bookmarked: true, showComments: false, views: 312,
  },
  {
    id: 3, author: '赵文静', avatar: '👩‍💻', time: '2026-04-04 09:30',
    cat: '问题讨论', title: '遇到问题：如何应对上课时注意力不集中的孩子？',
    preview: '最近带了一个10人小班，其中有2-3个孩子很容易走神，试过很多方法效果都有限。有没有老师有好的经验可以分享？',
    likes: 22, bookmarks: 8, comments: [],
    liked: false, bookmarked: false, showComments: false, views: 89,
  },
];

let forumFilter = 'all';

function renderForumModule() {
  return `
  <div class="mod-header">
    <div class="mod-header-icon">
      <svg viewBox="0 0 24 24" fill="none" width="26" height="26">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="#A78BFA" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>
    </div>
    <div>
      <h2>志愿者论坛</h2>
      <p>交流教学经验 · 共同成长</p>
    </div>
  </div>

  <div class="forum-toolbar">
    <div class="forum-filter">
      <button class="forum-filter-btn ${forumFilter==='all'?'active':''}" onclick="filterForum('all')">全部</button>
      <button class="forum-filter-btn ${forumFilter==='教学心得'?'active':''}" onclick="filterForum('教学心得')">教学心得</button>
      <button class="forum-filter-btn ${forumFilter==='资源共享'?'active':''}" onclick="filterForum('资源共享')">资源共享</button>
      <button class="forum-filter-btn ${forumFilter==='问题讨论'?'active':''}" onclick="filterForum('问题讨论')">问题讨论</button>
    </div>
    <button class="btn-new-post" onclick="toggleNewPostPanel()">
      <svg viewBox="0 0 20 20" fill="currentColor" width="15" height="15">
        <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
      </svg>
      发新帖
    </button>
  </div>

  <div class="new-post-panel" id="new-post-panel">
    <div class="new-post-title">📝 发布新帖子</div>
    <select class="form-select" id="post-cat-select" style="margin-bottom:10px">
      <option value="教学心得">教学心得</option>
      <option value="资源共享">资源共享</option>
      <option value="问题讨论">问题讨论</option>
    </select>
    <input type="text" class="new-post-input" id="post-title-input" placeholder="帖子标题（简短有力）" />
    <textarea class="form-textarea" id="post-content-input" placeholder="详细描述你的分享内容或问题..." style="margin-bottom:12px;min-height:90px"></textarea>
    <div class="new-post-footer">
      <button class="btn-post-cancel" onclick="toggleNewPostPanel()">取消</button>
      <button class="btn-post-submit" onclick="submitPost()">发布帖子</button>
    </div>
  </div>

  <div class="post-list" id="post-list">
    ${getFilteredPosts().map(p => renderPostCard(p)).join('')}
  </div>
  `;
}

function getFilteredPosts() {
  return forumFilter === 'all' ? forumPosts : forumPosts.filter(p => p.cat === forumFilter);
}

function renderPostCard(p) {
  return `
  <div class="post-card" id="post-${p.id}">
    <div class="post-header">
      <div class="post-avatar">${p.avatar}</div>
      <div>
        <div class="post-author">${p.author}</div>
        <div class="post-time">${p.time}</div>
      </div>
      <div class="post-cat-badge">${p.cat}</div>
    </div>
    <div class="post-title">${p.title}</div>
    <div class="post-preview">${p.preview}</div>
    <div class="post-footer">
      <button class="post-action-btn ${p.liked?'liked':''}" onclick="togglePostLike(${p.id}, this)">
        <svg viewBox="0 0 20 20" fill="currentColor" width="13" height="13">
          <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
        </svg>
        <span id="post-like-val-${p.id}">${p.likes}</span>
      </button>
      <button class="post-action-btn ${p.bookmarked?'bookmarked':''}" onclick="togglePostBookmark(${p.id}, this)">
        <svg viewBox="0 0 20 20" fill="currentColor" width="13" height="13">
          <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
        </svg>
        <span id="post-bm-val-${p.id}">${p.bookmarks}</span>
      </button>
      <button class="post-action-btn" onclick="toggleComments(${p.id})">
        <svg viewBox="0 0 20 20" fill="currentColor" width="13" height="13">
          <path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clip-rule="evenodd" />
        </svg>
        <span id="post-cmt-val-${p.id}">${p.comments.length}</span> 评论
      </button>
      <div class="post-views">👁 ${p.views}</div>
    </div>
    <div class="post-comments ${p.showComments?'open':''}" id="post-comments-${p.id}">
      ${p.comments.map(c => `
      <div class="comment-item">
        <div class="comment-avatar">${c.avatar}</div>
        <div class="comment-body">
          <span class="comment-author">${c.author}：</span>
          <span class="comment-text">${c.text}</span>
          <div class="comment-time">${c.time}</div>
        </div>
      </div>`).join('')}
      <div class="comment-input-row">
        <input type="text" class="comment-input" id="cmt-input-${p.id}" placeholder="写下你的回复..." />
        <button class="btn-send-comment" onclick="sendComment(${p.id})">发送</button>
      </div>
    </div>
  </div>`;
}

function toggleNewPostPanel() {
  document.getElementById('new-post-panel')?.classList.toggle('visible');
}

function submitPost() {
  const cat     = document.getElementById('post-cat-select')?.value;
  const title   = document.getElementById('post-title-input')?.value.trim();
  const content = document.getElementById('post-content-input')?.value.trim();
  if (!title) { showToast('请输入帖子标题', 'error'); return; }
  if (!content) { showToast('请输入帖子内容', 'error'); return; }

  const newPost = {
    id: Date.now(), author: '我', avatar: '⭐',
    time: new Date().toLocaleString('zh-CN').slice(0, 16),
    cat, title, preview: content.slice(0, 100) + (content.length > 100 ? '…' : ''),
    likes: 0, bookmarks: 0, comments: [],
    liked: false, bookmarked: false, showComments: false, views: 1,
  };
  forumPosts.unshift(newPost);

  const listEl = document.getElementById('post-list');
  if (listEl) {
    const el = document.createElement('div');
    el.innerHTML = renderPostCard(newPost);
    const card = el.firstElementChild;
    card.style.opacity = '0'; card.style.transform = 'translateY(-10px)';
    listEl.prepend(card);
    setTimeout(() => { card.style.transition = 'all 0.4s ease'; card.style.opacity = '1'; card.style.transform = ''; }, 20);
  }

  document.getElementById('new-post-panel')?.classList.remove('visible');
  document.getElementById('post-title-input').value = '';
  document.getElementById('post-content-input').value = '';
  showToast('帖子发布成功！✨', 'success');
}

function filterForum(type) {
  forumFilter = type;
  const listEl = document.getElementById('post-list');
  if (!listEl) return;
  document.querySelectorAll('.forum-filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.trim() === type || (type === 'all' && btn.textContent.trim() === '全部'));
  });
  listEl.style.opacity = '0';
  setTimeout(() => {
    listEl.innerHTML = getFilteredPosts().map(p => renderPostCard(p)).join('');
    listEl.style.transition = 'opacity 0.3s ease';
    listEl.style.opacity = '1';
  }, 150);
}

function togglePostLike(id, btn) {
  const post = forumPosts.find(p => p.id === id);
  if (!post) return;
  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  btn.classList.toggle('liked', post.liked);
  document.getElementById(`post-like-val-${id}`).textContent = post.likes;
}

function togglePostBookmark(id, btn) {
  const post = forumPosts.find(p => p.id === id);
  if (!post) return;
  post.bookmarked = !post.bookmarked;
  post.bookmarks += post.bookmarked ? 1 : -1;
  btn.classList.toggle('bookmarked', post.bookmarked);
  document.getElementById(`post-bm-val-${id}`).textContent = post.bookmarks;
  showToast(post.bookmarked ? '已收藏帖子 ⭐' : '已取消收藏', 'info');
}

function toggleComments(id) {
  const post = forumPosts.find(p => p.id === id);
  if (!post) return;
  post.showComments = !post.showComments;
  document.getElementById(`post-comments-${id}`)?.classList.toggle('open', post.showComments);
}

function sendComment(id) {
  const input = document.getElementById(`cmt-input-${id}`);
  const text = input?.value.trim();
  if (!text) return;
  const post = forumPosts.find(p => p.id === id);
  if (!post) return;

  const newComment = { author: '我', avatar: '⭐', text, time: '刚刚' };
  post.comments.push(newComment);

  const commentsEl = document.getElementById(`post-comments-${id}`);
  const inputRow = commentsEl?.querySelector('.comment-input-row');
  if (commentsEl && inputRow) {
    const el = document.createElement('div');
    el.innerHTML = `
    <div class="comment-item" style="opacity:0;transform:translateY(-6px);transition:all 0.3s ease">
      <div class="comment-avatar">${newComment.avatar}</div>
      <div class="comment-body">
        <span class="comment-author">${newComment.author}：</span>
        <span class="comment-text">${newComment.text}</span>
        <div class="comment-time">${newComment.time}</div>
      </div>
    </div>`;
    const card = el.firstElementChild;
    commentsEl.insertBefore(card, inputRow);
    setTimeout(() => { card.style.opacity = '1'; card.style.transform = ''; }, 20);
  }

  input.value = '';
  document.getElementById(`post-cmt-val-${id}`).textContent = post.comments.length;
  showToast('评论发送成功！', 'success');
}

// ──────────────────────────────────────────────
// 模块6 - 技能强化中心
// ──────────────────────────────────────────────
function renderSkillsModule() {
  return `
  <div class="mod-header">
    <div class="mod-header-icon">
      <svg viewBox="0 0 24 24" fill="none" width="26" height="26">
        <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" stroke="#A78BFA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
    <div>
      <h2>技能强化中心</h2>
      <p>提升你的教学能力与专业技能</p>
    </div>
  </div>

  <div class="skills-coming">
    <div class="skills-coming-icon">🚧</div>
    <h3>敬请期待</h3>
    <p>
      技能强化中心正在全力建设中，即将为志愿者们带来
      <strong style="color:#A78BFA">结构化课程体系</strong>、
      <strong style="color:#60A5FA">教学能力测评</strong>与
      <strong style="color:#34D399">专业认证徽章</strong>等功能。
      <br/><br/>
      感谢你的耐心等待，好东西正在路上！
    </p>
    <div class="skills-coming-tags">
      <span class="skills-tag">📚 编程教学方法论</span>
      <span class="skills-tag">🎯 儿童认知心理学</span>
      <span class="skills-tag">🤖 AI工具应用</span>
      <span class="skills-tag">🏆 教学认证体系</span>
      <span class="skills-tag">🎥 视频制作技巧</span>
      <span class="skills-tag">📊 学习效果评估</span>
    </div>
    <div class="skills-progress-bar">
      <div class="skills-progress-fill"></div>
    </div>
    <div class="skills-progress-text">开发进度 35%</div>
  </div>
  `;
}

// ============================================================
//   学生模块弹窗系统
// ============================================================

// ── 弹窗开关 ──────────────────────────────────
function openStuModule(type) {
  const overlay = document.getElementById('stu-modal-overlay');
  const content = document.getElementById('stu-modal-content');
  if (!overlay || !content) return;

  // 模块渲染器映射
  const renderers = {
    ai: () => renderStuCourseModule('ai'),
    '3d': () => renderStuCourseModule('3d'),
    car: () => renderStuCourseModule('car'),
    ladder: renderLadderModule,
    practice: renderPracticeModule,
    team: renderTeamModule,
    stats: renderStatsModule,
    spirit: renderSpiritModule,
  };

  const renderer = renderers[type];
  if (renderer) {
    content.innerHTML = renderer();
    overlay.classList.add('open');
    
    // 初始化子Tab事件（如果是课程类模块）
    if (['ai', '3d', 'car'].includes(type)) {
      setTimeout(() => initSubTabs(type), 50);
    }
  }
}

function closeStuModal(e) {
  if (e.target === document.getElementById('stu-modal-overlay')) closeStuModalDirect();
}
function closeStuModalDirect() {
  document.getElementById('stu-modal-overlay')?.classList.remove('open');
  // 关闭积木弹窗（如果打开）
  document.getElementById('block-puzzle-overlay')?.classList.remove('open');
}

// ── 子Tab切换 ──────────────────────────────────
let currentSubTab = 'courses';
let currentCourseType = 'ai';

function initSubTabs(type) {
  currentCourseType = type;
  currentSubTab = 'courses';
  
  document.querySelectorAll('.stu-sub-tab').forEach(tab => {
    tab.onclick = () => switchSubTab(tab.dataset.tab);
  });
  
  // 初始化课程搜索
  const searchBtn = document.getElementById('cc-search-btn');
  if (searchBtn) searchBtn.onclick = filterCourses;
}

function switchSubTab(tab) {
  currentSubTab = tab;
  document.querySelectorAll('.stu-sub-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tab);
  });
  
  const contentArea = document.getElementById('stu-sub-content');
  if (!contentArea) return;
  
  contentArea.style.opacity = '0';
  setTimeout(() => {
    if (tab === 'courses') {
      contentArea.innerHTML = renderCourseCenter();
    } else if (tab === 'levels') {
      contentArea.innerHTML = renderLevelTraining();
    } else if (tab === 'forum') {
      contentArea.innerHTML = renderStuForum();
    }
    contentArea.style.transition = 'opacity 0.3s ease';
    contentArea.style.opacity = '1';
    
    // 重新绑定事件
    if (tab === 'courses') {
      document.getElementById('cc-search-btn').onclick = filterCourses;
    } else if (tab === 'levels') {
      initLevelCards();
    } else if (tab === 'forum') {
      initForumTags();
    }
  }, 150);
}

// ── AI/3D/智能车 模块主渲染 ──────────────────────────────────
function renderStuCourseModule(type) {
  const titles = { ai: 'AI编程', '3d': '3D打印', car: '智能车编程' };
  const colors = { ai: '#10B981', '3d': '#F59E0B', car: '#A78BFA' };
  
  return `
  <div class="stu-mod-header" style="border-color:${colors[type]}33">
    <div class="stu-mod-header-icon" style="background:${colors[type]}15;color:${colors[type]}">
      ${type === 'ai' ? '🤖' : type === '3d' ? '🎨' : '🚗'}
    </div>
    <div>
      <h2 style="color:${colors[type]}">${titles[type]}</h2>
      <p>探索${titles[type]}的奇妙世界</p>
    </div>
  </div>
  
  <div class="stu-sub-tabs">
    <button class="stu-sub-tab active" data-tab="courses">
      <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
        <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z"/>
      </svg>
      课程中心
    </button>
    <button class="stu-sub-tab" data-tab="levels">
      <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
        <path fill-rule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
      </svg>
      关卡训练
    </button>
    <button class="stu-sub-tab" data-tab="forum">
      <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
        <path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clip-rule="evenodd"/>
      </svg>
      论坛交流
    </button>
  </div>
  
  <div id="stu-sub-content" class="stu-sub-content">
    ${renderCourseCenter()}
  </div>
  
  ${renderBlockPuzzleModal()}
  `;
}

// ── 课程中心 ──────────────────────────────────
const allCourses = [
  { id: 1, type: 'ai', title: 'Scratch入门：小猫打招呼', age: '6-8岁', teacher: '张明辉', duration: 45, level: '初级', views: 1256 },
  { id: 2, type: 'ai', title: 'Python海龟绘图基础', age: '8-10岁', teacher: '李晓雪', duration: 60, level: '中级', views: 892 },
  { id: 3, type: 'ai', title: 'AI图像识别初体验', age: '10-12岁', teacher: '王大勇', duration: 75, level: '高级', views: 567 },
  { id: 4, type: '3d', title: 'TinkerCAD基础操作', age: '6-8岁', teacher: '赵文静', duration: 40, level: '初级', views: 1089 },
  { id: 5, type: '3d', title: '设计你的第一个钥匙扣', age: '8-10岁', teacher: '陈浩然', duration: 55, level: '中级', views: 723 },
  { id: 6, type: '3d', title: '3D打印参数详解', age: '10-12岁', teacher: '刘子涵', duration: 65, level: '高级', views: 445 },
  { id: 7, type: 'car', title: '智能车组装指南', age: '8-10岁', teacher: '张明辉', duration: 50, level: '初级', views: 987 },
  { id: 8, type: 'car', title: '循迹传感器原理', age: '10-12岁', teacher: '李晓雪', duration: 70, level: '中级', views: 654 },
  { id: 9, type: 'car', title: 'PID算法入门', age: '12-15岁', teacher: '王大勇', duration: 90, level: '高级', views: 432 },
];

function renderCourseCenter() {
  return `
  <div class="course-center-search">
    <div class="cc-search-row">
      <select class="cc-select" id="cc-age">
        <option value="">全部年龄</option>
        <option value="6-8岁">6-8岁</option>
        <option value="8-10岁">8-10岁</option>
        <option value="10-12岁">10-12岁</option>
        <option value="12-15岁">12-15岁</option>
      </select>
      <select class="cc-select" id="cc-level">
        <option value="">全部难度</option>
        <option value="初级">初级</option>
        <option value="中级">中级</option>
        <option value="高级">高级</option>
      </select>
      <select class="cc-select" id="cc-teacher">
        <option value="">全部志愿者</option>
        <option value="张明辉">张明辉</option>
        <option value="李晓雪">李晓雪</option>
        <option value="王大勇">王大勇</option>
        <option value="赵文静">赵文静</option>
        <option value="陈浩然">陈浩然</option>
        <option value="刘子涵">刘子涵</option>
      </select>
      <button class="cc-search-btn" id="cc-search-btn">
        <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
          <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd"/>
        </svg>
        筛选课程
      </button>
    </div>
  </div>
  
  <div class="cc-grid" id="cc-grid">
    ${renderCourseCards()}
  </div>
  `;
}

function renderCourseCards() {
  const filtered = allCourses.filter(c => c.type === currentCourseType);
  if (filtered.length === 0) {
    return '<div class="cc-empty">暂无课程，敬请期待！</div>';
  }
  
  return filtered.map(c => `
  <div class="cc-card" data-age="${c.age}" data-level="${c.level}" data-teacher="${c.teacher}">
    <div class="cc-card-thumb">
      ${currentCourseType === 'ai' ? '🤖' : currentCourseType === '3d' ? '🎨' : '🚗'}
      <span class="cc-level-badge">${c.level}</span>
    </div>
    <div class="cc-card-content">
      <h4 class="cc-title">${c.title}</h4>
      <div class="cc-meta">
        <span class="cc-tag age-tag">${c.age}</span>
        <span class="cc-tag">${c.duration}分钟</span>
      </div>
      <div class="cc-teacher">
        <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14">
          <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"/>
        </svg>
        ${c.teacher}
      </div>
      <div class="cc-footer">
        <span class="cc-views">👁 ${c.views}</span>
        <button class="cc-start-btn">开始学习</button>
      </div>
    </div>
  </div>
  `).join('');
}

function filterCourses() {
  const age = document.getElementById('cc-age')?.value;
  const level = document.getElementById('cc-level')?.value;
  const teacher = document.getElementById('cc-teacher')?.value;
  
  const cards = document.querySelectorAll('.cc-card');
  cards.forEach(card => {
    const matchAge = !age || card.dataset.age === age;
    const matchLevel = !level || card.dataset.level === level;
    const matchTeacher = !teacher || card.dataset.teacher === teacher;
    
    card.style.display = (matchAge && matchLevel && matchTeacher) ? 'block' : 'none';
  });
}

// ── 关卡训练 ──────────────────────────────────
const levelsData = {
  ai: [
    { id: 1, name: '你好，世界！', desc: '让小猫说出第一句话', difficulty: 1, unlocked: true, completed: true },
    { id: 2, name: '移动的小猫', desc: '控制角色移动', difficulty: 1, unlocked: true, completed: true },
    { id: 3, name: '循环挑战', desc: '使用重复执行', difficulty: 2, unlocked: true, completed: false },
    { id: 4, name: '条件判断', desc: '如果...那么...', difficulty: 2, unlocked: true, completed: false },
    { id: 5, name: '变量入门', desc: '创建和使用变量', difficulty: 3, unlocked: false, completed: false },
    { id: 6, name: '列表操作', desc: '管理数据列表', difficulty: 3, unlocked: false, completed: false },
  ],
  '3d': [
    { id: 1, name: '基础形状', desc: '创建立方体和球体', difficulty: 1, unlocked: true, completed: true },
    { id: 2, name: '组合模型', desc: '合并多个形状', difficulty: 1, unlocked: true, completed: false },
    { id: 3, name: '挖空技巧', desc: '使用洞功能', difficulty: 2, unlocked: true, completed: false },
    { id: 4, name: '精确尺寸', desc: '设置准确数值', difficulty: 2, unlocked: false, completed: false },
  ],
  car: [
    { id: 1, name: '点亮LED', desc: '控制指示灯', difficulty: 1, unlocked: true, completed: true },
    { id: 2, name: '电机驱动', desc: '让车轮转起来', difficulty: 1, unlocked: true, completed: false },
    { id: 3, name: '循迹基础', desc: '识别黑白线', difficulty: 2, unlocked: true, completed: false },
    { id: 4, name: '避障挑战', desc: '超声波测距', difficulty: 2, unlocked: false, completed: false },
  ],
};

function renderLevelTraining() {
  const levels = levelsData[currentCourseType] || [];
  const completedCount = levels.filter(l => l.completed).length;
  const progress = Math.round((completedCount / levels.length) * 100);
  
  return `
  <div class="level-header">
    <div class="level-progress-info">
      <span>已完成 ${completedCount}/${levels.length} 关</span>
      <span class="level-progress-bar">
        <span class="level-progress-fill" style="width:${progress}%"></span>
      </span>
    </div>
  </div>
  
  <div class="levels-grid">
    ${levels.map((l, i) => `
    <div class="level-card ${l.completed ? 'completed' : l.unlocked ? 'unlocked' : 'locked'}" 
         data-id="${l.id}" data-idx="${i}">
      <div class="level-num">${l.id}</div>
      <div class="level-icon">${l.completed ? '✓' : l.unlocked ? '▶' : '🔒'}</div>
      <h4 class="level-name">${l.name}</h4>
      <p class="level-desc">${l.desc}</p>
      <div class="level-difficulty">
        ${'★'.repeat(l.difficulty)}${'☆'.repeat(3-l.difficulty)}
      </div>
    </div>
    `).join('')}
  </div>
  `;
}

function initLevelCards() {
  document.querySelectorAll('.level-card.unlocked, .level-card.completed').forEach(card => {
    card.onclick = () => openBlockPuzzle(parseInt(card.dataset.idx));
  });
}

// ── 积木闯关弹窗 ──────────────────────────────────
function renderBlockPuzzleModal() {
  return `
  <div id="block-puzzle-overlay" class="block-puzzle-overlay" onclick="closeBlockPuzzle(event)">
    <div class="block-puzzle-modal" onclick="event.stopPropagation()">
      <div class="bp-header">
        <h3 id="bp-title">关卡挑战</h3>
        <button class="bp-close" onclick="closeBlockPuzzleDirect()">✕</button>
      </div>
      <div class="bp-body">
        <div class="block-toolbox">
          <div class="block-palette">
            <div class="block-category" style="--cat-color:#F59E0B">
              <span class="cat-label">事件</span>
              <div class="block-item event-block" draggable="true" data-type="event">当绿旗被点击</div>
              <div class="block-item event-block" draggable="true" data-type="event">当按下空格键</div>
            </div>
            <div class="block-category" style="--cat-color:#3B82F6">
              <span class="cat-label">运动</span>
              <div class="block-item motion-block" draggable="true" data-type="motion">移动10步</div>
              <div class="block-item motion-block" draggable="true" data-type="motion">右转15度</div>
              <div class="block-item motion-block" draggable="true" data-type="motion">左转15度</div>
            </div>
            <div class="block-category" style="--cat-color:#F97316">
              <span class="cat-label">控制</span>
              <div class="block-item control-block" draggable="true" data-type="control">重复执行10次</div>
              <div class="block-item control-block" draggable="true" data-type="control">如果...那么</div>
            </div>
            <div class="block-category" style="--cat-color:#8B5CF6">
              <span class="cat-label">感知</span>
              <div class="block-item sense-block" draggable="true" data-type="sense">碰到边缘</div>
            </div>
            <div class="block-category" style="--cat-color:#10B981">
              <span class="cat-label">外观</span>
              <div class="block-item output-block" draggable="true" data-type="output">说"你好！"2秒</div>
            </div>
          </div>
        </div>
        <div class="script-area" id="script-area">
          <div class="script-hint">拖拽积木到这里组装程序</div>
        </div>
      </div>
      <div class="bp-footer">
        <button class="bp-reset" onclick="resetScript()">重置</button>
        <button class="bp-run" onclick="runScript()">▶ 运行程序</button>
      </div>
    </div>
  </div>
  `;
}

let currentLevelIdx = 0;

function openBlockPuzzle(idx) {
  currentLevelIdx = idx;
  const levels = levelsData[currentCourseType] || [];
  const level = levels[idx];
  if (!level) return;
  
  document.getElementById('bp-title').textContent = `关卡 ${level.id}: ${level.name}`;
  document.getElementById('block-puzzle-overlay').classList.add('open');
  resetScript();
  initDragAndDrop();
}

function closeBlockPuzzle(e) {
  if (e.target === document.getElementById('block-puzzle-overlay')) closeBlockPuzzleDirect();
}
function closeBlockPuzzleDirect() {
  document.getElementById('block-puzzle-overlay')?.classList.remove('open');
}

function initDragAndDrop() {
  const scriptArea = document.getElementById('script-area');
  const hint = scriptArea.querySelector('.script-hint');
  
  document.querySelectorAll('.block-item').forEach(block => {
    block.ondragstart = (e) => {
      e.dataTransfer.setData('type', block.dataset.type);
      e.dataTransfer.setData('text', block.textContent);
      e.dataTransfer.setData('color', getComputedStyle(block).backgroundColor);
    };
  });
  
  scriptArea.ondragover = (e) => e.preventDefault();
  scriptArea.ondrop = (e) => {
    e.preventDefault();
    const type = e.dataTransfer.getData('type');
    const text = e.dataTransfer.getData('text');
    
    if (hint) hint.style.display = 'none';
    
    const placed = document.createElement('div');
    placed.className = `placed-block ${type}-block`;
    placed.textContent = text;
    placed.onclick = () => placed.remove();
    scriptArea.appendChild(placed);
  };
}

function resetScript() {
  const scriptArea = document.getElementById('script-area');
  scriptArea.innerHTML = '<div class="script-hint">拖拽积木到这里组装程序</div>';
}

function runScript() {
  const blocks = document.querySelectorAll('.placed-block');
  if (blocks.length === 0) {
    showToast('请先拖拽积木到脚本区', 'error');
    return;
  }
  
  // 模拟运行效果
  let i = 0;
  function highlightNext() {
    if (i > 0) blocks[i-1].classList.remove('running');
    if (i < blocks.length) {
      blocks[i].classList.add('running');
      i++;
      setTimeout(highlightNext, 500);
    } else {
      setTimeout(() => {
        showToast('🎉 运行成功！关卡完成！', 'success');
        // 标记完成
        const levels = levelsData[currentCourseType];
        if (levels && levels[currentLevelIdx]) {
          levels[currentLevelIdx].completed = true;
          if (levels[currentLevelIdx + 1]) {
            levels[currentLevelIdx + 1].unlocked = true;
          }
        }
        closeBlockPuzzleDirect();
        // 刷新关卡显示
        setTimeout(() => {
          const contentArea = document.getElementById('stu-sub-content');
          if (contentArea && currentSubTab === 'levels') {
            contentArea.innerHTML = renderLevelTraining();
            initLevelCards();
          }
        }, 300);
      }, 300);
    }
  }
  highlightNext();
}

// ── 学生论坛 ──────────────────────────────────
let stuForumTag = 'all';

const stuForumPosts = [
  { id: 1, tag: 'ai', author: '小明', avatar: '🐱', title: 'Scratch小猫为什么不听指令？', content: '我按了绿旗但是小猫不动...', likes: 5, replies: 3, time: '2小时前' },
  { id: 2, tag: '3d', author: '小红', avatar: '🐰', title: 'TinkerCAD怎么旋转视角？', content: '鼠标滚轮不行吗？', likes: 8, replies: 5, time: '5小时前' },
  { id: 3, tag: 'car', author: '小华', avatar: '🐶', title: '智能车电池能用多久？', content: '充满电能跑多久啊？', likes: 3, replies: 2, time: '昨天' },
  { id: 4, tag: 'qa', author: '小丽', avatar: '🦊', title: '求助：Python报错SyntaxError', content: 'print后面少了括号', likes: 12, replies: 8, time: '昨天' },
];

function renderStuForum() {
  const colors = { ai: '#10B981', '3d': '#F59E0B', car: '#A78BFA', qa: '#F472B6' };
  
  return `
  <div class="stu-forum-tags">
    <button class="stu-forum-tag ${stuForumTag === 'all' ? 'active' : ''}" data-tag="all" onclick="filterStuForum('all')">全部</button>
    <button class="stu-forum-tag ai-tag ${stuForumTag === 'ai' ? 'active' : ''}" data-tag="ai" onclick="filterStuForum('ai')">AI编程</button>
    <button class="stu-forum-tag d-tag ${stuForumTag === '3d' ? 'active' : ''}" data-tag="3d" onclick="filterStuForum('3d')">3D打印</button>
    <button class="stu-forum-tag car-tag ${stuForumTag === 'car' ? 'active' : ''}" data-tag="car" onclick="filterStuForum('car')">智能车</button>
    <button class="stu-forum-tag qa-tag ${stuForumTag === 'qa' ? 'active' : ''}" data-tag="qa" onclick="filterStuForum('qa')">问答求助</button>
  </div>
  
  <div class="stu-forum-list">
    ${getFilteredStuPosts().map(p => `
    <div class="stu-post-card" data-tag="${p.tag}">
      <div class="stu-post-header">
        <span class="stu-post-avatar">${p.avatar}</span>
        <span class="stu-post-author">${p.author}</span>
        <span class="stu-post-tag" style="background:${colors[p.tag]}20;color:${colors[p.tag]}">${getTagName(p.tag)}</span>
        <span class="stu-post-time">${p.time}</span>
      </div>
      <h4 class="stu-post-title">${p.title}</h4>
      <p class="stu-post-preview">${p.content}</p>
      <div class="stu-post-actions">
        <button class="stu-post-action" onclick="likeStuPost(${p.id})">
          <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14">
            <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z"/>
          </svg>
          <span id="stu-like-${p.id}">${p.likes}</span>
        </button>
        <button class="stu-post-action">
          <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14">
            <path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clip-rule="evenodd"/>
          </svg>
          ${p.replies}
        </button>
      </div>
    </div>
    `).join('')}
  </div>
  
  <button class="stu-new-post-btn" onclick="showToast('发帖功能开发中...', 'info')">
    <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
      <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd"/>
    </svg>
    发布新帖
  </button>
  `;
}

function getTagName(tag) {
  const names = { ai: 'AI编程', '3d': '3D打印', car: '智能车', qa: '问答求助' };
  return names[tag] || tag;
}

function getFilteredStuPosts() {
  if (stuForumTag === 'all') return stuForumPosts;
  return stuForumPosts.filter(p => p.tag === stuForumTag);
}

function filterStuForum(tag) {
  stuForumTag = tag;
  document.querySelectorAll('.stu-forum-tag').forEach(t => {
    t.classList.toggle('active', t.dataset.tag === tag);
  });
  
  const list = document.querySelector('.stu-forum-list');
  if (list) {
    list.style.opacity = '0';
    setTimeout(() => {
      const contentArea = document.getElementById('stu-sub-content');
      if (contentArea && currentSubTab === 'forum') {
        contentArea.innerHTML = renderStuForum();
      }
    }, 150);
  }
}

function likeStuPost(id) {
  const post = stuForumPosts.find(p => p.id === id);
  if (post) {
    post.likes++;
    const el = document.getElementById(`stu-like-${id}`);
    if (el) {
      el.textContent = post.likes;
      el.parentElement.classList.add('liked');
    }
  }
}

function initForumTags() {
  // 标签事件已在render中绑定
}

// ── 实践中心 ──────────────────────────────────
function renderPracticeModule() {
  return `
  <div class="stu-mod-header" style="border-color:#FB923C33">
    <div class="stu-mod-header-icon" style="background:#FB923C15;color:#FB923C">🔧</div>
    <div>
      <h2 style="color:#FB923C">实践中心</h2>
      <p>动手实践，创造属于你的作品</p>
    </div>
  </div>
  
  <div class="practice-grid">
    <div class="practice-card">
      <div class="prac-thumb" style="background:linear-gradient(135deg,#10B98133,#05966933)">🤖</div>
      <h4>AI智能助手</h4>
      <p>用Scratch制作一个能回答问题的小助手</p>
      <div class="prac-meta">
        <span class="prac-tag">AI编程</span>
        <span class="prac-age">8-12岁</span>
      </div>
      <button class="prac-btn">开始项目</button>
    </div>
    
    <div class="practice-card">
      <div class="prac-thumb" style="background:linear-gradient(135deg,#F59E0B33,#D9770633)">🎨</div>
      <h4>3D打印笔筒</h4>
      <p>设计并打印一个实用的桌面笔筒</p>
      <div class="prac-meta">
        <span class="prac-tag">3D打印</span>
        <span class="prac-age">10-14岁</span>
      </div>
      <button class="prac-btn">开始项目</button>
    </div>
    
    <div class="practice-card">
      <div class="prac-thumb" style="background:linear-gradient(135deg,#A78BFA33,#7C3AED33)">🚗</div>
      <h4>循迹小车挑战赛</h4>
      <p>编程让小车沿黑线行驶，看谁最快</p>
      <div class="prac-meta">
        <span class="prac-tag">智能车</span>
        <span class="prac-age">10-15岁</span>
      </div>
      <button class="prac-btn">开始项目</button>
    </div>
    
    <div class="practice-card">
      <div class="prac-thumb" style="background:linear-gradient(135deg,#F472B633,#DB277733)">🎮</div>
      <h4>综合创意赛</h4>
      <p>结合AI、3D、智能车完成创意作品</p>
      <div class="prac-meta">
        <span class="prac-tag">综合</span>
        <span class="prac-age">12-15岁</span>
      </div>
      <button class="prac-btn">开始项目</button>
    </div>
  </div>
  `;
}

// ── 战队排行 ──────────────────────────────────
let teamSeason = 'summer';
let teamTrack = 'ai';

const teamData = {
  summer: {
    ai: [
      { name: '代码先锋队', members: ['小明', '小红', '小华'], score: 2850, rank: 1 },
      { name: '编程小达人', members: ['小丽', '小军', '小芳'], score: 2720, rank: 2 },
      { name: '算法少年团', members: ['小强', '小敏', '小杰'], score: 2680, rank: 3 },
    ],
    '3d': [
      { name: '创意工坊', members: ['小文', '小武', '小双'], score: 2920, rank: 1 },
      { name: '3D梦想家', members: ['小春', '小夏', '小秋'], score: 2810, rank: 2 },
    ],
    car: [
      { name: '极速车队', members: ['小飞', '小跑', '小驰'], score: 2950, rank: 1 },
      { name: '智能驾驭者', members: ['小左', '小右', '小中'], score: 2890, rank: 2 },
    ],
  },
  autumn: {
    ai: [
      { name: 'AI探索者', members: ['小智', '小慧', '小灵'], score: 0, rank: 0 },
    ],
    '3d': [
      { name: '秋季建模组', members: ['小木', '小林', '小森'], score: 0, rank: 0 },
    ],
    car: [
      { name: '秋季赛车队', members: ['小风', '小云', '小雷'], score: 0, rank: 0 },
    ],
  },
};

function renderTeamModule() {
  return `
  <div class="stu-mod-header" style="border-color:#34D39933">
    <div class="stu-mod-header-icon" style="background:#34D39915;color:#34D399">🏆</div>
    <div>
      <h2 style="color:#34D399">战队排行</h2>
      <p>组队竞技，争夺荣耀</p>
    </div>
  </div>
  
  <div class="team-season-tabs">
    <button class="team-season-tab ${teamSeason === 'summer' ? 'active' : ''}" onclick="switchTeamSeason('summer')">
      ☀️ 夏季赛
    </button>
    <button class="team-season-tab ${teamSeason === 'autumn' ? 'active' : ''}" onclick="switchTeamSeason('autumn')">
      🍂 秋季赛
    </button>
  </div>
  
  <div class="team-track-tabs">
    <button class="team-track-tab ${teamTrack === 'ai' ? 'active' : ''}" onclick="switchTeamTrack('ai')">AI编程</button>
    <button class="team-track-tab ${teamTrack === '3d' ? 'active' : ''}" onclick="switchTeamTrack('3d')">3D打印</button>
    <button class="team-track-tab ${teamTrack === 'car' ? 'active' : ''}" onclick="switchTeamTrack('car')">智能车</button>
  </div>
  
  <div class="tournament-banner">
    <h4>🎯 赛制说明</h4>
    <div class="bracket-info">
      <div class="bracket-step">
        <div class="step-num">1</div>
        <div class="step-text">3人组队报名</div>
      </div>
      <div class="step-arrow">→</div>
      <div class="bracket-step">
        <div class="step-num">2</div>
        <div class="step-text">抽签分组</div>
      </div>
      <div class="step-arrow">→</div>
      <div class="bracket-step">
        <div class="step-num">3</div>
        <div class="step-text">二进一淘汰</div>
      </div>
      <div class="step-arrow">→</div>
      <div class="bracket-step">
        <div class="step-num">🏆</div>
        <div class="step-text">决出冠军</div>
      </div>
    </div>
  </div>
  
  <div class="team-ranking" id="team-ranking">
    ${renderTeamList()}
  </div>
  `;
}

function renderTeamList() {
  const teams = teamData[teamSeason]?.[teamTrack] || [];
  if (teams.length === 0 || teams[0].score === 0) {
    return `
    <div class="team-empty">
      <div class="team-empty-icon">🎮</div>
      <p>比赛即将开始，敬请期待！</p>
      <button class="team-register-btn" onclick="showToast('报名通道即将开启', 'info')">预约报名</button>
    </div>
    `;
  }
  
  return teams.map((t, i) => `
  <div class="team-row ${i < 3 ? 'top-' + (i+1) : ''}">
    <div class="team-rank">${i < 3 ? ['🥇','🥈','🥉'][i] : i + 1}</div>
    <div class="team-info">
      <div class="team-name">${t.name}</div>
      <div class="team-members">${t.members.join(' · ')}</div>
    </div>
    <div class="team-score">${t.score.toLocaleString()} 分</div>
  </div>
  `).join('');
}

function switchTeamSeason(season) {
  teamSeason = season;
  updateTeamDisplay();
}

function switchTeamTrack(track) {
  teamTrack = track;
  updateTeamDisplay();
}

function updateTeamDisplay() {
  document.querySelectorAll('.team-season-tab').forEach(t => {
    t.classList.toggle('active', t.textContent.includes(teamSeason === 'summer' ? '夏' : '秋'));
  });
  document.querySelectorAll('.team-track-tab').forEach(t => {
    t.classList.toggle('active', 
      (teamTrack === 'ai' && t.textContent === 'AI编程') ||
      (teamTrack === '3d' && t.textContent === '3D打印') ||
      (teamTrack === 'car' && t.textContent === '智能车')
    );
  });
  
  const ranking = document.getElementById('team-ranking');
  if (ranking) {
    ranking.style.opacity = '0';
    setTimeout(() => {
      ranking.innerHTML = renderTeamList();
      ranking.style.transition = 'opacity 0.3s ease';
      ranking.style.opacity = '1';
    }, 150);
  }
}

// ── 全站统计 ──────────────────────────────────
function renderStatsModule() {
  return `
  <div class="stu-mod-header" style="border-color:#E879F933">
    <div class="stu-mod-header-icon" style="background:#E879F915;color:#E879F9">📊</div>
    <div>
      <h2 style="color:#E879F9">全站统计</h2>
      <p>数据见证成长，荣誉激励前行</p>
    </div>
  </div>
  
  <div class="site-stats-grid">
    <div class="site-stat-card">
      <div class="site-stat-icon" style="background:#10B98120;color:#10B981">⏱️</div>
      <div class="site-stat-value">48.5</div>
      <div class="site-stat-label">平均上课时长(小时)</div>
    </div>
    <div class="site-stat-card">
      <div class="site-stat-icon" style="background:#F59E0B20;color:#F59E0B">⚡</div>
      <div class="site-stat-value">2,847</div>
      <div class="site-stat-label">平均精灵战力</div>
    </div>
    <div class="site-stat-card">
      <div class="site-stat-icon" style="background:#A78BFA20;color:#A78BFA">💬</div>
      <div class="site-stat-value">23.6</div>
      <div class="site-stat-label">平均提问次数</div>
    </div>
  </div>
  
  <h4 class="talent-section-title">🏅 达人榜单（前10%）</h4>
  <div class="talent-grid">
    <div class="talent-card study">
      <div class="talent-badge">📚</div>
      <h5>学习达人</h5>
      <p>上课时长前10%</p>
      <div class="talent-users">
        <span class="talent-user">小明</span>
        <span class="talent-user">小红</span>
        <span class="talent-user">+128人</span>
      </div>
    </div>
    <div class="talent-card power">
      <div class="talent-badge">⚔️</div>
      <h5>战力达人</h5>
      <p>精灵战力前10%</p>
      <div class="talent-users">
        <span class="talent-user">小华</span>
        <span class="talent-user">小丽</span>
        <span class="talent-user">+96人</span>
      </div>
    </div>
    <div class="talent-card think">
      <div class="talent-badge">🤔</div>
      <h5>思考达人</h5>
      <p>提问次数前10%</p>
      <div class="talent-users">
        <span class="talent-user">小军</span>
        <span class="talent-user">小芳</span>
        <span class="talent-user">+87人</span>
      </div>
    </div>
  </div>
  
  <h4 class="talent-section-title">🔥 热门战队排行</h4>
  <div class="hot-teams-list">
    <div class="hot-team-item">
      <span class="hot-rank">1</span>
      <span class="hot-name">代码先锋队</span>
      <span class="hot-points">12,580 积分</span>
    </div>
    <div class="hot-team-item">
      <span class="hot-rank">2</span>
      <span class="hot-name">极速车队</span>
      <span class="hot-points">11,920 积分</span>
    </div>
    <div class="hot-team-item">
      <span class="hot-rank">3</span>
      <span class="hot-name">创意工坊</span>
      <span class="hot-points">11,450 积分</span>
    </div>
  </div>
  `;
}

// ── 天梯榜 ──────────────────────────────────
function renderLadderModule() {
  const teamTop = [
    { rank: 1, name: '代码先锋队', score: 12580 },
    { rank: 2, name: '极速车队', score: 11920 },
    { rank: 3, name: '创意工坊', score: 11450 },
    { rank: 4, name: 'AI探索者', score: 10890 },
    { rank: 5, name: '编程小达人', score: 10230 },
  ];
  
  const volTop = [
    { rank: 1, name: '张明辉', score: 2850 },
    { rank: 2, name: '李晓雪', score: 2720 },
    { rank: 3, name: '王大勇', score: 2680 },
    { rank: 4, name: '赵文静', score: 2540 },
    { rank: 5, name: '陈浩然', score: 2490 },
  ];
  
  const spiritTop = [
    { rank: 1, name: '小明的精灵', owner: '小明', power: 9850 },
    { rank: 2, name: '小红的精灵', owner: '小红', power: 9720 },
    { rank: 3, name: '小华的精灵', owner: '小华', power: 9680 },
    { rank: 4, name: '小丽的精灵', owner: '小丽', power: 9540 },
    { rank: 5, name: '小军的精灵', owner: '小军', power: 9490 },
  ];
  
  return `
  <div class="stu-mod-header" style="border-color:#F472B633">
    <div class="stu-mod-header-icon" style="background:#F472B615;color:#F472B6">🏆</div>
    <div>
      <h2 style="color:#F472B6">天梯榜</h2>
      <p>强者云集，谁与争锋</p>
    </div>
  </div>
  
  <div class="ladder-section">
    <h4 class="ladder-title">
      <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18">
        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"/>
      </svg>
      战队前十强
    </h4>
    <div class="ladder-list">
      ${teamTop.map(t => `
      <div class="ladder-row ${t.rank <= 3 ? 'top-' + t.rank : ''}">
        <span class="ladder-rank">${t.rank <= 3 ? ['🥇','🥈','🥉'][t.rank-1] : t.rank}</span>
        <span class="ladder-name">${t.name}</span>
        <span class="ladder-score">${t.score.toLocaleString()}</span>
      </div>
      `).join('')}
    </div>
  </div>
  
  <div class="ladder-section">
    <h4 class="ladder-title">
      <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18">
        <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"/>
      </svg>
      志愿者前十强
    </h4>
    <div class="ladder-list">
      ${volTop.map(v => `
      <div class="ladder-row ${v.rank <= 3 ? 'top-' + v.rank : ''}">
        <span class="ladder-rank">${v.rank <= 3 ? ['🥇','🥈','🥉'][v.rank-1] : v.rank}</span>
        <span class="ladder-name">${v.name}</span>
        <span class="ladder-score">${v.score.toLocaleString()}</span>
      </div>
      `).join('')}
    </div>
  </div>
  
  <div class="ladder-section">
    <h4 class="ladder-title">
      <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18">
        <path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd"/>
      </svg>
      精灵战力前十强
    </h4>
    <div class="ladder-list">
      ${spiritTop.map(s => `
      <div class="ladder-row ${s.rank <= 3 ? 'top-' + s.rank : ''}">
        <span class="ladder-rank">${s.rank <= 3 ? ['🥇','🥈','🥉'][s.rank-1] : s.rank}</span>
        <span class="ladder-name">${s.name} <small style="opacity:0.6">(${s.owner})</small></span>
        <span class="ladder-score">${s.power.toLocaleString()}</span>
      </div>
      `).join('')}
    </div>
  </div>
  `;
}
