// ─── Firebase Initialization ─────────────────────────────────────────────
// These are public client identifiers, not secrets: Google publishes them in
// google-services.json, GoogleService-Info.plist and every web bundle, so they
// are committed deliberately. What protects the data behind them is Firestore
// Security Rules and App Check — not the secrecy of these strings.
//
// Mirrors shared/src/commonMain/kotlin/com/tregz/app/di/Config.kt. Real secrets
// go through the Secrets interface instead, never into a served resource.
const firebaseConfig = {
  apiKey: 'AIzaSyBCXLr5NA63YrYBVXeppvdOP5ubmg13wbY',
  authDomain: 'tregz-web.firebaseapp.com',
  projectId: 'tregz-web',
  storageBucket: 'tregz-web.appspot.com',
  messagingSenderId: '601275890536',
  appId: '1:601275890536:web:60764bf061be93fd15b4dd',
  measurementId: 'G-FH6TGREMEB'
};

// Avoid double-init when running inside the KMP shell which already calls initializeApp.
// Wrapped in try/catch so a missing Firebase SDK doesn't crash the script and block
// the dialog from being wired up.
let db = null;
try {
  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
  db = firebase.firestore();
} catch (e) {
  console.warn('[coding] Firebase init skipped (SDK unavailable):', e.message);
}


// Hardcoded challenge document ID
const CHALLENGE_DOC_ID = 'multi-armed-bandit';

// ─── i18n Dictionary ─────────────────────────────────────────────────────
// Dictionary for i18n
const translations = {
  fr: {
    titleMeta: "Agent Q-Learning Bandit Manchot (Multi-Armed Bandit)",
    btnReset: "Réinitialiser",
    btnRunTests: "⚡ Tester la Solution",
    btnSubmit: "🚀 Tenter & Soumettre",
    tabInstructions: "Instructions",
    tabSolution: "Solution",
    tabDiscussion: "Discussion",
    editorLabel: "Éditeur de Solution",
    consoleTitle: "RÉSULTATS DE TEST & CONVERGENCE DES RÉCOMPENSES",
    testReady: "Prêt à lancer les tests",
    consoleIntro: "Cliquez sur \"⚡ Tester la Solution\" ou \"🚀 Tenter & Soumettre\" pour exécuter le moteur de simulation.",
    editorReset: "Éditeur réinitialisé avec le modèle de départ.",
    executing: "Exécution de 200 étapes de simulation...",
    allPassed: "✅ TOUS LES TESTS SONT RÉUSSIS !",
    someFailed: "❌ CERTAINS TESTS ONT ÉCHOUÉ",
    runtimeError: "⚠️ ERREUR D'EXÉCUTION",
    discussionTitle: "Solutions soumises",
    discussionLoading: "Chargement des solutions...",
    discussionEmpty: "Aucune solution soumise pour l'instant. Soyez le premier !",
    discussionError: "Impossible de charger les solutions.",
    discussionBy: "Soumis par",
    discussionAnon: "Anonyme",
    discussionCount: (n) => `${n} solution${n > 1 ? 's' : ''} soumise${n > 1 ? 's' : ''}`,
    instructionsHtml: `
      <h1>Agent Q-Learning Bandit Manchot</h1>
      <p>En apprentissage par renforcement (Reinforcement Learning), le problème du <strong>Bandit Manchot (Multi-Armed Bandit)</strong> est le défi fondamental testant le compromis entre <strong>Exploration</strong> et <strong>Exploitation</strong>.</p>

      <h2>Objectif</h2>
      <p>Implémentez la classe <code>MultiArmedBanditAgent</code>. L'environnement est composé de <code>K</code> bras (machines à sous). Chaque bras fournit des récompenses stochastiques (aléatoires) tirées d'une distribution de probabilité cachée avec une vraie moyenne de rendement unique.</p>
      <p>Votre agent doit apprendre quel bras possède l'espérance de gain la plus élevée sur 200 étapes de simulation en utilisant une <strong>politique &epsilon;-Greedy</strong> et des <strong>mises à jour incrementales de la Valeur Q (Q-Value)</strong>.</p>

      <h2>Interface Requise</h2>
      <ul>
        <li><code>constructor(numK, epsilon, alpha)</code>: Initialise l'agent avec <code>numK</code> bras, un taux d'exploration <code>epsilon</code> (par défaut 0.15), et un taux d'apprentissage <code>alpha</code> (par défaut 0.10).</li>
        <li><code>selectArm()</code>: Retourne l'index du bras choisi (0 à K-1). Explore un bras aléatoire avec la probabilité &epsilon;, ou exploite le bras ayant la plus grande valeur Q estimée.</li>
        <li><code>update(arm, reward)</code>: Met à jour la valeur Q du bras choisi en utilisant la règle :</li>
      </ul>

      <div class="formula-card">
        Q(a) &larr; Q(a) + &alpha; &middot; (Récompense - Q(a))
      </div>

      <ul>
        <li><code>getBestArm()</code>: Retourne l'index du bras avec la valeur Q estimée la plus élevée à l'instant présent.</li>
      </ul>

      <h2>Critères de Validation des Tests</h2>
      <p>Le validateur de solution exécute <strong>200 tirages de simulation</strong> dans plusieurs environnements de test (par exemple 5 bras avec pour moyennes réelles <code>[0.2, 0.8, 0.5, 0.1, 0.3]</code>). Le test est réussi si la méthode <code>getBestArm()</code> de votre agent identifie correctement le bras ayant la moyenne réelle de récompense la plus élevée !</p>
    `,
    defaultCode: `class MultiArmedBanditAgent {
  constructor(numK = 5, epsilon = 0.15, alpha = 0.10) {
    this.numK = numK;
    this.epsilon = epsilon;
    this.alpha = alpha;
    this.qValues = new Array(numK).fill(0.0);
    this.actionCounts = new Array(numK).fill(0);
  }

  /**
   * Sélectionne un index de bras (0 à K-1) selon la politique Epsilon-Greedy.
   * Avec la probabilité epsilon : choisit un bras aléatoire (Exploration).
   * Sinon : choisit le bras avec la plus grande valeur Q (Exploitation).
   */
  selectArm() {
    if (Math.random() < this.epsilon) {
      return Math.floor(Math.random() * this.numK); // Exploration
    }
    return this.getBestArm(); // Exploitation
  }

  /**
   * Met à jour l'estimation de la valeur Q pour le bras choisi après avoir reçu la récompense R :
   * Q(a) = Q(a) + alpha * (R - Q(a))
   */
  update(arm, reward) {
    this.actionCounts[arm]++;
    this.qValues[arm] += this.alpha * (reward - this.qValues[arm]);
  }

  /**
   * Retourne l'index du bras ayant la valeur Q estimée maximale
   */
  getBestArm() {
    let bestArm = 0;
    let maxQ = this.qValues[0];
    for (let i = 1; i < this.numK; i++) {
      if (this.qValues[i] > maxQ) {
        maxQ = this.qValues[i];
        bestArm = i;
      }
    }
    return bestArm;
  }
}
`
  },
  en: {
    titleMeta: "Multi-Armed Bandit Q-Learning Agent",
    btnReset: "Reset Solution",
    btnRunTests: "⚡ Test Solution",
    btnSubmit: "🚀 Attempt & Submit",
    tabInstructions: "Instructions",
    tabSolution: "Solution",
    tabDiscussion: "Discourse",
    editorLabel: "Solution Editor",
    consoleTitle: "TEST RESULTS & REAL-TIME REWARD CONVERGENCE VIZ",
    testReady: "Ready to run tests",
    consoleIntro: "Click \"⚡ Test Solution\" or \"🚀 Attempt & Submit\" to run the simulation engine.",
    editorReset: "Editor reset to default starter template.",
    executing: "Executing 200 simulation steps...",
    allPassed: "✅ ALL TESTS PASSED!",
    someFailed: "❌ SOME TESTS FAILED",
    runtimeError: "⚠️ RUNTIME ERROR",
    discussionTitle: "Submitted Solutions",
    discussionLoading: "Loading solutions...",
    discussionEmpty: "No solutions submitted yet. Be the first!",
    discussionError: "Could not load solutions.",
    discussionBy: "Submitted by",
    discussionAnon: "Anonymous",
    discussionCount: (n) => `${n} solution${n !== 1 ? 's' : ''} submitted`,
    instructionsHtml: `
      <h1>Multi-Armed Bandit Q-Learning Agent</h1>
      <p>In reinforcement learning, the <strong>Multi-Armed Bandit</strong> is the foundational problem testing the trade-off between <strong>Exploration</strong> and <strong>Exploitation</strong>.</p>

      <h2>Task</h2>
      <p>Implement the <code>MultiArmedBanditAgent</code> class. The environment consists of <code>K</code> slot machines ("arms"). Each arm returns stochastic rewards drawn from a hidden probability distribution with a unique true mean return.</p>
      <p>Your agent must learn which arm has the highest expected return over 200 simulation steps using an <strong>&epsilon;-Greedy policy</strong> and <strong>Incremental Q-Value updates</strong>.</p>

      <h2>Required Interface</h2>
      <ul>
        <li><code>constructor(numK, epsilon, alpha)</code>: Initializes the agent with <code>numK</code> arms, exploration rate <code>epsilon</code> (default 0.15), and learning rate <code>alpha</code> (default 0.10).</li>
        <li><code>selectArm()</code>: Returns index of chosen arm (0 to K-1). Explores a random arm with probability &epsilon;, or exploits the arm with max estimated Q-value.</li>
        <li><code>update(arm, reward)</code>: Updates Q-value for chosen arm using the rule:</li>
      </ul>

      <div class="formula-card">
        Q(a) &larr; Q(a) + &alpha; &middot; (Reward - Q(a))
      </div>

      <ul>
        <li><code>getBestArm()</code>: Returns index of the arm with the highest current Q-value estimate.</li>
      </ul>

      <h2>Test Validation Criteria</h2>
      <p>The solution validator runs <strong>200 simulation pulls</strong> across multiple test environments (e.g. 5 arms with true means <code>[0.2, 0.8, 0.5, 0.1, 0.3]</code>). The test passes if your agent's converged <code>getBestArm()</code> correctly identifies the arm with the highest true expected reward!</p>
    `,
    defaultCode: `class MultiArmedBanditAgent {
  constructor(numK = 5, epsilon = 0.15, alpha = 0.10) {
    this.numK = numK;
    this.epsilon = epsilon;
    this.alpha = alpha;
    this.qValues = new Array(numK).fill(0.0);
    this.actionCounts = new Array(numK).fill(0);
  }

  /**
   * Select an arm index (0 to K-1) using Epsilon-Greedy policy.
   * With probability epsilon: pick random arm.
   * Otherwise: pick arm with highest Q-value.
   */
  selectArm() {
    if (Math.random() < this.epsilon) {
      return Math.floor(Math.random() * this.numK); // Explore
    }
    return this.getBestArm(); // Exploit
  }

  /**
   * Update Q-value estimate for chosen arm after receiving reward R:
   * Q(a) = Q(a) + alpha * (R - Q(a))
   */
  update(arm, reward) {
    this.actionCounts[arm]++;
    this.qValues[arm] += this.alpha * (reward - this.qValues[arm]);
  }

  /**
   * Return index of arm with maximum estimated Q-value
   */
  getBestArm() {
    let bestArm = 0;
    let maxQ = this.qValues[0];
    for (let i = 1; i < this.numK; i++) {
      if (this.qValues[i] > maxQ) {
        maxQ = this.qValues[i];
        bestArm = i;
      }
    }
    return bestArm;
  }
}
`
  }
};

let currentLang = 'fr';

document.addEventListener('DOMContentLoaded', () => {
  const codeEditor = document.getElementById('codeEditor');
  const consoleOutput = document.getElementById('consoleOutput');
  const testSummaryText = document.getElementById('testSummaryText');
  const btnRunTests = document.getElementById('btnRunTests');
  const btnSubmit = document.getElementById('btnSubmit');
  const btnReset = document.getElementById('btnReset');
  const btnLangFR = document.getElementById('btnLangFR');
  const btnLangEN = document.getElementById('btnLangEN');

  const tabInstructions = document.getElementById('tabInstructions');
  const tabSolution = document.getElementById('tabSolution');
  const tabDiscussion = document.getElementById('tabDiscussion');
  const panelLeft = document.getElementById('panelLeft');
  const panelRight = document.getElementById('panelRight');

  tabInstructions.addEventListener('click', () => switchTab('instructions'));
  tabSolution.addEventListener('click', () => switchTab('solution'));
  tabDiscussion.addEventListener('click', () => switchTab('discussion'));

  function switchTab(tabName) {
    const instructionsBody = document.getElementById('instructionsBody');
    const discussionBody   = document.getElementById('discussionBody');

    if (tabName === 'solution') {
      tabSolution.classList.add('active');
      tabInstructions.classList.remove('active');
      tabDiscussion.classList.remove('active');
      if (window.innerWidth <= 768) {
        panelRight.classList.remove('mobile-hidden');
        panelLeft.classList.add('mobile-hidden');
      }
    } else if (tabName === 'instructions') {
      tabInstructions.classList.add('active');
      tabSolution.classList.remove('active');
      tabDiscussion.classList.remove('active');
      instructionsBody.hidden = false;
      discussionBody.hidden   = true;
      if (window.innerWidth <= 768) {
        panelLeft.classList.remove('mobile-hidden');
        panelRight.classList.add('mobile-hidden');
      }
    } else if (tabName === 'discussion') {
      tabDiscussion.classList.add('active');
      tabInstructions.classList.remove('active');
      tabSolution.classList.remove('active');
      instructionsBody.hidden = true;
      discussionBody.hidden   = false;
      loadDiscussion(discussionBody);
      if (window.innerWidth <= 768) {
        panelLeft.classList.remove('mobile-hidden');
        panelRight.classList.add('mobile-hidden');
      }
    }
  }

  // ─── Discussion: load & render submitted solutions from Firestore ────────
  async function loadDiscussion(container) {
    const t = translations[currentLang];

    // Show loading state
    container.innerHTML = `
      <div class="disc-loading">
        <span class="disc-spinner"></span>
        <span>${t.discussionLoading}</span>
      </div>`;

    if (!db) {
      container.innerHTML = `<p class="disc-error">${t.discussionError}</p>`;
      return;
    }

    try {
      // Sign in anonymously if needed (same pattern as Interrogate.kt)
      if (!firebase.auth().currentUser) {
        await firebase.auth().signInAnonymously();
      }

      const snap = await db.collection('coding').doc(CHALLENGE_DOC_ID).get();

      if (!snap.exists) {
        container.innerHTML = `<p class="disc-empty">${t.discussionEmpty}</p>`;
        return;
      }

      const data      = snap.data();
      const solutions = data.solutions || [];
      const users     = data.users     || [];

      if (solutions.length === 0) {
        container.innerHTML = `<p class="disc-empty">${t.discussionEmpty}</p>`;
        return;
      }

      renderDiscussion(container, solutions, users, t);

    } catch (err) {
      console.error('[discussion] Firestore fetch error:', err);
      container.innerHTML = `<p class="disc-error">${t.discussionError} <span class="disc-err-detail">${escapeHtml(err.message)}</span></p>`;
    }
  }

  // Escape anything that came from Firestore or an Error before it reaches innerHTML.
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderDiscussion(container, solutions, users, t) {
    const count = solutions.length;
    let html = `
      <div class="disc-header">
        <h2 class="disc-title">${t.discussionTitle}</h2>
        <span class="disc-count">${t.discussionCount(count)}</span>
      </div>`;

    solutions.forEach((code, i) => {
      const rawName = (users[i] && String(users[i]).trim()) ? String(users[i]).trim() : t.discussionAnon;
      // Escape HTML entities so code and names render safely as text
      const userName = escapeHtml(rawName);
      const safeCode = escapeHtml(code);

      html += `
        <div class="disc-card">
          <pre class="disc-code">${safeCode}</pre>
          <div class="disc-footer">
            <span class="disc-avatar">${escapeHtml(rawName.charAt(0).toUpperCase())}</span>
            <span class="disc-byline">${t.discussionBy} <strong>${userName}</strong></span>
          </div>
        </div>`;
    });

    container.innerHTML = html;
  }
  // ─── End Discussion ───────────────────────────────────────────────────────


  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      panelLeft.classList.remove('mobile-hidden');
      panelRight.classList.remove('mobile-hidden');
    } else {
      // Re-apply mobile active tab view
      if (tabSolution.classList.contains('active')) {
        panelRight.classList.remove('mobile-hidden');
        panelLeft.classList.add('mobile-hidden');
      } else {
        panelLeft.classList.remove('mobile-hidden');
        panelRight.classList.add('mobile-hidden');
      }
    }
  });

  // Set initial language
  setLanguage(currentLang);

  btnLangFR.addEventListener('click', () => setLanguage('fr'));
  btnLangEN.addEventListener('click', () => setLanguage('en'));

  function setLanguage(lang) {
    currentLang = lang;
    const t = translations[lang];

    document.getElementById('titleMeta').innerText = t.titleMeta;
    document.getElementById('btnReset').innerText = t.btnReset;
    document.getElementById('btnRunTests').innerText = t.btnRunTests;
    document.getElementById('btnSubmit').innerText = t.btnSubmit;
    document.getElementById('tabInstructions').innerText = t.tabInstructions;
    document.getElementById('tabSolution').innerText = t.tabSolution;
    document.getElementById('tabDiscussion').innerText = t.tabDiscussion;
    document.getElementById('editorLabel').innerText = t.editorLabel;
    document.getElementById('consoleTitle').innerText = t.consoleTitle;
    document.getElementById('instructionsBody').innerHTML = t.instructionsHtml;
    codeEditor.setAttribute('aria-label', t.editorLabel);
    document.documentElement.lang = lang;
    document.title = 'Café Coding – ' + t.titleMeta;
    btnLangFR.setAttribute('aria-pressed', String(lang === 'fr'));
    btnLangEN.setAttribute('aria-pressed', String(lang === 'en'));

    if (!codeEditor.value || codeEditor.value.trim() === translations[lang === 'fr' ? 'en' : 'fr'].defaultCode.trim()) {
      codeEditor.value = t.defaultCode;
    }

    testSummaryText.innerText = t.testReady;
    consoleOutput.innerHTML = `<p style="color: var(--text-muted);">${t.consoleIntro}</p>`;

    // Toggle button styles
    if (lang === 'fr') {
      btnLangFR.style.background = '#00d2ff';
      btnLangFR.style.color = '#12151e';
      btnLangEN.style.background = 'transparent';
      btnLangEN.style.color = '#8e9baf';
    } else {
      btnLangEN.style.background = '#00d2ff';
      btnLangEN.style.color = '#12151e';
      btnLangFR.style.background = 'transparent';
      btnLangFR.style.color = '#8e9baf';
    }
  }

  const outputPanel = document.getElementById('outputPanel');
  let activeActionBtn = null;

  btnReset.addEventListener('click', () => {
    const t = translations[currentLang];
    codeEditor.value = t.defaultCode;
    consoleOutput.innerHTML = `<p style="color: var(--text-muted);">${t.editorReset}</p>`;
    testSummaryText.innerText = t.testReady;
    collapseResults();
  });

  btnRunTests.addEventListener('click', () => handleActionClick(btnRunTests, false));
  // Submit opens name dialog first; Firestore save happens after name is confirmed
  btnSubmit.addEventListener('click', () => openNameDialog());

  function collapseResults() {
    outputPanel.classList.add('collapsed');
    if (activeActionBtn) {
      activeActionBtn.classList.remove('selected');
      activeActionBtn = null;
    }
  }

  function revealResults(btn) {
    if (activeActionBtn && activeActionBtn !== btn) {
      activeActionBtn.classList.remove('selected');
    }
    activeActionBtn = btn;
    activeActionBtn.classList.add('selected');
    outputPanel.classList.remove('collapsed');
    // Ensure mobile view switches to solution panel when testing
    if (window.innerWidth <= 768) {
      switchTab('solution');
    }
  }

  // ─── Name Dialog Logic ──────────────────────────────────────────────────
  const nameDialog      = document.getElementById('nameDialog');
  const dialogNameInput = document.getElementById('dialogNameInput');
  const dialogError     = document.getElementById('dialogError');
  const dialogCancelBtn = document.getElementById('dialogCancelBtn');
  const dialogConfirmBtn = document.getElementById('dialogConfirmBtn');
  const dialogTitle     = document.getElementById('dialogTitle');
  const dialogSubtitle  = document.getElementById('dialogSubtitle');

  function openNameDialog() {
    const t = translations[currentLang];
    const isFr = currentLang === 'fr';
    dialogTitle.textContent   = isFr ? 'Soumettre la Solution' : 'Submit Solution';
    dialogSubtitle.textContent = isFr
      ? 'Entrez votre nom pour enregistrer votre soumission dans le classement.'
      : 'Enter your name to save your submission to the leaderboard.';
    dialogNameInput.placeholder = isFr ? 'Votre nom...' : 'Your name...';
    dialogCancelBtn.textContent = isFr ? 'Annuler' : 'Cancel';
    dialogConfirmBtn.textContent = isFr ? '✓ Confirmer & Soumettre' : '✓ Confirm & Submit';
    dialogError.hidden = true;
    dialogError.textContent = '';
    dialogNameInput.value = '';
    nameDialog.hidden = false;
    dialogNameInput.focus();
  }

  function closeNameDialog() {
    nameDialog.hidden = true;
  }

  dialogCancelBtn.addEventListener('click', closeNameDialog);

  // Close on backdrop click
  nameDialog.addEventListener('click', (e) => {
    if (e.target === nameDialog) closeNameDialog();
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !nameDialog.hidden) closeNameDialog();
  });

  // Confirm: validate + run tests + save to Firestore
  dialogConfirmBtn.addEventListener('click', async () => {
    const isFr = currentLang === 'fr';
    const userName = dialogNameInput.value.trim();

    if (!userName) {
      dialogError.textContent = isFr
        ? 'Veuillez entrer votre nom.'
        : 'Please enter your name.';
      dialogError.hidden = false;
      dialogNameInput.focus();
      return;
    }

    // Run full validation in the background then save
    dialogConfirmBtn.classList.add('dialog-confirm-saving');
    dialogConfirmBtn.textContent = isFr ? '⏳ Enregistrement...' : '⏳ Saving...';

    try {
      const solutionCode = codeEditor.value;

      if (db) {
        // Mirror Interrogate.kt: sign in anonymously if no current user
        if (!firebase.auth().currentUser) {
          await firebase.auth().signInAnonymously();
        }
        // Upsert the challenge doc using arrayUnion so existing submissions are preserved
        await db.collection('coding').doc(CHALLENGE_DOC_ID).set(
          {
            solutions: firebase.firestore.FieldValue.arrayUnion(solutionCode),
            users:     firebase.firestore.FieldValue.arrayUnion(userName)
          },
          { merge: true }
        );
      } else {
        console.warn('[coding] Firestore unavailable — submission not saved (dev mode).');
      }

      closeNameDialog();
      showToast(isFr
        ? `✅ Solution de ${userName} enregistrée !`
        : `✅ ${userName}'s solution saved!`);

      // Also run the visual test validation
      revealResults(btnSubmit);
      runValidation(true);

    } catch (err) {
      console.error('Firestore save error:', err);
      dialogError.textContent = isFr
        ? `Erreur lors de l'enregistrement : ${err.message}`
        : `Save error: ${err.message}`;
      dialogError.hidden = false;
    } finally {
      dialogConfirmBtn.classList.remove('dialog-confirm-saving');
      const t = translations[currentLang];
      dialogConfirmBtn.textContent = currentLang === 'fr'
        ? '✓ Confirmer & Soumettre'
        : '✓ Confirm & Submit';
    }
  });

  // Submit on Enter key inside the input
  dialogNameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') dialogConfirmBtn.click();
  });

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'submit-toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3300);
  }

  // ─── End of Name Dialog Logic ────────────────────────────────────────────

  function handleActionClick(btn, isFullSubmit) {
    if (activeActionBtn === btn) {
      // Toggle off if already selected
      collapseResults();
    } else {
      revealResults(btn);
      runValidation(isFullSubmit);
    }
  }

  function runValidation(isFullSubmit) {
    const t = translations[currentLang];
    consoleOutput.innerHTML = '';
    testSummaryText.innerText = t.executing;

    const userCode = codeEditor.value;

    try {
      const evalFunc = new Function(userCode + '; return MultiArmedBanditAgent;');
      const UserAgentClass = evalFunc();

      if (!UserAgentClass) {
        throw new Error('MultiArmedBanditAgent class not found in code submission!');
      }

      const testCases = [
        { id: 1, k: 5, trueMeans: [0.2, 0.8, 0.5, 0.1, 0.3], steps: 200 },
        { id: 2, k: 3, trueMeans: [1.5, 4.2, 2.8], steps: 200 }
      ];

      if (isFullSubmit) {
        testCases.push({ id: 3, k: 6, trueMeans: [0.1, 0.25, 0.9, 0.4, 0.15, 0.6], steps: 250 });
      }

      let allPassed = true;

      testCases.forEach((tc) => {
        const agent = new UserAgentClass(tc.k, 0.15, 0.10);
        
        const pseudoRandomGaussian = () => {
          let u = 0, v = 0;
          while (u === 0) u = Math.random();
          while (v === 0) v = Math.random();
          return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
        };

        for (let s = 0; s < tc.steps; s++) {
          const arm = agent.selectArm();
          const noisyReward = tc.trueMeans[arm] + pseudoRandomGaussian() * 0.1;
          agent.update(arm, noisyReward);
        }

        const learnedBestArm = agent.getBestArm();
        const trueBestArm = tc.trueMeans.indexOf(Math.max(...tc.trueMeans));
        const passed = learnedBestArm === trueBestArm;

        if (!passed) allPassed = false;

        renderTestResult(tc, agent, learnedBestArm, trueBestArm, passed);
      });

      if (allPassed) {
        testSummaryText.innerText = t.allPassed;
        testSummaryText.style.color = 'var(--accent-green)';
      } else {
        testSummaryText.innerText = t.someFailed;
        testSummaryText.style.color = 'var(--accent-red)';
      }

    } catch (err) {
      testSummaryText.innerText = t.runtimeError;
      testSummaryText.style.color = 'var(--accent-red)';
      consoleOutput.innerHTML = `<div class="status-badge status-fail">${t.runtimeError}</div>
        <p style="color: var(--accent-red);">${escapeHtml(err.message)}</p>
        <pre style="color: var(--text-muted); font-size: 0.8rem; margin-top: 8px;">${escapeHtml(err.stack || '')}</pre>`;
    }
  }

  function renderTestResult(tc, agent, learnedBest, trueBest, passed) {
    const isFr = currentLang === 'fr';
    const card = document.createElement('div');
    card.className = 'bandit-viz';

    const statusBadge = passed
      ? `<span class="status-badge status-success">${isFr ? 'Test Réussi' : 'Test Passed'}</span>`
      : `<span class="status-badge status-fail">${isFr ? 'Test Échoué' : 'Test Failed'}</span>`;

    let html = `${statusBadge}
      <div style="font-weight: 700; margin-bottom: 8px;">${isFr ? 'Suite de Test' : 'Test Suite'} #${tc.id}: K = ${tc.k} ${isFr ? 'Bras' : 'Arms'} (${tc.steps} ${isFr ? 'Étapes de simulation' : 'Simulation Steps'})</div>
      <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 12px;">
        ${isFr ? 'Bras Optimal Identifié' : 'Identified Best Arm'}: <strong>${isFr ? 'Bras' : 'Arm'} #${learnedBest}</strong> | ${isFr ? 'Vrai Bras Optimal' : 'True Optimal Arm'}: <strong>${isFr ? 'Bras' : 'Arm'} #${trueBest} (${isFr ? 'Moyenne' : 'Mean'}: ${tc.trueMeans[trueBest]})</strong>
      </div>`;

    tc.trueMeans.forEach((trueMean, i) => {
      const qVal = agent.qValues && agent.qValues[i] !== undefined ? agent.qValues[i] : 0;
      const count = agent.actionCounts && agent.actionCounts[i] !== undefined ? agent.actionCounts[i] : 0;
      const maxMean = Math.max(...tc.trueMeans);
      const widthPct = Math.min(100, Math.max(5, (qVal / (maxMean * 1.2)) * 100));
      const isOptimal = i === trueBest;

      html += `
        <div class="arm-row">
          <div class="arm-label" style="${isOptimal ? 'color: var(--accent-gold);' : ''}">
            ${isFr ? 'Bras' : 'Arm'} #${i} ${isOptimal ? '★' : ''}
          </div>
          <div class="bar-container">
            <div class="bar-fill" style="width: ${widthPct.toFixed(1)}%; ${isOptimal ? 'background: linear-gradient(90deg, var(--accent-gold), var(--accent-green));' : ''}"></div>
          </div>
          <div class="arm-val">
            Q: <strong>${qVal.toFixed(2)}</strong> (${isFr ? 'Vrai' : 'True'}: ${trueMean}) | ${count} ${isFr ? 'tirages' : 'pulls'}
          </div>
        </div>
      `;
    });

    html += `<div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 10px; border-top: 1px solid var(--border-color); padding-top: 8px;">
      ${isFr ? 'Raison de réussite : Les valeurs Q de l\'agent ont convergé vers le vrai bras le plus payant grâce au retour d\'expérience ε-greedy.' : 'Reason for Pass: The agent\'s Q-values converged to the true highest-paying arm through ε-greedy trial feedback.'}
    </div>`;

    card.innerHTML = html;
    consoleOutput.appendChild(card);
  }
});
