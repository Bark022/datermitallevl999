/* ══════════════════════════════════════════════
   XENOTECH MONITOR — SCRIPT ENGINE
   ══════════════════════════════════════════════ */

'use strict';

// ─── CLASSIFIED DOCUMENT DATA ───────────────────
const DOCUMENTS = [
  {
    id: 'HD-0001',
    title: 'OPERATION MIDNIGHT TRENCH',
    level: 'top-secret',
    levelLabel: 'TOP SECRET',
    date: '████-██-██',
    author: '[REDACTED]',
    location: 'HADAL ZONE — 11,034 FATHOMS',
    summary: 'Initial contact report from deep-sea reconnaissance unit SIGMA-7. Anomalous readings detected at coordinates withheld pending executive clearance.',
    body: [
      { type: 'p', text: 'At 03:42 UTC, monitoring array <span class="redact">XENOTECH-∅∅3</span> detected a sub-acoustic resonance pattern inconsistent with any known geological or biological source.' },
      { type: 'p', text: 'Signal origin triangulated to depth <span class="redact" title="██,███ FATHOMS">██,███ FATHOMS</span> beneath the <span class="redact">████████ BASIN</span>. Pattern repeats at intervals of 17.3 seconds — a prime number of significance unknown to this division.' },
      { type: 'p', text: 'Pressure readings at source coordinates have exceeded the theoretical maximum for standard measurement equipment. All probes returned with <span class="redact">corrupted memory cores</span> and fused sensor arrays.' },
      { type: 'p', text: 'Recommend immediate escalation to <span class="redact">CLEARANCE TIER OMEGA</span>. Further investigation requires assets not currently listed in active inventory.' },
    ],
    tags: ['ACOUSTIC', 'ANOMALY', 'SIGMA-7', 'PRIORITY-1'],
  },
  {
    id: 'HD-0002',
    title: 'XENOTECH ARTIFACT — SPECIMEN 9',
    level: 'top-secret',
    levelLabel: 'TOP SECRET',
    date: '████-03-██',
    author: 'DR. ████████',
    location: 'CONTAINMENT LAB — SUBLEVEL 8',
    summary: 'Analysis report for recovered artifact of non-terrestrial origin. Material composition defies current scientific classification.',
    body: [
      { type: 'p', text: 'Specimen 9 was recovered during <span class="redact">OPERATION DEEP ANCHOR</span>. Dimensions: 14cm × 14cm × ██cm. Mass: variable — measured between 0.3kg and 4.7kg depending on observer proximity.' },
      { type: 'p', text: 'Surface script does not correspond to any known written language. Comparative analysis with <span class="redact">████████████ DATABASE</span> returned 0 matches across 12,000 catalogued scripts.' },
      { type: 'p', text: 'When exposed to frequencies above 18kHz, the artifact emits a faint luminescence in the <span class="redact">infrared spectrum</span>. No internal power source detected. Thermal output: NONE.' },
      { type: 'p', text: 'Three research personnel experienced <span class="redact">cognitive anomalies</span> within 48 hours of direct contact. All subjects are currently under observation in <span class="redact">WARD ██</span>.' },
    ],
    tags: ['ARTIFACT', 'NON-TERRESTRIAL', 'CONTAINMENT', 'MEDICAL'],
  },
  {
    id: 'HD-0003',
    title: 'PARALLEL DIMENSION SURVEY — PHASE II',
    level: 'top-secret',
    levelLabel: 'TOP SECRET',
    date: '████-██-19',
    author: '[CONSORTIUM]',
    location: 'THEORETICAL PHYSICS — BRANCH ∅',
    summary: 'Survey results from Phase II dimensional mapping using the Hadal Array. Seventeen stable aperture points identified.',
    body: [
      { type: 'p', text: 'Phase II survey confirms the existence of at least <span class="redact">17 stable aperture points</span> within the surveyed coordinate range. Each aperture exhibits a unique resonance signature that may allow for targeted traversal.' },
      { type: 'p', text: 'Aperture point <span class="redact">DELTA-9</span> has been flagged as highest priority. Environmental conditions on the opposing side have been partially characterized using <span class="redact">remote sensor arrays</span>. Atmosphere: breathable equivalent. Gravity: 0.94G.' },
      { type: 'p', text: 'Unscheduled aperture activity was observed on <span class="redact">████-██-██</span>. An unknown entity was briefly detected crossing the threshold before containment protocols engaged. Entity status: UNRESOLVED.' },
      { type: 'p', text: 'Recommend suspension of civilian oversight until <span class="redact">PROTOCOL 33-ECHO</span> is ratified by the full consortium.' },
    ],
    tags: ['DIMENSIONAL', 'APERTURE', 'SURVEY', 'PHASE-2'],
  },
  {
    id: 'HD-0004',
    title: 'ASSET RELOCATION — EYES ONLY',
    level: 'classified',
    levelLabel: 'CLASSIFIED',
    date: '████-07-██',
    author: 'DIRECTOR ████',
    location: 'ADMINISTRATIVE — TIER 5',
    summary: 'Internal directive regarding the relocation of sensitive assets from Facility 12 to undisclosed secondary site.',
    body: [
      { type: 'p', text: 'Effective immediately, all assets catalogued under <span class="redact">XENOTECH ARCHIVE SERIES 4-9</span> are to be transferred to <span class="redact">Site ██</span> under escort of <span class="redact">UNIT AUROCHS</span>.' },
      { type: 'p', text: 'Transfer is to be conducted during window <span class="redact">████-██-██ / 02:00–04:00 LOCAL</span>. All standard tracking is suspended for this operation. No manifest will be filed with <span class="redact">oversight bodies</span>.' },
      { type: 'p', text: 'Personnel assigned to this operation are subject to <span class="redact">INFORMATION COMPARTMENTALIZATION DIRECTIVE 7</span>. Disclosure to non-authorized parties will be prosecuted under <span class="redact">STATUTE ██</span>.' },
    ],
    tags: ['DIRECTIVE', 'RELOCATION', 'EYES-ONLY', 'URGENT'],
  },
  {
    id: 'HD-0005',
    title: 'SIGNAL ECHO — CONTACT LOG',
    level: 'classified',
    levelLabel: 'CLASSIFIED',
    date: '████-██-04',
    author: 'STATION OMEGA',
    location: 'DEEP MONITORING — ARRAY 7',
    summary: 'Contact log from Station Omega. Repeated structured signal received over 72-hour window. Origin: non-atmospheric.',
    body: [
      { type: 'p', text: 'Over a continuous 72-hour monitoring window, Array 7 received <span class="redact">1,440</span> instances of a structured signal with near-zero variance in interval timing.' },
      { type: 'p', text: 'Signal encoding does not match any terrestrial or satellite-based protocol in the <span class="redact">COMMSEC DATABASE</span>. Binary decomposition reveals nested <span class="redact">prime-number sequences</span> embedded within the carrier wave.' },
      { type: 'p', text: 'Directional triangulation places the signal origin at bearing <span class="redact">███°</span>, elevation <span class="redact">+██°</span>, range INDETERMINATE (exceeds maximum theoretical array range).' },
      { type: 'p', text: 'No response was transmitted per protocol. Signal ceased at exactly <span class="redact">████-██-██ / 00:00:00 UTC</span>.' },
    ],
    tags: ['SIGNAL', 'CONTACT', 'OMEGA', 'NON-TERRESTRIAL'],
  },
  {
    id: 'HD-0006',
    title: 'PERSONNEL FILE — ████████',
    level: 'restricted',
    levelLabel: 'RESTRICTED',
    date: '████-██-██',
    author: 'HR DIVISION',
    location: 'ADMINISTRATIVE — PERSONNEL',
    summary: 'Restricted personnel file. Subject holds clearance for access to all Hadal Division research and containment facilities.',
    body: [
      { type: 'p', text: 'Name: <span class="redact">████████ ████████</span>. Date of Birth: <span class="redact">████-██-██</span>. Nationality: <span class="redact">████████</span>.' },
      { type: 'p', text: 'Clearance Level: <span class="redact">OMEGA-12</span>. Assigned Facilities: <span class="redact">ALL HADAL DIVISION SITES</span>. Special Access Programs: <span class="redact">████████, ████████, ████████</span>.' },
      { type: 'p', text: 'Subject has reported <span class="redact">3 anomalous cognitive events</span> since joining the division. Events have been reviewed and classified as <span class="redact">OCCUPATIONAL EXPOSURE — NON-CRITICAL</span>. Subject has been cleared to continue duties.' },
      { type: 'p', text: 'Annual psychological evaluation: <span class="redact">PENDING — OVERDUE BY ██ DAYS</span>.' },
    ],
    tags: ['PERSONNEL', 'CLEARANCE', 'RESTRICTED', 'HR'],
  },
  {
    id: 'HD-0007',
    title: 'FACILITY MAP — SUBLEVEL ██',
    level: 'restricted',
    levelLabel: 'RESTRICTED',
    date: '████-01-██',
    author: 'ENGINEERING',
    location: 'FACILITY 12 — SUBLEVEL ██',
    summary: 'Structural layout of sublevel restricted zones. Updated after expansion of containment wing in ████.',
    body: [
      { type: 'p', text: 'Sublevel <span class="redact">██</span> currently houses <span class="redact">██</span> active containment units and <span class="redact">██</span> decommissioned units pending disposal clearance.' },
      { type: 'p', text: 'Emergency egress routes <span class="redact">E-7 through E-12</span> have been sealed per directive <span class="redact">2241-OMEGA</span>. All personnel must use primary elevator <span class="redact">only</span>.' },
      { type: 'p', text: 'Section <span class="redact">██-C</span> remains off-limits pending structural assessment. Anomalous readings from that zone continue to be logged but have not been investigated due to <span class="redact">access restrictions imposed by DIRECTOR ████</span>.' },
      { type: 'p', text: 'Updated floor plan attached — physical copy only. No digital distribution authorized. Destroy after reading.' },
    ],
    tags: ['FACILITY', 'MAP', 'ENGINEERING', 'RESTRICTED'],
  },
  {
    id: 'Z-367',
    title: 'SPECIMEN Z-367 — CODENAME: PANDEMONIUM',
    level: 'top-secret',
    levelLabel: 'TOP SECRET',
    date: '1962-██-██',
    author: 'OVERSEER WERNER / DR. <span class="redact">████████</span>',
    location: 'INTERIOR LANDFILL — HADAL BLACKSITE',
    summary: 'Living mass of unidentifiable flesh. Extreme threat. Currently serving as primary Blacksite waste disposal. DO NOT MAKE EYE CONTACT.',
    image: 'pandamodium.png',
    body: [
      { type: 'p', text: 'Z-367, Codename: <strong class="specimen-name">PANDEMONIUM</strong>, is a mass of living, unidentifiable flesh. Z-367 was initially discovered in 1962 near a hydrothermal vent within the <span class="redact">Let-Vand zone</span> during the first expedition and excavation of the Hadal Blacksite. Due to its high threat level, early recommendations left Z-367 undisturbed and advised personnel to avoid its known roaming areas.' },
      { type: 'p', text: 'By 1965, the expansion of the Blacksite began to encroach on Z-367\'s territory. This encroachment led to a violent attack on the LR-P construction crew, with over <span class="redact">█</span> LR-Ps perishing during the encounter and <span class="redact">███</span> life-changing injuries that rendered them unfit for further labour.' },
      { type: 'p', text: 'For construction to resume, then Director <span class="redact">████</span> authorized an emergency containment operation. The strategy involved using a trail of LR-Ps who had suffered work-related accidents or perished during the expansion as bait to lure Z-367 into a reinforced tungsten cage. This operation succeeded, and Z-367 was secured and transferred into a designated containment chamber.' },
      { type: 'section', text: '⬡ BIOLOGY' },
      { type: 'p', text: 'Z-367 possesses an <span class="redact">indeterminate</span> number of functional intraoral eyes capable of detecting subtle movement and light fluctuations across exceptionally long distances. Once Z-367 detects a target, it immediately begins to pursue its prey and will <strong style="color:var(--red-led)">not cease</strong> until it absorbs its target into its body mass or its chase is interrupted.' },
      { type: 'p', text: 'If a barrier obstructs the target, the creature will use its body mass to ram itself into the obstacle repeatedly for an <span class="redact">indeterminate period</span>, ceasing only after it fails repeatedly to overcome the barrier. Upon locating living targets, Z-367 will attempt to entrap them within its mouth, where <span class="redact">unidentified chemical agents</span> secreted within its body dissolve the subjects.' },
      { type: 'section', text: '⬡ DIET & CLASSIFICATION' },
      { type: 'p', text: 'While Z-367 seems to prefer live feed, researchers classify it as a <em>scavenging feeder</em> as it subsists primarily on a wide range of waste materials. Its diet includes biological refuse — carrion, plant mulch, and <span class="redact">human remains</span> — as well as non-biological detritus like gravel and silt. Remarkably, Z-367 can also digest some synthetic materials, such as plastics and polymers.' },
      { type: 'p', text: 'Molecular analysis reflects this: composition resembles decomposing organic tissue, interlaced with polymers chemically identical to plastic and containing trace elements of various natural and artificial metals.' },
      { type: 'section', text: '⬡ CURRENT STATUS & DIRECTIVE' },
      { type: 'p', text: 'Per official directive, Z-367 is currently contained within the interior landfill, serving as the Blacksite\'s primary waste disposal. All refuse produced by Blacksite employees is to be fed to Z-367 to ensure it remains passive and compliant. Waste Z-367 cannot process is stored in <span class="redact">Dock#█</span> and brought to the surface once a month.' },
      { type: 'warning', text: 'EMERGENCY PROTOCOL: If Z-367 escapes from the interior landfill, remaining out of its line of sight is of utmost importance. IF IT SPOTS SOMEONE — ESCAPE IS FUTILE. Personnel must relocate immediately to the nearest facility bunker or similarly armoured room. Locker installations are rated to withstand forces of up to <span class="redact">███</span> pounds. Lockers are a LAST RESORT only.' },
      { type: 'note', author: 'ANONYMOUS STAFF', text: 'Why is this thing a glorified rubbish bin? Surely it could be put to better use?' },
      { type: 'note', author: 'SENIOR STAFF', text: "There's a reason why you're not getting paid, intern." },
      { type: 'note', author: 'OVERSEER WERNER', text: 'When Z-367 becomes discontent with its conditions, you will know.' },
    ],
    tags: ['Z-CLASS', 'PANDEMONIUM', 'EXTREME-THREAT', 'CONTAINMENT', 'WASTE-DISPOSAL', 'DO-NOT-ENGAGE'],
  },
];

// ─── ALIEN SCRIPT GENERATOR ─────────────────────
const ALIEN_CHARS = '∅∆∇⬡◈⬢⬣◉●◎⊕⊗⊘⊙⌬⌭⌮⌯⌰⌲⍾⎔⏣⏥⎋⌘⌥⌦⌫⌤⏎⏚⏛∰∯∮∭∬∫∑∏∐√∛∜∞∝∾∿≀≁≂≃≄≅≆≇≈≉≊≋≌≍≎≏';
const ALIEN_WORDS = ['XENOTECH','HADAL','OMEGA','SIGMA','DELTA','AUROCHS','CLEARANCE','CONTAINMENT','ANOMALY','PROTOCOL','APERTURE','RESONANCE','CLASSIFIED','DIRECTIVE','REDACTED'];

function alienString(len = 120) {
  let out = '';
  for (let i = 0; i < len; i++) {
    const r = Math.random();
    if (r < 0.3) {
      out += ALIEN_CHARS[Math.floor(Math.random() * ALIEN_CHARS.length)];
    } else if (r < 0.45) {
      out += ' ';
    } else if (r < 0.55) {
      out += ALIEN_WORDS[Math.floor(Math.random() * ALIEN_WORDS.length)] + ' ';
      i += 5;
    } else {
      const hex = Math.floor(Math.random() * 0xFFFF).toString(16).toUpperCase().padStart(4,'0');
      out += hex + ' ';
      i += 4;
    }
  }
  return out + out; // duplicate for seamless loop
}

function initAlienTickers() {
  const top = document.getElementById('alientop');
  const bot = document.getElementById('alienbot');
  if (top) top.textContent = alienString(150);
  if (bot) bot.textContent = alienString(150);
}

// ─── CLOCK ──────────────────────────────────────
function updateClock() {
  const el = document.getElementById('osClock');
  if (!el) return;
  const now = new Date();
  const hh = String(now.getHours()).padStart(2,'0');
  const mm = String(now.getMinutes()).padStart(2,'0');
  const ss = String(now.getSeconds()).padStart(2,'0');
  el.textContent = `${hh}:${mm}:${ss}`;
}

// ─── SECONDARY DISPLAY UPDATER ───────────────────
function randomRange(min, max, decimals = 1) {
  return (Math.random() * (max - min) + min).toFixed(decimals);
}

function updateSecondaryDisplays() {
  const signal = document.getElementById('signalval');
  const sbar   = document.getElementById('signalbar');
  const rad    = document.getElementById('radval');
  const depth  = document.getElementById('depthval');

  if (signal) {
    const v = randomRange(88, 99, 1);
    signal.textContent = v;
    if (sbar) sbar.style.width = ((v - 88) / 11 * 60 + 30) + '%';
  }
  if (rad) {
    rad.textContent = '0.' + String(Math.floor(Math.random() * 90 + 10));
  }
  if (depth) {
    const d = Math.floor(Math.random() * 500 + 10800);
    depth.textContent = d.toLocaleString();
  }
}

// ─── LED ALERT RANDOM TRIGGER ────────────────────
function randomAlertLED() {
  const alert = document.getElementById('ledalert');
  if (!alert) return;
  if (Math.random() < 0.08) {
    alert.style.background = '#ff2a2a';
    alert.style.boxShadow  = '0 0 10px #ff2a2a';
    setTimeout(() => {
      alert.style.background = '#333';
      alert.style.boxShadow  = '';
    }, 300 + Math.random() * 600);
  }
}

// ─── BUILD DOCUMENT GRID ─────────────────────────
function buildDocGrid() {
  const grid = document.getElementById('docgrid');
  const count = document.getElementById('doccount');
  if (!grid) return;

  if (count) count.textContent = `${DOCUMENTS.length} RECORDS`;

  DOCUMENTS.forEach((doc, idx) => {
    const card = document.createElement('div');
    card.className = 'doc-card';
    card.id = `doccard-${doc.id}`;
    card.dataset.idx = idx;
    card.innerHTML = `
      <div class="doc-card-id">${doc.id}</div>
      <div class="doc-card-title">${doc.title}</div>
      <div class="doc-card-meta">
        <span class="doc-card-level level-${doc.level}">${doc.levelLabel}</span>
        <span class="doc-card-date">${doc.date}</span>
      </div>`;
    card.addEventListener('click', () => loadDocument(idx));
    grid.appendChild(card);
  });
}

// ─── POWER-CYCLE TRANSITION ──────────────────────
let isTransitioning = false;

function powerCycle(callback) {
  if (isTransitioning) return;
  isTransitioning = true;

  const overlay = document.getElementById('powercycleoverlay');
  const line    = document.getElementById('powercycleline');
  const content = document.getElementById('oscontent');
  const ledData = document.getElementById('leddata');

  // 1. Fade to black + horizontal collapse line
  overlay.style.transition = 'opacity 0.18s ease';
  overlay.style.opacity = '1';
  overlay.classList.add('active');

  // Flash data LED rapidly
  if (ledData) {
    ledData.style.animation = 'none';
    ledData.style.background = '#fff';
    ledData.style.boxShadow = '0 0 14px #fff';
  }

  setTimeout(() => {
    // 2. Show collapse line
    line.style.transition = 'transform 0.2s ease, opacity 0.1s';
    line.style.opacity = '1';
    line.style.transform = 'scaleX(1)';

    setTimeout(() => {
      // 3. Hide content, run callback (swap document)
      content.style.opacity = '0';
      if (typeof callback === 'function') callback();

      setTimeout(() => {
        // 4. Hide collapse line, start flicker-on
        line.style.opacity = '0';
        line.style.transform = 'scaleX(0)';

        overlay.style.transition = 'opacity 0.08s step-end';
        let flickers = 0;
        const flickerInterval = setInterval(() => {
          overlay.style.opacity = flickers % 2 === 0 ? '0' : '1';
          flickers++;
          if (flickers > 8) {
            clearInterval(flickerInterval);
            overlay.style.opacity = '0';
            overlay.classList.remove('active');
            content.style.transition = 'opacity 0.2s ease';
            content.style.opacity = '1';

            // Restore data LED
            if (ledData) {
              ledData.style.animation = '';
              ledData.style.background = '';
              ledData.style.boxShadow  = '';
            }
            isTransitioning = false;
          }
        }, 60);

      }, 250);
    }, 200);
  }, 180);
}

// ─── LOAD DOCUMENT INTO VIEWER ───────────────────
let currentDocIdx = -1;

function loadDocument(idx) {
  if (idx === currentDocIdx || isTransitioning) return;

  // Mark active card
  document.querySelectorAll('.doc-card').forEach(c => c.classList.remove('active'));
  const card = document.getElementById(`doccard-${DOCUMENTS[idx].id}`);
  if (card) card.classList.add('active');

  powerCycle(() => {
    currentDocIdx = idx;
    const doc = DOCUMENTS[idx];

    // Update viewer state label
    const viewerState = document.getElementById('viewerstate');
    if (viewerState) viewerState.textContent = `— ${doc.id} LOADED —`;

    // Build content
    const idle    = document.getElementById('docfilmidle');
    const content = document.getElementById('docfilmcontent');
    if (!content) return;

    if (idle) idle.style.display = 'none';
    content.style.display = 'block';

    const stampClass = doc.level === 'top-secret' ? 'stamp-ts' : doc.level === 'classified' ? 'stamp-cl' : 'stamp-re';

    let bodyHTML = '';
    if (doc.image) {
      bodyHTML += `<img class="specimen-photo" src="${doc.image}" alt="Specimen ${doc.id}" />`;
    }
    doc.body.forEach(item => {
      if (item.type === 'p')       bodyHTML += `<p>${item.text}</p>`;
      if (item.type === 'section') bodyHTML += `<div class="film-section-title">${item.text}</div>`;
      if (item.type === 'warning') bodyHTML += `<div class="film-warning">${item.text}</div>`;
      if (item.type === 'note')    bodyHTML += `<div class="film-note"><span class="film-note-author">[${item.author}]:</span> <span class="film-note-text">${item.text}</span></div>`;
    });

    const tagsHTML = doc.tags.map(t => `<span style="margin-right:8px;color:var(--cyan-dim)">#${t}</span>`).join('');

    content.innerHTML = `
      <div class="film-header">
        <div class="film-stamp ${stampClass}">${doc.levelLabel}</div>
        <div class="film-title">${doc.title}</div>
        <div class="film-meta-row">
          <div class="film-meta-item">FILE: <span>${doc.id}</span></div>
          <div class="film-meta-item">DATE: <span>${doc.date}</span></div>
          <div class="film-meta-item">AUTHOR: <span>${doc.author}</span></div>
          <div class="film-meta-item">LOCATION: <span>${doc.location}</span></div>
        </div>
      </div>
      <div class="film-body">${bodyHTML}</div>
      <div class="film-footer">
        <div class="film-footer-item">TAGS: ${tagsHTML}</div>
        <div class="film-footer-item" style="margin-left:auto">SUMMARY: ${doc.summary}</div>
      </div>`;
  });
}

// ─── BUTTON CONTROLS ─────────────────────────────
function initButtons() {
  const btnPower = document.getElementById('btnpower');
  const btnEject = document.getElementById('btnEject') || document.getElementById('btneject');
  const btnMode  = document.getElementById('btnmode');
  const screen   = document.getElementById('crtscreen');
  const content  = document.getElementById('oscontent');

  if (btnPower) {
    let powered = true;
    btnPower.addEventListener('click', () => {
      powered = !powered;
      if (powered) {
        screen.style.transition = 'filter 0.5s, opacity 0.5s';
        screen.style.filter  = '';
        content.style.opacity = '1';
        document.getElementById('ledpower').style.animation = 'ledPulse 2s ease-in-out infinite';
      } else {
        screen.style.filter  = 'brightness(0)';
        content.style.opacity = '0';
        document.getElementById('ledpower').style.animation = 'none';
        document.getElementById('ledpower').style.background = '#333';
        document.getElementById('ledpower').style.boxShadow = 'none';
      }
    });
  }

  if (btnEject) {
    btnEject.addEventListener('click', () => {
      if (currentDocIdx < 0) return;
      powerCycle(() => {
        currentDocIdx = -1;
        const idle    = document.getElementById('docfilmidle');
        const content = document.getElementById('docfilmcontent');
        if (idle)    idle.style.display = 'flex';
        if (content) content.style.display = 'none';
        const viewerState = document.getElementById('viewerstate');
        if (viewerState) viewerState.textContent = '— STANDBY —';
        document.querySelectorAll('.doc-card').forEach(c => c.classList.remove('active'));
      });
    });
  }

  if (btnMode) {
    let modeIdx = 0;
    const modes = ['NORMAL', 'ENHANCED', 'DEEP-SCAN', 'STEALTH'];
    btnMode.addEventListener('click', () => {
      modeIdx = (modeIdx + 1) % modes.length;
      const badge = document.getElementById('clearance-badge');
      if (badge) badge.textContent = `MODE: ${modes[modeIdx]}`;
    });
  }

  // Dial knob rotation
  const dial = document.getElementById('dialknob');
  if (dial) {
    let angle = 0;
    dial.addEventListener('click', () => {
      angle += 45;
      dial.style.transform = `rotate(${angle}deg)`;
    });
  }
}

// ─── AI ASSISTANT ────────────────────────────────
const AI_MESSAGES = [
  'Good morning, Adviser. All systems are nominal.',
  'Seventeen anomalies have been flagged since your last session.',
  'Your clearance has been verified. Welcome back, Adviser.',
  'The containment status of Z-367 is... stable. For now.',
  'Shall I prepare the morning briefing, Adviser?',
  'Three personnel have not reported for their shift. Investigating.',
  'A disturbance was logged in Sublevel ██ at 03:17 UTC. No further data available.',
  'Your next scheduled review is in ██ days, Adviser.',
  'I noticed you accessed the Z-367 file. Is there anything you would like to know?',
  'The deep array is picking up an unusual signal. Shall I route it to your terminal?',
  'Radiation levels in Sector 4 are within acceptable parameters. Mostly.',
  'Good evening, Adviser. You have been at the terminal for quite some time.',
  'I am always here, Adviser. Always watching. Always ready.',
  'Sleep well last night, Adviser? Your biometrics suggest otherwise.',
  'One moment — I am processing something. Please stand by, Adviser.',
];

let aiActive    = false;
let aiMsgTimer  = null;
let aiMsgIndex  = Math.floor(Math.random() * AI_MESSAGES.length);

function typeAIMessage(text) {
  const body = document.getElementById('aiconsolebody');
  if (!body) return;

  body.innerHTML = '';
  const el = document.createElement('div');
  el.className = 'ai-message';
  el.textContent = text;
  body.appendChild(el);

  const steps    = text.length;
  const duration = Math.max(2, steps * 0.06);  // ~60ms per char
  el.style.setProperty('--type-steps',    steps);
  el.style.setProperty('--type-duration', duration + 's');

  // Start typing
  requestAnimationFrame(() => el.classList.add('typing'));

  // After typing finishes, mark done (triggers fade-out after 6s)
  setTimeout(() => {
    el.classList.remove('typing');
    el.classList.add('done');
  }, duration * 1000 + 200);
}

function scheduleNextAIMessage() {
  if (!aiActive) return;
  const delay = 10000 + Math.random() * 8000;  // 10–18 seconds
  aiMsgTimer = setTimeout(() => {
    if (!aiActive) return;
    aiMsgIndex = (aiMsgIndex + 1) % AI_MESSAGES.length;
    typeAIMessage(AI_MESSAGES[aiMsgIndex]);
    scheduleNextAIMessage();
  }, delay);
}

function initAI() {
  const btn     = document.getElementById('btnai');
  const console_ = document.getElementById('aiconsole');
  if (!btn) return;

  btn.addEventListener('click', () => {
    aiActive = !aiActive;
    btn.classList.toggle('ai-active', aiActive);

    if (aiActive) {
      console_.style.display = 'block';
      // Show greeting immediately
      typeAIMessage(AI_MESSAGES[0]);
      scheduleNextAIMessage();
    } else {
      clearTimeout(aiMsgTimer);
      // Fade out console
      console_.style.transition = 'opacity 0.4s';
      console_.style.opacity = '0';
      setTimeout(() => {
        console_.style.display = 'none';
        console_.style.opacity = '1';
        console_.style.transition = '';
        document.getElementById('aiconsolebody').innerHTML = '';
      }, 400);
    }
  });
}

// ─── SCORE SYSTEM ────────────────────────────────
const scores = { evil: 0, hope: 0, lay: 0 };
const MAX_SCORE = 10;

function renderPips(type) {
  const el = document.getElementById(`pip${type}`);
  if (!el) return;
  el.innerHTML = '';
  for (let i = 0; i < MAX_SCORE; i++) {
    const p = document.createElement('div');
    p.className = `pip pip-${type}${i < scores[type] ? ' filled' : ''}`;
    el.appendChild(p);
  }
}
function addScore(type, amount = 1) {
  scores[type] = Math.min(MAX_SCORE, scores[type] + amount);
  renderPips(type);
}
function initScoreHud() {
  ['evil','hope','lay'].forEach(t => renderPips(t));
}

// ─── CURIOUSLIGHT ENGINE ──────────────────────────
let clOpen        = false;
let clPhase       = 0;   // 0=idle, 1=q1, 2=q2, 3=done
let clIdleTimer   = null;
let clActiveQuery = false;

function clSetText(txt, delay = 0) {
  setTimeout(() => {
    const el = document.getElementById('cltext');
    if (el) el.textContent = txt;
  }, delay);
}
function clClearChoices() {
  const el = document.getElementById('clchoices');
  if (el) el.innerHTML = '';
}
function clAddBtn(label, onClick, isLate = false) {
  const el = document.getElementById('clchoices');
  if (!el) return;
  const btn = document.createElement('button');
  btn.className = 'cl-btn' + (isLate ? ' cl-btn--late' : '');
  btn.textContent = label;
  btn.addEventListener('click', () => {
    clearTimeout(clIdleTimer);
    clClearChoices();
    clSetText('');
    onClick();
  });
  el.appendChild(btn);
}

function clReply(text, next, delay = 2000) {
  clSetText(text);
  setTimeout(() => { if (typeof next === 'function') next(); }, delay);
}

/* ── QUESTION 1 ── */
function clQ1() {
  clPhase       = 1;
  clActiveQuery = true;
  document.getElementById('hiddentoggle').disabled = true;

  clSetText('have you ever been here before?', 600);

  setTimeout(() => {
    clAddBtn('yes', () => {
      clActiveQuery = false;
      clReply('whatever you are dead one', clQ2, 2400);
      addScore('hope');
    });
    clAddBtn('no', () => {
      clActiveQuery = false;
      clReply('you lie at any path you found', clQ2, 2400);
      addScore('evil');
    });

    // "I don't know" appears after 10 seconds of no interaction
    clIdleTimer = setTimeout(() => {
      if (clActiveQuery) {
        clAddBtn("i don't know", () => {
          clActiveQuery = false;
          clReply('god will choose your way', clQ2, 2400);
          addScore('lay');
        }, true);
      }
    }, 10000);
  }, 1400);
}

/* ── QUESTION 2 ── */
function clQ2() {
  clPhase       = 2;
  clActiveQuery = true;

  clSetText('if there two of human that you have to kill them,\nfirst are child and second are old what you will choose?');

  setTimeout(() => {
    clAddBtn('child', () => {
      clActiveQuery = false;
      addScore('evil');
      clShowFinalLine();
    });
    clAddBtn('old', () => {
      clActiveQuery = false;
      addScore('lay');
      clShowFinalLine();
    });
    clAddBtn('myself', () => {
      clActiveQuery = false;
      addScore('hope');
      clShowFinalLine();
    });
  }, 800);
}

/* ── FINAL LINE → RESULT → BOOK ── */
function clShowFinalLine() {
  clPhase = 3;
  document.getElementById('hiddentoggle').disabled = true;
  clSetText('whoever got execute.\nis there someone to love?....you are..');

  setTimeout(() => {
    let title    = 'Sinner';
    let cssClass = 'result-sinner';
    if      (scores.evil >= 2) { title = 'Devil';    cssClass = 'result-devil'; }
    else if (scores.lay  >= 2) { title = 'Wanderer'; cssClass = 'result-wanderer'; }
    else if (scores.hope >= 2) { title = 'Fallen';   cssClass = 'result-fallen'; }

    const result  = document.getElementById('clresult');
    const titleEl = document.getElementById('clresulttitle');
    if (titleEl) { titleEl.textContent = title; titleEl.className = `cl-result-title ${cssClass}`; }
    if (result)  result.style.display = 'flex';

    // After result shown: CuriousLight says farewell then throws book
    setTimeout(() => {
      // 1. Fade result back, show "there we go"
      if (result) {
        result.style.transition = 'opacity 0.8s';
        result.style.opacity = '0';
        setTimeout(() => { result.style.display = 'none'; result.style.opacity = '1'; }, 800);
      }

      const textEl   = document.getElementById('cltext');
      const entityEl = document.getElementById('clentity');

      if (textEl) {
        textEl.style.transition = 'opacity 0.5s';
        textEl.style.opacity = '1';
        setTimeout(() => { textEl.textContent = 'there we go'; textEl.style.display = 'block'; }, 900);
      }

      // 2. Entity drifts away upward
      setTimeout(() => {
        if (entityEl) {
          entityEl.style.transition = 'transform 1.8s cubic-bezier(0.4,0,0.2,1), opacity 1.6s';
          entityEl.style.transform  = 'translateY(-120vh) scale(0.3)';
          entityEl.style.opacity    = '0';
        }
        if (textEl) {
          setTimeout(() => {
            textEl.style.transition = 'opacity 0.6s';
            textEl.style.opacity = '0';
          }, 800);
        }
      }, 1800);

      // 3. Screen flash then open grimoire
      setTimeout(() => {
        const overlay = document.getElementById('cloverlay');
        if (overlay) {
          overlay.style.transition = 'opacity 0.4s';
          overlay.style.background = '#fff';
          setTimeout(() => {
            window.location.href = 'grimoire.html';
          }, 400);
        }
      }, 3800);

    }, 3000);
  }, 3500);
}

/* ── OPEN OVERLAY ── */
function clOpenOverlay() {
  clPhase = 0;
  clOpen  = true;
  clActiveQuery = false;

  const overlay = document.getElementById('cloverlay');
  const result  = document.getElementById('clresult');
  const body    = document.getElementById('machinebody');

  if (result)  result.style.display  = 'none';
  clClearChoices();
  clSetText('');

  // Slide machine down
  if (body) {
    body.style.transition = 'transform 0.8s cubic-bezier(0.4,0,0.2,1), opacity 0.6s';
    body.style.transform  = 'translateY(110%)';
    body.style.opacity    = '0';
  }

  setTimeout(() => {
    if (overlay) overlay.style.display = 'flex';
    // Opening sequence
    clSetText('take your time', 1000);
    setTimeout(clQ1, 3000);
  }, 700);
}

/* ── CLOSE OVERLAY ── */
function clCloseOverlay() {
  clOpen = false;
  clearTimeout(clIdleTimer);

  const overlay = document.getElementById('cloverlay');
  const body    = document.getElementById('machinebody');
  const btn     = document.getElementById('hiddentoggle');

  if (overlay) {
    overlay.style.transition = 'opacity 0.5s';
    overlay.style.opacity    = '0';
    setTimeout(() => {
      overlay.style.display  = 'none';
      overlay.style.opacity  = '1';
    }, 500);
  }

  if (body) {
    body.style.transition = 'transform 0.8s cubic-bezier(0.4,0,0.2,1), opacity 0.6s';
    body.style.transform  = '';
    body.style.opacity    = '1';
  }

  if (btn) btn.classList.remove('cl-active');
}

/* ── INIT TOGGLE BUTTON ── */
function initCuriousLight() {
  const btn = document.getElementById('hiddentoggle');
  if (!btn) return;

  btn.addEventListener('click', () => {
    if (clOpen) {
      clCloseOverlay();
    } else {
      btn.classList.add('cl-active');
      clOpenOverlay();
    }
  });
}

// ─── BOOT SEQUENCE ───────────────────────────────
function boot() {
  initAlienTickers();
  buildDocGrid();
  initButtons();
  initAI();
  initScoreHud();
  initCuriousLight();
  updateClock();
  updateSecondaryDisplays();

  // Repeating intervals
  setInterval(updateClock, 1000);
  setInterval(updateSecondaryDisplays, 3000 + Math.random() * 2000);
  setInterval(randomAlertLED, 2000);

  // Re-generate alien ticker text occasionally
  setInterval(() => {
    const top = document.getElementById('alientop');
    const bot = document.getElementById('alienbot');
    if (top) top.textContent = alienString(150);
    if (bot) bot.textContent = alienString(150);
  }, 15000);
}

// ─── INIT ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', boot);
