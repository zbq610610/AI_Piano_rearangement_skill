/* 琴稿 · endfield-ui — motion choreography (presentation only).
   不改内容，不改路由、筛选或音频逻辑；只补充进入、滚动、悬停后的视觉回应。 */
(() => {
  'use strict';

  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  /* 插画自身的等高线游走由 SVG 内动画完成；系统要求减少动态效果时换成静态孪生稿。
     CSS 媒体查询管不到 <img> 内部的 SVG 文档，所以这里显式切换资源。 */
  const setArtMotion = enabled => {
    document.querySelectorAll('img[src="piano.svg"], img[src="piano-still.svg"]').forEach(img => {
      img.src = enabled ? 'piano.svg' : 'piano-still.svg';
    });
  };
  if (reduced.matches) { setArtMotion(false); return; }

  root.classList.add('motion-ready');

  /* 顶部阅读进度轨 + 路由切换的机械帘。两者都只做装饰，不进入无障碍树。 */
  const progressRail = document.createElement('div');
  progressRail.className = 'motion-progress';
  progressRail.setAttribute('aria-hidden', 'true');

  const shutter = document.createElement('div');
  shutter.className = 'motion-shutter';
  shutter.setAttribute('aria-hidden', 'true');
  shutter.innerHTML = '<i></i><i></i><i></i>';
  document.body.append(progressRail, shutter);

  const token = name => getComputedStyle(root).getPropertyValue(name).trim();
  const enterMs = () => parseFloat(token('--motion-dur-enter-est')) || 500;
  const staggerMs = () => parseFloat(token('--motion-stagger-est')) || 70;
  const shiftPx = () => parseFloat(token('--motion-shift-est')) || 8;
  const enterEase = () => token('--motion-ease-enter-est') || 'cubic-bezier(.22,.8,.32,1)';

  let progressFrame = 0;
  function updateProgress() {
    progressFrame = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progressRail.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
  }
  function queueProgress() {
    if (!progressFrame) progressFrame = requestAnimationFrame(updateProgress);
  }
  window.addEventListener('scroll', queueProgress, { passive: true });
  window.addEventListener('resize', queueProgress, { passive: true });

  let revealObserver = null;
  let lastMode = null;

  /* 重新触发一次短促的 CSS 动画（状态文字更新时用）。 */
  function retrigger(el, className) {
    if (!el || reduced.matches) return;
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
  }

  /* 试听室：新谱面生成时，让音符按拍点从左到右快速写出。
     WAAPI 只改 opacity / transform；颜色仍由 app.js 原有的 .playing class 控制。 */
  function writeScore() {
    if (reduced.matches) return;
    const marks = [...document.querySelectorAll('#music [data-at]')];
    if (!marks.length) return;
    const duration = enterMs();
    const stagger = staggerMs();
    const shift = shiftPx();
    const easing = enterEase();
    const ordered = marks
      .map((el, order) => ({ el, order, at: Number(el.dataset.at) }))
      .sort((a, b) => a.at - b.at || a.order - b.order);
    let beat = -1;
    let beatIndex = -1;
    for (const { el, at } of ordered) {
      if (at !== beat) { beat = at; beatIndex += 1; }
      if (el.getAnimations) el.getAnimations().filter(a => a.id === 'ef-note-write').forEach(a => a.cancel());
      el.animate(
        [
          { opacity: 0, transform: 'translateY(' + shift + 'px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { id: 'ef-note-write', duration, delay: beatIndex * stagger * .35, easing, fill: 'backwards' }
      );
    }
    lastMode = document.querySelector('[data-mode].on')?.dataset.mode ?? null;
  }

  /* 给当前视图分配入场角色。
     - 前八条归档/书目行：data-motion="enter" → CSS 逐条错峰。
     - 第八条之后、计划卡、阅读页分节等：data-reveal → IntersectionObserver 在滚入时触发。
     - 搜索/排序重绘的行不经过这里，因此不重播列表入场。 */
  function decorate() {
    if (revealObserver) { revealObserver.disconnect(); revealObserver = null; }
    if (reduced.matches) return;
    const main = document.getElementById('main');
    if (!main) return;
    const reveal = new Map();
    const counters = new WeakMap();
    const addReveal = (el, group, capped = true) => {
      if (!el || el.hasAttribute('data-reveal') || el.hasAttribute('data-motion')) return;
      const n = counters.get(group) || 0;
      counters.set(group, n + 1);
      el.setAttribute('data-reveal', '');
      el.style.setProperty('--i', String(capped ? Math.min(n, 6) : 0));
      reveal.set(el, true);
    };

    for (const group of [
      [...main.querySelectorAll('.row')],
      [...main.querySelectorAll('#books .book')],
      [...main.querySelectorAll('#lessons .lesson')],
    ]) {
      group.forEach((el, i) => {
        if (i < 8) {
          el.dataset.motion = 'enter';
          el.style.setProperty('--i', String(i));
        } else {
          addReveal(el, el.parentElement, false);
          el.style.setProperty('--i', '0');
        }
      });
    }

    /* 卡片和章节按各自的容器分组错峰，彼此不受全页条目数影响。 */
    for (const el of main.querySelectorAll('.lower > a, .plan')) {
      addReveal(el, el.parentElement);
    }
    for (const el of main.querySelectorAll('.sheet > h2, .sheet > p, .sheet > section, .sheet > .more, .sheet > .ear, .sheet > .actions, .sheet > .next')) {
      addReveal(el, el.closest('.sheet'));
    }
    for (const el of main.querySelectorAll('.unit')) addReveal(el, null);

    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-inview');
          revealObserver.unobserve(entry.target);
        }
      }, { root: null, rootMargin: '0px 0px -4% 0px', threshold: 0.06 });
      for (const el of reveal.keys()) revealObserver.observe(el);
    } else {
      for (const el of reveal.keys()) el.classList.add('is-inview');
    }

    updateProgress();
    writeScore();
  }

  function restartShutter() {
    if (reduced.matches) return;
    shutter.classList.remove('is-running');
    void shutter.offsetWidth;
    shutter.classList.add('is-running');
  }

  /* 应用自己的 hashchange 监听器先注册，所以这里执行时新视图已经渲染完成。 */
  window.addEventListener('hashchange', () => {
    if (reduced.matches) return;
    restartShutter();
    decorate();
  });

  /* 更新计数 / 描述时给文字一个短促的读数刷新。 */
  document.addEventListener('input', (event) => {
    const id = event.target?.id;
    if (id === 'find') queueMicrotask(() => retrigger(document.querySelector('#count'), 'is-ticking'));
    if (id === 'lessonSearch') queueMicrotask(() => retrigger(document.querySelector('#lessonCount'), 'is-ticking'));
  });
  document.addEventListener('change', (event) => {
    const id = event.target?.id;
    if (id === 'phase') queueMicrotask(() => retrigger(document.querySelector('#count'), 'is-ticking'));
    if (id === 'unit') queueMicrotask(() => retrigger(document.querySelector('#lessonCount'), 'is-ticking'));
  });
  document.addEventListener('click', (event) => {
    const button = event.target.closest?.('button');
    if (button && ['sort', 'reset'].includes(button.id)) queueMicrotask(() => retrigger(document.querySelector('#count'), 'is-ticking'));
    if (button && button.id === 'clearLesson') queueMicrotask(() => retrigger(document.querySelector('#lessonCount'), 'is-ticking'));

    const modeButton = event.target.closest?.('[data-mode]');
    if (modeButton) {
      queueMicrotask(() => {
        const activeMode = document.querySelector('[data-mode].on')?.dataset.mode;
        if (activeMode !== undefined && activeMode !== lastMode) {
          lastMode = activeMode;
          retrigger(document.querySelector('#explain'), 'is-refreshing');
          writeScore();
        }
      });
    }
  });

  /* 如果用户在页面打开后更改系统「减少动态效果」，立刻抵消仍在进行的脚本动效。 */
  reduced.addEventListener?.('change', () => {
    setArtMotion(!reduced.matches);
    if (reduced.matches && document.getAnimations) {
      document.getAnimations().forEach(animation => {
        if (animation.id === 'ef-note-write') animation.cancel();
      });
    }
  });

  decorate();
})();
