/* 通用测试引擎：一套逻辑跑「班味耗损 / 亲密关系接收器」 */
(function () {
  'use strict';

  var Q = null;
  var state = { i: 0, ans: [] };
  var last = null;

  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function getParam(k) {
    var m = new RegExp('[?&]' + k + '=([^&]+)').exec(location.search);
    return m ? decodeURIComponent(m[1]) : null;
  }

  /* ---------- 视图 ---------- */
  function show(name) {
    $$('.view').forEach(function (v) { v.classList.remove('on'); });
    var el = $('#view-' + name);
    if (el) el.classList.add('on');
    document.body.classList.toggle('testing', name === 'test');
    window.scrollTo(0, 0);
  }

  function hero() {
    var fb = getParam('t');
    var html = '<div id="friendbar" class="friendbar"' + (fb && Q.types[fb] ? '' : ' hidden') + '></div>';
    html += '<div class="eyebrow"><i></i>Personality test / 2026</div>';
    html += '<h1>' + Q.h1 + '</h1>';
    html += '<p class="lede">' + Q.lede + '</p>';
    html += '<div class="actions"><button class="btn primary" data-go="test">开始测试 →</button>' +
      '<a class="btn ghost" href="#gallery">先看 16 种</a></div>';
    html += '<div class="meta">16 种类型 · 20 道题 · 3 分钟 · 不登录不上传</div>';
    $('#heroWrap').innerHTML = html;
  }

  /* ---------- 出题 ---------- */
  function goTest() {
    state = { i: 0, ans: [] };
    last = null;
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    show('test');
    renderQ();
  }

  function renderQ() {
    var idx = state.i, item = Q.qs[idx], total = Q.qs.length;
    var pct = Math.round(idx / total * 100);

    $('#stepText').textContent = pad(idx + 1) + ' / ' + total;
    $('#pctText').textContent = pct + '%';
    $('#pbar').style.width = pct + '%';

    var html = '<div class="qnum">QUESTION ' + pad(idx + 1) + '</div>';
    html += '<div class="qtext">' + item.q + '</div><div class="opts">';
    item.o.forEach(function (o, oi) {
      html += '<button class="opt' + (state.ans[idx] === oi ? ' picked' : '') + '" data-oi="' + oi + '">' +
        '<span class="k">' + 'ABC'[oi] + '</span><span>' + o.t + '</span></button>';
    });
    html += '</div><div class="qfoot"><button id="backBtn"' + (idx === 0 ? ' disabled' : '') + '>← 上一题</button>' +
      '<span>不用想太久，第一反应更准</span></div>';

    var wrap = $('#qwrap');
    wrap.innerHTML = html;
    wrap.style.animation = 'none';
    void wrap.offsetWidth;
    wrap.style.animation = 'fade .35s ease both';

    $$('#qwrap .opt').forEach(function (b) {
      b.addEventListener('click', function () { choose(parseInt(b.getAttribute('data-oi'), 10)); });
    });
    var back = $('#backBtn');
    if (back) back.addEventListener('click', backQ);
  }

  function choose(oi) {
    state.ans[state.i] = oi;
    $$('#qwrap .opt').forEach(function (b, i) { b.classList.toggle('picked', i === oi); });
    setTimeout(function () {
      if (state.i < Q.qs.length - 1) { state.i++; renderQ(); } else { finish(); }
    }, 230);
  }

  function backQ() { if (state.i > 0) { state.i--; renderQ(); } }

  /* ---------- 计分 ---------- */
  function calc() {
    var sums = [0, 0, 0, 0], lists = [[], [], [], []];
    Q.qs.forEach(function (q, i) {
      var v = q.o[state.ans[i] || 0].v;
      sums[q.a] += v;
      lists[q.a].push(v);
    });
    var pct = function (a) { return Math.round(sums[a] / (lists[a].length * 2) * 100); };
    var code = '';
    Q.axes.forEach(function (ax, a) {
      var hi = sums[a] >= 6 ? true : (sums[a] <= 4 ? false : lists[a][lists[a].length - 1] >= 1);
      code += hi ? ax.hi : ax.lo;
    });
    return {
      code: code,
      score: Math.round((sums[0] + sums[1] + sums[2] + sums[3]) / (Q.qs.length * 2) * 100),
      dims: Q.axes.map(function (ax, a) { return { n: ax.n, v: pct(a) }; })
    };
  }

  function finish() {
    var r = calc();
    last = r;
    show('loading');
    var tips = Q.loading || ['正在加载你的记录'];
    var n = 0;
    var timer = setInterval(function () {
      n = (n + 1) % tips.length;
      $('#loadcore').textContent = tips[n];
    }, 500);
    setTimeout(function () {
      clearInterval(timer);
      try { history.replaceState(null, '', '#r=' + r.code); } catch (e) {}
      renderResult(r, true);
    }, 1500);
  }

  /* ---------- 结果 ---------- */
  function dimsHTML(dims) {
    var html = '<div class="dims">';
    dims.forEach(function (d) {
      html += '<div class="dim"><span>' + d.n + '</span><div class="dimtrack"><i class="' +
        (d.v >= 60 ? 'hot' : '') + '" style="width:' + d.v + '%"></i></div><span>' + d.v + '</span></div>';
    });
    return html + '</div>';
  }

  function copyHTML(code) {
    var T = Q.types[code];
    var html = '<div class="copy"><h3>你的样子</h3><p>' + T.i + '</p>';
    html += '<blockquote>' + T.q + '</blockquote>';
    html += '<h3>怎么变成这样的</h3><p>' + T.o + '</p>';
    html += '<h3>给你的三句话</h3><ol>';
    T.a.forEach(function (x) { html += '<li>' + x + '</li>'; });
    return html + '</ol></div>';
  }

  function renderResult(r, withScore) {
    var T = Q.types[r.code];
    var html = '';
    html += '<div class="rh-label">你的类型是</div>';
    html += '<div class="rh-code">' + r.code.split('').join('-') + '</div>';
    html += '<h2 class="rh-name">' + T.n + '</h2>';
    html += '<div class="rh-en">' + T.e + '</div>';
    html += '<p class="rh-tag">' + T.t + '</p>';

    if (withScore && r.dims) {
      html += '<div class="scorecard"><div class="scorebig"><small>' + Q.scoreLabel + '</small>' + r.score +
        '</div>' + dimsHTML(r.dims) + '</div>';
    }

    html += copyHTML(r.code);

    html += '<div class="share"><h3>把这张卡发出去</h3><div class="sharebtns">' +
      '<button class="btn primary" id="makePoster">生成结果海报</button>' +
      '<button class="btn ghost" id="shareBtn">发给朋友</button>' +
      '<button class="btn ghost" id="copyBtn">复制文案</button></div></div>';

    html += '<div class="after"><button data-go="test" id="againBtn">再测一次</button>' +
      '<a href="#gallery">看全部 16 型</a><a href="index.html">回到宇宙首页</a></div>';

    $('#resultWrap').innerHTML = html;
    show('result');

    $('#copyBtn').addEventListener('click', function () {
      copyText(shareText(r.code) + '\n' + shareURL(r.code));
      toast('文案已复制');
    });
    $('#shareBtn').addEventListener('click', function () {
      var url = shareURL(r.code);
      if (navigator.share) {
        navigator.share({ title: Q.name + '测试', text: shareText(r.code), url: url }).catch(function () {});
      } else {
        copyText(shareText(r.code) + '\n' + url);
        toast('链接已复制，去粘贴给朋友');
      }
    });
    $('#makePoster').addEventListener('click', function () { poster(r.code, r); });
  }

  function shareText(code) {
    var T = Q.types[code];
    return '我测出了「' + T.n + '」' + T.e + '。\n' + T.t + '\n' + T.q + '\n\n你是哪一种？';
  }
  function shareURL(code) {
    return location.origin + location.pathname + '?set=' + Q.id + '&t=' + code;
  }
  function copyText(t) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(t).catch(function () { fb(t); });
    } else { fb(t); }
    function fb(x) {
      var ta = document.createElement('textarea');
      ta.value = x; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
    }
  }
  var toastTimer = null;
  function toast(msg) {
    var el = document.createElement('div');
    el.textContent = msg;
    el.style.cssText = 'position:fixed;left:50%;bottom:8vh;transform:translateX(-50%);background:#D9FF3D;' +
      'color:#0A0A0B;padding:12px 22px;font-size:13px;font-weight:700;z-index:99999';
    document.body.appendChild(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.remove(); }, 1800);
  }

  /* ---------- 海报 ---------- */
  function wrapText(ctx, text, x, y, maxWidth, lh, maxLines) {
    var line = '', lines = [];
    for (var i = 0; i < text.length; i++) {
      var test = line + text[i];
      if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = text[i]; }
      else { line = test; }
    }
    if (line) lines.push(line);
    if (maxLines && lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + '…';
    }
    lines.forEach(function (l, i) { ctx.fillText(l, x, y + i * lh); });
    return y + lines.length * lh;
  }
  function spaced(ctx, text, x, y, sp) {
    var cur = x;
    for (var i = 0; i < text.length; i++) { ctx.fillText(text[i], cur, y); cur += ctx.measureText(text[i]).width + sp; }
  }

  function poster(code, r) {
    var T = Q.types[code];
    var canvas = $('#poster');
    var W = 1080, H = 1440;
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext('2d');

    function paint() {
      ctx.fillStyle = '#0A0A0B'; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(243,240,233,0.05)'; ctx.lineWidth = 1;
      for (var gy = 0; gy < H; gy += 90) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }

      ctx.fillStyle = '#D9FF3D';
      ctx.font = '700 24px "Noto Sans SC", sans-serif';
      spaced(ctx, Q.mark + ' PERSONALITY TEST', 80, 104, 5);

      ctx.fillStyle = 'rgba(243,240,233,0.45)';
      ctx.font = '400 22px "Noto Sans SC", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(Q.name + ' · 2026', W - 80, 104);
      ctx.textAlign = 'left';

      ctx.strokeStyle = 'rgba(243,240,233,0.18)';
      ctx.beginPath(); ctx.moveTo(80, 144); ctx.lineTo(1000, 144); ctx.stroke();

      ctx.fillStyle = '#D9FF3D';
      ctx.font = '600 28px "Noto Serif SC", serif';
      spaced(ctx, code.split('').join(' '), 80, 228, 4);

      ctx.fillStyle = 'rgba(243,240,233,0.32)';
      ctx.font = '300 24px "Noto Sans SC", sans-serif';
      ctx.fillText('你 的 类 型 是', 80, 320);

      ctx.fillStyle = '#F3F0E9';
      var size = Math.min(184, Math.floor(880 / T.n.length));
      ctx.font = '900 ' + size + 'px "Noto Serif SC", serif';
      ctx.fillText(T.n, 74, 500);

      ctx.fillStyle = 'rgba(243,240,233,0.4)';
      ctx.font = '500 22px "Noto Sans SC", sans-serif';
      spaced(ctx, T.e, 82, 556, 6);

      ctx.fillStyle = 'rgba(243,240,233,0.92)';
      ctx.font = '400 38px "Noto Serif SC", serif';
      wrapText(ctx, T.t, 80, 650, 900, 58, 2);

      ctx.strokeStyle = 'rgba(243,240,233,0.18)';
      ctx.beginPath(); ctx.moveTo(80, 750); ctx.lineTo(1000, 750); ctx.stroke();

      ctx.fillStyle = '#F3F0E9';
      ctx.font = '400 40px "Noto Serif SC", serif';
      var end = wrapText(ctx, T.q, 80, 840, 880, 68, 4);

      var baseY = Math.max(1120, end + 80), bx = 80, bw = 12, gap = 9, total = 42;
      for (var i = 0; i < total; i++) {
        var flat = i >= total - 11;
        var hh = flat ? 2 : (Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1 * 58 + 8);
        ctx.fillStyle = flat ? '#D9FF3D' : 'rgba(243,240,233,0.28)';
        ctx.fillRect(bx + i * (bw + gap), baseY - hh / 2, bw, hh);
      }
      ctx.fillStyle = 'rgba(243,240,233,0.3)';
      ctx.font = '400 18px "Noto Sans SC", sans-serif';
      spaced(ctx, Q.mark, 80, baseY + 62, 4);

      var sc = r && r.score ? r.score : 50;
      var iy = Math.max(baseY + 138, 1288);
      ctx.fillStyle = 'rgba(243,240,233,0.5)';
      ctx.font = '400 20px "Noto Sans SC", sans-serif';
      ctx.fillText(Q.scoreLabel, 80, iy);
      ctx.fillStyle = '#D9FF3D';
      ctx.font = '700 20px "Noto Sans SC", sans-serif';
      ctx.fillText(String(sc), 190, iy);
      ctx.fillStyle = 'rgba(243,240,233,0.12)'; ctx.fillRect(240, iy - 7, 760, 3);
      ctx.fillStyle = '#D9FF3D'; ctx.fillRect(240, iy - 7, 760 * sc / 100, 3);

      ctx.fillStyle = 'rgba(243,240,233,0.3)';
      ctx.font = '400 19px "Noto Sans SC", sans-serif';
      ctx.fillText(location.host + location.pathname, 80, 1362);
      ctx.textAlign = 'right';
      ctx.fillText('你是哪一种？', 1000, 1362);
      ctx.textAlign = 'left';

      var dl = $('#posterDownload');
      dl.href = canvas.toDataURL('image/png');
      dl.download = Q.name + '-' + T.n + '.png';
    }

    if (document.fonts && document.fonts.ready) document.fonts.ready.then(paint).catch(paint);
    else setTimeout(paint, 100);
    $('#posterbox').classList.add('on');
  }

  /* ---------- 图鉴 ---------- */
  function gallery() {
    var html = '';
    Q.order.forEach(function (code, i) {
      var T = Q.types[code];
      html += '<button class="gcard" data-code="' + code + '"><span class="gc">' + pad(i + 1) + ' / ' +
        code.split('').join('-') + '</span><span class="gn">' + T.n + '</span>' +
        '<span class="gt">' + T.t + '</span></button>';
    });
    $('#ggrid').innerHTML = html;
    $$('#ggrid .gcard').forEach(function (c) {
      c.addEventListener('click', function () { modal(c.getAttribute('data-code')); });
    });
  }

  function modal(code) {
    var T = Q.types[code];
    $('#modalBody').innerHTML = '<div class="rh-code">' + code.split('').join('-') + '</div>' +
      '<h2 class="rh-name">' + T.n + '</h2><div class="rh-en">' + T.e + '</div>' +
      '<p class="rh-tag" style="margin-top:18px">' + T.t + '</p>' + copyHTML(code) +
      '<div class="sharebtns" style="margin-top:40px"><button class="btn primary" id="modalTest">测测我是哪一种</button></div>';
    $('#modal').classList.add('on');
    $('#modalTest').addEventListener('click', function () { $('#modal').classList.remove('on'); goTest(); });
  }

  /* ---------- 启动 ---------- */
  function bind() {
    document.addEventListener('click', function (e) {
      var el = e.target.closest ? e.target.closest('[data-go]') : null;
      if (!el) return;
      e.preventDefault();
      var go = el.getAttribute('data-go');
      if (go === 'test') goTest();
      else { show(go); try { history.replaceState(null, '', location.pathname + location.search); } catch (err) {} }
    });
    window.addEventListener('hashchange', function () {
      if (location.hash === '#gallery') show('gallery'); else show('home');
    });
    $('#modalClose').addEventListener('click', function () { $('#modal').classList.remove('on'); });
    $('#modal').addEventListener('click', function (e) { if (e.target.id === 'modal') $('#modal').classList.remove('on'); });
    $('#posterClose').addEventListener('click', function () { $('#posterbox').classList.remove('on'); });
    $('#posterbox').addEventListener('click', function (e) { if (e.target.id === 'posterbox') $('#posterbox').classList.remove('on'); });
    $('#posterCopy').addEventListener('click', function () {
      if (last) { copyText(shareText(last.code) + '\n' + shareURL(last.code)); toast('文案已复制'); }
    });
    document.addEventListener('keydown', function (e) {
      if (!$('#view-test').classList.contains('on')) return;
      if (e.key === '1' || e.key === '2' || e.key === '3') {
        var btns = $$('#qwrap .opt'), b = btns[parseInt(e.key, 10) - 1];
        if (b) b.click();
      }
      if (e.key === 'ArrowLeft') backQ();
    });
  }

  function init() {
    Q = window.QUIZ;
    if (!Q) return;
    document.title = Q.title;
    hero();
    gallery();
    bind();
    var t = getParam('t');
    if (t && Q.types[t]) {
      var fbEl = $('#friendbar');
      fbEl.hidden = false;
      fbEl.innerHTML = '<span>你的朋友是 <b>' + Q.types[t].n + '</b> · ' + Q.types[t].t + '</span>' +
        '<button class="mini btn" id="fbGo">测测我是哪一种 →</button>';
      $('#fbGo').addEventListener('click', goTest);
    }
    var rm = /^#r=([A-Z]{4})$/.exec(location.hash);
    if (rm && Q.types[rm[1]]) { last = { code: rm[1], score: 50 }; renderResult(last, false); }
    else show('home');
  }

  window.QuizEngine = { init: init };
})();
