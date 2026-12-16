/* Original native SVG; frozen public metadata, no network or libraries. */
const grtPublicData = __GRT_DATA__;
let grtController = null;

function renderGrowthTree() {
  const shell = document.getElementById('rsi-growth-tree');
  if (!shell) return;
  if (grtController && grtController.shell === shell) {
    grtController.translate();
    return;
  }
  if (grtController) grtController.destroy();
  grtController = grtCreateController(shell);
  grtController.translate();
  window.rsiTreeReady = true;
}

function stopGrowthTree() {
  grtController?.stop();
}

function activateGrowthTree() {
  renderGrowthTree();
  grtController?.activate();
}

function grtCreateController(shell) {
  const $ = id => shell.querySelector(`#${id}`);
  const localEsc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isZh = () => typeof language === 'undefined' || language === 'zh';
  const tr = (en, zh) => isZh() ? zh : en;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stage = $('grt-stage'), svg = $('grt-svg'), world = $('grt-world');
  const branchElements = [...shell.querySelectorAll('.grt-branch')];
  const leaves = [...shell.querySelectorAll('.grt-method,.grt-decor-leaf')];
  const state = {
    topologyEdges: grtPublicData.topologyEdges,
    topologyedges: grtPublicData.topologyEdges,
    leafMethodIDs: grtPublicData.nodes.map(n => n.methodId),
    leafmethodIDs: grtPublicData.nodes.map(n => n.methodId),
    plannedMethodIds: grtPublicData.nodes.map(n => n.methodId),
    branchCount: branchElements.length,
    branchcount: branchElements.length,
    familyCount: grtPublicData.familyCount ?? 6,
    timelineEraCount: grtPublicData.timelineEraCount ?? 0,
    subbranchCount: grtPublicData.subbranchCount,
    decorativeLeafCount: grtPublicData.decorativeLeaves.length,
    decorativeleafcount: grtPublicData.decorativeLeaves.length,
    animationProgress: 1,
    animationprogress: 1,
    progress: 1,
    completed: true,
    playing: false,
    pausedPreview: false,
    visualProgress: 1,
    durationMs: 14500,
    transform: { x: 0, y: 0, scale: 1 },
    visibleMethodCount: 0,
    theme: document.documentElement.dataset.theme === 'light' ? 'paper' : 'night',
    reducedMotion: reduced.matches,
    activated: false
  };
  shell.classList.toggle('grt-night', state.theme === 'night');
  window.rsiTreeState = state;
  window.rsiTree = { state };
  let raf = 0, previous = 0, drag = null, dragged = false, selectedId = null;
  let hideTimer = 0, announcedKey = '', scrubValue = null;
  const abort = new AbortController();
  const listen = (el, type, fn, options = {}) => el.addEventListener(type, fn, { ...options, signal: abort.signal });
  const byId = new Map(grtPublicData.methods.map(m => [m.id, m]));
  const branchEnds = new Map(grtPublicData.topologyEdges.map(e => [e.to, e.end]));
  const branchPaths = branchElements.map(el => {
    const paths = [...el.querySelectorAll('path')];
    const length = paths[0].getTotalLength();
    paths.forEach(p => { p.style.strokeDasharray = `${length} ${length}`; });
    return { el, paths, length, birth: +el.dataset.grtBirth, end: +el.dataset.grtEnd };
  });
  function layout() {
    if (abort.signal.aborted || !stage.getClientRects().length) return;
    const desktop = window.innerWidth >= 761;
    if (desktop) {
      const width = Math.min(1984, document.documentElement.clientWidth - 64);
      const value = `${width}px`;
      if (shell.style.getPropertyValue('--grt-breakout-width') !== value) shell.style.setProperty('--grt-breakout-width', value);
      const timeline = shell.querySelector('.grt-timeline');
      const viewBox = svg.viewBox.baseVal;
      const methodFont = parseFloat(getComputedStyle(shell.querySelector('.grt-method-name')).fontSize);
      const routeNode = shell.querySelector('.grt-route-label') || shell.querySelector('.grt-family-kicker');
      const routeFont = routeNode ? parseFloat(getComputedStyle(routeNode).fontSize) : methodFont;
      let top = 0;
      for (let ancestor = stage; ancestor; ancestor = ancestor.offsetParent) top += ancestor.offsetTop;
      const reserve = timeline.getBoundingClientRect().height + parseFloat(getComputedStyle(timeline).marginTop) + 10;
      const readableHeight = 2 + viewBox.height * 12 / Math.min(methodFont, routeFont);
      const widthHeight = 2 + (stage.clientWidth - 2) * viewBox.height / viewBox.width;
      const height = Math.ceil(Math.max(readableHeight, Math.min(widthHeight, window.innerHeight - top - reserve)));
      if (stage.style.height !== `${height}px`) stage.style.height = `${height}px`;
    } else {
      stage.style.removeProperty('height');
      shell.style.removeProperty('--grt-breakout-width');
    }
    const rect = stage.getBoundingClientRect();
    const svgRect = svg.getBoundingClientRect(), viewBox = svg.viewBox.baseVal;
    const fitScale = Math.min(svgRect.width / viewBox.width, svgRect.height / viewBox.height);
    state.layout = {
      viewportWidth: window.innerWidth, viewportHeight: window.innerHeight,
      stageX: rect.x, stageTop: rect.y + window.scrollY, stageWidth: rect.width, stageHeight: rect.height,
      timelineBottom: shell.querySelector('.grt-timeline').getBoundingClientRect().bottom + window.scrollY,
      fitScale,
      fitMethodFontPx: parseFloat(getComputedStyle(shell.querySelector('.grt-method-name')).fontSize) * fitScale,
      fitRouteFontPx: (shell.querySelector('.grt-route-label') || shell.querySelector('.grt-family-kicker') ? parseFloat(getComputedStyle(shell.querySelector('.grt-route-label') || shell.querySelector('.grt-family-kicker')).fontSize) : 16) * fitScale,
      firstScreenFit: shell.querySelector('.grt-timeline').getBoundingClientRect().bottom + window.scrollY <= window.innerHeight,
      geometryMode: desktop ? 'viewport-breakout-and-readable-fit' : 'contained-mobile-overview'
    };
  }
  function transform() {
    const { x, y, scale } = state.transform;
    world.setAttribute('transform', `translate(${x.toFixed(3)} ${y.toFixed(3)}) scale(${scale.toFixed(4)})`);
    $('grt-zoom-level').textContent = `${Math.round(scale * 100)}%`;
  }
  function localPoint(x, y) {
    const pt = new DOMPoint(x, y);
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  }
  function zoom(factor, x, y) {
    const rect = stage.getBoundingClientRect();
    const p = localPoint(x ?? rect.left + rect.width / 2, y ?? rect.top + rect.height / 2);
    const old = state.transform.scale;
    const next = Math.max(.65, Math.min(5, old * factor));
    state.transform.x = p.x - (p.x - state.transform.x) * next / old;
    state.transform.y = p.y - (p.y - state.transform.y) * next / old;
    state.transform.scale = next;
    transform();
  }
  function timelineDate(p) {
    if (p >= 1) return grtPublicData.cutoff;
    const q = Math.max(0, Math.min(1, (p - .40) / .58));
    const { start, split, end } = grtPublicData.time;
    const stamp = q <= .22 ? start + q / .22 * (split - start) : split + (q - .22) / .78 * (end - split);
    return new Date(stamp).toISOString().slice(0, 10);
  }
  function statusText() {
    if (state.playing) return tr('Growing · explanatory replay', '生长中 · 解说性回放');
    if (state.completed) return tr(`Complete · all ${grtPublicData.methods.length} records`, `生长完成 · ${grtPublicData.methods.length} 条记录`);
    if (state.pausedPreview) return tr('Paused · full-canopy preview', '已暂停 · 完整树冠预览');
    return tr('Date selected · resume to continue', '日期已选 · 可继续生长');
  }
  function ui() {
    const play = $('grt-play');
    play.textContent = state.playing ? tr('Pause', '暂停') : state.completed ? tr('Play again', '再次播放') : tr('Resume', '继续');
    play.setAttribute('aria-label', play.textContent);
    play.setAttribute('aria-pressed', String(state.playing));
    $('grt-scrubber').value = scrubValue ?? Math.round(Math.max(0, Math.min(1, (state.animationProgress - .40) / .58)) * 1000);
    const date = timelineDate(state.animationProgress);
    $('grt-date').textContent = state.pausedPreview ? tr('Full view · dates preserved', '完整图 · 日期保留') : date;
    $('grt-scrubber').setAttribute('aria-valuetext', `${date} · ${Math.round(state.animationProgress * 100)}%`);
    const key = `${isZh()}-${state.playing}-${state.completed}-${state.pausedPreview}`;
    if (key !== announcedKey) { $('grt-status').textContent = statusText(); announcedKey = key; }
    $('grt-theme').textContent = state.theme === 'paper' ? tr('Ink night', '墨夜') : tr('Rice paper', '宣纸');
  }
  function paint() {
    const p = state.pausedPreview ? 1 : state.animationProgress;
    state.animationprogress = state.animationProgress;
    state.progress = state.animationProgress;
    state.visualProgress = p;
    let visible = 0;
    for (const item of branchPaths) {
      const amount = Math.max(0, Math.min(1, (p - item.birth) / (item.end - item.birth)));
      item.paths.forEach(path => { path.style.strokeDashoffset = String(item.length * (1 - amount)); });
      item.el.style.opacity = amount ? '1' : '0';
    }
    for (const el of leaves) {
      const birth = +el.dataset.grtBirth;
      const parentEnd = branchEnds.get(el.dataset.grtParent) ?? 0;
      const shown = p >= birth && p >= parentEnd && (el.dataset.grtDate !== '' || p >= 1);
      const amount = p >= 1 ? 1 : shown ? Math.min(1, Math.max(.1, (p - birth) / .018)) : 0;
      if (el.classList.contains('grt-method')) {
        el.style.opacity = String(amount);
        el.style.visibility = shown ? 'visible' : 'hidden';
        el.setAttribute('tabindex', shown ? '0' : '-1');
        el.setAttribute('aria-hidden', String(!shown));
        if (shown) visible++;
      } else {
        el.style.opacity = String(amount * .68);
      }
    }
    state.visibleMethodCount = visible;
    ui();
  }
  function cancel() { cancelAnimationFrame(raf); raf = 0; previous = 0; }
  function frame(time) {
    if (!state.playing) return;
    const elapsed = previous ? time - previous : 0;
    previous = time;
    state.animationProgress = Math.min(1, state.animationProgress + elapsed / state.durationMs);
    state.completed = state.animationProgress >= 1;
    if (state.completed) state.playing = false;
    paint();
    if (state.playing) raf = requestAnimationFrame(frame);
    else { cancel(); layout(); }
  }
  function play(restart = false) {
    if (reduced.matches) {
      state.reducedMotion = true;
      finish();
      return;
    }
    cancel(); scrubValue = null;
    if (restart || state.completed) state.animationProgress = 0;
    state.completed = false; state.pausedPreview = false; state.playing = true;
    paint(); layout();
    raf = requestAnimationFrame(frame);
  }
  function pause(preview = true) {
    state.playing = false; state.pausedPreview = preview && !state.completed;
    cancel(); paint(); layout();
  }
  function finish() {
    cancel(); scrubValue = null;
    state.animationProgress = 1; state.completed = true; state.playing = false; state.pausedPreview = false;
    paint(); layout();
  }
  function safeSource(url) { return /^https?:\/\//.test(url || '') ? url : ''; }
  function detail(id) {
    selectedId = id;
    const frozen = byId.get(id);
    if (!frozen) return;
    const parentMethods = typeof atlas === 'undefined' ? [] : Array.isArray(atlas?.methods) ? atlas.methods : atlas?.methods?.methods || [];
    const live = parentMethods.find?.(m => m.id === id);
    const m = live ? { ...frozen, summary: live.mechanism || live.significance_and_limits || frozen.summary, summaryEn: live.en?.summary || frozen.summaryEn } : frozen;
    const node = grtPublicData.nodes.find(n => n.methodId === id);
    const route = grtPublicData.routes.find(r => r.id === node.route);
    const kinds = { method: ['Method','方法'], framework: ['Framework','框架'], theory: ['Theory','理论'], boundary: ['Boundary reference','边界参照'], benchmark: ['Benchmark','基准'], survey: ['Survey','综述'], announcement: ['Announcement','公告'] };
    const kind = kinds[m.kind] || [m.kind,m.kind];
    const source = safeSource(m.url);
    $('grt-detail').innerHTML = `<button class="grt-detail-close" type="button" id="grt-detail-close" aria-label="${tr('Close details','关闭详情')}">×</button><h3>${localEsc(m.method)}</h3><dl><dt>${tr('First public','首次公开')}</dt><dd>${m.date || tr('Unresolved — conflicting publisher fields','待核 — 发布方日期字段冲突')}</dd><dt>${tr('Record type','记录类型')}</dt><dd>${tr(...kind)}</dd><dt>${tr('Membership','归类')}</dt><dd>${localEsc(m.families.join(' · '))} / ${localEsc(tr(route.en,route.zh))}</dd><dt>${tr('Date basis','日期依据')}</dt><dd>${localEsc(m.dateStatus)}</dd></dl><p>${localEsc(isZh() ? m.summary : m.summaryEn || m.summary)}</p><p>${tr('Editorial branch, not proven inheritance.','编辑性支路，不是已证实的继承。')}</p><p><strong>${tr('Reading scope:','阅读范围：')}</strong>${localEsc(m.readingScope || m.evidence)} · ${tr('No new full-text verification is claimed.','不声明新增全文复核。')}</p>${m.limitations.length ? `<p>${localEsc(m.limitations[0])}</p>` : ''}${source ? `<a href="${localEsc(source)}" target="_blank" rel="noopener noreferrer">${tr('Primary source ↗','原始来源 ↗')}</a> · ` : ''}<button type="button" id="grt-open-method">${tr('Open atlas record','打开图谱记录')}</button>`;
    $('grt-detail').hidden = false;
    $('grt-open-method').onclick = () => { if (typeof showMethod === 'function') showMethod(id); };
    $('grt-detail-close').onclick = hideDetail;
  }
  function hideDetail() { $('grt-detail').hidden = true; selectedId = null; clearTimeout(hideTimer); }
  function translate() {
    shell.querySelectorAll('[data-grt-en][data-grt-zh]').forEach(el => {
      if (el.id !== 'grt-play' && el.id !== 'grt-theme') el.textContent = isZh() ? el.dataset.grtZh : el.dataset.grtEn;
    });
    stage.setAttribute('aria-label', tr('Drag to pan; wheel to zoom; arrows to pan, plus/minus to zoom, Home to fit. Tab to a method and press Enter.', '拖曳平移；滚轮缩放；方向键平移，加减键缩放，Home 适配。Tab 聚焦方法，Enter 打开。'));
    $('grt-scrubber').setAttribute('aria-label', tr('First-public-date growth timeline','首次公开日期生长时间轴'));
    $('grt-zoom-in').setAttribute('aria-label', tr('Zoom in','放大'));
    $('grt-zoom-out').setAttribute('aria-label', tr('Zoom out','缩小'));
    announcedKey = ''; ui();
    if (selectedId) detail(selectedId);
    layout();
  }
  listen($('grt-play'), 'click', () => state.playing ? pause() : play());
  listen($('grt-replay'), 'click', () => play(true));
  listen($('grt-finish'), 'click', finish);
  listen($('grt-fit'), 'click', () => { state.transform = { x:0, y:0, scale:1 }; transform(); });
  listen($('grt-zoom-in'), 'click', () => zoom(1.2));
  listen($('grt-zoom-out'), 'click', () => zoom(1 / 1.2));
  listen($('grt-theme'), 'click', () => { state.theme = state.theme === 'paper' ? 'night' : 'paper'; shell.classList.toggle('grt-night',state.theme === 'night'); ui(); });
  listen($('grt-scrubber'), 'input', event => {
    const selected = +event.target.value;
    pause(false); scrubValue = selected;
    state.animationProgress = scrubValue === 1000 ? 1 : .40 + .58 * scrubValue / 1000; state.completed = scrubValue === 1000;
    paint();
  });
  listen(stage, 'wheel', event => {
    if (event.target.closest('.grt-detail')) return;
    event.preventDefault(); zoom(Math.exp(-Math.max(-150,Math.min(150,event.deltaY)) * .002),event.clientX,event.clientY);
  }, { passive:false });
  listen(stage, 'pointerdown', event => {
    if (event.button !== 0 || event.target.closest('.grt-detail')) return;
    drag = { pointer:event.pointerId, point:localPoint(event.clientX,event.clientY), x:state.transform.x, y:state.transform.y, clientX:event.clientX, clientY:event.clientY };
    dragged = false;
  });
  listen(stage, 'pointermove', event => {
    if (!drag || drag.pointer !== event.pointerId) return;
    if (Math.hypot(event.clientX-drag.clientX,event.clientY-drag.clientY) > 4) {
      dragged = true; stage.classList.add('grt-dragging');
      if (!stage.hasPointerCapture(event.pointerId)) stage.setPointerCapture(event.pointerId);
      const p = localPoint(event.clientX,event.clientY);
      state.transform.x = drag.x + p.x - drag.point.x;
      state.transform.y = drag.y + p.y - drag.point.y;
      transform();
    }
  });
  const endDrag = () => { drag = null; stage.classList.remove('grt-dragging'); };
  listen(stage, 'pointerup', endDrag); listen(stage, 'pointercancel', endDrag); listen(stage, 'lostpointercapture', endDrag);
  listen(stage, 'click', event => {
    if (dragged) { dragged = false; return; }
    const method = event.target.closest('.grt-method,.grt-root-anchor');
    if (method && typeof showMethod === 'function') showMethod(method.dataset.grtMethod || method.dataset.grtRootMethod);
  });
  listen(stage, 'pointerover', event => {
    const method = event.target.closest('.grt-method,.grt-root-anchor');
    if (method && !drag) { clearTimeout(hideTimer); detail(method.dataset.grtMethod || method.dataset.grtRootMethod); }
    if (event.target.closest('.grt-detail')) clearTimeout(hideTimer);
  });
  listen(stage, 'pointerout', event => {
    if (event.target.closest('.grt-method,.grt-root-anchor') && !event.relatedTarget?.closest('.grt-detail,.grt-method,.grt-root-anchor')) hideTimer = setTimeout(hideDetail,450);
  });
  listen(stage, 'focusin', event => { const method=event.target.closest('.grt-method,.grt-root-anchor'); if(method) detail(method.dataset.grtMethod || method.dataset.grtRootMethod); });
  listen(stage, 'keydown', event => {
    const method=event.target.closest('.grt-method,.grt-root-anchor');
    if (method && ['Enter',' '].includes(event.key)) { event.preventDefault(); if(typeof showMethod==='function') showMethod(method.dataset.grtMethod || method.dataset.grtRootMethod); return; }
    if (event.target.closest('.grt-detail') || event.target.tagName === 'INPUT') return;
    const pan = 60/state.transform.scale;
    if (event.key === 'ArrowLeft') state.transform.x += pan;
    else if (event.key === 'ArrowRight') state.transform.x -= pan;
    else if (event.key === 'ArrowUp') state.transform.y += pan;
    else if (event.key === 'ArrowDown') state.transform.y -= pan;
    else if (['+','='].includes(event.key)) zoom(1.2);
    else if (event.key === '-') zoom(1/1.2);
    else if (event.key === 'Home') state.transform={x:0,y:0,scale:1};
    else if (event.key === 'Escape') hideDetail();
    else return;
    event.preventDefault(); transform();
  });
  listen(document, 'visibilitychange', () => { if(document.hidden) pause(); });
  listen(window, 'resize', layout);
  listen(shell.closest('.view') || shell, 'animationend', layout);
  listen(reduced, 'change', () => { state.reducedMotion=reduced.matches; if(reduced.matches) finish(); });
  const resizeObserver = new ResizeObserver(layout);
  resizeObserver.observe(shell.querySelector('.grt-heading'));
  resizeObserver.observe(shell.querySelector('.grt-toolbar'));
  resizeObserver.observe(shell.querySelector('.grt-timeline'));
  document.fonts?.ready.then(layout);
  transform(); paint();
  const controller = {
    shell, translate, stop: () => pause(), finish, play, pause,
    syncTheme(mode) {
      state.theme = mode === 'light' ? 'paper' : 'night';
      shell.classList.toggle('grt-night', state.theme === 'night');
      ui();
    },
    activate() {
      if (state.activated || document.hidden || !stage.getClientRects().length) return;
      state.activated = true;
      if (!reduced.matches) play(true);
    },
    destroy() { cancel(); clearTimeout(hideTimer); abort.abort(); resizeObserver.disconnect(); }
  };
  window.rsiTree.finish=finish;
  window.rsiTree.play=play;
  window.rsiTree.pause=pause;
  return controller;
}
