// ===================== 9-ETAPPEN-LERNPFAD =====================
const STAGES = [
  {
    id: 1, type: 'core', title: 'Stockwerkbau & Baumteile', img: 'assets/etappe-01.webp',
    text: 'Ein Wald ist von oben nach unten in 5 Schichten gegliedert: <b>Baumschicht</b> (über 5 m, z. B. Rotbuche, Stieleiche, Fichte), <b>Strauchschicht</b> (bis 5 m, z. B. Holunder, Haselnuss), <b>Krautschicht</b> (bis 1 m, z. B. Waldsauerklee, Farne), <b>Moosschicht</b> und <b>Boden-/Wurzelschicht</b> (Würmer, Asseln, Wurzeln).',
    mnemonic: 'Von oben nach unten: <b>B</b>äume <b>s</b>tehen <b>k</b>urz <b>m</b>it <b>W</b>urzeln.',
    checks: ['q13', 'q17', 'q9'],
    pins: [
      { id: 1, label: 'Baumschicht', top: 24, left: 52, info: '<b>Höhe:</b> über 5 m (bis ca. 40 m).<br><b>Beispiele:</b> Rotbuche, Stieleiche, Fichte, Kiefer, Birke.' },
      { id: 2, label: 'Strauchschicht', top: 50, left: 52, info: '<b>Höhe:</b> bis ca. 5 m.<br><b>Beispiele:</b> Holunder, Haselnuss, Eberesche, Brombeere.' },
      { id: 3, label: 'Krautschicht', top: 64, left: 52, info: '<b>Höhe:</b> bis ca. 1 m.<br><b>Beispiele:</b> Waldsauerklee, Maiglöckchen, Wald-Erdbeere, Farne.' },
      { id: 4, label: 'Moosschicht', top: 75, left: 52, info: '<b>Höhe:</b> dicht am Boden.<br><b>Beispiele:</b> Goldenes Frauenhaarmoos, Pilze, Totholz-Bewohner.' },
      { id: 5, label: 'Boden- / Wurzelschicht', top: 89, left: 52, info: '<b>Bereich:</b> im Erdboden.<br><b>Beispiele:</b> Baumwurzeln, Regenwürmer, Asseln, Bodenpilze.' }
    ]
  },
  {
    id: 2, type: 'core', title: 'Fichte, Tanne & Bestimmung', img: 'assets/etappe-02.webp',
    text: 'Die <b>Fichte</b> hat <b>spitze, runde (vierkantige), stechende Nadeln</b>. Die <b>Tanne</b> hat <b>flache, stumpfe, weiche Nadeln</b>. Mit einem Bestimmungsschlüssel ordnet man Nadeln und Blätter Schritt für Schritt bis zur Baumart zu.',
    mnemonic: 'Die <b>F</b>ichte <b>s</b>ticht! Die <b>T</b>anne ist <b>t</b>oll weich.',
    checks: ['q1', 'q16']
  },
  {
    id: 3, type: 'core', title: 'Pilze: Eigenes Reich', img: 'assets/etappe-03.webp',
    text: 'Pilze besitzen <b>kein Chlorophyll</b> (keine Fotosynthese) und sind näher mit <b>Tieren</b> verwandt als mit Pflanzen. Der eigentliche Pilz ist das unterirdische Pilzgeflecht (<b>Myzel</b>); Hut & Stiel sind nur der <b>Fruchtkörper</b>. Unter dem Hut haben <b>Lamellenpilze</b> dünne Blättchen und <b>Röhrenpilze</b> Poren/Röhrchen.',
    mnemonic: 'Das Myzel ist der „Baum“ im Boden, der Hut nur der „Apfel“.',
    checks: ['q2', 'q3', 'q4', 'q18']
  },
  {
    id: 4, type: 'core', title: 'Moose & Farne', img: 'assets/etappe-04.webp',
    text: 'Beide sind <b>Sporenpflanzen</b> ohne Blüten. <b>Moose</b> haben keine echten Wurzeln, sondern <b>Rhizoide</b>, nehmen Wasser über die ganze Oberfläche auf und bilden dichte <b>Moospolster</b> (Wasserspeicher). <b>Farne</b> haben echte Wurzeln und große Wedel mit Sporenhäufchen auf der Unterseite.',
    mnemonic: '<b>M</b>oos = <b>M</b>inimal (Rhizoide). <b>F</b>arn = <b>F</b>ast normal (Wurzeln & Wedel).',
    checks: ['q5', 'q8', 'q12', 'q19']
  },
  {
    id: 5, type: 'core', title: 'Nahrungskreislauf im Wald', img: 'assets/etappe-05.webp',
    text: '<b>Produzenten</b> (Pflanzen) stellen durch Fotosynthese Stoffe her. <b>Konsumenten</b> (Tiere) fressen Pflanzen oder andere Tiere. <b>Destruenten / Zersetzer</b> (Würmer, Asseln, Pilze, Bakterien) bauen totes Material zu <b>Humus</b> und <b>Mineralstoffen</b> ab.',
    mnemonic: 'Der Pfeil „→“ in einer Nahrungskette bedeutet immer <b>„wird gefressen von“</b>.',
    checks: ['q6', 'q7', 'q14', 'q15']
  },
  {
    id: 6, type: 'core', title: 'Bedeutung & Waldregeln', img: 'assets/etappe-06.webp',
    text: 'Der Wald liefert <b>Sauerstoff</b>, speichert <b>Wasser</b> (Schutz vor Hochwasser & Erosion), liefert Holz/Arzneimittel und ist Lebensraum. Regeln: keinen Müll liegen lassen, kein Feuer, leise sein und auf dem Weg bleiben, Tiere und Pflanzen achten.',
    mnemonic: '4 Wald-Regeln: <b>M</b>üll, <b>F</b>euer, <b>L</b>eise, <b>T</b>iere.',
    checks: ['q11']
  },
  {
    id: 7, type: 'extra', title: 'Extra: Jahreszeiten & Frühblüher', img: 'assets/etappe-07.webp',
    text: 'Frühblüher (Buschwindröschen, Scharbockskraut, Bärlauch) blühen <b>vor</b> dem Laubaustrieb der Rotbuche, solange viel Licht den Boden erreicht. Sie nutzen unterirdische Speicherorgane: <b>Erdspross</b>, <b>Wurzelknolle</b>, <b>Sprossknolle</b> oder <b>Zwiebel</b>.',
    mnemonic: 'Frühblüher „frühstücken“ das erste Sonnenlicht im März.',
    checks: ['q20']
  },
  {
    id: 8, type: 'extra', title: 'Extra: Tiere & Wechselwirkungen', img: 'assets/etappe-08.webp',
    text: 'Räuber und Beute (z. B. Baummarder & Eichhörnchen oder Buntspecht & Borkenkäfer) regeln ihre Anzahl gegenseitig über <b>Je-desto-Beziehungen</b>.',
    mnemonic: 'Je mehr Beute, desto mehr Räuber → dann wieder weniger Beute.',
    checks: ['q22']
  },
  {
    id: 9, type: 'extra', title: 'Extra: Waldtypen, Forst & Klima', img: 'assets/etappe-09.webp',
    text: 'Eine <b>100-jährige Buche</b> verdunstet täglich ca. 400 L Wasser und liefert Sauerstoff für etwa 10 Menschen. In einer <b>Fichtenmonokultur</b> richten Borkenkäfer und Stürme viel größere Schäden an als im <b>Mischwald</b>.',
    mnemonic: '„Mono“ = eins (anfällig). Mischwald = vielfältig & stabil.',
    checks: ['q21']
  }
];

const QUESTIONS = [
  { id: 'q1', kind: 'mc', isCore: true, q: 'Welche Eigenschaft trifft auf die Nadeln der Fichte zu?', options: ['spitz, rund (vierkantig) und stechend', 'flach, stumpf und weich', 'breit und herzförmig', 'völlig stumpf ohne Spitze'], correct: 0, exp: 'Die Fichte sticht! Ihre Nadeln sind spitz und rund/vierkantig.' },
  { id: 'q2', kind: 'mc', isCore: true, q: 'Warum sind Pilze KEINE Pflanzen?', options: ['Sie besitzen kein Chlorophyll (keine Fotosynthese).', 'Sie wachsen nur im Wasser.', 'Sie bestehen aus Holz.', 'Sie haben keine Zellen.'], correct: 0, exp: 'Ohne Chlorophyll können Pilze keine Fotosynthese betreiben.' },
  { id: 'q3', kind: 'mc', isCore: true, q: 'Was ist der eigentliche Pilzkörper im Boden?', options: ['Das Myzel (Pilzgeflecht)', 'Der Hut', 'Die Lamelle', 'Der Ring am Stiel'], correct: 0, exp: 'Hut und Stiel sind nur der Fruchtkörper. Das Myzel im Boden ist der echte Pilz.' },
  { id: 'q4', kind: 'mc', isCore: true, q: 'Wodurch unterscheiden sich Lamellenpilze und Röhrenpilze?', options: ['Durch die Struktur auf der Unterseite des Hutes', 'Lamellenpilze sind immer giftig', 'Nur Röhrenpilze haben ein Myzel', 'Lamellenpilze wachsen nur auf Bäumen'], correct: 0, exp: 'Lamellen = Blättchen, Röhren = Poren wie ein Schwamm.' },
  { id: 'q5', kind: 'mc', isCore: true, q: 'Womit verankern sich Moose im Boden?', options: ['Mit Rhizoiden (keine echten Wurzeln)', 'Mit tiefen Pfahlwurzeln', 'Mit Stacheln', 'Mit Farnwedeln'], correct: 0, exp: 'Moose haben keine echten Wurzeln, sondern nur feine Rhizoide.' },
  { id: 'q6', kind: 'mc', isCore: true, q: 'Welche Aufgabe haben Zersetzer (Destruenten) im Wald?', options: ['Sie bauen totes Material zu Humus und Mineralstoffen ab.', 'Sie betreiben Fotosynthese.', 'Sie jagen Mäuse.', 'Sie speichern nur Regenwasser.'], correct: 0, exp: 'Destruenten schließen den Nahrungskreislauf.' },
  { id: 'q7', kind: 'mc', isCore: true, q: 'Was bedeutet der Pfeil „→“ in einer Nahrungskette?', options: ['wird gefressen von', 'frisst', 'wohnt neben', 'bestäubt'], correct: 0, exp: 'Eiche → Eichelhäher heißt: Eiche wird gefressen von Eichelhäher.' },
  { id: 'q8', kind: 'mc', isCore: true, q: 'Warum wachsen Moose meist dicht zusammen in Moospolstern?', options: ['Um Wasser wie ein Schwamm zu speichern.', 'Damit sie höher wachsen als Bäume.', 'Weil sie sonst zu viel Sonne bekommen.', 'Um Tiere abzuschrecken.'], correct: 0, exp: 'Einzeln würden Moospflänzchen schnell vertrocknen.' },
  { id: 'q9', kind: 'mc', isCore: true, q: 'Welche Schicht liegt direkt unter der Baumschicht?', options: ['Strauchschicht', 'Krautschicht', 'Moosschicht', 'Wurzelschicht'], correct: 0, exp: 'Von oben nach unten: Baum → Strauch → Kraut → Moos → Wurzel.' },
  { id: 'q11', kind: 'mc', isCore: true, q: 'Warum bleiben wir im Wald leise und auf dem Weg?', options: ['Wir stören Tiere nicht und schützen Pflanzen.', 'Der Weg ist nur für Fahrräder.', 'Tiere mögen Lärm.', 'Im Wald gibt es keine Regeln.'], correct: 0, exp: 'Ruhiges Verhalten schützt den Lebensraum Wald.' },
  { id: 'q12', kind: 'mc', isCore: true, q: 'Wo sitzen die Sporenhäufchen beim Wurmfarn?', options: ['Auf der Unterseite der Farnwedel', 'In den Wurzeln', 'In einer Blüte', 'Auf der Baumrinde'], correct: 0, exp: 'Im Herbst erscheinen braune Sporenhäufchen unter den Wedeln.' },
  { id: 'q13', kind: 'sort', isCore: true, q: 'Ordne die Stockwerke von OBEN nach UNTEN!', items: ['Baumschicht', 'Strauchschicht', 'Krautschicht', 'Moosschicht', 'Wurzelschicht'], exp: 'Baum → Strauch → Kraut → Moos → Wurzel.' },
  { id: 'q14', kind: 'sort', isCore: true, q: 'Ordne die Nahrungskette richtig!', items: ['Eiche', 'Eichelhäher', 'Uhu'], exp: 'Pflanze (Produzent) → Eichelhäher → Uhu.' },
  { id: 'q15', kind: 'sort', isCore: true, q: 'Ordne den Nahrungskreislauf richtig!', items: ['Produzenten (Erzeuger)', 'Konsumenten (Verbraucher)', 'Destruenten (Zersetzer)'], exp: 'Pflanzen → Tiere → Zersetzer.' },
  { id: 'q16', kind: 'match', isCore: true, q: 'Verbinde jedes Beispiel mit dem passenden Begriff!', pairs: [['Fichte', 'spitze, stechende Nadeln'], ['Tanne', 'flache, weiche Nadeln'], ['Steinpilz', 'Röhrenpilz'], ['Champignon', 'Lamellenpilz']], exp: 'Fichte sticht, Tanne weich; Steinpilz Röhren, Champignon Lamellen.' },
  { id: 'q17', kind: 'match', isCore: true, q: 'Ordne die Pflanzen ihrem Stockwerk zu!', pairs: [['Rotbuche / Stieleiche', 'Baumschicht'], ['Holunder / Haselnuss', 'Strauchschicht'], ['Waldsauerklee / Farn', 'Krautschicht'], ['Goldenes Frauenhaarmoos', 'Moosschicht']], exp: 'Jedes Stockwerk hat typische Pflanzen.' },
  { id: 'q18', kind: 'cloze', isCore: true, q: 'Vervollständige den Merksatz über Pilze:', template: 'Der eigentliche Pilz heißt ___ . Was wir sehen, ist der ___ .', blanks: ['Myzel', 'Fruchtkörper'], choices: ['Myzel', 'Fruchtkörper', 'Chlorophyll', 'Rhizoid'], exp: 'Myzel im Boden, Fruchtkörper über der Erde.' },
  { id: 'q19', kind: 'cloze', isCore: true, q: 'Vervollständige den Satz über Moose:', template: 'Moose haben keine echten Wurzeln, sondern ___ . Sie wirken als ___ .', blanks: ['Rhizoide', 'Wasserspeicher'], choices: ['Rhizoide', 'Wasserspeicher', 'Blüten', 'Röhren'], exp: 'Rhizoide verankern, Moospolster speichern Wasser.' },
  { id: 'q20', kind: 'mc', isCore: false, q: '[EXTRA] Warum blühen Frühblüher schon im März?', options: ['Die Laubbäume sind noch kahl, viel Licht erreicht den Boden.', 'Weil sie keinen Regen mögen.', 'Weil es im März am heißesten ist.', 'Weil sie kein Chlorophyll haben.'], correct: 0, exp: 'Sie nutzen das Licht vor dem Laubaustrieb der Rotbuche.' },
  { id: 'q21', kind: 'mc', isCore: false, q: '[EXTRA] Warum sind Fichtenmonokulturen anfälliger für Borkenkäfer?', options: ['Geringe Artenvielfalt und kaum Fressfeinde (Spechte).', 'Zu viele Blüten.', 'Zu viele Laubblätter.', 'Zu nasser Boden.'], correct: 0, exp: 'Mischwälder sind deutlich stabiler als Monokulturen.' },
  { id: 'q22', kind: 'mc', isCore: false, q: '[EXTRA] Was passiert, wenn es viele Eichhörnchen gibt?', options: ['Es gibt bald mehr Baummarder (mehr Nahrung).', 'Die Baummarder verschwinden sofort.', 'Die Bäume wachsen doppelt so hoch.', 'Es gibt keine Jahreszeiten mehr.'], correct: 0, exp: 'Je mehr Beute, desto mehr Räuber.' }
];

// ===================== STATE =====================
const DEFAULT_STATE = {
  userName: 'Niklas',
  coins: 20,
  points: 0,
  streak: 1,
  lastVisit: new Date().toISOString().slice(0,10),
  completedStages: [],
  highScore: 0
};
let state = Object.assign({}, DEFAULT_STATE, JSON.parse(localStorage.getItem('forst_pfad_state') || '{}'));

(function checkStreak() {
  const today = new Date().toISOString().slice(0,10);
  if (state.lastVisit !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0,10);
    state.streak = (state.lastVisit === yesterday) ? state.streak + 1 : 1;
    state.lastVisit = today;
    saveState();
  }
})();

function saveState() {
  localStorage.setItem('forst_pfad_state', JSON.stringify(state));
  document.getElementById('stat-streak').textContent = state.streak;
  document.getElementById('stat-coins').textContent = state.coins;
  document.getElementById('stat-points').textContent = state.points;
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function speakDE(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/<[^>]+>/g, ''));
  u.lang = 'de-DE';
  window.speechSynthesis.speak(u);
}

function calcSaxonGrade(pct) {
  if (pct >= 92) return { g: 1, label: 'Sehr gut' };
  if (pct >= 80) return { g: 2, label: 'Gut' };
  if (pct >= 65) return { g: 3, label: 'Befriedigend' };
  if (pct >= 50) return { g: 4, label: 'Ausreichend' };
  if (pct >= 25) return { g: 5, label: 'Mangelhaft' };
  return { g: 6, label: 'Ungenügend' };
}

// ===================== NAVIGATION =====================
let session = null;

function navigate(tab) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (tab === 'home') renderHome();
  else if (tab === 'path') renderPath();
  else if (tab === 'train') startTraining();
  else if (tab === 'exam') startExam();
  else if (tab === 'game') renderGame();
}

// ===================== HOME =====================
function renderHome() {
  const coreDone = STAGES.filter(s => s.type === 'core' && state.completedStages.includes(s.id)).length;
  document.getElementById('app').innerHTML = `
    <div class="card">
      <h2 style="margin:0 0 6px;">Willkommen auf dem Forst-Pfad! 🌲</h2>
      <p style="margin:0 0 12px;color:var(--muted);font-size:0.95rem;">
        Erst <b>Thema für Thema verstehen</b>, dann gezielt üben &amp; mit dem LK-Test prüfen (6. Klasse, Gymnasium Sachsen).
      </p>
      <label style="font-size:0.85rem;font-weight:700;display:block;margin-bottom:6px;">Mitschüler-Modus (Name für Urkunde):</label>
      <div style="display:flex;gap:8px;margin-bottom:14px;">
        <input type="text" id="name-input" value="${state.userName}">
        <button class="btn btn-primary btn-sm" onclick="updateName()">OK</button>
      </div>
      <button class="btn btn-primary" onclick="navigate('path')">🗺️ Lernpfad öffnen (${coreDone}/6 Kern-Etappen)</button>
      <div class="grid-2" style="margin-top:10px;">
        <button class="btn btn-secondary" onclick="navigate('train')">🎯 Training</button>
        <button class="btn btn-accent" onclick="navigate('exam')">📝 LK-Test</button>
      </div>
    </div>
    <div class="card">
      <h3 style="margin:0 0 6px;">📊 Dein Stand</h3>
      <p style="margin:0;font-size:0.92rem;color:var(--muted);">
        Name: <b>${state.userName}</b> • Streak: <b>${state.streak} Tag(e)</b> • Münzen: <b>${state.coins} 🪙</b> • Highscore: <b>${state.highScore} ⭐</b>
      </p>
    </div>
  `;
}

function updateName() {
  state.userName = document.getElementById('name-input').value.trim() || 'Niklas';
  saveState();
  renderHome();
}

// ===================== LERNPFAD =====================
function renderPath() {
  const pct = Math.round((state.completedStages.length / STAGES.length) * 100);
  document.getElementById('app').innerHTML = `
    <div class="card">
      <h2 style="margin:0 0 4px;">🗺️ Dein Lernpfad</h2>
      <p style="margin:0;font-size:0.9rem;color:var(--muted);">Etappe antippen → Kurz-Lektion → Mini-Check.</p>
      <div class="progress-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
    </div>
    ${STAGES.map(s => {
      const done = state.completedStages.includes(s.id);
      return `
        <div class="card stage-card" onclick="openStage(${s.id})">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="stage-num ${done ? 'done' : ''}">${done ? '✓' : s.id}</div>
            <div>
              <span class="badge ${s.type==='core'?'badge-core':'badge-extra'}">${s.type==='core'?'Kernstoff':'Extra'}</span>
              ${done ? '<span class="badge badge-done">Fertig</span>' : ''}
              <div style="font-weight:800;margin-top:4px;">${s.title}</div>
            </div>
          </div>
          <span style="font-size:1.2rem;color:var(--primary);">›</span>
        </div>
      `;
    }).join('')}
  `;
}

function openStage(id) {
  const s = STAGES.find(x => x.id === id);
  const hasPins = Array.isArray(s.pins) && s.pins.length > 0;
  const mediaHtml = hasPins
    ? `
      <div class="pin-stage">
        <img src="${s.img}" alt="${s.title}" onerror="this.style.display='none';this.parentElement.nextElementSibling.style.display='block';">
        ${s.pins.map(p => `<button class="pin-btn" id="pin-${p.id}" style="top:${p.top}%;left:${p.left}%;" onclick="selectPin(${s.id}, ${p.id})">${p.id}</button>`).join('')}
      </div>
      <div class="media-placeholder" style="display:none;">
        🖼️ Platzhalter für <b>${s.img}</b><br>Lade das Bild einfach in den Ordner <code>assets/</code> hoch.
      </div>
      <div class="pin-hint">Tippe die Zahlen-Pins 1–${s.pins.length} auf dem Bild an!</div>
      <div id="pin-info" class="pin-info hidden"></div>
    `
    : `
      <img src="${s.img}" alt="${s.title}" onerror="this.style.display='none';this.nextElementSibling.style.display='block';">
      <div class="media-placeholder" style="display:none;">
        🖼️ Platzhalter für <b>${s.img}</b><br>Lade das Bild einfach in den Ordner <code>assets/</code> hoch.
      </div>
    `;

  document.getElementById('app').innerHTML = `
    <div class="card">
      <button class="btn btn-outline btn-sm" style="margin-bottom:10px;" onclick="renderPath()">← Zurück zum Pfad</button>
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
        <div>
          <span class="badge ${s.type==='core'?'badge-core':'badge-extra'}">${s.type==='core'?'Kernstoff':'Extra-Lernstoff'}</span>
          <h2 style="margin:6px 0;">Etappe ${s.id}: ${s.title}</h2>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="speakDE('${s.title}. ' + STAGES.find(x=>x.id===${s.id}).text)">🔊</button>
      </div>
      <div class="media-box">${mediaHtml}</div>
      <p style="font-size:0.98rem;">${s.text}</p>
      <div class="mnemonic">💡 ${s.mnemonic}</div>
      <button class="btn btn-primary" style="margin-top:16px;" onclick="startStageCheck(${s.id})">Verstanden → Mini-Check starten</button>
    </div>
  `;
}

function selectPin(stageId, pinId) {
  const s = STAGES.find(x => x.id === stageId);
  if (!s || !s.pins) return;
  const p = s.pins.find(x => x.id === pinId);
  if (!p) return;

  document.querySelectorAll('.pin-btn').forEach(b => b.classList.remove('active'));
  const activeBtn = document.getElementById('pin-' + pinId);
  if (activeBtn) {
    activeBtn.classList.add('active');
    activeBtn.classList.add('found');
  }

  const box = document.getElementById('pin-info');
  box.classList.remove('hidden');
  box.innerHTML = `
    <div class="pin-info-head">
      <span class="pin-info-title">${p.id}. ${p.label}</span>
      <button class="btn btn-secondary btn-sm" onclick="speakDE('${p.label}. ${p.info.replace(/'/g, '')}')">🔊</button>
    </div>
    <div style="font-size:0.92rem;">${p.info}</div>
  `;
}

function startStageCheck(stageId) {
  const s = STAGES.find(x => x.id === stageId);
  const qList = s.checks.map(id => QUESTIONS.find(q => q.id === id)).filter(Boolean);
  session = { mode: 'stage', stageId, queue: qList, index: 0, score: 0, totalOriginal: qList.length, answered: false, mistakes: [], currentData: null };
  renderQuestion();
}

// ===================== TRAINING & EXAM =====================
function startTraining() {
  const qList = shuffle(QUESTIONS.filter(q => q.isCore)).slice(0, 12);
  session = { mode: 'train', queue: qList, index: 0, score: 0, totalOriginal: qList.length, answered: false, mistakes: [], currentData: null };
  renderQuestion();
}

function startExam() {
  const core = shuffle(QUESTIONS.filter(q => q.isCore));
  const extra = shuffle(QUESTIONS.filter(q => !q.isCore));
  const qList = shuffle([...core.slice(0, 15), ...extra.slice(0, 3)]);
  session = { mode: 'exam', queue: qList, index: 0, score: 0, totalOriginal: qList.length, answered: false, mistakes: [], currentData: null };
  renderQuestion();
}

function renderQuestion() {
  if (!session || session.index >= session.queue.length) {
    renderSessionEnd();
    return;
  }
  const q = session.queue[session.index];
  session.answered = false;
  const pct = Math.round((session.index / session.queue.length) * 100);
  const label = session.mode === 'exam' ? 'LK-Abschlusstest' : (session.mode === 'stage' ? `Mini-Check Etappe ${session.stageId}` : 'Training');

  let bodyHtml = '';
  if (q.kind === 'mc') {
    const opts = shuffle(q.options.map((txt, idx) => ({ txt, isCorrect: idx === q.correct })));
    session.currentData = { opts };
    bodyHtml = opts.map((o, i) => `<button class="option-btn" id="opt-${i}" onclick="answerMC(${i})">${o.txt}</button>`).join('');
  } else if (q.kind === 'sort') {
    const shuffled = shuffle(q.items);
    session.currentData = { items: shuffled };
    bodyHtml = `<div id="sort-list">${renderSortItems(shuffled)}</div><button class="btn btn-primary" style="margin-top:10px;" onclick="answerSort()">Prüfen</button>`;
  } else if (q.kind === 'match') {
    const lefts = shuffle(q.pairs.map((p, i) => ({ txt: p[0], id: i })));
    const rights = shuffle(q.pairs.map((p, i) => ({ txt: p[1], id: i })));
    session.currentData = { lefts, rights, selL: null, selR: null, matched: 0, wrongAttempts: 0 };
    bodyHtml = `<div class="match-grid">
      <div>${lefts.map((l, i) => `<div class="match-item" id="ml-${i}" onclick="pickMatch('L',${i})">${l.txt}</div>`).join('')}</div>
      <div>${rights.map((r, i) => `<div class="match-item" id="mr-${i}" onclick="pickMatch('R',${i})">${r.txt}</div>`).join('')}</div>
    </div>`;
  } else if (q.kind === 'cloze') {
    const ch = shuffle(q.choices);
    session.currentData = { chosen: [], choices: ch };
    bodyHtml = `
      <div id="cloze-preview" style="background:#f8fafc;padding:14px;border-radius:12px;font-weight:600;border:2px dashed var(--primary-light);">${formatCloze(q.template, [])}</div>
      <div class="chip-container">${ch.map((w, i) => `<button class="chip" id="ch-${i}" onclick="pickCloze(${i})">${w}</button>`).join('')}</div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-outline btn-sm" onclick="resetCloze()">Reset</button>
        <button class="btn btn-primary" onclick="answerCloze()">Prüfen</button>
      </div>`;
  }

  document.getElementById('app').innerHTML = `
    <div class="card">
      <div style="display:flex;justify-content:space-between;font-size:0.85rem;font-weight:700;color:var(--muted);">
        <span>${label}</span><span>${session.index + 1} / ${session.queue.length}</span>
      </div>
      <div class="progress-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
      <h3 style="margin:8px 0 12px;">${q.q}</h3>
      ${bodyHtml}
      <div id="q-feedback"></div>
      <button id="btn-next" class="btn btn-primary hidden" style="margin-top:12px;" onclick="nextQuestion()">Weiter →</button>
    </div>
  `;
}

function renderSortItems(items) {
  return items.map((it, i) => `<div class="sort-item"><span>${i + 1}. ${it}</span><div class="sort-controls"><button class="sort-btn" onclick="moveSort(${i},-1)">↑</button><button class="sort-btn" onclick="moveSort(${i},1)">↓</button></div></div>`).join('');
}
function moveSort(i, dir) {
  if (session.answered) return;
  const a = session.currentData.items, t = i + dir;
  if (t < 0 || t >= a.length) return;
  [a[i], a[t]] = [a[t], a[i]];
  document.getElementById('sort-list').innerHTML = renderSortItems(a);
}
function formatCloze(tpl, chosen) {
  let i = 0;
  return tpl.replace(/___/g, () => chosen[i] ? `<span style="color:var(--primary);text-decoration:underline;">${chosen[i++]}</span>` : (i++, `<span style="color:#94a3b8;">[ ... ]</span>`));
}
function pickCloze(i) {
  if (session.answered) return;
  const q = session.queue[session.index];
  if (session.currentData.chosen.length >= q.blanks.length) return;
  session.currentData.chosen.push(session.currentData.choices[i]);
  document.getElementById('ch-' + i).classList.add('used');
  document.getElementById('cloze-preview').innerHTML = formatCloze(q.template, session.currentData.chosen);
}
function resetCloze() {
  session.currentData.chosen = [];
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('used'));
  document.getElementById('cloze-preview').innerHTML = formatCloze(session.queue[session.index].template, []);
}
function pickMatch(side, idx) {
  if (session.answered) return;
  const d = session.currentData;
  if (side === 'L') { if (d.selL !== null) document.getElementById('ml-' + d.selL).classList.remove('selected'); d.selL = idx; document.getElementById('ml-' + idx).classList.add('selected'); }
  else { if (d.selR !== null) document.getElementById('mr-' + d.selR).classList.remove('selected'); d.selR = idx; document.getElementById('mr-' + idx).classList.add('selected'); }
  if (d.selL !== null && d.selR !== null) {
    const l = document.getElementById('ml-' + d.selL), r = document.getElementById('mr-' + d.selR);
    if (d.lefts[d.selL].id === d.rights[d.selR].id) {
      l.classList.remove('selected'); r.classList.remove('selected'); l.classList.add('done'); r.classList.add('done');
      if (++d.matched === d.lefts.length) finishQuestion(d.wrongAttempts === 0);
    } else {
      d.wrongAttempts++;
      setTimeout(() => { l.classList.remove('selected'); r.classList.remove('selected'); }, 300);
    }
    d.selL = null; d.selR = null;
  }
}
function answerMC(i) {
  if (session.answered) return;
  const opts = session.currentData.opts;
  const ok = opts[i].isCorrect;
  if (session.mode !== 'exam') opts.forEach((o, idx) => { const b = document.getElementById('opt-' + idx); if (o.isCorrect) b.classList.add('correct'); else if (idx === i) b.classList.add('wrong'); });
  else document.getElementById('opt-' + i).classList.add('selected');
  finishQuestion(ok);
}
function answerSort() { if (!session.answered) finishQuestion(session.queue[session.index].items.every((v, i) => v === session.currentData.items[i])); }
function answerCloze() { if (!session.answered) finishQuestion(session.queue[session.index].blanks.every((v, i) => v === session.currentData.chosen[i])); }

function finishQuestion(ok) {
  session.answered = true;
  const q = session.queue[session.index];
  if (ok) { session.score++; state.coins += 5; state.points += 10; if (state.points > state.highScore) state.highScore = state.points; saveState(); }
  else {
    session.mistakes.push(q);
    if (session.mode === 'train') session.queue.splice(Math.min(session.index + 3, session.queue.length), 0, q);
  }
  if (session.mode !== 'exam') {
    document.getElementById('q-feedback').innerHTML = `<div class="feedback ${ok ? 'ok' : 'err'}">${ok ? '✅ Richtig! +5 Münzen' : '❌ Nicht ganz'}<br><span style="font-weight:400;">${q.exp}</span></div>`;
    document.getElementById('btn-next').classList.remove('hidden');
  } else setTimeout(nextQuestion, 280);
}
function nextQuestion() { session.index++; renderQuestion(); }

function renderSessionEnd() {
  if (session.mode === 'stage') {
    if (!state.completedStages.includes(session.stageId)) {
      state.completedStages.push(session.stageId);
      state.coins += 15;
      saveState();
    }
    document.getElementById('app').innerHTML = `
      <div class="card" style="text-align:center;">
        <div style="font-size:3rem;">🌟</div>
        <h2>Etappe ${session.stageId} abgeschlossen!</h2>
        <p style="color:var(--muted);">Super, ${state.userName}! +15 Bonus-Münzen.</p>
        <button class="btn btn-primary" onclick="renderPath()">Zurück zum Lernpfad</button>
      </div>`;
    return;
  }
  if (session.mode === 'exam') {
    const pct = Math.round((session.score / session.queue.length) * 100);
    const grade = calcSaxonGrade(pct);
    const mistakes = [...new Map(session.mistakes.map(m => [m.id, m])).values()];
    document.getElementById('app').innerHTML = `
      <div class="card">
        <div class="certificate">
          <div style="font-size:0.85rem;font-weight:800;color:var(--primary);">URKUNDE • FORST-PFAD</div>
          <h2 style="margin:6px 0;">${state.userName}</h2>
          <p style="margin:0;color:var(--muted);">Biologie – Thema Wald (6. Klasse, Gymnasium Sachsen)</p>
          <div class="grade-circle">${grade.g}</div>
          <h3>Note: ${grade.g} (${grade.label})</h3>
          <p><b>${session.score} / ${session.queue.length}</b> (${pct}%)</p>
        </div>
        <div class="grid-2 no-print" style="margin-top:12px;">
          <button class="btn btn-primary" onclick="window.print()">🖨️ Drucken / PDF</button>
          <button class="btn btn-secondary" onclick="startExam()">🔄 Nochmal</button>
        </div>
      </div>
      ${mistakes.length ? `<div class="card no-print"><h3>🔍 Fehler-Review</h3>${mistakes.map(m => `<div style="padding:6px 0;border-bottom:1px solid var(--border);"><b>${m.q}</b><div style="color:var(--success);font-size:0.88rem;">✅ ${m.exp}</div></div>`).join('')}</div>` : ''}
    `;
  } else {
    document.getElementById('app').innerHTML = `<div class="card" style="text-align:center;"><h2>🎉 Training geschafft!</h2><button class="btn btn-primary" onclick="startTraining()">Noch eine Runde</button></div>`;
  }
}

// ===================== MINI-SPIEL =====================
let raceTimer = null, racePos = { p: 2, b1: 2, b2: 2 }, racing = false;
function renderGame() {
  if (raceTimer) clearInterval(raceTimer);
  racing = false;
  document.getElementById('app').innerHTML = `
    <div class="card">
      <h2 style="margin:0 0 6px;">🏁 Wald-Sprint</h2>
      <p style="color:var(--muted);font-size:0.92rem;">Nutze <b>5 Münzen</b> für den Eichhörnchen-Turbo!</p>
      <div class="track">
        <div class="finish-line"></div>
        <div class="lane"><div class="racer" id="rp">🐿️</div></div>
        <div class="lane"><div class="racer" id="rb1">🦊</div></div>
        <div class="lane"><div class="racer" id="rb2">🦡</div></div>
      </div>
      <div id="rs" style="text-align:center;font-weight:800;margin:8px 0;color:var(--primary);">Bereit!</div>
      <div class="grid-2">
        <button class="btn btn-primary" id="bsr" onclick="startRace()">Start!</button>
        <button class="btn btn-accent" id="bbo" onclick="boostRace()" disabled>⚡ Boost (5 🪙)</button>
      </div>
    </div>`;
}
function startRace() {
  racing = true; racePos = { p: 2, b1: 2, b2: 2 };
  document.getElementById('bsr').disabled = true; document.getElementById('bbo').disabled = false;
  raceTimer = setInterval(() => {
    racePos.p += 2 + Math.random()*2; racePos.b1 += 2.3 + Math.random()*2.1; racePos.b2 += 2 + Math.random()*2.2;
    updR();
    if (racePos.p >= 84 || racePos.b1 >= 84 || racePos.b2 >= 84) {
      clearInterval(raceTimer); racing = false;
      document.getElementById('bsr').disabled = false; document.getElementById('bbo').disabled = true;
      if (racePos.p >= racePos.b1 && racePos.p >= racePos.b2) { state.points += 50; state.coins += 10; saveState(); document.getElementById('rs').textContent = '🏆 Sieg! +50 Punkte & +10 Münzen!'; }
      else document.getElementById('rs').textContent = 'Knapp! Nochmal mit Boost!';
    }
  }, 150);
}
function boostRace() {
  if (!racing || state.coins < 5) return;
  state.coins -= 5; saveState(); racePos.p += 9; updR();
}
function updR() {
  document.getElementById('rp').style.left = Math.min(84, racePos.p) + '%';
  document.getElementById('rb1').style.left = Math.min(84, racePos.b1) + '%';
  document.getElementById('rb2').style.left = Math.min(84, racePos.b2) + '%';
}

saveState();
renderHome();