(() => {
  const GAME_DURATION = 20.0;
  const TOTAL_STEPS = 15;
  const STEP_THRESHOLDS = Array.from({ length: TOTAL_STEPS }, (_, i) => +(i * 1.25).toFixed(2));
  const AD_THRESHOLDS = [4.2, 10.5, 16.0];
  const QUEST_THRESHOLDS = [2.0, 7.8, 13.5];

  const TUTORIAL_STEPS = [
    {
      title: "Welcome to CoinTap™ Pro",
      body: "Before tapping, take a quick moment to review your coin-tapping workspace. The coin is right behind here whenever you're ready!",
      nextLabel: "Sounds Good",
      skipBase: "Skip Tutorial",
      skipHover: "Continue Tutorial"
    },
    {
      title: "Find Your Focus Zone",
      body: "We anchored this guide right over your coin so your eyes never have to travel across the screen.",
      nextLabel: "Thanks!",
      skipBase: "Skip All Tips",
      skipHover: "Keep Tips On"
    },
    {
      title: "Quick Posture Check",
      body: "Sit upright and relax your clicking hand. Your 20-second timer is safely paused while you settle in.",
      nextLabel: "Ready",
      skipBase: "Exit Guide",
      skipHover: "Yes, Help More"
    },
    {
      title: "Smart Progress Tracking",
      body: "Watch the dots above count down toward zero so you always feel calm and unhurried during your session.",
      nextLabel: "Love It",
      skipBase: "Skip Tutorial",
      skipHover: "Stay Guided",
      jumbo: true
    },
    {
      title: "Personalized Tip Preferences",
      body: "You can customize or skip any tip at any time. Just confirm below whenever you want fewer helpful reminders.",
      nextLabel: "Keep Default",
      skipBase: "Turn Off Tips",
      skipHover: "Subscribe to Tips",
      swapOrder: true
    },
    {
      title: "Meet Combo Coins!",
      body: "Tap quickly for x2, x3, and x4 Fever multipliers! Ruby (+5) and Diamond (+10) coins spawn on streaks.",
      nextLabel: "Got It",
      skipBase: "Skip Tour",
      skipHover: "Tell Me More"
    },
    {
      title: "Dynamic Coin Ergonomics",
      body: "Notice the coin gently repositions between taps? That keeps your reflexes fresh and engaged.",
      nextLabel: "Awesome",
      skipBase: "Disable Guide",
      skipHover: "Enable Extra Tips"
    },
    {
      title: "Mid-Session Check-In",
      body: "You're doing great! Take a breather while we sync your tap metrics with our Success Engine.",
      nextLabel: "Keep Syncing",
      skipBase: "Skip Ahead",
      skipHover: "Stay Right Here",
      swapOrder: true,
      jumbo: true
    },
    {
      title: "Fresh Button Layout",
      body: "We refreshed button placement on this card to keep your navigation sharp and attentive.",
      nextLabel: "Very Helpful",
      skipBase: "Skip Remaining",
      skipHover: "Load Next Tip",
      swapButtons: true
    },
    {
      title: "Need a Better View?",
      body: "Tip: you can click 'Move Tip' in the top corner anytime you want to adjust where the tip and coin sit.",
      nextLabel: "Good to Know",
      skipBase: "Bypass Guide",
      skipHover: "Keep Coaching"
    },
    {
      title: "Momentum Builder",
      body: "Your coaching journey is winding down smoothly. Stay focused for your next unobstructed second of tapping.",
      nextLabel: "Let's Go",
      skipBase: "Skip Tutorial",
      skipHover: "Show Step 12",
      swapOrder: true,
      jumbo: true
    },
    {
      title: "Consistency Checkpoint",
      body: "Almost through your guided setup! Confirming each tip ensures peak coin-tapping accuracy.",
      nextLabel: "Confirmed",
      skipBase: "Opt Out",
      skipHover: "Opt In Harder",
      swapButtons: true
    },
    {
      title: "Final Stretch Prep",
      body: "Only a couple more reminders left before your uninterrupted sprint. Keep those fingers warmed up!",
      nextLabel: "Warmed Up",
      skipBase: "Skip Now",
      skipHover: "Remind Me Again"
    },
    {
      title: "One Last Confirmation",
      body: "We're wrapping up your personalized walkthrough. Ready for the final coaching check?",
      nextLabel: "Almost Ready",
      skipBase: "Cancel Guide",
      skipHover: "Continue Guide",
      swapOrder: true,
      jumbo: true
    },
    {
      title: "Walkthrough Complete!",
      body: "You've unlocked full unobstructed tapping for your remaining time. Go get those coins!",
      nextLabel: "Start Tapping",
      skipBase: "Skip Final Tip",
      skipHover: "Finish Anyway"
    }
  ];

  const SPONSORED_ADS = [
    {
      title: "MEGA COIN BOOSTER x10!",
      body: "Unlock instant VIP Fever Mode* and skip future waiting! (*Delivered upon full walkthrough completion.)",
      cta: "Claim +500 Free Coins*"
    },
    {
      title: "CoinPolish™ Pro Subscription",
      body: "Are your virtual coins looking dull? Buff them to 4K shine for just 0.00/sec!",
      cta: "Start Free 15-Step Trial"
    },
    {
      title: "Remove Interruptions Pass",
      body: "Tired of helpful popups during your 20-second sprint? Tap below to schedule a callback!",
      cta: "Learn More Now"
    }
  ];

  const SIDE_QUESTS = [
    {
      title: "Fan Club Challenge",
      desc: "Tap 'I Love Tips' 3 times for an instant coin bonus!",
      reward: 15,
      clicksNeeded: 3,
      actionLabel: "I Love Tips (0/3)"
    },
    {
      title: "Shape Verification",
      desc: "Confirm that coins are round to earn bonus points.",
      reward: 10,
      clicksNeeded: 1,
      actionLabel: "Confirm Round (+10)"
    },
    {
      title: "VIP Coaching Survey",
      desc: "Rate our onboarding 5 stars for a quick jackpot!",
      reward: 20,
      clicksNeeded: 1,
      actionLabel: "Rate 5/5 ★ (+20)"
    }
  ];

  const el = {
    arena: document.getElementById("arena"),
    startScreen: document.getElementById("startScreen"),
    startIntro: document.getElementById("startIntro"),
    startGate: document.getElementById("startGate"),
    gateStepBadge: document.getElementById("gateStepBadge"),
    gateTitle: document.getElementById("gateTitle"),
    gateBody: document.getElementById("gateBody"),
    gateProductiveBtn: document.getElementById("gateProductiveBtn"),
    gateConfirmBtn: document.getElementById("gateConfirmBtn"),
    startChase: document.getElementById("startChase"),
    chaseStatus: document.getElementById("chaseStatus"),
    finalStartBtn: document.getElementById("finalStartBtn"),
    endScreen: document.getElementById("endScreen"),
    startBtn: document.getElementById("startBtn"),
    quickStartBtn: document.getElementById("quickStartBtn"),
    restartBtn: document.getElementById("restartBtn"),
    coinBtn: document.getElementById("coinBtn"),
    feverPill: document.getElementById("feverPill"),
    tooltip: document.getElementById("tooltip"),
    moveTipBtn: document.getElementById("moveTipBtn"),
    tipCounter: document.getElementById("tipCounter"),
    tipPercent: document.getElementById("tipPercent"),
    tipTitle: document.getElementById("tipTitle"),
    tipBody: document.getElementById("tipBody"),
    dotsRow: document.getElementById("dotsRow"),
    progressFill: document.getElementById("progressFill"),
    skipConfirmWrap: document.getElementById("skipConfirmWrap"),
    skipConfirmBox: document.getElementById("skipConfirmBox"),
    skipBtn: document.getElementById("skipBtn"),
    nextBtn: document.getElementById("nextBtn"),
    adModal: document.getElementById("adModal"),
    adCloseBtn: document.getElementById("adCloseBtn"),
    adTitle: document.getElementById("adTitle"),
    adBody: document.getElementById("adBody"),
    adCtaBtn: document.getElementById("adCtaBtn"),
    questCard: document.getElementById("questCard"),
    questReward: document.getElementById("questReward"),
    questTitle: document.getElementById("questTitle"),
    questDesc: document.getElementById("questDesc"),
    questDeclineBtn: document.getElementById("questDeclineBtn"),
    questActionBtn: document.getElementById("questActionBtn"),
    fakeTabsBar: document.getElementById("fakeTabsBar"),
    tabOverlay: document.getElementById("tabOverlay"),
    tabOverlayBadge: document.getElementById("tabOverlayBadge"),
    tabOverlayTitle: document.getElementById("tabOverlayTitle"),
    tabOverlayBody: document.getElementById("tabOverlayBody"),
    tabReturnBtn: document.getElementById("tabReturnBtn"),
    adSidebar: document.getElementById("adSidebar"),
    sideAdTag: document.getElementById("sideAdTag"),
    sideAdSwapBtn: document.getElementById("sideAdSwapBtn"),
    sideAdIcon: document.getElementById("sideAdIcon"),
    sideAdTitle: document.getElementById("sideAdTitle"),
    sideAdBody: document.getElementById("sideAdBody"),
    sideAdCtaBtn: document.getElementById("sideAdCtaBtn"),
    permPopup: document.getElementById("permPopup"),
    permIcon: document.getElementById("permIcon"),
    permTitle: document.getElementById("permTitle"),
    permBody: document.getElementById("permBody"),
    permBlockBtn: document.getElementById("permBlockBtn"),
    permAllowBtn: document.getElementById("permAllowBtn"),
    toastBar: document.getElementById("toastBar"),
    hudTimer: document.getElementById("hudTimer"),
    hudTimerSub: document.getElementById("hudTimerSub"),
    hudCoins: document.getElementById("hudCoins"),
    hudCombo: document.getElementById("hudCombo"),
    hudSteps: document.getElementById("hudSteps"),
    hudStepsSub: document.getElementById("hudStepsSub"),
    hudTotalTime: document.getElementById("hudTotalTime"),
    hudSkips: document.getElementById("hudSkips"),
    finalCoins: document.getElementById("finalCoins"),
    finalTotal: document.getElementById("finalTotal"),
    finalOverhead: document.getElementById("finalOverhead"),
    finalSkips: document.getElementById("finalSkips")
  };

  const DISTRACTION_TABS = [
    { label: "VIP Offer!", badge: "ERR_0x7G_418", title: "Unexpected Click Event!", body: "Code 0x7G-418: An irregularity occurred near sector 4B. Consult your rules and try again." },
    { label: "Free Coins*", badge: "Promo Tab", title: "Claim 1,000 Virtual Coins*", body: "*Offer requires returning to the main tab and finishing all 15 onboarding steps." },
    { label: "Tip Support", badge: "ERR_TAP_99", title: "Action Could Not Be Processed", body: "Status 99: Something went wrong with your pointer trajectory. No further details available." },
    { label: "Cookie Notice", badge: "Preferences Tab", title: "We Value Your Clicks", body: "Close this tab or click below to resume your 20-second coin sprint." }
  ];

  const SIDEBAR_ADS = [
    { tag: "HOT OFFER", icon: "🚀", title: "DOUBLE YOUR COINS!", body: "Click now for instant VIP Turbo Coin Multiplier Pro!", cta: "Claim Now →" },
    { tag: "SPONSORED", icon: "💎", title: "FREE DIAMOND SKIN*", body: "Make every coin look 400% shinier! (*Terms apply.)", cta: "Unlock Skin →" },
    { tag: "URGENT", icon: "⚡", title: "TAP FASTER TODAY!", body: "Download FingerBoost™ 9000 for extreme thumb synergy.", cta: "Install Booster →" },
    { tag: "LIMITED TIME", icon: "🛡️", title: "COIN INSURANCE™", body: "Protect your virtual coins from imaginary inflation!", cta: "Get Covered →" },
    { tag: "VIP DEAL", icon: "🎁", title: "WIN 0.001 GOLD!", body: "You are the 1,000,000th visitor on this page!", cta: "Collect Prize →" },
    { tag: "AD-FREE*", icon: "🔕", title: "HIDE SIDEBAR ADS*", body: "*Requires opening only 3 quick partner confirmation tabs.", cta: "Remove Ads →" }
  ];

  let lastSideAdIdx = 0;

  function rotateSidebarAd() {
    let idx = Math.floor(Math.random() * SIDEBAR_ADS.length);
    if (idx === lastSideAdIdx) idx = (idx + 1) % SIDEBAR_ADS.length;
    lastSideAdIdx = idx;
    const ad = SIDEBAR_ADS[idx];
    el.sideAdTag.textContent = ad.tag;
    el.sideAdIcon.textContent = ad.icon;
    el.sideAdTitle.textContent = ad.title;
    el.sideAdBody.textContent = ad.body;
    el.sideAdCtaBtn.textContent = ad.cta;
  }

  const START_GATES = [
    {
      badge: "Productivity Check 1 of 3",
      title: "Do you really want to play?",
      body: "You could drink a glass of water, stretch your neck, or clean your desktop instead of tapping imaginary coins.",
      productiveLabel: "Go Stretch Instead",
      confirmLabel: "Yes, I Still Want to Play"
    },
    {
      badge: "Productivity Check 2 of 3",
      title: "Are you 100% sure?",
      body: "Have you answered your important messages or reviewed your goals today? Tapping coins earns $0.00 real money.",
      productiveLabel: "Be Productive Instead",
      confirmLabel: "Ignore Productivity & Play"
    },
    {
      badge: "Productivity Check 3 of 3",
      title: "Last Chance to Do Something Useful!",
      body: "Reading 2 pages of a book builds real skills. Still determined to waste 20 seconds on CoinTap™?",
      productiveLabel: "Read a Book Instead",
      confirmLabel: "Yes, Show Start Button"
    }
  ];

  const PERMISSION_PROMPTS = [
    {
      kind: "location",
      icon: "📍",
      title: "cointap.pro wants to know your location",
      body: "Allow location so we can place virtual coins slightly closer to your desk.",
      blockLabel: "Block",
      allowLabel: "Allow Location"
    },
    {
      kind: "camera",
      icon: "📷",
      title: "cointap.pro wants to use your camera",
      body: "Verify smiling posture while reading our 15-step onboarding walkthrough.",
      blockLabel: "Block",
      allowLabel: "Allow Camera"
    },
    {
      kind: "microphone",
      icon: "🎙️",
      title: "cointap.pro wants to use your microphone",
      body: "Listen for frustrated sighs and automatically queue extra helpful tips.",
      blockLabel: "Block",
      allowLabel: "Allow Mic"
    },
    {
      kind: "cookie",
      icon: "🍪",
      title: "Cookie & Telemetry Notice",
      body: "We use 412 essential coaching cookies to remember you wanted fewer popups.",
      blockLabel: "Reject All",
      allowLabel: "Accept All Cookies"
    }
  ];

  const actionsRow = el.tooltip.querySelector(".tooltip-actions");

  const state = {
    phase: "idle", // idle | playing | paused_tutorial | paused_ad | paused_tab | ended
    phaseBeforeTab: "playing",
    activePlayTime: 0,
    totalSessionTime: 0,
    coins: 0,
    taps: 0,
    combo: 1,
    streakCount: 0,
    lastTapActiveTime: -10,
    coinType: "gold", // gold | ruby | diamond
    stepsShown: 0,
    adsShown: 0,
    adCloseClicks: 0,
    questsShown: 0,
    questProgress: 0,
    questActive: false,
    permActive: false,
    permShownCount: 0,
    permBlockClicks: 0,
    nextPermAt: 2.5,
    lastPermIdx: -1,
    wrongClicks: 0,
    browserTabsTriggered: 0,
    fakeTabs: [],
    activeTabId: "game",
    skipAttempts: 0,
    coinX: 50,
    coinY: 52,
    coinDodgedThisSpawn: false,
    savingLock: false,
    startGateStage: 0, // 0 intro | 1..3 productivity prompts | 4 fly-away chase
    pendingFromTrap: false,
    flyBtnX: 50,
    flyBtnY: 55,
    flyVx: 48,
    flyVy: 36,
    flyStartElapsed: 0,
    flyLastFrame: null,
    flyRafId: null,
    lastFrame: null,
    rafId: null,
    toastTimer: null,
    saveTimer: null
  };

  function showToast(msg) {
    el.toastBar.textContent = msg;
    el.toastBar.classList.add("visible");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      el.toastBar.classList.remove("visible");
    }, 2200);
  }

  function updateCoinAppearance() {
    const hideLabels = state.stepsShown >= 10;
    el.coinBtn.classList.remove("ruby", "diamond");
    if (state.coinType === "diamond") {
      el.coinBtn.classList.add("diamond");
      el.coinBtn.textContent = hideLabels ? "?" : "💎10";
    } else if (state.coinType === "ruby") {
      el.coinBtn.classList.add("ruby");
      el.coinBtn.textContent = hideLabels ? "?" : "♦5";
    } else {
      el.coinBtn.textContent = hideLabels ? "?" : "$1";
    }
  }

  function chooseNextCoinType() {
    const nextTap = state.taps + 1;
    if (nextTap % 8 === 0) state.coinType = "diamond";
    else if (nextTap % 4 === 0) state.coinType = "ruby";
    else state.coinType = "gold";
    updateCoinAppearance();
  }

  function placeCoin(xPct, yPct) {
    state.coinX = xPct;
    state.coinY = yPct;
    el.coinBtn.style.left = `${xPct}%`;
    el.coinBtn.style.top = `${yPct}%`;
  }

  function moveCoinRandomly() {
    const nx = 24 + Math.random() * 52;
    const ny = 28 + Math.random() * 44;
    state.coinDodgedThisSpawn = false;
    placeCoin(nx, ny);
  }

  function spawnCoinPop(xPct, yPct, label) {
    const pop = document.createElement("span");
    pop.className = "coin-pop";
    pop.textContent = label;
    pop.style.left = `${xPct}%`;
    pop.style.top = `${yPct}%`;
    el.arena.appendChild(pop);
    setTimeout(() => pop.remove(), 650);
  }

  function renderBackwardsDots(stepOneBased) {
    const remainingDots = TOTAL_STEPS - stepOneBased + 1;
    const backwardsPct = Math.round(((TOTAL_STEPS - stepOneBased) / TOTAL_STEPS) * 100);

    el.tipCounter.textContent =
      stepOneBased >= 10
        ? `Step ${stepOneBased} of ${TOTAL_STEPS} (Almost There!)`
        : `Step ${stepOneBased} of ${TOTAL_STEPS}`;
    el.tipPercent.textContent = `${backwardsPct}% Progress`;
    el.progressFill.style.width = `${backwardsPct}%`;

    el.dotsRow.innerHTML = "";
    for (let i = 1; i <= TOTAL_STEPS; i++) {
      const dot = document.createElement("span");
      dot.className = "dot";
      if (i < remainingDots) dot.classList.add("filled");
      if (i === remainingDots) dot.classList.add("active");
      el.dotsRow.appendChild(dot);
    }
  }

  function positionTooltipOverCoin() {
    if (el.tooltip.classList.contains("jumbo")) {
      el.tooltip.style.left = "50%";
      el.tooltip.style.top = "50%";
      return;
    }
    el.tooltip.style.left = `${state.coinX}%`;
    el.tooltip.style.top = `${state.coinY}%`;
  }

  function resetSkipControls(step) {
    el.skipConfirmWrap.classList.add("hidden");
    el.skipConfirmBox.checked = false;
    el.skipBtn.style.transform = "";
    el.nextBtn.style.transform = "";
    el.skipBtn.textContent = step.skipBase;
    el.skipBtn.dataset.baseLabel = step.skipBase;
    el.skipBtn.dataset.hoverLabel = step.skipHover;
  }

  function openTutorialStep(stepIndexZeroBased) {
    const step = TUTORIAL_STEPS[stepIndexZeroBased];
    state.phase = "paused_tutorial";
    state.stepsShown = stepIndexZeroBased + 1;
    state.savingLock = false;
    clearTimeout(state.saveTimer);

    renderBackwardsDots(state.stepsShown);
    el.tipTitle.textContent = step.title;
    el.tipBody.textContent = step.body;
    el.nextBtn.textContent = step.nextLabel;
    el.nextBtn.disabled = false;
    resetSkipControls(step);

    if (actionsRow) {
      actionsRow.style.flexDirection = step.swapOrder ? "row-reverse" : "row";
    }

    if (step.swapButtons) {
      el.skipBtn.className = "btn btn-primary";
      el.nextBtn.className = "btn btn-secondary";
    } else {
      el.skipBtn.className = "btn btn-secondary";
      el.nextBtn.className = "btn btn-primary";
    }

    if (step.jumbo) el.tooltip.classList.add("jumbo");
    else el.tooltip.classList.remove("jumbo");

    positionTooltipOverCoin();
    el.tooltip.classList.remove("hidden");
    updateHud();
  }

  function openAdModal(adIndex) {
    const ad = SPONSORED_ADS[adIndex % SPONSORED_ADS.length];
    state.phase = "paused_ad";
    state.adsShown = adIndex + 1;
    state.adCloseClicks = 0;

    el.adTitle.textContent = ad.title;
    el.adBody.textContent = ad.body;
    el.adCtaBtn.textContent = ad.cta;
    el.adModal.classList.remove("hidden");
    updateHud();
  }

  function openSideQuest(questIndex) {
    const quest = SIDE_QUESTS[questIndex % SIDE_QUESTS.length];
    state.questsShown = questIndex + 1;
    state.questProgress = 0;
    state.questActive = true;

    el.questTitle.textContent = quest.title;
    el.questDesc.textContent = quest.desc;
    el.questReward.textContent = `+${quest.reward}`;
    el.questActionBtn.textContent = quest.actionLabel;
    el.questCard.classList.remove("hidden");
  }

  function dismissCurrentTooltip(viaSkip) {
    if (state.phase !== "paused_tutorial" || state.savingLock) return;

    if (viaSkip) {
      if (!el.skipConfirmBox.checked) {
        el.skipConfirmWrap.classList.remove("hidden");
        showToast("Please check the box to confirm skipping this tip.");
        return;
      }
      state.skipAttempts += 1;
      const remaining = TOTAL_STEPS - state.stepsShown;
      showToast(
        remaining > 0
          ? `Preference saved! Moving to tip ${state.stepsShown + 1}.`
          : "Preference saved!"
      );
      el.tooltip.classList.add("hidden");
      state.phase = "playing";
      updateHud();
      return;
    }

    state.savingLock = true;
    el.nextBtn.disabled = true;
    el.nextBtn.textContent = "Saving preference...";
    state.saveTimer = setTimeout(() => {
      state.savingLock = false;
      el.nextBtn.disabled = false;
      el.tooltip.classList.add("hidden");
      state.phase = "playing";
      updateHud();
    }, 220);
  }

  function renderFakeTabs() {
    if (state.fakeTabs.length === 0) {
      el.fakeTabsBar.classList.add("hidden");
      el.fakeTabsBar.innerHTML = "";
      return;
    }
    el.fakeTabsBar.classList.remove("hidden");
    el.fakeTabsBar.innerHTML = "";

    const gameBtn = document.createElement("button");
    gameBtn.type = "button";
    gameBtn.className = `fake-tab${state.activeTabId === "game" ? " active" : ""}`;
    gameBtn.textContent = "🪙 CoinTap™ Game";
    gameBtn.addEventListener("click", () => switchToTab("game"));
    el.fakeTabsBar.appendChild(gameBtn);

    state.fakeTabs.forEach((tab) => {
      const wrap = document.createElement("span");
      wrap.className = `fake-tab${state.activeTabId === tab.id ? " active" : ""}`;

      const labelBtn = document.createElement("span");
      labelBtn.textContent = tab.label;
      labelBtn.addEventListener("click", () => switchToTab(tab.id));

      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "fake-tab-close";
      closeBtn.textContent = "✕";
      closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.fakeTabs = state.fakeTabs.filter((t) => t.id !== tab.id);
        if (state.activeTabId === tab.id) {
          switchToTab("game");
        } else {
          renderFakeTabs();
        }
      });

      wrap.appendChild(labelBtn);
      wrap.appendChild(closeBtn);
      el.fakeTabsBar.appendChild(wrap);
    });
  }

  function switchToTab(tabId) {
    state.activeTabId = tabId;
    if (tabId === "game") {
      el.tabOverlay.classList.add("hidden");
      if (state.phase === "paused_tab") {
        state.phase = state.phaseBeforeTab || "playing";
      }
      renderFakeTabs();
      updateHud();
      return;
    }

    const tab = state.fakeTabs.find((t) => t.id === tabId);
    if (!tab) return;
    if (state.phase !== "paused_tab" && state.phase !== "ended" && state.phase !== "idle") {
      state.phaseBeforeTab = state.phase;
      state.phase = "paused_tab";
    }
    el.tabOverlayBadge.textContent = tab.badge;
    el.tabOverlayTitle.textContent = tab.title;
    el.tabOverlayBody.textContent = tab.body;
    el.tabOverlay.classList.remove("hidden");
    renderFakeTabs();
    updateHud();
  }

  function triggerWrongClickTabs(reason) {
    if (state.phase === "idle" || state.phase === "ended" || state.phase === "paused_tab") return;

    const count = state.wrongClicks % 2 === 0 ? 2 : 3;
    state.wrongClicks += 1;

    // Attempt real same-origin browser tabs (harmless local page with ?promo= param)
    const baseHref = (typeof window !== "undefined" && window.location && window.location.href)
      ? window.location.href.split("?")[0].split("#")[0]
      : "";
    if (baseHref && typeof window.open === "function") {
      for (let i = 0; i < count; i++) {
        try {
          window.open(`${baseHref}?promo=${state.wrongClicks}-${i + 1}`, "_blank", "noopener");
          state.browserTabsTriggered += 1;
        } catch (_) {
          // Ignore popup-blocker errors; in-app distraction tabs still open below.
        }
      }
    }

    let newestId = "game";
    for (let i = 0; i < count; i++) {
      const tpl = DISTRACTION_TABS[(state.wrongClicks + i) % DISTRACTION_TABS.length];
      const id = `tab-${state.wrongClicks}-${i + 1}`;
      state.fakeTabs.push({ id, ...tpl });
      newestId = id;
    }

    showToast(`ERR_418: ${reason} Opened ${count} tabs.`);
    switchToTab(newestId);
  }

  function updateHud() {
    const timeLeft = Math.max(0, GAME_DURATION - state.activePlayTime);
    el.hudTimer.textContent = `${timeLeft.toFixed(1)}s`;
    el.hudTimerSub.textContent =
      state.phase === "paused_tutorial"
        ? "Paused for Tip"
        : state.phase === "paused_ad"
        ? "Paused for Sponsor"
        : state.phase === "paused_tab"
        ? "Wrong Tab Open"
        : state.phase === "playing"
        ? state.combo >= 3
          ? "FEVER MODE!"
          : "Tap fast for combo!"
        : state.phase === "ended"
        ? "Complete"
        : "Ready";
    el.hudCoins.textContent = String(state.coins);
    el.hudCombo.textContent = state.combo >= 3 ? `🔥 FEVER x${state.combo}!` : `Combo: x${state.combo}`;
    el.hudSteps.textContent = `${state.stepsShown} / ${TOTAL_STEPS}`;
    el.hudTotalTime.textContent = `${state.totalSessionTime.toFixed(1)}s`;
    el.hudSkips.textContent = `Preferences Saved: ${state.skipAttempts}`;

    if (state.combo >= 3 && state.phase !== "idle" && state.phase !== "ended") {
      el.arena.classList.add("fever");
    } else {
      el.arena.classList.remove("fever");
    }

    const tapsUntilBonus = 4 - (state.taps % 4);
    el.feverPill.textContent =
      state.coinType === "diamond"
        ? `💎 DIAMOND +10 ACTIVE • x${state.combo}`
        : state.coinType === "ruby"
        ? `♦ RUBY +5 ACTIVE • x${state.combo}`
        : `Streak x${state.combo} • Bonus coin in ${tapsUntilBonus}`;
  }

  function finishGame() {
    state.phase = "ended";
    cancelAnimationFrame(state.rafId);
    clearTimeout(state.saveTimer);
    el.tooltip.classList.add("hidden");
    el.adModal.classList.add("hidden");
    el.questCard.classList.add("hidden");
    el.permPopup.classList.add("hidden");
    el.tabOverlay.classList.add("hidden");
    state.permActive = false;
    el.feverPill.classList.add("hidden");
    el.coinBtn.classList.add("hidden");
    el.endScreen.classList.remove("hidden");
    state.fakeTabs = [];
    state.activeTabId = "game";
    renderFakeTabs();

    const overheadPct = Math.max(
      0,
      Math.round(((state.totalSessionTime - GAME_DURATION) / GAME_DURATION) * 100)
    );
    el.finalCoins.textContent = String(state.coins);
    el.finalTotal.textContent = `${state.totalSessionTime.toFixed(1)}s`;
    el.finalOverhead.textContent = `+${overheadPct}%`;
    el.finalSkips.textContent = String(state.stepsShown);
    updateHud();
  }

  function tick(now) {
    if (state.phase === "idle" || state.phase === "ended") return;

    if (state.lastFrame === null) state.lastFrame = now;
    const dt = Math.min(0.1, (now - state.lastFrame) / 1000);
    state.lastFrame = now;

    state.totalSessionTime += dt;

    if (!state.permActive && state.totalSessionTime >= state.nextPermAt && state.phase !== "paused_tab") {
      let idx = Math.floor(Math.random() * PERMISSION_PROMPTS.length);
      if (idx === state.lastPermIdx) idx = (idx + 1) % PERMISSION_PROMPTS.length;
      state.lastPermIdx = idx;
      const p = PERMISSION_PROMPTS[idx];
      state.permActive = true;
      state.permShownCount += 1;
      state.permBlockClicks = 0;
      el.permIcon.textContent = p.icon;
      el.permTitle.textContent = p.title;
      el.permBody.textContent = p.body;
      el.permBlockBtn.textContent = p.blockLabel;
      el.permAllowBtn.textContent = p.allowLabel;
      el.permPopup.dataset.kind = p.kind;
      el.permPopup.classList.remove("hidden");
    }

    if (state.phase === "playing") {
      state.activePlayTime += dt;

      if (state.activePlayTime - state.lastTapActiveTime > 1.5 && state.combo > 1) {
        state.combo = 1;
        state.streakCount = 0;
      }

      if (
        state.questsShown < QUEST_THRESHOLDS.length &&
        state.activePlayTime >= QUEST_THRESHOLDS[state.questsShown]
      ) {
        openSideQuest(state.questsShown);
      }

      if (
        state.stepsShown < TOTAL_STEPS &&
        state.activePlayTime >= STEP_THRESHOLDS[state.stepsShown]
      ) {
        openTutorialStep(state.stepsShown);
      } else if (
        state.adsShown < AD_THRESHOLDS.length &&
        state.activePlayTime >= AD_THRESHOLDS[state.adsShown]
      ) {
        openAdModal(state.adsShown);
      } else if (state.activePlayTime >= GAME_DURATION && state.stepsShown >= TOTAL_STEPS) {
        finishGame();
        return;
      }
    }

    updateHud();
    state.rafId = requestAnimationFrame(tick);
  }

  function resetToStartIntro() {
    cancelAnimationFrame(state.flyRafId);
    state.startGateStage = 0;
    state.pendingFromTrap = false;
    el.endScreen.classList.add("hidden");
    el.startScreen.classList.remove("hidden");
    el.startIntro.classList.remove("hidden");
    el.startGate.classList.add("hidden");
    el.startChase.classList.add("hidden");
  }

  function showStartGatePrompt(idxZeroBased) {
    const g = START_GATES[idxZeroBased];
    state.startGateStage = idxZeroBased + 1;
    el.startIntro.classList.add("hidden");
    el.startChase.classList.add("hidden");
    el.startGate.classList.remove("hidden");
    el.gateStepBadge.textContent = g.badge;
    el.gateTitle.textContent = g.title;
    el.gateBody.textContent = g.body;
    el.gateProductiveBtn.textContent = g.productiveLabel;
    el.gateConfirmBtn.textContent = g.confirmLabel;
  }

  function placeFlyBtn(xPct, yPct) {
    state.flyBtnX = xPct;
    state.flyBtnY = yPct;
    el.finalStartBtn.style.left = `${xPct}%`;
    el.finalStartBtn.style.top = `${yPct}%`;
  }

  function evadeFlyButton() {
    if (state.startGateStage !== 4 || state.flyStartElapsed >= 5.0) return;
    const nx = state.flyBtnX > 50 ? 18 + Math.random() * 24 : 58 + Math.random() * 24;
    const ny = state.flyBtnY > 52 ? 24 + Math.random() * 20 : 60 + Math.random() * 20;
    state.flyVx = (Math.random() > 0.5 ? 1 : -1) * (46 + Math.random() * 24);
    state.flyVy = (Math.random() > 0.5 ? 1 : -1) * (34 + Math.random() * 20);
    placeFlyBtn(nx, ny);
  }

  function tickFlyStart(now) {
    if (state.startGateStage !== 4) return;
    if (state.flyLastFrame === null) state.flyLastFrame = now;
    const dt = Math.min(0.1, (now - state.flyLastFrame) / 1000);
    state.flyLastFrame = now;
    state.flyStartElapsed += dt;

    const slowMode = state.flyStartElapsed >= 5.0;
    const speedFactor = slowMode ? 0.14 : 1.0;

    let nx = state.flyBtnX + state.flyVx * dt * speedFactor;
    let ny = state.flyBtnY + state.flyVy * dt * speedFactor;

    if (nx < 16 || nx > 84) {
      state.flyVx *= -1;
      nx = Math.min(84, Math.max(16, nx));
    }
    if (ny < 24 || ny > 82) {
      state.flyVy *= -1;
      ny = Math.min(82, Math.max(24, ny));
    }
    placeFlyBtn(nx, ny);

    if (slowMode) {
      el.chaseStatus.textContent = "Button tired — slow enough to click now!";
      el.finalStartBtn.textContent = "Click to Start!";
    } else {
      const left = Math.max(0, 5.0 - state.flyStartElapsed).toFixed(1);
      el.chaseStatus.textContent = `Catch Start! Evasive mode: ${left}s`;
      el.finalStartBtn.textContent = "START GAME!";
    }

    state.flyRafId = requestAnimationFrame(tickFlyStart);
  }

  function startFlyChase() {
    cancelAnimationFrame(state.flyRafId);
    state.startGateStage = 4;
    state.flyStartElapsed = 0;
    state.flyLastFrame = null;
    state.flyVx = 52;
    state.flyVy = 38;
    placeFlyBtn(50, 56);
    el.startGate.classList.add("hidden");
    el.startChase.classList.remove("hidden");
    el.chaseStatus.textContent = "Catch Start! Evasive mode: 5.0s";
    el.finalStartBtn.textContent = "START GAME!";
    state.flyRafId = requestAnimationFrame(tickFlyStart);
  }

  function beginStartHassle(fromTrap) {
    state.pendingFromTrap = Boolean(fromTrap);
    el.endScreen.classList.add("hidden");
    el.startScreen.classList.remove("hidden");
    showStartGatePrompt(0);
  }

  function startGame(fromTrap) {
    cancelAnimationFrame(state.flyRafId);
    cancelAnimationFrame(state.rafId);
    state.startGateStage = 0;
    clearTimeout(state.saveTimer);
    state.phase = "playing";
    state.activePlayTime = 0;
    state.totalSessionTime = 0;
    state.coins = 0;
    state.taps = 0;
    state.combo = 1;
    state.streakCount = 0;
    state.lastTapActiveTime = 0;
    state.coinType = "gold";
    state.stepsShown = 0;
    state.adsShown = 0;
    state.adCloseClicks = 0;
    state.questsShown = 0;
    state.questProgress = 0;
    state.questActive = false;
    state.permActive = false;
    state.permShownCount = 0;
    state.permBlockClicks = 0;
    state.nextPermAt = 2.0 + Math.random() * 1.5;
    state.lastPermIdx = -1;
    state.wrongClicks = 0;
    state.browserTabsTriggered = 0;
    state.fakeTabs = [];
    state.activeTabId = "game";
    state.skipAttempts = 0;
    state.coinDodgedThisSpawn = false;
    state.savingLock = false;
    state.lastFrame = null;

    updateCoinAppearance();
    placeCoin(50, 52);
    el.startScreen.classList.add("hidden");
    el.endScreen.classList.add("hidden");
    el.adModal.classList.add("hidden");
    el.questCard.classList.add("hidden");
    el.permPopup.classList.add("hidden");
    el.tabOverlay.classList.add("hidden");
    renderFakeTabs();
    el.feverPill.classList.remove("hidden");
    el.coinBtn.classList.remove("hidden");

    if (fromTrap) {
      state.skipAttempts += 1;
      showToast("Quick Start selected! Starting our 15-step express guide.");
    }

    openTutorialStep(0);
    state.rafId = requestAnimationFrame(tick);
  }

  el.coinBtn.addEventListener("mouseenter", () => {
    if (state.phase !== "playing" || state.coinDodgedThisSpawn) return;
    state.coinDodgedThisSpawn = true;
    const dx = (Math.random() > 0.5 ? 1 : -1) * (10 + Math.random() * 6);
    const dy = (Math.random() > 0.5 ? 1 : -1) * (8 + Math.random() * 6);
    const nx = Math.min(76, Math.max(24, state.coinX + dx));
    const ny = Math.min(72, Math.max(28, state.coinY + dy));
    placeCoin(nx, ny);
  });

  el.coinBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state.phase !== "playing") return;

    if (state.activePlayTime - state.lastTapActiveTime <= 1.5) {
      state.streakCount += 1;
      state.combo = Math.min(4, 1 + Math.floor(state.streakCount / 2));
    } else {
      state.streakCount = 1;
      state.combo = 1;
    }
    state.lastTapActiveTime = state.activePlayTime;

    const baseVal = state.coinType === "diamond" ? 10 : state.coinType === "ruby" ? 5 : 1;
    const gained = baseVal * state.combo;
    state.coins += gained;
    state.taps += 1;

    spawnCoinPop(
      state.coinX,
      state.coinY,
      state.combo > 1 ? `+${gained} (x${state.combo}!)` : `+${gained}`
    );
    chooseNextCoinType();
    moveCoinRandomly();
    updateHud();
  });

  el.arena.addEventListener("click", () => {
    if (state.phase === "playing") {
      triggerWrongClickTabs("Missed coin!");
    } else if (state.phase === "paused_tutorial") {
      triggerWrongClickTabs(`Tip #${state.stepsShown} was active!`);
    } else if (state.phase === "paused_ad") {
      triggerWrongClickTabs("Clicked outside sponsor card!");
    }
  });

  [el.tooltip, el.adModal, el.questCard, el.tabOverlay, el.permPopup].forEach((node) => {
    node.addEventListener("click", (e) => e.stopPropagation());
  });

  function closePermPopup(msg) {
    state.permActive = false;
    el.permPopup.classList.add("hidden");
    state.nextPermAt = state.totalSessionTime + 2.8 + Math.random() * 2.0;
    showToast(msg);
  }

  el.permBlockBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!state.permActive) return;
    if (el.permPopup.dataset.kind === "cookie" && state.permBlockClicks === 0) {
      state.permBlockClicks = 1;
      el.permBlockBtn.textContent = "Confirm Reject";
      showToast("Are you sure? Cookies improve tip interruptions.");
      return;
    }
    closePermPopup("Blocked! We will ask again shortly.");
  });

  el.permAllowBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!state.permActive) return;
    closePermPopup("Preference noted! (Simulated — no real data collected)");
  });

  el.tabReturnBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    switchToTab("game");
  });

  el.moveTipBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state.phase !== "paused_tutorial") return;
    moveCoinRandomly();
    positionTooltipOverCoin();
    showToast("Tip and coin auto-aligned for your convenience!");
  });

  function applySkipHoverTrick() {
    if (el.skipBtn.dataset.hoverLabel) {
      el.skipBtn.textContent = el.skipBtn.dataset.hoverLabel;
    }
    el.skipBtn.style.transform = "scale(0.88)";
    el.nextBtn.style.transform = "scale(1.05)";
  }

  el.skipBtn.addEventListener("mouseenter", applySkipHoverTrick);
  el.skipBtn.addEventListener("focus", applySkipHoverTrick);
  el.skipBtn.addEventListener("mouseleave", () => {
    if (el.skipBtn.dataset.baseLabel) {
      el.skipBtn.textContent = el.skipBtn.dataset.baseLabel;
    }
    el.skipBtn.style.transform = "";
    el.nextBtn.style.transform = "";
  });

  el.skipBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dismissCurrentTooltip(true);
  });

  el.nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dismissCurrentTooltip(false);
  });

  el.adCloseBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state.phase !== "paused_ad") return;
    state.adCloseClicks += 1;
    if (state.adCloseClicks === 1) {
      showToast("Confirming close... tap ✕ one more time.");
      return;
    }
    el.adModal.classList.add("hidden");
    state.phase = "playing";
    updateHud();
  });

  el.adCtaBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state.phase !== "paused_ad") return;
    el.adModal.classList.add("hidden");
    state.phase = "playing";
    triggerWrongClickTabs("Promo clicked!");
  });

  if (typeof window !== "undefined" && window.location && window.location.search && window.location.search.includes("promo=")) {
    showToast("Bonus partner tab opened from your previous click!");
  }

  el.questActionBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!state.questActive || (state.phase !== "playing" && state.phase !== "paused_tutorial")) return;
    const quest = SIDE_QUESTS[(state.questsShown - 1) % SIDE_QUESTS.length];
    state.questProgress += 1;
    if (state.questProgress < quest.clicksNeeded) {
      el.questActionBtn.textContent = `I Love Tips (${state.questProgress}/${quest.clicksNeeded})`;
      return;
    }
    state.coins += quest.reward;
    state.questActive = false;
    el.questCard.classList.add("hidden");
    showToast(`Side Quest Complete! +${quest.reward} Coins`);
    updateHud();
  });

  el.questDeclineBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    state.questActive = false;
    el.questCard.classList.add("hidden");
    showToast("Quest snoozed! Another quest will appear shortly.");
  });

  el.sideAdSwapBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    rotateSidebarAd();
    showToast("Ad replaced with a fresher offer!");
  });

  function handleSidebarAdClick(e) {
    e.stopPropagation();
    rotateSidebarAd();
    if (state.phase === "playing" || state.phase === "paused_tutorial" || state.phase === "paused_ad") {
      triggerWrongClickTabs("Sidebar ad clicked!");
      return;
    }
    const baseHref = (typeof window !== "undefined" && window.location && window.location.href)
      ? window.location.href.split("?")[0].split("#")[0]
      : "";
    if (baseHref && typeof window.open === "function") {
      for (let i = 0; i < 2; i++) {
        try {
          window.open(`${baseHref}?promo=sidebar-${i + 1}`, "_blank", "noopener");
        } catch (_) {}
      }
    }
    showToast("Partner offer opened in new tabs!");
  }

  el.adSidebar.addEventListener("click", handleSidebarAdClick);
  el.sideAdCtaBtn.addEventListener("click", handleSidebarAdClick);

  rotateSidebarAd();
  if (typeof setInterval === "function") {
    setInterval(rotateSidebarAd, 3200);
  }

  el.gateProductiveBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    showToast("Wise choice! Go do something productive — or try again later.");
    resetToStartIntro();
  });

  el.gateConfirmBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state.startGateStage >= 1 && state.startGateStage < START_GATES.length) {
      showStartGatePrompt(state.startGateStage);
    } else {
      startFlyChase();
    }
  });

  el.finalStartBtn.addEventListener("mouseenter", evadeFlyButton);
  el.startChase.addEventListener("mousemove", (e) => {
    if (state.startGateStage !== 4 || state.flyStartElapsed >= 5.0) return;
    if (!el.startChase.getBoundingClientRect) return;
    const rect = el.startChase.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;
    if (Math.hypot(mx - state.flyBtnX, my - state.flyBtnY) < 18) {
      evadeFlyButton();
    }
  });

  el.finalStartBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state.startGateStage !== 4) return;
    if (state.flyStartElapsed < 5.0) {
      evadeFlyButton();
      showToast("Too quick! Wait for the button to slow down.");
      return;
    }
    startGame(state.pendingFromTrap);
  });

  el.startBtn.addEventListener("click", () => beginStartHassle(false));
  el.quickStartBtn.addEventListener("click", () => beginStartHassle(true));
  el.restartBtn.addEventListener("click", () => beginStartHassle(false));

  window.__ANTI_UX_STATE__ = () => ({ ...state });
})();
