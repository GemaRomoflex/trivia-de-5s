/**
 * Lógica principal de la Trivia Navideña de 5S y los 8 Desperdicios.
 * - Ruleta animada en Canvas con física suave y clic de clavijas
 * - Temporizador preciso de 30 segundos
 * - Celebración con confeti + música navideña / Respuesta incorrecta con música triste
 * - Nieve animada de fondo optimizada para tablets
 */

(() => {
  const TIMER_DURATION_SEC = 30;
  const RING_CIRCUMFERENCE = 2 * Math.PI * 34; // r=34 en SVG -> 213.63
  const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
  const INVENTORY_STORAGE_KEY = 'trivia5s_prize_inventory_v3';

  const WIN_TITLES = [
    '¡FELICIDADES!',
    '¡EXCELENTE!',
    '¡BRILLANTE!',
    '¡HO, HO, HO! ¡CORRECTO!'
  ];
  const WIN_SUBTITLES = [
    '¡Dominas las 5S y los 8 Desperdicios!',
    '¡Santa aprobó tu mejora continua!',
    '¡Espíritu navideño y cero desperdicios!',
    '¡Respuesta perfecta en tiempo récord!'
  ];
  const LOSE_TITLES = [
    '¡Oh no! Respuesta incorrecta',
    '¡Casi lo logras!',
    '¡Ups! El Grinch se llevó el punto'
  ];
  const LOSE_SUBTITLES = [
    'No te preocupes, en la siguiente ronda seguro aciertas.',
    '¡Buen intento! Repasemos el dato clave para la próxima.',
    'Cada error es una oportunidad de mejora continua.'
  ];

  // ==================== ESTADO DEL JUEGO ====================
  const state = {
    rotation: 0,
    isSpinning: false,
    usedQuestionIndices: new Set(),
    scoreCorrect: 0,
    scoreTotal: 0,
    currentQuestion: null,
    currentCategory: null,
    currentPrize: null,
    currentCorrectButtonIndex: -1,
    hasAnswered: false,
    timerRafId: null,
    timerIntervalId: null,
    timerEndTime: 0,
    lastTickSecond: TIMER_DURATION_SEC,
    pendingTimeoutId: null,
    spinRafId: null,
    selectedDifficulty: 'facil',
    inventory: {}
  };

  // ==================== ELEMENTOS DOM ====================
  const els = {
    viewRoulette: document.getElementById('view-roulette'),
    viewQuestion: document.getElementById('view-question'),
    wheelCanvas: document.getElementById('wheel-canvas'),
    wheelPointer: document.getElementById('wheel-pointer'),
    btnSpin: document.getElementById('btn-spin'),
    btnHubSpin: document.getElementById('btn-hub-spin'),
    landingBanner: document.getElementById('landing-banner'),
    landingIcon: document.getElementById('landing-icon'),
    landingName: document.getElementById('landing-name'),
    remainingCount: document.getElementById('remaining-count'),
    difficultySelector: document.getElementById('difficulty-selector'),
    btnDiffRandom: document.getElementById('btn-diff-random'),
    spinLevelIndicator: document.getElementById('spin-level-indicator'),
    btnOpenInvLink: document.getElementById('btn-open-inv-link'),

    scoreCorrect: document.getElementById('score-correct'),
    scoreTotal: document.getElementById('score-total'),
    btnInventory: document.getElementById('btn-inventory'),
    btnSound: document.getElementById('btn-sound'),
    btnFullscreen: document.getElementById('btn-fullscreen'),
    btnReset: document.getElementById('btn-reset'),

    qCategoryChip: document.getElementById('q-category-chip'),
    qCategoryIcon: document.getElementById('q-category-icon'),
    qCategoryName: document.getElementById('q-category-name'),
    qCategorySub: document.getElementById('q-category-sub'),
    qPrizeChip: document.getElementById('q-prize-chip'),
    qDifficultyBadge: document.getElementById('q-difficulty-badge'),
    qPrizeIcon: document.getElementById('q-prize-icon'),
    qPrizeName: document.getElementById('q-prize-name'),
    timerWidget: document.getElementById('timer-widget'),
    timerRingProgress: document.getElementById('timer-ring-progress'),
    timerSeconds: document.getElementById('timer-seconds'),
    timerBarFill: document.getElementById('timer-bar-fill'),
    questionText: document.getElementById('question-text'),
    optionsGrid: document.getElementById('options-grid'),

    resultModal: document.getElementById('result-modal'),
    resultCard: document.getElementById('result-card'),
    resultEmoji: document.getElementById('result-emoji'),
    resultTitle: document.getElementById('result-title'),
    resultSubtitle: document.getElementById('result-subtitle'),
    prizeWonBox: document.getElementById('prize-won-box'),
    prizeWonIcon: document.getElementById('prize-won-icon'),
    prizeWonName: document.getElementById('prize-won-name'),
    prizeWonMeta: document.getElementById('prize-won-meta'),
    correctAnswerBox: document.getElementById('correct-answer-box'),
    correctAnswerText: document.getElementById('correct-answer-text'),
    resultExplanation: document.getElementById('result-explanation'),
    btnNextTurn: document.getElementById('btn-next-turn'),

    inventoryModal: document.getElementById('inventory-modal'),
    inventoryList: document.getElementById('inventory-list'),
    btnCloseInventory: document.getElementById('btn-close-inventory'),
    btnResetInventory: document.getElementById('btn-reset-inventory'),
    btnSaveInventory: document.getElementById('btn-save-inventory'),

    snowCanvas: document.getElementById('snow-canvas'),
    confettiCanvas: document.getElementById('confetti-canvas')
  };

  // ==================== UTILIDADES ====================
  function randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffleArray(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function normalizeAngle(rad) {
    const twoPi = Math.PI * 2;
    return ((rad % twoPi) + twoPi) % twoPi;
  }

  function updateScoreUI() {
    els.scoreCorrect.textContent = String(state.scoreCorrect);
    els.scoreTotal.textContent = String(state.scoreTotal);

    const matchingIndices = [];
    TRIVIA_QUESTIONS.forEach((q, idx) => {
      if (state.selectedDifficulty === 'aleatoria' || q.difficulty === state.selectedDifficulty) {
        matchingIndices.push(idx);
      }
    });
    const unusedInLevel = matchingIndices.filter((idx) => !state.usedQuestionIndices.has(idx)).length;
    const totalInLevel = matchingIndices.length;
    els.remainingCount.textContent = String(unusedInLevel > 0 ? unusedInLevel : totalInLevel);
  }

  function selectDifficulty(diffId) {
    if (state.isSpinning) return;
    state.selectedDifficulty = diffId;
    renderPrizeLegend();
    updateScoreUI();
  }

  function setDifficultyControlsDisabled(disabled) {
    if (els.btnDiffRandom) {
      els.btnDiffRandom.disabled = disabled;
    }
    if (els.difficultySelector) {
      els.difficultySelector.querySelectorAll('.legend-item').forEach((btn) => {
        btn.disabled = disabled;
      });
    }
  }

  // ==================== INVENTARIO Y ASIGNACIÓN DE PREMIOS ====================
  function buildDefaultInventory() {
    const inv = {};
    PRIZE_CATALOG.forEach((p) => {
      inv[p.id] = { stock: p.defaultStock, awarded: 0 };
    });
    return inv;
  }

  function loadInventory() {
    const defaults = buildDefaultInventory();
    try {
      const raw = window.localStorage.getItem(INVENTORY_STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      PRIZE_CATALOG.forEach((p) => {
        if (parsed && parsed[p.id] && typeof parsed[p.id].stock === 'number') {
          defaults[p.id] = {
            stock: Math.max(0, Math.floor(parsed[p.id].stock)),
            awarded: Math.max(0, Math.floor(parsed[p.id].awarded || 0))
          };
        }
      });
    } catch (_) {
      // Si localStorage no está disponible, usar valores iniciales
    }
    return defaults;
  }

  function saveInventory() {
    try {
      window.localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(state.inventory));
    } catch (_) {}
  }

  function pickWeightedByStock(prizes) {
    // Ponderación con raíz cuadrada del stock para dar buena variedad entre premios
    const weights = prizes.map((p) => Math.sqrt(Math.max(0, state.inventory[p.id]?.stock || 0)));
    const total = weights.reduce((sum, w) => sum + w, 0);
    if (total <= 0) return null;
    let r = Math.random() * total;
    for (let i = 0; i < prizes.length; i++) {
      r -= weights[i];
      if (r <= 0) return prizes[i];
    }
    return prizes[0];
  }

  function selectPrizeForDifficulty(difficultyId) {
    const targetLevel = DIFFICULTY_LEVELS[difficultyId] || DIFFICULTY_LEVELS.facil;

    // 1. Buscar premios de esa complejidad con stock disponible
    const exactMatches = PRIZE_CATALOG.filter(
      (p) => p.difficulty === targetLevel.id && (state.inventory[p.id]?.stock || 0) > 0
    );
    if (exactMatches.length > 0) {
      return pickWeightedByStock(exactMatches);
    }

    // 2. Si se agotó esa categoría de premio, elegir el premio disponible del nivel más cercano
    const available = PRIZE_CATALOG.filter((p) => (state.inventory[p.id]?.stock || 0) > 0);
    if (available.length === 0) return null;

    available.sort((a, b) => {
      const orderA = (DIFFICULTY_LEVELS[a.difficulty] || DIFFICULTY_LEVELS.facil).order;
      const orderB = (DIFFICULTY_LEVELS[b.difficulty] || DIFFICULTY_LEVELS.facil).order;
      const distA = Math.abs(orderA - targetLevel.order);
      const distB = Math.abs(orderB - targetLevel.order);
      if (distA !== distB) return distA - distB;
      return orderA - orderB;
    });

    const bestOrder = (DIFFICULTY_LEVELS[available[0].difficulty] || DIFFICULTY_LEVELS.facil).order;
    const closestTierPrizes = available.filter(
      (p) => (DIFFICULTY_LEVELS[p.difficulty] || DIFFICULTY_LEVELS.facil).order === bestOrder
    );
    return pickWeightedByStock(closestTierPrizes);
  }

  function renderPrizeLegend() {
    if (!els.difficultySelector) return;
    els.difficultySelector.innerHTML = '';

    const tierMeta = [
      { id: 'facil', icon: '🎁', examples: 'Correas, Alcancías, Plumas...' },
      { id: 'media', icon: '🥤', examples: 'Cilindros, Tazas, Paraguas...' },
      { id: 'dificil', icon: '🎧', examples: 'Termos, Hieleras, Audífonos...' },
      { id: 'experto', icon: '🎒', examples: 'Mochilas, Maletas, Diadema BT...' }
    ];

    tierMeta.forEach((tier) => {
      const level = DIFFICULTY_LEVELS[tier.id];
      const tierPrizes = PRIZE_CATALOG.filter((p) => p.difficulty === tier.id);
      const totalStock = tierPrizes.reduce(
        (sum, p) => sum + (state.inventory[p.id]?.stock || 0),
        0
      );
      const isSelected = state.selectedDifficulty === tier.id;

      const item = document.createElement('button');
      item.type = 'button';
      item.className = `legend-item${isSelected ? ' selected' : ''}${totalStock === 0 ? ' out-of-stock' : ''}`;
      item.setAttribute('role', 'radio');
      item.setAttribute('aria-checked', isSelected ? 'true' : 'false');
      item.disabled = state.isSpinning;
      item.innerHTML = `
        <div class="legend-left">
          <span class="legend-icon">${tier.icon}</span>
          <div style="min-width:0">
            <div class="legend-name">${level.stars} ${level.label}</div>
            <span class="legend-tier">${tier.examples}</span>
          </div>
        </div>
        <div style="display:flex;align-items:center;flex-shrink:0;">
          <span class="legend-stock">${totalStock > 0 ? totalStock : 'Agotado'}</span>
          ${isSelected ? '<span class="legend-check">✓</span>' : ''}
        </div>
      `;
      item.addEventListener('click', () => selectDifficulty(tier.id));
      els.difficultySelector.appendChild(item);
    });

    // Actualizar botón "Aleatoria" e indicador en el botón de girar
    const isRandom = state.selectedDifficulty === 'aleatoria';
    if (els.btnDiffRandom) {
      els.btnDiffRandom.classList.toggle('selected', isRandom);
      els.btnDiffRandom.disabled = state.isSpinning;
    }

    if (els.spinLevelIndicator) {
      if (isRandom) {
        els.spinLevelIndicator.textContent = 'Nivel elegido: 🎲 Aleatoria (cualquier complejidad)';
      } else {
        const chosen = DIFFICULTY_LEVELS[state.selectedDifficulty] || DIFFICULTY_LEVELS.facil;
        els.spinLevelIndicator.textContent = `Nivel elegido: ${chosen.stars} ${chosen.label}`;
      }
    }
  }

  function renderInventoryModal() {
    els.inventoryList.innerHTML = '';

    const orderedTiers = ['facil', 'media', 'dificil', 'experto'];

    orderedTiers.forEach((tierId) => {
      const level = DIFFICULTY_LEVELS[tierId];
      const tierPrizes = PRIZE_CATALOG.filter((p) => p.difficulty === tierId);
      const tierTotal = tierPrizes.reduce(
        (sum, p) => sum + (state.inventory[p.id]?.stock || 0),
        0
      );

      const header = document.createElement('div');
      header.className = 'inv-tier-header';
      header.innerHTML = `
        <span>${level.stars} Nivel ${level.label}</span>
        <span class="inv-tier-count">${tierTotal} disponibles</span>
      `;
      els.inventoryList.appendChild(header);

      tierPrizes.forEach((p) => {
        const rec = state.inventory[p.id] || { stock: 0, awarded: 0 };

        const row = document.createElement('div');
        row.className = 'inv-row';

        const info = document.createElement('div');
        info.className = 'inv-info';
        info.innerHTML = `
          <span class="inv-emoji">${p.icon}</span>
          <div>
            <div class="inv-name">${p.name}</div>
            <div class="inv-sub">Entregados en esta sesión: <strong>${rec.awarded}</strong></div>
          </div>
        `;

        const stepper = document.createElement('div');
        stepper.className = 'inv-stepper';

        const btnMinus = document.createElement('button');
        btnMinus.type = 'button';
        btnMinus.className = 'inv-step-btn';
        btnMinus.textContent = '−';
        btnMinus.setAttribute('aria-label', `Restar ${p.name}`);

        const input = document.createElement('input');
        input.type = 'number';
        input.min = '0';
        input.max = '9999';
        input.className = 'inv-input';
        input.value = String(rec.stock);
        input.setAttribute('aria-label', `Inventario de ${p.name}`);

        const btnPlus = document.createElement('button');
        btnPlus.type = 'button';
        btnPlus.className = 'inv-step-btn';
        btnPlus.textContent = '+';
        btnPlus.setAttribute('aria-label', `Sumar ${p.name}`);

        const updateVal = (nextVal) => {
          const clean = Math.max(0, Math.min(9999, Math.floor(Number(nextVal) || 0)));
          state.inventory[p.id].stock = clean;
          input.value = String(clean);
          saveInventory();
          renderPrizeLegend();
          const newTierTotal = tierPrizes.reduce(
            (sum, item) => sum + (state.inventory[item.id]?.stock || 0),
            0
          );
          header.querySelector('.inv-tier-count').textContent = `${newTierTotal} disponibles`;
        };

        btnMinus.addEventListener('click', () => updateVal(state.inventory[p.id].stock - 1));
        btnPlus.addEventListener('click', () => updateVal(state.inventory[p.id].stock + 1));
        input.addEventListener('change', () => updateVal(input.value));

        stepper.appendChild(btnMinus);
        stepper.appendChild(input);
        stepper.appendChild(btnPlus);

        row.appendChild(info);
        row.appendChild(stepper);
        els.inventoryList.appendChild(row);
      });
    });
  }

  function openInventoryModal() {
    renderInventoryModal();
    els.inventoryModal.classList.remove('hidden');
  }

  function closeInventoryModal() {
    els.inventoryModal.classList.add('hidden');
    renderPrizeLegend();
  }

  function resetInventoryToDefaults() {
    const ok = window.confirm('¿Restaurar las cantidades iniciales de inventario y poner entregados en 0?');
    if (!ok) return;
    state.inventory = buildDefaultInventory();
    saveInventory();
    renderInventoryModal();
    renderPrizeLegend();
  }

  // ==================== RULETA EN CANVAS ====================
  const wheelCtx = els.wheelCanvas.getContext('2d');
  const numSlices = TRIVIA_CATEGORIES.length;
  const sliceAngle = (Math.PI * 2) / numSlices;

  function setupWheelCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displaySize = 520;
    els.wheelCanvas.width = displaySize * dpr;
    els.wheelCanvas.height = displaySize * dpr;
    wheelCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawWheel(state.rotation);
  }

  function getSliceIndexAtPointer(rotation) {
    // El puntero está fijo arriba (-PI/2)
    const rel = normalizeAngle(-Math.PI / 2 - rotation);
    return Math.floor(rel / sliceAngle) % numSlices;
  }

  function drawWheel(rotation) {
    const size = 520;
    const cx = size / 2;
    const cy = size / 2;
    const outerRadius = 246;
    const wheelRadius = 230;

    wheelCtx.clearRect(0, 0, size, size);

    // Aro dorado exterior
    const rimGrad = wheelCtx.createLinearGradient(0, 0, size, size);
    rimGrad.addColorStop(0, '#ffe48c');
    rimGrad.addColorStop(0.5, '#d49b1a');
    rimGrad.addColorStop(1, '#fff0ad');

    wheelCtx.beginPath();
    wheelCtx.arc(cx, cy, outerRadius, 0, Math.PI * 2);
    wheelCtx.fillStyle = rimGrad;
    wheelCtx.fill();

    // Rebanadas
    TRIVIA_CATEGORIES.forEach((cat, i) => {
      const startAngle = rotation + i * sliceAngle;
      const endAngle = startAngle + sliceAngle;

      wheelCtx.beginPath();
      wheelCtx.moveTo(cx, cy);
      wheelCtx.arc(cx, cy, wheelRadius, startAngle, endAngle);
      wheelCtx.closePath();
      wheelCtx.fillStyle = cat.color;
      wheelCtx.fill();

      // Borde dorado entre rebanadas
      wheelCtx.lineWidth = 2.5;
      wheelCtx.strokeStyle = 'rgba(255, 229, 143, 0.88)';
      wheelCtx.stroke();

      // Texto e ícono
      wheelCtx.save();
      wheelCtx.translate(cx, cy);
      wheelCtx.rotate(startAngle + sliceAngle / 2);

      // Emoji cerca del borde exterior
      wheelCtx.font = '26px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';
      wheelCtx.textAlign = 'center';
      wheelCtx.textBaseline = 'middle';
      wheelCtx.fillText(cat.icon, wheelRadius - 36, 0);

      // Etiqueta radial
      wheelCtx.fillStyle = cat.textColor;
      wheelCtx.font = '800 15px "Segoe UI", system-ui, sans-serif';
      wheelCtx.textAlign = 'right';
      wheelCtx.textBaseline = 'middle';
      wheelCtx.shadowColor = 'rgba(0,0,0,0.45)';
      wheelCtx.shadowBlur = 4;
      wheelCtx.fillText(cat.shortLabel, wheelRadius - 62, 0);
      wheelCtx.restore();
    });

    // Focos / clavijas navideñas alrededor del aro exterior
    const pegCount = numSlices * 2;
    for (let p = 0; p < pegCount; p++) {
      const angle = rotation + (p * Math.PI * 2) / pegCount;
      const px = cx + Math.cos(angle) * (outerRadius - 8);
      const py = cy + Math.sin(angle) * (outerRadius - 8);

      wheelCtx.beginPath();
      wheelCtx.arc(px, py, 4.5, 0, Math.PI * 2);
      wheelCtx.fillStyle = p % 2 === 0 ? '#fff9db' : '#c62828';
      wheelCtx.fill();
      wheelCtx.lineWidth = 1.2;
      wheelCtx.strokeStyle = '#6c4900';
      wheelCtx.stroke();
    }

    // Círculo central decorativo bajo el botón hub
    wheelCtx.beginPath();
    wheelCtx.arc(cx, cy, 56, 0, Math.PI * 2);
    wheelCtx.fillStyle = '#0e3826';
    wheelCtx.fill();
    wheelCtx.lineWidth = 4;
    wheelCtx.strokeStyle = '#ffe07d';
    wheelCtx.stroke();
  }

  function pickAvailableQuestionForCategory(categoryId) {
    const diff = state.selectedDifficulty;

    // Obtener todas las preguntas de la categoría y complejidad elegida
    const poolIndices = [];
    TRIVIA_QUESTIONS.forEach((q, idx) => {
      const matchCat = q.category === categoryId;
      const matchDiff = diff === 'aleatoria' || q.difficulty === diff;
      if (matchCat && matchDiff) {
        poolIndices.push(idx);
      }
    });

    if (poolIndices.length > 0) {
      let unusedInPool = poolIndices.filter((idx) => !state.usedQuestionIndices.has(idx));
      // Si ya salieron todas las de esta categoría + nivel, reciclar solo este subconjunto
      if (unusedInPool.length === 0) {
        poolIndices.forEach((idx) => state.usedQuestionIndices.delete(idx));
        unusedInPool = poolIndices.slice();
      }
      const chosenIdx = randomItem(unusedInPool);
      state.usedQuestionIndices.add(chosenIdx);
      return TRIVIA_QUESTIONS[chosenIdx];
    }

    // Respaldo: cualquier pregunta de la complejidad elegida
    const sameDiffIndices = [];
    TRIVIA_QUESTIONS.forEach((q, idx) => {
      if (diff === 'aleatoria' || q.difficulty === diff) {
        sameDiffIndices.push(idx);
      }
    });
    const fallbackIdx = sameDiffIndices.length > 0 ? randomItem(sameDiffIndices) : 0;
    state.usedQuestionIndices.add(fallbackIdx);
    return TRIVIA_QUESTIONS[fallbackIdx];
  }

  function pickTargetSliceIndex() {
    const diff = state.selectedDifficulty;

    // Dar prioridad a categorías que aún tienen preguntas sin responder en el nivel elegido
    const activeCategoryIndices = [];
    TRIVIA_CATEGORIES.forEach((cat, idx) => {
      const hasUnused = TRIVIA_QUESTIONS.some(
        (q, qIdx) =>
          q.category === cat.id &&
          (diff === 'aleatoria' || q.difficulty === diff) &&
          !state.usedQuestionIndices.has(qIdx)
      );
      if (hasUnused) {
        activeCategoryIndices.push(idx);
      }
    });

    if (activeCategoryIndices.length > 0) {
      return randomItem(activeCategoryIndices);
    }
    return Math.floor(Math.random() * numSlices);
  }

  function spinWheel() {
    if (state.isSpinning) return;
    window.triviaAudio.unlock();
    window.triviaAudio.stopAll();

    state.isSpinning = true;
    els.btnSpin.disabled = true;
    els.btnHubSpin.disabled = true;
    setDifficultyControlsDisabled(true);
    els.landingBanner.classList.add('hidden');

    const targetIndex = pickTargetSliceIndex();
    const offsetRatio = 0.2 + Math.random() * 0.6; // evitar caer justo en una línea divisoria
    const desiredRelAngle = (targetIndex + offsetRatio) * sliceAngle;
    const desiredModRotation = normalizeAngle(-Math.PI / 2 - desiredRelAngle);

    const currentMod = normalizeAngle(state.rotation);
    let delta = desiredModRotation - currentMod;
    if (delta <= 0) delta += Math.PI * 2;

    const extraTurns = 5 + Math.floor(Math.random() * 3); // 5 a 7 vueltas completas
    const startRotation = state.rotation;
    const totalDelta = extraTurns * Math.PI * 2 + delta;
    const duration = 4200;
    const startTime = performance.now();

    let lastSliceIdx = getSliceIndexAtPointer(startRotation);
    let pointerTimeout = null;

    function animate(now) {
      if (!state.isSpinning) return;
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Ease-out quartic para desaceleración natural tipo ruleta física
      const eased = 1 - Math.pow(1 - t, 4);
      state.rotation = startRotation + totalDelta * eased;

      drawWheel(state.rotation);

      const currentSliceIdx = getSliceIndexAtPointer(state.rotation);
      if (currentSliceIdx !== lastSliceIdx) {
        lastSliceIdx = currentSliceIdx;
        const speedRatio = Math.max(0, 1 - t);
        window.triviaAudio.playWheelTick(speedRatio);

        els.wheelPointer.classList.add('tick');
        clearTimeout(pointerTimeout);
        pointerTimeout = setTimeout(() => {
          els.wheelPointer.classList.remove('tick');
        }, 70);
      }

      if (t < 1) {
        state.spinRafId = requestAnimationFrame(animate);
      } else {
        state.spinRafId = null;
        state.rotation = normalizeAngle(state.rotation);
        drawWheel(state.rotation);
        onWheelStop();
      }
    }

    state.spinRafId = requestAnimationFrame(animate);
  }

  function onWheelStop() {
    const landedIdx = getSliceIndexAtPointer(state.rotation);
    const category = TRIVIA_CATEGORIES[landedIdx];
    state.currentCategory = category;

    window.triviaAudio.playCategoryLand();

    // Mostrar banner de categoría seleccionada antes de pasar a la pregunta
    els.landingIcon.textContent = category.icon;
    els.landingName.textContent = `${category.label} — ${category.subtitle}`;
    els.landingBanner.classList.remove('hidden');

    state.pendingTimeoutId = setTimeout(() => {
      const question = pickAvailableQuestionForCategory(category.id);
      updateScoreUI();
      showQuestionScreen(category, question);
      state.isSpinning = false;
      els.btnSpin.disabled = false;
      els.btnHubSpin.disabled = false;
      setDifficultyControlsDisabled(false);
    }, 1150);
  }

  // ==================== PANTALLA DE PREGUNTA Y TEMPORIZADOR 30s ====================
  function showQuestionScreen(category, question) {
    state.currentQuestion = question;
    state.hasAnswered = false;

    // Si por fallback vino una pregunta de otra categoría, mostrar su categoría real
    const displayCat =
      TRIVIA_CATEGORIES.find((c) => c.id === question.category) || category;

    els.qCategoryChip.style.background = displayCat.color;
    els.qCategoryChip.style.color = displayCat.textColor;
    els.qCategoryIcon.textContent = displayCat.icon;
    els.qCategoryName.textContent = displayCat.label;
    els.qCategorySub.textContent = displayCat.subtitle;

    // Complejidad de la pregunta y premio asignado según inventario
    const diffLevel = DIFFICULTY_LEVELS[question.difficulty] || DIFFICULTY_LEVELS.facil;
    state.currentPrize = selectPrizeForDifficulty(diffLevel.id);

    els.qPrizeChip.className = `prize-stake-chip ${diffLevel.badgeClass}`;
    els.qDifficultyBadge.textContent = `${diffLevel.stars} ${diffLevel.label}`;
    if (state.currentPrize) {
      els.qPrizeIcon.textContent = state.currentPrize.icon;
      els.qPrizeName.textContent = state.currentPrize.name;
    } else {
      els.qPrizeIcon.textContent = '🎄';
      els.qPrizeName.textContent = 'Reconocimiento Navideño';
    }

    els.questionText.textContent = question.question;

    // Mezclar opciones manteniendo referencia a la correcta
    const indexedOptions = question.options.map((text, idx) => ({
      text,
      isCorrect: idx === question.correctIndex
    }));
    const shuffledOptions = shuffleArray(indexedOptions);

    els.optionsGrid.innerHTML = '';
    shuffledOptions.forEach((opt, idx) => {
      if (opt.isCorrect) {
        state.currentCorrectButtonIndex = idx;
      }

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.dataset.index = String(idx);
      btn.dataset.correct = opt.isCorrect ? 'true' : 'false';

      const letterSpan = document.createElement('span');
      letterSpan.className = 'option-letter';
      letterSpan.textContent = OPTION_LETTERS[idx];

      const textSpan = document.createElement('span');
      textSpan.className = 'option-text';
      textSpan.textContent = opt.text;

      btn.appendChild(letterSpan);
      btn.appendChild(textSpan);
      btn.addEventListener('click', () => handleAnswerSelection(idx, btn));
      els.optionsGrid.appendChild(btn);
    });

    // Cambiar vista
    els.viewRoulette.classList.remove('active');
    els.viewQuestion.classList.add('active');

    startTimer();
  }

  function startTimer() {
    stopTimer();
    const durationMs = TIMER_DURATION_SEC * 1000;
    state.timerEndTime = performance.now() + durationMs;
    state.lastTickSecond = TIMER_DURATION_SEC;

    updateTimerVisuals(durationMs, durationMs);

    state.timerIntervalId = setInterval(() => {
      const remainingMs = Math.max(0, state.timerEndTime - performance.now());
      const secondsLeft = Math.ceil(remainingMs / 1000);

      updateTimerVisuals(remainingMs, durationMs);

      if (secondsLeft < state.lastTickSecond && secondsLeft > 0) {
        state.lastTickSecond = secondsLeft;
        if (secondsLeft <= 5) {
          window.triviaAudio.playTimerTick(true);
        } else if (secondsLeft <= 10) {
          window.triviaAudio.playTimerTick(false);
        }
      }

      if (remainingMs <= 0) {
        stopTimer();
        handleTimeOut();
      }
    }, 100);
  }

  function stopTimer() {
    if (state.timerIntervalId) {
      clearInterval(state.timerIntervalId);
      state.timerIntervalId = null;
    }
  }

  function updateTimerVisuals(remainingMs, totalMs) {
    const ratio = Math.max(0, Math.min(1, remainingMs / totalMs));
    const secondsLeft = Math.ceil(remainingMs / 1000);

    els.timerSeconds.textContent = String(secondsLeft);
    els.timerRingProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));
    els.timerBarFill.style.width = `${ratio * 100}%`;

    els.timerWidget.classList.remove('warning', 'danger');
    els.timerBarFill.classList.remove('warning', 'danger');

    if (secondsLeft <= 5) {
      els.timerWidget.classList.add('danger');
      els.timerBarFill.classList.add('danger');
    } else if (secondsLeft <= 10) {
      els.timerWidget.classList.add('warning');
      els.timerBarFill.classList.add('warning');
    }
  }

  // ==================== EVALUACIÓN DE RESPUESTA ====================
  function lockOptionButtons() {
    const buttons = els.optionsGrid.querySelectorAll('.option-btn');
    buttons.forEach((b) => {
      b.disabled = true;
    });
    return buttons;
  }

  function handleAnswerSelection(selectedIdx, selectedBtn) {
    if (state.hasAnswered) return;
    state.hasAnswered = true;
    stopTimer();
    window.triviaAudio.unlock();

    const buttons = lockOptionButtons();
    const isCorrect = selectedBtn.dataset.correct === 'true';

    state.scoreTotal += 1;
    if (isCorrect) {
      state.scoreCorrect += 1;
    }
    updateScoreUI();

    buttons.forEach((btn, idx) => {
      if (btn.dataset.correct === 'true') {
        btn.classList.add('correct');
        btn.querySelector('.option-letter').textContent = '✓';
      } else if (idx === selectedIdx && !isCorrect) {
        btn.classList.add('wrong');
        btn.querySelector('.option-letter').textContent = '✕';
      } else {
        btn.classList.add('dimmed');
      }
    });

    if (isCorrect) {
      // Descontar premio del inventario
      if (state.currentPrize && state.inventory[state.currentPrize.id]) {
        const rec = state.inventory[state.currentPrize.id];
        if (rec.stock > 0) {
          rec.stock -= 1;
          rec.awarded += 1;
          saveInventory();
          renderPrizeLegend();
        }
      }
      window.triviaAudio.playCelebration();
      launchConfettiCelebration();
      state.pendingTimeoutId = setTimeout(() => {
        showResultModal({ type: 'win' });
      }, 550);
    } else {
      window.triviaAudio.playSadMusic();
      state.pendingTimeoutId = setTimeout(() => {
        showResultModal({ type: 'lose' });
      }, 650);
    }
  }

  function handleTimeOut() {
    if (state.hasAnswered) return;
    state.hasAnswered = true;

    const buttons = lockOptionButtons();
    state.scoreTotal += 1;
    updateScoreUI();

    buttons.forEach((btn) => {
      if (btn.dataset.correct === 'true') {
        btn.classList.add('correct');
        btn.querySelector('.option-letter').textContent = '✓';
      } else {
        btn.classList.add('dimmed');
      }
    });

    window.triviaAudio.playSadMusic();
    state.pendingTimeoutId = setTimeout(() => {
      showResultModal({ type: 'timeout' });
    }, 550);
  }

  function showResultModal({ type }) {
    const q = state.currentQuestion;
    const correctText = q ? q.options[q.correctIndex] : '';

    els.resultCard.classList.remove('win', 'lose');

    if (type === 'win') {
      els.resultCard.classList.add('win');
      els.resultEmoji.textContent = '🎉🎄🎅';
      els.resultTitle.textContent = randomItem(WIN_TITLES);
      els.resultSubtitle.textContent = randomItem(WIN_SUBTITLES);
      els.correctAnswerBox.classList.add('hidden');

      const diffLevel = DIFFICULTY_LEVELS[q?.difficulty] || DIFFICULTY_LEVELS.facil;
      if (state.currentPrize) {
        const rem = state.inventory[state.currentPrize.id]?.stock ?? 0;
        els.prizeWonIcon.textContent = state.currentPrize.icon;
        els.prizeWonName.textContent = state.currentPrize.name;
        els.prizeWonMeta.textContent = `Nivel ${diffLevel.label} ${diffLevel.stars} · Restan ${rem} en inventario`;
        els.prizeWonBox.classList.remove('hidden');
      } else {
        els.prizeWonIcon.textContent = '🎄';
        els.prizeWonName.textContent = 'Reconocimiento Navideño';
        els.prizeWonMeta.textContent = `Nivel ${diffLevel.label} ${diffLevel.stars} · Inventario de premios agotado`;
        els.prizeWonBox.classList.remove('hidden');
      }
    } else if (type === 'timeout') {
      els.resultCard.classList.add('lose');
      els.resultEmoji.textContent = '⏰😢❄️';
      els.resultTitle.textContent = '¡Se acabó el tiempo!';
      els.resultSubtitle.textContent = 'Los 30 segundos volaron como el trineo de Santa.';
      els.prizeWonBox.classList.add('hidden');
      els.correctAnswerText.textContent = correctText;
      els.correctAnswerBox.classList.remove('hidden');
    } else {
      els.resultCard.classList.add('lose');
      els.resultEmoji.textContent = '😢🎵❄️';
      els.resultTitle.textContent = randomItem(LOSE_TITLES);
      els.resultSubtitle.textContent = randomItem(LOSE_SUBTITLES);
      els.prizeWonBox.classList.add('hidden');
      els.correctAnswerText.textContent = correctText;
      els.correctAnswerBox.classList.remove('hidden');
    }

    els.resultExplanation.textContent = q ? q.explanation : '';
    els.resultModal.classList.remove('hidden');
  }

  function returnToRoulette() {
    clearTimeout(state.pendingTimeoutId);
    if (state.spinRafId) {
      cancelAnimationFrame(state.spinRafId);
      state.spinRafId = null;
    }
    stopTimer();
    window.triviaAudio.stopAll();

    els.resultModal.classList.add('hidden');
    els.landingBanner.classList.add('hidden');
    els.viewQuestion.classList.remove('active');
    els.viewRoulette.classList.add('active');
    updateScoreUI();
  }

  function resetSession() {
    const confirmed = window.confirm(
      '¿Reiniciar el marcador y restaurar todas las preguntas de la trivia?'
    );
    if (!confirmed) return;

    clearTimeout(state.pendingTimeoutId);
    if (state.spinRafId) {
      cancelAnimationFrame(state.spinRafId);
      state.spinRafId = null;
    }
    stopTimer();
    window.triviaAudio.stopAll();

    state.isSpinning = false;
    state.scoreCorrect = 0;
    state.scoreTotal = 0;
    state.usedQuestionIndices.clear();
    els.btnSpin.disabled = false;
    els.btnHubSpin.disabled = false;
    setDifficultyControlsDisabled(false);

    returnToRoulette();
  }

  // ==================== CONFETI DE CELEBRACIÓN ====================
  const confettiCtx = els.confettiCanvas.getContext('2d');
  let confettiParticles = [];
  let confettiRafId = null;

  function resizeEffectCanvases() {
    els.snowCanvas.width = window.innerWidth;
    els.snowCanvas.height = window.innerHeight;
    els.confettiCanvas.width = window.innerWidth;
    els.confettiCanvas.height = window.innerHeight;
  }

  function launchConfettiCelebration() {
    const colors = ['#f5c542', '#e53935', '#22c55e', '#ffffff', '#ffd54f', '#60a5fa'];
    const w = els.confettiCanvas.width;
    const h = els.confettiCanvas.height;

    confettiParticles = [];
    for (let i = 0; i < 150; i++) {
      const originX = i % 3 === 0 ? w * 0.15 : i % 3 === 1 ? w * 0.85 : w * 0.5;
      const originY = h * 0.35;
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const speed = 6 + Math.random() * 11;

      confettiParticles.push({
        x: originX + (Math.random() - 0.5) * 80,
        y: originY + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        size: 7 + Math.random() * 8,
        color: randomItem(colors),
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        gravity: 0.24 + Math.random() * 0.08,
        alpha: 1
      });
    }

    if (confettiRafId) cancelAnimationFrame(confettiRafId);

    function stepConfetti() {
      confettiCtx.clearRect(0, 0, els.confettiCanvas.width, els.confettiCanvas.height);

      confettiParticles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.99;
        p.rotation += p.vRot;
        if (p.y > els.confettiCanvas.height * 0.75) {
          p.alpha -= 0.025;
        }

        confettiCtx.save();
        confettiCtx.globalAlpha = Math.max(0, p.alpha);
        confettiCtx.translate(p.x, p.y);
        confettiCtx.rotate(p.rotation);
        confettiCtx.fillStyle = p.color;
        confettiCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        confettiCtx.restore();
      });

      confettiParticles = confettiParticles.filter(
        (p) => p.alpha > 0 && p.y < els.confettiCanvas.height + 40
      );

      if (confettiParticles.length > 0) {
        confettiRafId = requestAnimationFrame(stepConfetti);
      } else {
        confettiCtx.clearRect(0, 0, els.confettiCanvas.width, els.confettiCanvas.height);
        confettiRafId = null;
      }
    }

    confettiRafId = requestAnimationFrame(stepConfetti);
  }

  // ==================== NIEVE DE FONDO ====================
  const snowCtx = els.snowCanvas.getContext('2d');
  const snowflakes = [];

  function initSnow() {
    snowflakes.length = 0;
    const count = Math.min(60, Math.floor(window.innerWidth / 22));
    for (let i = 0; i < count; i++) {
      snowflakes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1.5 + Math.random() * 3.2,
        speedY: 0.45 + Math.random() * 1.05,
        drift: (Math.random() - 0.5) * 0.45,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.5
      });
    }
  }

  function animateSnow() {
    snowCtx.clearRect(0, 0, els.snowCanvas.width, els.snowCanvas.height);

    snowflakes.forEach((f) => {
      f.y += f.speedY;
      f.phase += 0.015;
      f.x += f.drift + Math.sin(f.phase) * 0.35;

      if (f.y > els.snowCanvas.height + 6) {
        f.y = -6;
        f.x = Math.random() * els.snowCanvas.width;
      }
      if (f.x > els.snowCanvas.width + 6) f.x = -6;
      if (f.x < -6) f.x = els.snowCanvas.width + 6;

      snowCtx.beginPath();
      snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      snowCtx.fillStyle = `rgba(255, 253, 248, ${f.alpha})`;
      snowCtx.fill();
    });

    requestAnimationFrame(animateSnow);
  }

  // ==================== CONTROLES DE HEADER Y EVENTOS ====================
  function bindEvents() {
    els.btnSpin.addEventListener('click', spinWheel);
    els.btnHubSpin.addEventListener('click', spinWheel);
    els.btnNextTurn.addEventListener('click', returnToRoulette);
    els.btnReset.addEventListener('click', resetSession);

    els.btnInventory.addEventListener('click', openInventoryModal);
    els.btnOpenInvLink.addEventListener('click', openInventoryModal);
    els.btnDiffRandom.addEventListener('click', () => selectDifficulty('aleatoria'));
    els.btnCloseInventory.addEventListener('click', closeInventoryModal);
    els.btnSaveInventory.addEventListener('click', closeInventoryModal);
    els.btnResetInventory.addEventListener('click', resetInventoryToDefaults);
    els.inventoryModal.addEventListener('click', (e) => {
      if (e.target === els.inventoryModal) closeInventoryModal();
    });

    els.btnSound.addEventListener('click', () => {
      window.triviaAudio.unlock();
      const muted = window.triviaAudio.toggleMute();
      els.btnSound.textContent = muted ? '🔇' : '🔊';
      els.btnSound.title = muted ? 'Sonido silenciado' : 'Sonido activado';
    });

    // Pantalla completa (ocultar si el navegador de la tablet no lo soporta)
    if (!document.documentElement.requestFullscreen) {
      els.btnFullscreen.style.display = 'none';
    } else {
      els.btnFullscreen.addEventListener('click', () => {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen().catch(() => {});
        }
      });
    }

    // Desbloquear audio en el primer toque en tablets iOS / Android
    document.addEventListener(
      'pointerdown',
      () => {
        window.triviaAudio.unlock();
      },
      { once: true }
    );

    window.addEventListener('resize', () => {
      resizeEffectCanvases();
      initSnow();
    });
  }

  // ==================== INICIALIZACIÓN ====================
  function init() {
    state.inventory = loadInventory();
    resizeEffectCanvases();
    setupWheelCanvas();
    initSnow();
    animateSnow();
    updateScoreUI();
    renderPrizeLegend();
    bindEvents();
  }

  init();
})();
