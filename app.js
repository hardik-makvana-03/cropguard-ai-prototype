/* CropGuard AI — Interactive Prototype Logic */

(() => {
  const { LOCATIONS, STAGES, CROPS, DEMO_SAMPLES, SYMPTOMS, INITIAL_QUEUE, UI, computeRisk, fetchLiveWeather } = window.CROPGUARD_DATA;
  const STORAGE_KEY = 'cropguard_ai_proto_v1';

  const saved = (() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; }
  })();

  const state = {
    lang: saved.lang || 'en',
    view: 'radar',
    phoneMode: false,
    locationId: saved.locationId || 'junagadh',
    cropId: saved.cropId || 'groundnut',
    stageId: saved.stageId || 'vegetative',
    weatherCache: {},
    simActive: false,
    simHumidity: 74,
    simNdvi: 14,
    simReports: 4,
    checkedIpm: saved.checkedIpm || {},
    selectedSampleId: 'sample_caterpillar',
    uploadedImg: null,
    selectedSymptoms: ['hole', 'larva'],
    triageResult: null,
    queue: saved.queue || INITIAL_QUEUE.map(x => ({ ...x })),
    feedback: saved.feedback || [
      { id: 'fb-1', time: '25m ago', loc: 'Junagadh', crop: 'groundnut', status: 'confirmed', note: '2 larvae spotted near border row' },
      { id: 'fb-2', time: '2h ago', loc: 'Kadiyavad', crop: 'cotton', status: 'clear', note: 'Healthy canopy — no spray needed' }
    ],
    selectedMapLoc: 'junagadh'
  };

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        lang: state.lang,
        locationId: state.locationId,
        cropId: state.cropId,
        stageId: state.stageId,
        checkedIpm: state.checkedIpm,
        queue: state.queue,
        feedback: state.feedback
      }));
    } catch {}
  }

  const $ = id => document.getElementById(id);
  const t = () => UI[state.lang];
  const locObj = (id = state.locationId) => LOCATIONS.find(l => l.id === id) || LOCATIONS[0];
  const cropObj = (id = state.cropId) => CROPS[id] || CROPS.groundnut;
  const stageObj = (id = state.stageId) => STAGES.find(s => s.id === id) || STAGES[1];

  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2500);
  }

  function currentWeather() {
    const loc = locObj();
    const base = state.weatherCache[loc.id] || { live: false, ...loc.fallback };
    return state.simActive ? { ...base, humidity: state.simHumidity } : base;
  }

  function currentRisk() {
    const loc = locObj();
    const w = currentWeather();
    const ndvi = state.simActive ? state.simNdvi : loc.fallback.ndviDrop;
    const reports = state.simActive ? state.simReports : loc.fallback.reports + state.feedback.filter(f => f.loc === loc.short.en && f.status === 'confirmed').length - 1;
    return computeRisk({
      locationId: loc.id,
      cropId: state.cropId,
      stageId: state.stageId,
      weather: w,
      ndviDrop: ndvi,
      reports: Math.max(0, reports)
    });
  }

  async function loadWeatherForLocation(id) {
    const loc = locObj(id);
    if (!state.weatherCache[id]) {
      const w = await fetchLiveWeather(loc);
      state.weatherCache[id] = w;
    }
    const w = state.weatherCache[id];
    if (!state.simActive) {
      state.simHumidity = w.humidity;
      state.simNdvi = loc.fallback.ndviDrop;
      state.simReports = loc.fallback.reports;
    }
    renderAll();
  }

  function populateSelects() {
    const lSel = $('locationSelect');
    lSel.innerHTML = LOCATIONS.map(l => `<option value="${l.id}" ${l.id === state.locationId ? 'selected' : ''}>${l.name[state.lang]}</option>`).join('');
    const cSel = $('cropSelect');
    cSel.innerHTML = Object.values(CROPS).map(c => `<option value="${c.id}" ${c.id === state.cropId ? 'selected' : ''}>${c.name[state.lang]}</option>`).join('');
    const sSel = $('stageSelect');
    sSel.innerHTML = STAGES.map(s => `<option value="${s.id}" ${s.id === state.stageId ? 'selected' : ''}>${s.name[state.lang]}</option>`).join('');
  }

  function renderHeader() {
    const tr = t();
    $('protoStripText').textContent = tr.protoNote;
    $('brandSubText').textContent = tr.brandSub;
    $('phoneModeText').textContent = state.phoneMode ? tr.desktopView : tr.phoneView;
    $('phoneModeBtn').classList.toggle('active', state.phoneMode);

    document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === state.lang));

    const pendingCount = state.queue.filter(q => q.status === 'pending').length;
    $('tab-radar').textContent = tr.tabs.radar;
    $('tab-scout').textContent = tr.tabs.scout;
    $('tab-ipm').textContent = tr.tabs.ipm;
    $('tab-alerts').textContent = tr.tabs.alerts;
    $('tab-fpo').innerHTML = `${tr.tabs.fpo}${pendingCount > 0 ? ` <span class="tab-badge">${pendingCount}</span>` : ''}`;

    const w = state.weatherCache[state.locationId];
    const badge = $('weatherBadge');
    if (w && w.live) {
      badge.classList.remove('offline');
      $('weatherBadgeText').textContent = `${tr.liveWeather} · ${w.temp}°C`;
    } else {
      badge.classList.add('offline');
      $('weatherBadgeText').textContent = tr.demoSnapshot;
    }

    $('footerDisclaimer').textContent = tr.disclaimerSmall;
  }

  function renderGauge(score, level) {
    const color = level === 'high' ? '#C83222' : level === 'watch' ? '#D97706' : '#116A3F';
    const track = level === 'high' ? '#F5CCC7' : level === 'watch' ? '#F0DDA8' : '#CBE5D4';
    const totalLen = 204.2; // approx half circle r=65
    const fillLen = Math.max(8, (score / 100) * totalLen);
    $('gaugeWrap').innerHTML = `
      <svg viewBox="0 0 180 112" style="width:100%; height:auto; display:block;">
        <path d="M25 94 A65 65 0 0 1 155 94" fill="none" stroke="${track}" stroke-width="15" stroke-linecap="round"/>
        <path d="M25 94 A65 65 0 0 1 155 94" fill="none" stroke="${color}" stroke-width="15" stroke-linecap="round"
              stroke-dasharray="${fillLen} 300" style="transition:stroke-dasharray 0.4s ease;"/>
        <text x="90" y="76" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="38" font-weight="800" fill="${color}">${score}</text>
        <text x="90" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#6F8275" letter-spacing="1">${state.lang === 'gu' ? '/ 100 જોખમ' : '/ 100 RISK'}</text>
      </svg>`;
  }

  function renderOutlookChart(forecast) {
    const svg = $('outlookChart');
    const W = 600, H = 205;
    const pad = { l: 34, r: 16, t: 16, b: 30 };
    const cw = W - pad.l - pad.r;
    const ch = H - pad.t - pad.b;

    const x = i => pad.l + (i / (forecast.length - 1)) * cw;
    const y = v => pad.t + (1 - v / 100) * ch;

    const pts = forecast.map((d, i) => [x(i), y(d.val)]);
    const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L${pts[pts.length - 1][0].toFixed(1)},${(pad.t + ch).toFixed(1)} L${pts[0][0].toFixed(1)},${(pad.t + ch).toFixed(1)} Z`;

    const lastVal = forecast[forecast.length - 1].val;
    const strokeCol = lastVal >= 70 ? '#C83222' : lastVal >= 46 ? '#D97706' : '#116A3F';
    const fillCol = lastVal >= 70 ? '#F8C9C4' : lastVal >= 46 ? '#FBE5AA' : '#BFE5CC';

    let grid = '';
    [0, 25, 50, 75, 100].forEach(g => {
      const gy = y(g).toFixed(1);
      grid += `<line x1="${pad.l}" y1="${gy}" x2="${W - pad.r}" y2="${gy}" stroke="#E5ECE4" stroke-width="1"/>`;
      grid += `<text x="${pad.l - 7}" y="${Number(gy) + 3}" text-anchor="end" font-size="9.5" fill="#6F8275" font-weight="600">${g}</text>`;
    });

    const threshWatch = `<line x1="${pad.l}" y1="${y(46).toFixed(1)}" x2="${W - pad.r}" y2="${y(46).toFixed(1)}" stroke="#D97706" stroke-width="1.3" stroke-dasharray="5 4" opacity="0.75"/>`;
    const threshHigh = `<line x1="${pad.l}" y1="${y(70).toFixed(1)}" x2="${W - pad.r}" y2="${y(70).toFixed(1)}" stroke="#C83222" stroke-width="1.3" stroke-dasharray="5 4" opacity="0.75"/>`;

    let labels = '';
    let dots = '';
    forecast.forEach((d, i) => {
      if (i % 2 === 0 || i === forecast.length - 1) {
        labels += `<text x="${x(i).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="9.5" fill="#6F8275" font-weight="600">${d.day}</text>`;
      }
      dots += `<circle cx="${x(i).toFixed(1)}" cy="${y(d.val).toFixed(1)}" r="4.2" fill="#fff" stroke="${strokeCol}" stroke-width="2" class="chart-dot" data-idx="${i}" style="cursor:pointer;"/>`;
    });

    svg.innerHTML = `
      <defs>
        <linearGradient id="cgArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${fillCol}" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="${fillCol}" stop-opacity="0.06"/>
        </linearGradient>
      </defs>
      ${grid}${threshWatch}${threshHigh}
      <path d="${areaPath}" fill="url(#cgArea)"/>
      <path d="${linePath}" fill="none" stroke="${strokeCol}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
      ${dots}${labels}
    `;

    const tip = $('chartTooltip');
    svg.querySelectorAll('.chart-dot').forEach(dot => {
      dot.addEventListener('mouseenter', e => {
        const idx = Number(e.target.dataset.idx);
        const item = forecast[idx];
        const rect = svg.getBoundingClientRect();
        tip.textContent = `${item.day}: Risk ${item.val}/100`;
        tip.style.left = `${(x(idx) / W) * rect.width}px`;
        tip.style.top = `${(y(item.val) / H) * rect.height}px`;
        tip.style.display = 'block';
      });
      dot.addEventListener('mouseleave', () => { tip.style.display = 'none'; });
    });
  }

  function renderRadar() {
    const tr = t();
    const loc = locObj();
    const crop = cropObj();
    const stage = stageObj();
    const w = currentWeather();
    const risk = currentRisk();

    populateSelects();
    $('lblCluster').textContent = tr.clusterLabel;
    $('lblCrop').textContent = tr.cropLabel;
    $('lblStage').textContent = tr.stageLabel;

    const banner = $('riskBanner');
    banner.className = `risk-banner level-${risk.level}`;
    const pill = $('riskPill');
    pill.className = `pill pill-${risk.level}`;
    pill.textContent = tr.riskLevels[risk.level];
    $('watchWindowText').textContent = `${tr.leadWindow}: ${risk.watchWindow[state.lang]}`;
    $('riskHeadline').textContent = tr.riskHeadline[risk.level];
    $('riskMeta').textContent = `${crop.name[state.lang]} · ${loc.short[state.lang]} · ${stage.name[state.lang]} (${loc.fpo})`;

    renderGauge(risk.score, risk.level);

    $('nextStepKicker').textContent = tr.nextStepLabel;
    $('nextStepText').textContent = crop.ipmSteps[0].title[state.lang];
    $('jumpScoutBtn').textContent = tr.tabs.scout;
    $('jumpAlertBtn').textContent = tr.tabs.alerts;

    $('outlookTitle').textContent = tr.outlookTitle;
    renderOutlookChart(risk.forecast14d);

    // Weather card
    $('weatherCardTitle').textContent = tr.weatherCard;
    $('weatherSourceNote').textContent = state.simActive
      ? (state.lang === 'en' ? 'Simulator active' : 'સિમ્યુલેટર ચાલુ')
      : (w.live ? 'Open-Meteo Live' : 'Offline snapshot');
    $('weatherGrid').innerHTML = `
      <div class="w-tile"><div class="w-val">${w.temp}°C</div><div class="w-lbl">${tr.temp}</div></div>
      <div class="w-tile"><div class="w-val">${w.humidity}%</div><div class="w-lbl">${tr.humidity}</div></div>
      <div class="w-tile"><div class="w-val">${w.rain}mm</div><div class="w-lbl">${tr.rain}</div></div>
      <div class="w-tile"><div class="w-val">${w.wind}</div><div class="w-lbl">${tr.wind} km/h</div></div>
    `;

    // Signal breakdown bars
    $('breakdownTitle').textContent = tr.signalBreakdown;
    const barItems = [
      { label: state.lang === 'en' ? 'Weather / Humidity Risk' : 'હવામાન / ભેજ જોખમ', val: risk.breakdown.weather, wt: '38%' },
      { label: state.lang === 'en' ? 'Satellite NDVI Stress' : 'સેટેલાઇટ NDVI તણાવ', val: risk.breakdown.ndvi, wt: '24%' },
      { label: state.lang === 'en' ? 'Crop Growth Stage' : 'પાક અવસ્થા સંવેદનશીલતા', val: risk.breakdown.stage, wt: '18%' },
      { label: state.lang === 'en' ? 'Nearby Farmer Reports' : 'નજીકના ખેડૂત રિપોર્ટ', val: risk.breakdown.reports, wt: '20%' }
    ];
    $('breakdownBars').innerHTML = barItems.map(b => {
      const col = b.val >= 70 ? '#C83222' : b.val >= 46 ? '#D97706' : '#116A3F';
      return `<div class="sig-row">
        <div class="sig-head"><span>${b.label} <small style="color:var(--subtle);">(${b.wt})</small></span><span style="color:${col};font-weight:800;">${b.val}%</span></div>
        <div class="sig-track"><div class="sig-fill" style="width:${b.val}%;background:${col};"></div></div>
      </div>`;
    }).join('');

    // Top pest threats
    $('threatsTitle').textContent = tr.topThreats;
    $('threatsList').innerHTML = risk.threats.map(p => {
      const col = p.pct >= 70 ? '#C83222' : p.pct >= 46 ? '#D97706' : '#116A3F';
      return `<div class="threat-item">
        <div>
          <div class="threat-name">${p.name[state.lang]}</div>
          <div class="threat-trig">${p.trigger[state.lang]}</div>
        </div>
        <div class="threat-pct" style="color:${col};">${p.pct}%</div>
      </div>`;
    }).join('');

    // Simulator labels & values
    $('simTitle').textContent = tr.simulatorTitle;
    $('simDesc').textContent = tr.simulatorDesc;
    $('resetSimBtn').textContent = tr.resetSim;
    $('lblHumSim').textContent = tr.humSlider;
    $('lblNdviSim').textContent = tr.ndviSlider;
    $('lblRepSim').textContent = tr.repSlider;
    $('simHumidity').value = state.simHumidity;
    $('simNdvi').value = state.simNdvi;
    $('simReports').value = state.simReports;
    $('valHumSim').textContent = `${state.simHumidity}%`;
    $('valNdviSim').textContent = `-${state.simNdvi}%`;
    $('valRepSim').textContent = `${state.simReports}`;
  }

  function renderScout() {
    const tr = t();
    $('triageTitle').textContent = tr.triageTitle;
    $('triageSub').textContent = tr.triageSub;
    $('triageBadge').textContent = tr.triageBadge;
    $('uploadPrompt').textContent = tr.uploadPrompt;
    $('orSampleLbl').textContent = tr.orSample;
    $('symptomsPromptLbl').textContent = tr.symptomsPrompt;
    $('runTriageBtn').textContent = tr.runTriage;

    const activeSample = DEMO_SAMPLES.find(s => s.id === state.selectedSampleId) || DEMO_SAMPLES[0];
    $('triagePreviewImg').src = state.uploadedImg || activeSample.img;

    $('sampleRow').innerHTML = DEMO_SAMPLES.map(s => `
      <button class="sample-card ${!state.uploadedImg && state.selectedSampleId === s.id ? 'active' : ''}" data-sample="${s.id}">
        <img src="${s.img}" alt="${s.label[state.lang]}" />
        <span>${s.label[state.lang]}</span>
      </button>
    `).join('');

    $('sampleRow').querySelectorAll('.sample-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = DEMO_SAMPLES.find(x => x.id === btn.dataset.sample);
        state.uploadedImg = null;
        state.selectedSampleId = s.id;
        state.selectedSymptoms = [...s.symptomIds];
        state.triageResult = null;
        renderScout();
      });
    });

    $('symptomGrid').innerHTML = SYMPTOMS.map(sym => `
      <button class="sym-chip ${state.selectedSymptoms.includes(sym.id) ? 'active' : ''}" data-sym="${sym.id}">
        <span>${state.selectedSymptoms.includes(sym.id) ? '✓' : '○'}</span>
        <span>${sym.label[state.lang]}</span>
      </button>
    `).join('');

    $('symptomGrid').querySelectorAll('.sym-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.sym;
        if (state.selectedSymptoms.includes(id)) {
          state.selectedSymptoms = state.selectedSymptoms.filter(x => x !== id);
        } else {
          state.selectedSymptoms.push(id);
        }
        renderScout();
      });
    });

    const box = $('triageResultBox');
    if (!state.triageResult) {
      box.innerHTML = `<div style="background:var(--sage);border:1px dashed var(--border);border-radius:14px;padding:18px;font-size:12.5px;color:var(--subtle);text-align:center;">
        ${state.lang === 'en' ? 'Click “Generate IPM Triage Plan” to evaluate selected symptoms against crop-stage thresholds.' : 'પસંદ કરેલા લક્ષણો માટે IPM પ્લાન બનાવવા ઉપરના બટન પર ક્લિક કરો.'}
      </div>`;
    } else {
      const r = state.triageResult;
      const lvlClass = r.severity === 'high' ? 'pill-high' : r.severity === 'watch' ? 'pill-watch' : 'pill-low';
      box.innerHTML = `
        <div style="background:${r.severity === 'high' ? '#FFF6F5' : r.severity === 'watch' ? '#FFFAEC' : '#F1FAF4'};border:1.5px solid ${r.severity === 'high' ? 'var(--red-border)' : r.severity === 'watch' ? 'var(--amber-border)' : 'var(--signal-border)'};border-radius:14px;padding:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="pill ${lvlClass}">${tr.riskLevels[r.severity]}</span>
            <span style="font-size:11px;font-weight:700;color:var(--muted);">${r.cropName}</span>
          </div>
          <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:16px;font-weight:800;margin-top:8px;">${r.matchTitle}</div>
          <p style="font-size:12.5px;color:var(--muted);margin-top:4px;line-height:1.45;">${r.finding}</p>
          <div style="margin-top:10px;padding-top:10px;border-top:1px solid rgba(0,0,0,0.08);font-size:12.5px;font-weight:600;color:var(--forest);">
            ✓ ${r.action}
          </div>
          <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" id="submitExpertBtn" ${r.submitted ? 'disabled' : ''}>${r.submitted ? tr.sentExpert : tr.sendToExpert}</button>
            <button class="btn btn-outline btn-sm" id="goIpmFromTriageBtn">${tr.tabs.ipm} →</button>
          </div>
        </div>
      `;
      const subBtn = $('submitExpertBtn');
      if (subBtn && !r.submitted) {
        subBtn.addEventListener('click', () => {
          const activeS = DEMO_SAMPLES.find(s => s.id === state.selectedSampleId) || DEMO_SAMPLES[0];
          state.queue.unshift({
            id: 'rev-' + Date.now(),
            farmer: state.lang === 'en' ? 'Field Upload (Prototype)' : 'ખેતર અપલોડ (પ્રોટોટાઇપ)',
            village: locObj().short.en,
            cropId: state.cropId,
            symptom: { en: r.symptomSummaryEn, gu: r.symptomSummaryGu },
            time: 'Just now',
            risk: r.severity === 'high' ? 84 : r.severity === 'watch' ? 60 : 28,
            img: state.uploadedImg || activeS.img,
            status: 'pending'
          });
          r.submitted = true;
          persist();
          toast(tr.sentExpert);
          renderHeader();
          renderScout();
          renderFpo();
        });
      }
      const goIpm = $('goIpmFromTriageBtn');
      if (goIpm) goIpm.addEventListener('click', () => switchView('ipm'));
    }
  }

  function runTriage() {
    const crop = cropObj();
    const syms = state.selectedSymptoms;
    let severity = 'low';
    let matchPest = crop.pests[0];
    let bestHits = -1;
    crop.pests.forEach(p => {
      const hits = p.symptoms.filter(s => syms.includes(s)).length;
      if (hits > bestHits) { bestHits = hits; matchPest = p; }
    });
    if (syms.includes('larva') || (syms.includes('hole') && syms.length >= 2) || syms.length >= 3) {
      severity = 'high';
    } else if (syms.length >= 1) {
      severity = 'watch';
    }

    const symNamesEn = syms.length ? syms.map(id => SYMPTOMS.find(x => x.id === id).label.en).join(', ') : 'Routine healthy check';
    const symNamesGu = syms.length ? syms.map(id => SYMPTOMS.find(x => x.id === id).label.gu).join(', ') : 'સામાન્ય પાક તપાસ';

    const finding = severity === 'low'
      ? (state.lang === 'en' ? 'No acute chewing or sucking-pest damage selected. Maintain weekly scouting and sticky traps.' : 'ગંભીર નુકસાન પસંદ થયું નથી. અઠવાડિક નિરીક્ષણ ચાલુ રાખો.')
      : (state.lang === 'en'
          ? `Selected signs match ${matchPest.name.en} pattern (${bestHits > 0 ? bestHits + ' signal match' : 'preliminary review'}). Recommend human verification before spraying.`
          : `પસંદ કરેલ લક્ષણો ${matchPest.name.gu} સાથે મળે છે. દવા છાંટતા પહેલાં નિષ્ણાતની ખાતરી કરો.`);

    const action = severity === 'high' ? crop.ipmSteps[3].title[state.lang] : crop.ipmSteps[0].title[state.lang];

    state.triageResult = {
      severity,
      cropName: crop.name[state.lang],
      matchTitle: severity === 'low'
        ? (state.lang === 'en' ? 'Healthy / Low-Risk Check' : 'ઓછું જોખમ / સામાન્ય પાક')
        : `${matchPest.name[state.lang]}`,
      finding,
      action,
      symptomSummaryEn: symNamesEn,
      symptomSummaryGu: symNamesGu,
      submitted: false
    };
    renderScout();
  }

  function renderIpm() {
    const tr = t();
    const crop = cropObj();
    const key = crop.id;
    if (!state.checkedIpm[key]) state.checkedIpm[key] = ['scout'];
    const checked = state.checkedIpm[key];

    $('ipmTitle').textContent = tr.ipmTitle;
    $('ipmSub').textContent = tr.ipmSub;
    $('resetIpmBtn').textContent = tr.resetIpm;
    $('progressLbl').textContent = tr.progressLabel;
    $('savedLbl').textContent = tr.savedLabel;
    $('ipmCropHeading').textContent = `${crop.name[state.lang]} — ${crop.season[state.lang]}`;

    const total = crop.ipmSteps.length;
    const done = checked.length;
    const pct = Math.round((done / total) * 100);
    const savedINR = crop.ipmSteps.filter(s => checked.includes(s.id)).reduce((acc, s) => acc + s.costSave, 0);

    $('ipmPctText').textContent = `${pct}%`;
    $('ipmCountText').textContent = `${done} / ${total}`;
    $('ipmProgressBar').style.width = `${pct}%`;
    $('savedAmountText').textContent = `₹${savedINR.toLocaleString('en-IN')}`;
    $('savedMaxText').textContent = `/ ₹${crop.avgSprayCostINR.toLocaleString('en-IN')} avg spray`;
    $('savedNote').textContent = state.lang === 'en'
      ? 'Illustrative estimate: completing monitoring & bio-control steps before broad chemical sprays reduces avoidable input cost.'
      : 'અંદાજિત બચત: રાસાયણિક છંટકાવ પહેલાં નિરીક્ષણ અને જૈવિક ઉપાયો અપનાવવાથી ખર્ચ ઘટે છે.';

    $('ipmChecklist').innerHTML = crop.ipmSteps.map(step => {
      const isChecked = checked.includes(step.id);
      return `<div class="ipm-step ${isChecked ? 'checked' : ''}" data-step="${step.id}">
        <div class="ipm-check">${isChecked ? '✓' : ''}</div>
        <div style="flex:1;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <span class="ipm-title" style="font-weight:700;font-size:14.5px;">${step.title[state.lang]}</span>
            <span class="tier-pill tier-${step.tier}">${tr.tierLabels[step.tier]}</span>
          </div>
          <div style="font-size:12.5px;color:var(--muted);margin-top:4px;line-height:1.4;">${step.detail[state.lang]}</div>
          ${step.costSave > 0 ? `<div style="font-size:11px;font-weight:700;color:var(--emerald);margin-top:5px;">+ ₹${step.costSave} ${state.lang === 'en' ? 'protected vs broad spray' : 'બચત અંદાજ'}</div>` : ''}
        </div>
      </div>`;
    }).join('');

    $('ipmChecklist').querySelectorAll('.ipm-step').forEach(el => {
      el.addEventListener('click', () => {
        const sid = el.dataset.step;
        if (checked.includes(sid)) {
          state.checkedIpm[key] = checked.filter(x => x !== sid);
        } else {
          state.checkedIpm[key] = [...checked, sid];
        }
        persist();
        renderIpm();
      });
    });
  }

  function buildMessages() {
    const loc = locObj();
    const crop = cropObj();
    const stage = stageObj();
    const risk = currentRisk();
    const topPest = risk.threats[0];

    const waEn = `🌱 *CropGuard AI Alert — ${loc.short.en}*\nStatus: *${UI.en.riskLevels[risk.level]} (${risk.score}/100)*\nCrop: ${crop.name.en} (${stage.name.en})\nWatch Window: ${risk.watchWindow.en}\nTop Threat: ${topPest.name.en}\n\n✅ *Next Step:* ${crop.ipmSteps[0].title.en}\nReply *1* = Pest Seen | *2* = No Pest | *3* = Photo Help`;

    const waGu = `🌱 *CropGuard AI ચેતવણી — ${loc.short.gu}*\nસ્થિતિ: *${UI.gu.riskLevels[risk.level]} (${risk.score}/100)*\nપાક: ${crop.name.gu} (${stage.name.gu})\nસમયગાળો: ${risk.watchWindow.gu}\nમુખ્ય જીવાત: ${topPest.name.gu}\n\n✅ *આગળનું પગલું:* ${crop.ipmSteps[0].title.gu}\nજવાબ: *1* જીવાત મળી | *2* નથી | *3* ફોટો મદદ`;

    const smsEn = `CropGuard [${loc.short.en}] ${crop.name.en}: ${UI.en.riskLevels[risk.level]} ${risk.score}/100 (${risk.watchWindow.en}). Watch ${topPest.name.en}. Scout 5-10 plants first.`;
    const smsGu = `CropGuard [${loc.short.gu}] ${crop.name.gu}: ${UI.gu.riskLevels[risk.level]} ${risk.score}/100. 5-10 છોડ તપાસો, પછી જ દવા છાંટો.`;

    return {
      wa: state.lang === 'gu' ? waGu : waEn,
      sms: state.lang === 'gu' ? smsGu : smsEn
    };
  }

  function renderAlerts() {
    const tr = t();
    $('alertsTitle').textContent = tr.alertsTitle;
    $('alertsSub').textContent = tr.alertsSub;
    $('waCardTitle').textContent = tr.waCard;
    $('smsCardTitle').textContent = tr.smsCard;
    $('copyWaBtn').textContent = tr.copyMsg;
    $('openWaLink').textContent = tr.openWa;
    $('fbTitle').textContent = tr.feedbackTitle;
    $('fbDesc').textContent = tr.feedbackDesc;
    $('fbBtnConfirmed').textContent = tr.fbConfirmed;
    $('fbBtnClear').textContent = tr.fbClear;
    $('fbBtnHelp').textContent = tr.fbHelp;
    $('fbLogTitle').textContent = tr.fbLogTitle;

    const msgs = buildMessages();
    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    $('waMessageText').innerHTML = esc(msgs.wa).replace(/\*([^*]+)\*/g, '<strong>$1</strong>');
    $('smsMessageText').textContent = msgs.sms;
    $('smsLenPill').textContent = `${msgs.sms.length} / 160`;
    $('openWaLink').href = `https://wa.me/?text=${encodeURIComponent(msgs.wa)}`;

    $('feedbackLog').innerHTML = state.feedback.slice(0, 6).map(fb => {
      const cls = fb.status === 'confirmed' ? 'pill-high' : fb.status === 'clear' ? 'pill-low' : 'pill-watch';
      const lbl = fb.status === 'confirmed' ? tr.fbConfirmed : fb.status === 'clear' ? tr.fbClear : tr.fbHelp;
      return `<div class="fb-item">
        <div><strong>${fb.loc}</strong> · ${CROPS[fb.crop] ? CROPS[fb.crop].name[state.lang] : fb.crop} <span style="color:var(--subtle);">— ${fb.note}</span></div>
        <div style="display:flex;align-items:center;gap:8px;"><span style="font-size:11px;color:var(--subtle);">${fb.time}</span><span class="pill ${cls}">${lbl}</span></div>
      </div>`;
    }).join('');
  }

  function renderFpo() {
    const tr = t();
    $('fpoTitle').textContent = tr.fpoTitle;
    $('fpoSub').textContent = tr.fpoSub;
    $('mapTitle').textContent = tr.mapTitle;
    $('mapHint').textContent = tr.mapHint;
    $('queueTitle').textContent = tr.queueTitle;
    $('cohortTitle').textContent = tr.cohortTitle;

    const clusterRows = LOCATIONS.map(loc => {
      const w = state.weatherCache[loc.id] || loc.fallback;
      const r = computeRisk({
        locationId: loc.id,
        cropId: loc.id === 'kadiyavad' ? 'cotton' : 'groundnut',
        stageId: 'flowering',
        weather: w,
        ndviDrop: loc.fallback.ndviDrop,
        reports: loc.fallback.reports
      });
      return { loc, w, r };
    });

    const totalFarms = LOCATIONS.reduce((a, b) => a + b.farms, 0);
    const highCount = clusterRows.filter(x => x.r.level === 'high').length;
    const reviewed = state.queue.filter(q => q.status !== 'pending');
    const approved = state.queue.filter(q => q.status === 'approved').length;
    const precision = reviewed.length ? Math.round((approved / reviewed.length) * 100) : 0;
    const pending = state.queue.filter(q => q.status === 'pending').length;

    $('fpoKpis').innerHTML = `
      <div class="kpi-card"><div class="kpi-lbl">${tr.kpiFarms}</div><div class="kpi-val">${totalFarms}</div></div>
      <div class="kpi-card"><div class="kpi-lbl">${tr.kpiHighRisk}</div><div class="kpi-val" style="color:${highCount ? '#C83222' : 'var(--emerald)'};">${highCount}</div></div>
      <div class="kpi-card"><div class="kpi-lbl">${tr.kpiPrecision}</div><div class="kpi-val" style="color:var(--emerald);">${precision}%</div></div>
      <div class="kpi-card"><div class="kpi-lbl">${tr.kpiPending}</div><div class="kpi-val" style="color:var(--amber-text);">${pending}</div></div>
    `;

    // Map pins
    const stage = $('mapStage');
    stage.querySelectorAll('.map-pin').forEach(p => p.remove());
    clusterRows.forEach(({ loc, r }) => {
      const pin = document.createElement('button');
      pin.className = `map-pin pin-${r.level} ${state.selectedMapLoc === loc.id ? 'selected' : ''}`;
      pin.style.left = `${loc.mapX}%`;
      pin.style.top = `${loc.mapY}%`;
      pin.innerHTML = `<span>${loc.short[state.lang]}</span><span>${r.score}</span>`;
      pin.addEventListener('click', () => {
        state.selectedMapLoc = loc.id;
        renderFpo();
      });
      stage.appendChild(pin);
    });

    const sel = clusterRows.find(x => x.loc.id === state.selectedMapLoc) || clusterRows[0];
    $('mapSelectedBar').innerHTML = `
      <div style="font-size:13px;">
        <strong>${sel.loc.name[state.lang]}</strong> · ${sel.loc.fpo} (${sel.loc.farms} plots)
        &nbsp;<span class="pill pill-${sel.r.level}">${sel.r.score}/100</span>
      </div>
      <button class="btn btn-primary btn-sm" id="loadMapClusterBtn">${tr.loadCluster} →</button>
    `;
    $('loadMapClusterBtn').addEventListener('click', () => {
      state.locationId = sel.loc.id;
      state.simActive = false;
      persist();
      loadWeatherForLocation(sel.loc.id);
      switchView('radar');
      toast(`${sel.loc.short[state.lang]} loaded`);
    });

    // Review queue
    $('reviewQueueList').innerHTML = state.queue.slice(0, 5).map(item => {
      const statusBadge = item.status === 'pending'
        ? `<span class="pill pill-watch">PENDING</span>`
        : item.status === 'approved'
          ? `<span class="pill pill-low">APPROVED</span>`
          : `<span class="pill pill-blue">FALSE ALARM</span>`;
      return `<div class="queue-item">
        <img src="${item.img}" alt="${item.village}" />
        <div style="flex:1;min-width:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:nowrap;">
            <strong style="font-size:12.8px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${item.farmer} · ${item.village}</strong>
            <span style="flex-shrink:0;">${statusBadge}</span>
          </div>
          <div style="font-size:12px;color:var(--muted);margin-top:2px;">${item.symptom[state.lang]} · <span style="color:var(--subtle);">${item.time}</span></div>
          ${item.status === 'pending' ? `
            <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">
              <button class="btn btn-primary btn-sm" data-action="approved" data-id="${item.id}">${tr.approve}</button>
              <button class="btn btn-outline btn-sm" data-action="dismissed" data-id="${item.id}">${tr.dismiss}</button>
            </div>` : ''}
        </div>
      </div>`;
    }).join('');

    $('reviewQueueList').querySelectorAll('button[data-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        const q = state.queue.find(x => x.id === btn.dataset.id);
        if (q) {
          q.status = btn.dataset.action;
          persist();
          toast(btn.dataset.action === 'approved' ? 'Alert approved & queued for dispatch' : 'Logged as false alarm to refine model');
          renderHeader();
          renderFpo();
        }
      });
    });

    // Cohort table
    $('cohortTableBody').innerHTML = clusterRows.map(({ loc, w, r }) => `
      <tr>
        <td><strong>${loc.name[state.lang]}</strong></td>
        <td style="color:var(--muted);">${loc.fpo}</td>
        <td>${loc.farms}</td>
        <td>${w.humidity}%</td>
        <td>-${loc.fallback.ndviDrop}%</td>
        <td><span class="pill pill-${r.level}">${r.score} · ${tr.riskLevels[r.level]}</span></td>
        <td><button class="btn btn-outline btn-sm" data-inspect="${loc.id}">${tr.loadCluster}</button></td>
      </tr>
    `).join('');

    $('cohortTableBody').querySelectorAll('button[data-inspect]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.locationId = btn.dataset.inspect;
        state.simActive = false;
        persist();
        loadWeatherForLocation(state.locationId);
        switchView('radar');
      });
    });
  }

  function switchView(viewName) {
    state.view = viewName;
    document.querySelectorAll('.nav-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.view === viewName));
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === `view-${viewName}`));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderAll();
  }

  function renderAll() {
    renderHeader();
    renderRadar();
    renderScout();
    renderIpm();
    renderAlerts();
    renderFpo();
  }

  // Event bindings
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => switchView(tab.dataset.view));
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      persist();
      renderAll();
    });
  });
  $('phoneModeBtn').addEventListener('click', () => {
    state.phoneMode = !state.phoneMode;
    document.body.classList.toggle('phone-mode', state.phoneMode);
    renderHeader();
  });

  $('locationSelect').addEventListener('change', e => {
    state.locationId = e.target.value;
    state.simActive = false;
    persist();
    loadWeatherForLocation(state.locationId);
  });
  $('cropSelect').addEventListener('change', e => {
    state.cropId = e.target.value;
    state.triageResult = null;
    persist();
    renderAll();
  });
  $('stageSelect').addEventListener('change', e => {
    state.stageId = e.target.value;
    persist();
    renderAll();
  });

  $('jumpScoutBtn').addEventListener('click', () => switchView('scout'));
  $('jumpAlertBtn').addEventListener('click', () => switchView('alerts'));

  ['simHumidity', 'simNdvi', 'simReports'].forEach(id => {
    $(id).addEventListener('input', () => {
      state.simActive = true;
      state.simHumidity = Number($('simHumidity').value);
      state.simNdvi = Number($('simNdvi').value);
      state.simReports = Number($('simReports').value);
      renderRadar();
      renderAlerts();
    });
  });
  $('resetSimBtn').addEventListener('click', () => {
    state.simActive = false;
    const loc = locObj();
    const w = state.weatherCache[loc.id] || loc.fallback;
    state.simHumidity = w.humidity;
    state.simNdvi = loc.fallback.ndviDrop;
    state.simReports = loc.fallback.reports;
    renderRadar();
    renderAlerts();
    toast('Reset to live / baseline signals');
  });

  // Upload photo
  $('uploadZone').addEventListener('click', () => $('photoInput').click());
  $('photoInput').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      state.uploadedImg = ev.target.result;
      state.triageResult = null;
      renderScout();
      toast('Leaf photo loaded — select symptoms & generate plan');
    };
    reader.readAsDataURL(file);
  });
  $('runTriageBtn').addEventListener('click', runTriage);

  $('resetIpmBtn').addEventListener('click', () => {
    state.checkedIpm[state.cropId] = [];
    persist();
    renderIpm();
  });

  $('copyWaBtn').addEventListener('click', async () => {
    const { wa } = buildMessages();
    try { await navigator.clipboard.writeText(wa); } catch {}
    toast(t().copied);
  });

  document.querySelectorAll('button[data-fb]').forEach(btn => {
    btn.addEventListener('click', () => {
      const st = btn.dataset.fb;
      const loc = locObj();
      const noteMap = {
        confirmed: state.lang === 'en' ? 'Farmer confirmed pest pressure on field check' : 'ખેડૂતે જીવાતની હાજરીની પુષ્ટિ કરી',
        clear: state.lang === 'en' ? 'Scout checked 10 plants — no pest found' : '10 છોડ તપાસ્યા — જીવાત નથી',
        help: state.lang === 'en' ? 'Requested JAU agronomist follow-up' : 'JAU નિષ્ણાતની મદદ માંગી'
      };
      state.feedback.unshift({
        id: 'fb-' + Date.now(),
        time: 'Just now',
        loc: loc.short.en,
        crop: state.cropId,
        status: st,
        note: noteMap[st]
      });
      if (st === 'confirmed') state.simReports = Math.min(10, state.simReports + 1);
      persist();
      toast(st === 'confirmed' ? 'Feedback logged — village risk updated!' : 'Feedback logged into closed loop!');
      renderAll();
    });
  });

  // Init
  renderAll();
  loadWeatherForLocation(state.locationId);
})();
