(function () {
  'use strict';

  const STORAGE_KEY = 'focus_os_2027_v1';
  const todayKey = new Date().toISOString().slice(0, 10);

  const I18N = {
    en: {
      subtitle: 'Local-First Personal Operating System',
      kpiStreak: "Today's Habit Completion",
      kpiOkr: '2027 Goals Progress',
      kpiSavings: 'Projected 2027 Year-End Savings',
      kpiFocus: 'Deep Work Sessions',
      kpiPrivacy: '100% stored locally in your browser',
      habitsTitle: 'Daily Habits & Consistency Heatmap',
      habitsSub: 'Click a habit to check off today. Keep the emerald chain unbroken in 2027.',
      addHabit: '+ Add',
      heatmapLabel: 'Last 12 Weeks Consistency',
      okrTitle: '2027 Quarterly Goals (OKRs)',
      okrSub: 'Slide progress bars as you hit milestones throughout the year.',
      addOkr: '+ Goal',
      timerTitle: 'Deep Work Focus Timer',
      timerSub: 'Built-in warm brown noise synth (zero external audio).',
      finTitle: '2027 Savings & Net-Worth Simulator',
      finSub: 'Model your monthly cashflow and year-end wealth target.',
      proTitle: 'Take FocusOS 2027 Completely Offline Forever',
      proDesc: 'Download the standalone single-file Offline Pro HTML app + Printable A4 2027 Quarterly Planner + 12-Month Net-Worth & Budget CSV Spreadsheet + full source code.'
    },
    ja: {
      subtitle: '完全ローカル完結・2027年パーソナルOS',
      kpiStreak: '今日の習慣達成率',
      kpiOkr: '2027年 目標進捗率',
      kpiSavings: '2027年末 予想貯蓄額',
      kpiFocus: 'ディープワーク記録',
      kpiPrivacy: 'データ送信なし・ブラウザ内ローカル保存',
      habitsTitle: '毎日の習慣＆ヒートマップ',
      habitsSub: '習慣をクリックして今日をチェック。2027年の連続記録を伸ばしましょう。',
      addHabit: '+ 追加',
      heatmapLabel: '直近12週間の継続ヒートマップ',
      okrTitle: '2027年 四半期目標（OKR）',
      okrSub: 'スライダーで四半期ごとの達成度をリアルタイム更新。',
      addOkr: '+ 目標追加',
      timerTitle: '集中ポモドーロタイマー',
      timerSub: '心地よい環境ノイズ（ブラウンノイズ）を内蔵。',
      finTitle: '2027年 貯蓄＆資産目標シミュレーター',
      finSub: '毎月の収支から年末の着地貯蓄額を自動グラフ化。',
      proTitle: 'FocusOS 2027 完全オフライン永久保存版（Pro）',
      proDesc: 'ネット不要の単一HTMLアプリ＋印刷用A4プランナー＋12ヶ月家計CSV＋完全ソースコード一式を買い切り（$9.99）で入手。'
    },
    zh: {
      subtitle: '100% 本地隐私 · 2027 个人目标与财务操作系统',
      kpiStreak: '今日习惯完成率',
      kpiOkr: '2027 目标总进度',
      kpiSavings: '预计 2027 年底存款',
      kpiFocus: '深度专注累计',
      kpiPrivacy: '零登录 · 所有数据仅保存在你的本地浏览器',
      habitsTitle: '每日习惯打卡 & 12周热力图',
      habitsSub: '点击勾选今日习惯，用一格格翡翠绿记录你的 2027 复利人生。',
      addHabit: '+ 添加习惯',
      heatmapLabel: '近 12 周打卡连续性热力图',
      okrTitle: '2027 季度核心目标（OKR）',
      okrSub: '拖动进度条实时更新季度里程碑。',
      addOkr: '+ 添加目标',
      timerTitle: '深度专注番茄钟',
      timerSub: '内置浏览器原生棕噪音白噪音，零外链即开即用。',
      finTitle: '2027 储蓄与净资产模拟器',
      finSub: '输入月收支，一键推演 2027 全年存款曲线与目标达成率。',
      proTitle: '获取 FocusOS 2027 永久离线 Pro 完整套装',
      proDesc: '买断制无月费：含独立单文件离线 HTML 永久版 + 可打印 A4 2027 季度计划表 + 12个月财务自由 CSV 表格 + 完整源码。'
    }
  };

  function generateSeedHistory() {
    const map = {};
    const now = new Date();
    for (let i = 1; i <= 83; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const pseudo = (i * 17 + 7) % 10;
      map[key] = pseudo < 2 ? 0 : (pseudo < 5 ? 1 : (pseudo < 8 ? 2 : 3));
    }
    return map;
  }

  function defaultState() {
    return {
      lang: 'en',
      mode: 'dark',
      focusMinutes: 50,
      habits: [
        { id: 'h1', name: 'Deep work 90 min (No social media)', doneToday: true, streak: 12 },
        { id: 'h2', name: 'Ship 1 visible product improvement', doneToday: false, streak: 6 },
        { id: 'h3', name: 'Exercise / 8,000 steps', doneToday: false, streak: 9 },
        { id: 'h4', name: 'Read 20 pages or study language', doneToday: true, streak: 18 }
      ],
      okrs: [
        { id: 'o1', q: 'Q1', title: 'Launch 3 profitable digital products ($1k MRR)', pct: 45 },
        { id: 'o2', q: 'Q2', title: 'Build 6-month emergency savings runway', pct: 30 },
        { id: 'o3', q: 'Q3', title: 'Master conversational Japanese / English fluency', pct: 20 }
      ],
      finance: { start: 5000, target: 25000, inc: 5000, exp: 3500 },
      history: generateSeedHistory(),
      lastDate: todayKey
    };
  }

  let state = defaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) state = { ...state, ...JSON.parse(raw) };
  } catch {}
  if (state.lastDate && state.lastDate !== todayKey) {
    state.habits = (state.habits || []).map((h) => ({ ...h, doneToday: false }));
    state.lastDate = todayKey;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  } else if (!state.lastDate) {
    state.lastDate = todayKey;
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Runtime config
  if (window.location.protocol.startsWith('http')) {
    fetch('/api/config').then((r) => r.json()).then((cfg) => {
      if (cfg.proUrl) {
        document.getElementById('link-pro').href = cfg.proUrl;
        document.getElementById('link-pro-card').href = cfg.proUrl;
      }
      if (cfg.starterUrl) {
        document.getElementById('link-starter').href = cfg.starterUrl;
        document.getElementById('link-starter-card').href = cfg.starterUrl;
      }
    }).catch(() => {});
  }

  function applyLangAndMode() {
    const t = I18N[state.lang] || I18N.en;
    document.body.dataset.mode = state.mode;
    document.getElementById('btn-mode').textContent = state.mode === 'dark' ? '☀️' : '🌙';
    document.querySelectorAll('.pill[data-lang]').forEach((b) => b.classList.toggle('active', b.dataset.lang === state.lang));

    const map = {
      't-subtitle': t.subtitle,
      't-kpi-streak': t.kpiStreak,
      't-kpi-okr': t.kpiOkr,
      't-kpi-savings': t.kpiSavings,
      't-kpi-focus': t.kpiFocus,
      't-kpi-privacy': t.kpiPrivacy,
      't-habits-title': t.habitsTitle,
      't-habits-sub': t.habitsSub,
      't-add-habit': t.addHabit,
      't-heatmap-label': t.heatmapLabel,
      't-okr-title': t.okrTitle,
      't-okr-sub': t.okrSub,
      't-add-okr': t.addOkr,
      't-timer-title': t.timerTitle,
      't-timer-sub': t.timerSub,
      't-fin-title': t.finTitle,
      't-fin-sub': t.finSub,
      't-pro-title': t.proTitle,
      't-pro-desc': t.proDesc
    };
    Object.entries(map).forEach(([id, txt]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    });
  }

  function renderHabits() {
    const list = document.getElementById('habit-list');
    list.innerHTML = state.habits.map((h) => `
      <div class="habit-item ${h.doneToday ? 'done' : ''}" data-id="${h.id}">
        <div class="habit-left">
          <span class="habit-check">${h.doneToday ? '✓' : ''}</span>
          <span class="habit-name">${escapeHtml(h.name)}</span>
        </div>
        <div class="habit-right">
          <span class="habit-streak">🔥 ${h.streak}d</span>
          <button type="button" class="del-btn" data-del="${h.id}" title="Delete">×</button>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('.habit-item').forEach((row) => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('.del-btn')) return;
        const h = state.habits.find((x) => x.id === row.dataset.id);
        if (!h) return;
        h.doneToday = !h.doneToday;
        h.streak = Math.max(0, h.streak + (h.doneToday ? 1 : -1));
        updateTodayHeat();
        save();
        renderAll();
      });
    });

    list.querySelectorAll('.del-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.habits = state.habits.filter((x) => x.id !== btn.dataset.del);
        updateTodayHeat();
        save();
        renderAll();
      });
    });

    const total = state.habits.length;
    const done = state.habits.filter((h) => h.doneToday).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    document.getElementById('v-habit-pct').textContent = `${pct}%`;
    document.getElementById('v-habit-sub').textContent = `${done} / ${total} completed today`;
  }

  function updateTodayHeat() {
    const total = state.habits.length;
    const done = state.habits.filter((h) => h.doneToday).length;
    const ratio = total ? done / total : 0;
    state.history[todayKey] = ratio === 0 ? 0 : (ratio < 0.4 ? 1 : (ratio < 0.8 ? 2 : 3));
  }

  function renderHeatmap() {
    updateTodayHeat();
    const grid = document.getElementById('heatmap-grid');
    const now = new Date();
    const cells = [];
    for (let i = 83; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const k = d.toISOString().slice(0, 10);
      const lvl = state.history[k] || 0;
      cells.push({ k, lvl });
    }
    let html = '';
    for (let w = 0; w < 12; w++) {
      html += '<div class="hm-col">';
      for (let d = 0; d < 7; d++) {
        const c = cells[w * 7 + d];
        html += `<div class="hm-cell hm-${c.lvl}" title="${c.k}: level ${c.lvl}"></div>`;
      }
      html += '</div>';
    }
    grid.innerHTML = html;
  }

  function renderOkrs() {
    const list = document.getElementById('okr-list');
    list.innerHTML = state.okrs.map((o) => `
      <div class="okr-item">
        <div class="okr-top">
          <span class="q-tag">${escapeHtml(o.q)}</span>
          <span class="okr-title">${escapeHtml(o.title)}</span>
          <span class="okr-pct">${o.pct}%</span>
          <button type="button" class="del-btn" data-del-okr="${o.id}">×</button>
        </div>
        <input type="range" min="0" max="100" step="5" value="${o.pct}" data-okr="${o.id}" />
      </div>
    `).join('');

    list.querySelectorAll('input[data-okr]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const o = state.okrs.find((x) => x.id === inp.dataset.okr);
        if (!o) return;
        o.pct = Number(inp.value);
        save();
        const item = inp.closest('.okr-item');
        const pctEl = item?.querySelector('.okr-pct');
        if (pctEl) pctEl.textContent = `${o.pct}%`;
        const avgNow = state.okrs.length
          ? Math.round(state.okrs.reduce((s, x) => s + x.pct, 0) / state.okrs.length)
          : 0;
        document.getElementById('v-okr-pct').textContent = `${avgNow}%`;
      });
    });

    list.querySelectorAll('[data-del-okr]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.okrs = state.okrs.filter((x) => x.id !== btn.dataset.delOkr);
        save();
        renderOkrs();
      });
    });

    const avg = state.okrs.length
      ? Math.round(state.okrs.reduce((s, o) => s + o.pct, 0) / state.okrs.length)
      : 0;
    document.getElementById('v-okr-pct').textContent = `${avg}%`;
  }

  function renderFinance() {
    const f = state.finance;
    const net = (Number(f.inc) || 0) - (Number(f.exp) || 0);
    const yearEnd = (Number(f.start) || 0) + net * 12;
    const rate = f.inc > 0 ? Math.round((net / f.inc) * 100) : 0;
    const goalPct = f.target > 0 ? Math.max(0, Math.min(100, Math.round((yearEnd / f.target) * 100))) : 0;

    document.getElementById('v-savings-proj').textContent = `$${Math.round(yearEnd).toLocaleString('en-US')}`;
    document.getElementById('v-savings-rate').textContent = `Savings rate: ${rate}%`;
    document.getElementById('fin-monthly-net').textContent = `Monthly net savings: ${net >= 0 ? '+' : '-'}$${Math.abs(Math.round(net)).toLocaleString('en-US')}`;
    document.getElementById('fin-goal-pct').textContent = `${goalPct}% of 2027 goal`;
    document.getElementById('fin-progress-fill').style.width = `${goalPct}%`;

    const months = ['J','F','M','A','M','J','J','A','S','O','N','D'];
    const vals = months.map((_, idx) => Math.max(0, (Number(f.start) || 0) + net * (idx + 1)));
    const maxV = Math.max(1, Number(f.target) || 1, ...vals);
    document.getElementById('fin-chart').innerHTML = vals.map((v, i) => {
      const h = Math.max(6, Math.round((v / maxV) * 100));
      return `<div class="mini-bar-wrap" title="Month ${i + 1}: $${Math.round(v).toLocaleString()}"><div class="mini-bar" style="height:${h}%"></div><span class="mini-bar-lbl">${months[i]}</span></div>`;
    }).join('');
  }

  function renderAll() {
    applyLangAndMode();
    renderHabits();
    renderHeatmap();
    renderOkrs();
    renderFinance();
    document.getElementById('v-focus-mins').textContent = `${state.focusMinutes} min`;
  }

  // Forms & Finance inputs
  document.getElementById('habit-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('habit-input');
    const name = inp.value.trim();
    if (!name) return;
    state.habits.push({ id: 'h' + Date.now(), name, doneToday: false, streak: 0 });
    inp.value = '';
    save();
    renderAll();
  });

  document.getElementById('okr-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('okr-input');
    const title = inp.value.trim();
    if (!title) return;
    state.okrs.push({ id: 'o' + Date.now(), q: document.getElementById('okr-quarter').value, title, pct: 0 });
    inp.value = '';
    save();
    renderAll();
  });

  ['start', 'target', 'inc', 'exp'].forEach((k) => {
    const el = document.getElementById(`fin-${k}`);
    el.value = state.finance[k];
    el.addEventListener('input', () => {
      state.finance[k] = Number(el.value) || 0;
      save();
      renderFinance();
    });
  });

  document.querySelectorAll('.pill[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      save();
      applyLangAndMode();
    });
  });

  document.getElementById('btn-mode').addEventListener('click', () => {
    state.mode = state.mode === 'dark' ? 'light' : 'dark';
    save();
    applyLangAndMode();
  });

  // Pomodoro Timer + Procedural Brown Noise Synth
  let secondsLeft = 25 * 60;
  let activeMinutes = 25;
  let timerHandle = null;
  let noiseOn = false;
  let audioCtx = null;
  let noiseNode = null;

  function updateTimerDisplay() {
    const m = Math.floor(secondsLeft / 60);
    const s = secondsLeft % 60;
    document.getElementById('timer-display').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  document.querySelectorAll('.chip[data-mins]').forEach((btn) => {
    btn.addEventListener('click', () => {
      clearInterval(timerHandle);
      timerHandle = null;
      document.getElementById('btn-timer-toggle').textContent = 'Start Focus';
      document.querySelectorAll('.chip[data-mins]').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      activeMinutes = Number(btn.dataset.mins);
      secondsLeft = activeMinutes * 60;
      updateTimerDisplay();
    });
  });

  document.getElementById('btn-timer-toggle').addEventListener('click', () => {
    const btn = document.getElementById('btn-timer-toggle');
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
      btn.textContent = 'Resume Focus';
      return;
    }
    btn.textContent = 'Pause';
    timerHandle = setInterval(() => {
      secondsLeft--;
      if (secondsLeft <= 0) {
        clearInterval(timerHandle);
        timerHandle = null;
        state.focusMinutes += activeMinutes;
        save();
        document.getElementById('v-focus-mins').textContent = `${state.focusMinutes} min`;
        secondsLeft = activeMinutes * 60;
        btn.textContent = 'Start Focus';
      }
      updateTimerDisplay();
    }, 1000);
  });

  document.getElementById('btn-timer-reset').addEventListener('click', () => {
    clearInterval(timerHandle);
    timerHandle = null;
    secondsLeft = activeMinutes * 60;
    document.getElementById('btn-timer-toggle').textContent = 'Start Focus';
    updateTimerDisplay();
  });

  document.getElementById('btn-ambient').addEventListener('click', () => {
    const btn = document.getElementById('btn-ambient');
    noiseOn = !noiseOn;
    btn.textContent = noiseOn ? '🎧 Focus Noise: ON' : '🎧 Focus Noise: OFF';
    if (noiseOn) {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        audioCtx = audioCtx || new Ctx();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const bufferSize = audioCtx.sampleRate * 2;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const out = buffer.getChannelData(0);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          out[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = out[i];
          out[i] *= 1.4;
        }
        const src = audioCtx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;
        const gain = audioCtx.createGain();
        gain.gain.value = 0.14;
        src.connect(gain);
        gain.connect(audioCtx.destination);
        src.start();
        noiseNode = src;
      } catch {}
    } else if (noiseNode) {
      try { noiseNode.stop(); } catch {}
      noiseNode = null;
    }
  });

  // Local JSON Backup Export
  document.getElementById('btn-export-json').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `focusos-2027-backup-${todayKey}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  document.getElementById('btn-reset-demo').addEventListener('click', () => {
    state = defaultState();
    save();
    ['start', 'target', 'inc', 'exp'].forEach((k) => {
      document.getElementById(`fin-${k}`).value = state.finance[k];
    });
    renderAll();
  });

  renderAll();
  updateTimerDisplay();
})();
