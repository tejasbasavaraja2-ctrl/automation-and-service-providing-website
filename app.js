/* =========================================================
   Vespera Hospitality OS — Interactive Client Logic
   ========================================================= */

(() => {
  "use strict";

  // 1. Live UTC Telemetry Clock
  const heroClock = document.getElementById("heroClock");
  function updateClock() {
    if (!heroClock) return;
    const now = new Date();
    const hh = String(now.getUTCHours()).padStart(2, "0");
    const mm = String(now.getUTCMinutes()).padStart(2, "0");
    heroClock.textContent = `${hh}:${mm} UTC · SYNCED`;
  }
  updateClock();
  setInterval(updateClock, 30000);

  // 2. Mobile Navigation Drawer
  const navToggle = document.getElementById("navToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function setDrawerOpen(open) {
    if (!navToggle || !mobileDrawer) return;
    mobileDrawer.hidden = !open;
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  }

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => setDrawerOpen(false));
    });
  }

  // 3. Hero Property Profile Switcher
  const PROFILES = {
    boutique: {
      checkin: "91%",
      checkinSub: "Avg arrival 48 sec",
      energy: "$3,420/mo",
      energySub: "19 unoccupied eco-rooms",
      turnover: "22 min",
      turnoverSub: "Auto-routed by checkout",
      sla: "98.7%",
      slaSub: "< 90 sec first response",
    },
    resort: {
      checkin: "88%",
      checkinSub: "Zero lobby peak queues",
      energy: "$18,900/mo",
      energySub: "112 villas in eco-setback",
      turnover: "27 min",
      turnoverSub: "34 attendants synced",
      sla: "99.1%",
      slaSub: "18-language hybrid desk",
    },
    luxury: {
      checkin: "94%",
      checkinSub: "VIP pre-arrival biometric",
      energy: "$41,600/mo",
      energySub: "240 suites climate-tuned",
      turnover: "19 min",
      turnoverSub: "Instant inspection photos",
      sla: "99.4%",
      slaSub: "< 45 sec concierge SLA",
    },
  };

  const profileButtons = document.querySelectorAll("[data-profile]");
  const kpiCheckin = document.getElementById("kpiCheckin");
  const kpiCheckinSub = document.getElementById("kpiCheckinSub");
  const kpiEnergy = document.getElementById("kpiEnergy");
  const kpiEnergySub = document.getElementById("kpiEnergySub");
  const kpiTurnover = document.getElementById("kpiTurnover");
  const kpiTurnoverSub = document.getElementById("kpiTurnoverSub");
  const kpiSla = document.getElementById("kpiSla");
  const kpiSlaSub = document.getElementById("kpiSlaSub");

  profileButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.profile;
      const data = PROFILES[key];
      if (!data) return;

      profileButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      kpiCheckin.textContent = data.checkin;
      kpiCheckinSub.textContent = data.checkinSub;
      kpiEnergy.textContent = data.energy;
      kpiEnergySub.textContent = data.energySub;
      kpiTurnover.textContent = data.turnover;
      kpiTurnoverSub.textContent = data.turnoverSub;
      kpiSla.textContent = data.sla;
      kpiSlaSub.textContent = data.slaSub;
    });
  });

  // 4. Interactive Operations Workflow Simulator
  const SCENARIOS = {
    vip: {
      brief:
        "Flight tracking detects VIP guest landing 90 minutes early. Vespera verifies mobile ID, shifts Suite 401 from Eco to Comfort, issues mobile key, and dispatches welcome amenity.",
      impacts: ["<strong>0</strong> front-desk queues", "<strong>21&deg;C</strong> arrival comfort", "<strong>14 min</strong> prep saved"],
      steps: [
        { time: "11:15:02", title: "Flight & PMS Trigger", desc: "Early arrival synced from Opera Cloud; Suite 401 prioritized." },
        { time: "11:15:09", title: "IoT Room Pre-Conditioning", desc: "Thermostat shifted from 25°C Eco to 21°C Comfort; sheer shades opened." },
        { time: "11:16:40", title: "Housekeeping Amenity Ticket", desc: "Chilled sparkling water & handwritten card routed to Floor 4 runner." },
        { time: "11:18:12", title: "Encrypted Mobile Key Sent", desc: "Apple Wallet BLE key delivered via WhatsApp with direct elevator access." },
      ],
    },
    roomservice: {
      brief:
        "Guest in Room 218 messages in Japanese at 00:40 AM requesting late-night soup, two extra pillows, and a 7:00 AM airport sedan.",
      impacts: ["<strong>18</strong> languages auto-handled", "<strong>$64</strong> folio synced", "<strong>42 sec</strong> guest confirmation"],
      steps: [
        { time: "00:40:04", title: "Multilingual AI Triage", desc: "Translated Japanese request and split into 3 structured department tickets." },
        { time: "00:40:18", title: "Night Kitchen & Runner Dispatch", desc: "Toast POS fired order; overnight runner assigned pillow + delivery bundle." },
        { time: "00:40:31", title: "Chauffeur Vendor Booked", desc: "Vetted partner sedan confirmed for 07:00 AM; plate # logged to folio." },
        { time: "00:40:46", title: "Guest Reply Delivered", desc: "Confirmed ETAs sent in Japanese with live tracking link." },
      ],
    },
    turnover: {
      brief:
        "14 guests tap Express Mobile Checkout between 10:15 and 10:30 AM. Vespera reorders housekeeping routes around incoming early arrivals.",
      impacts: ["<strong>22 min</strong> avg turn-time", "<strong>14</strong> rooms auto-eco", "<strong>0</strong> radio bottlenecks"],
      steps: [
        { time: "10:30:01", title: "Express Folio Settlement", desc: "Stripe tokenized cards settled; PDF receipts emailed automatically." },
        { time: "10:30:05", title: "HVAC Eco Standby Activated", desc: "All 14 vacant rooms dropped into low-power climate & lighting standby." },
        { time: "10:30:14", title: "Dynamic Route Optimization", desc: "Rooms 302, 308 & 411 bumped to top of Floor 3 attendant queue." },
        { time: "10:52:09", title: "Photo Inspection Cleared", desc: "Supervisor approved rooms in app; PMS flipped status to Inspected." },
      ],
    },
    maintenance: {
      brief:
        "Under-sink moisture sensor in Room 306 detects minor drip while guest is out. Vespera isolates the alert before ceiling damage occurs.",
      impacts: ["<strong>$12,400</strong> water damage avoided", "<strong>11 min</strong> dispatch", "<strong>100%</strong> guest transparency"],
      steps: [
        { time: "15:12:03", title: "Zigbee Leak Telemetry Alert", desc: "Moisture threshold exceeded under vanity in Room 306." },
        { time: "15:12:08", title: "Auto-Lockout & Engineering SLA", desc: "Preventive ticket assigned to on-duty technician with part SKU." },
        { time: "15:19:40", title: "Valve Tightened & Verified", desc: "Technician logged photo proof; sensor dried and status cleared." },
        { time: "15:23:10", title: "Proactive Guest Courtesy Note", desc: "Managed concierge sent warm update + complimentary espresso credit." },
      ],
    },
  };

  let activeScenarioKey = "vip";
  let simulationTimers = [];

  const scenarioTabs = document.querySelectorAll("[data-scenario]");
  const scenarioBrief = document.getElementById("scenarioBrief");
  const scenarioTimeline = document.getElementById("scenarioTimeline");
  const runScenarioBtn = document.getElementById("runScenarioBtn");

  function clearSimulationTimers() {
    simulationTimers.forEach((id) => clearTimeout(id));
    simulationTimers = [];
  }

  function renderScenario(key, autoState = "done") {
    const scenario = SCENARIOS[key];
    if (!scenario || !scenarioBrief || !scenarioTimeline) return;

    scenarioBrief.innerHTML = `
      <p><strong>Trigger:</strong> ${scenario.brief}</p>
      <div class="scenario-impact">
        ${scenario.impacts.map((item) => `<span>${item}</span>`).join("")}
      </div>
    `;

    scenarioTimeline.innerHTML = scenario.steps
      .map((step, index) => {
        const stateClass =
          autoState === "pending"
            ? "is-pending"
            : index === 0 && autoState === "running"
            ? "is-running"
            : autoState === "done"
            ? "is-done"
            : "is-pending";
        const stateLabel =
          stateClass === "is-done" ? "Completed" : stateClass === "is-running" ? "Running" : "Queued";
        return `
          <li class="timeline__item ${stateClass}" data-step-index="${index}">
            <span class="timeline__time">${step.time}</span>
            <div class="timeline__body">
              <strong>${step.title}</strong>
              <p>${step.desc}</p>
            </div>
            <span class="timeline__state">${stateLabel}</span>
          </li>
        `;
      })
      .join("");
  }

  function runScenarioAnimation() {
    clearSimulationTimers();
    renderScenario(activeScenarioKey, "pending");

    const items = Array.from(scenarioTimeline.querySelectorAll(".timeline__item"));
    if (runScenarioBtn) {
      runScenarioBtn.textContent = "Orchestrating...";
      runScenarioBtn.disabled = true;
    }

    items.forEach((item, idx) => {
      const startDelay = idx * 650;
      const doneDelay = startDelay + 520;

      simulationTimers.push(
        setTimeout(() => {
          item.classList.remove("is-pending", "is-done");
          item.classList.add("is-running");
          const badge = item.querySelector(".timeline__state");
          if (badge) badge.textContent = "Running";
        }, startDelay)
      );

      simulationTimers.push(
        setTimeout(() => {
          item.classList.remove("is-pending", "is-running");
          item.classList.add("is-done");
          const badge = item.querySelector(".timeline__state");
          if (badge) badge.textContent = "Completed";

          if (idx === items.length - 1 && runScenarioBtn) {
            runScenarioBtn.textContent = "Replay Workflow";
            runScenarioBtn.disabled = false;
          }
        }, doneDelay)
      );
    });
  }

  scenarioTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeScenarioKey = tab.dataset.scenario;
      scenarioTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      if (runScenarioBtn) {
        runScenarioBtn.disabled = false;
        runScenarioBtn.textContent = "Simulate Workflow";
      }
      runScenarioAnimation();
    });
  });

  if (runScenarioBtn) {
    runScenarioBtn.addEventListener("click", runScenarioAnimation);
  }

  renderScenario(activeScenarioKey, "done");

  // 5. Live Guest Request Auto-Dispatcher
  const dispatchForm = document.getElementById("dispatchForm");
  const requestRoom = document.getElementById("requestRoom");
  const requestChannel = document.getElementById("requestChannel");
  const requestMessage = document.getElementById("requestMessage");
  const dispatchQueue = document.getElementById("dispatchQueue");
  const queueCount = document.getElementById("queueCount");

  const initialTickets = [
    {
      room: "Penthouse 802",
      channel: "In-Room Tablet",
      dept: "In-Room Dining + Concierge",
      message: "Espresso service for two and museum tickets for 3:00 PM.",
      sla: "Auto-routed · ETA 9 min",
    },
    {
      room: "Room 214",
      channel: "WhatsApp",
      dept: "Housekeeping",
      message: "Extra bath towels and crib setup before 6:00 PM.",
      sla: "Attendant en route · ETA 6 min",
    },
    {
      room: "Garden Villa 105",
      channel: "Voice AI",
      dept: "Engineering & IoT",
      message: "Patio heater pilot light needs a quick check.",
      sla: "Tech dispatched · SLA 12 min",
    },
  ];

  function classifyGuestRequest(text) {
    const lower = text.toLowerCase();
    if (/ac|cool|warm|heat|thermostat|leak|plumb|tv|wifi|light/.test(lower)) {
      return { dept: "Engineering & IoT", sla: "IoT diagnostics + tech ETA 10 min" };
    }
    if (/checkout|check-out|folio|bill|invoice|receipt|early|extend/.test(lower)) {
      return { dept: "Front Desk / Folio", sla: "PMS rule verified · 30 sec reply" };
    }
    if (/pillow|towel|robe|clean|crib|turndown|linen/.test(lower) && /sedan|car|airport|taxi|valet|water|food|breakfast|coffee/.test(lower)) {
      return { dept: "Housekeeping + Concierge", sla: "Multi-ticket split · ETA 7 min" };
    }
    if (/pillow|towel|robe|clean|crib|turndown|linen/.test(lower)) {
      return { dept: "Housekeeping", sla: "Floor runner assigned · ETA 6 min" };
    }
    if (/car|sedan|airport|valet|uber|transfer|chauffeur/.test(lower)) {
      return { dept: "Transport & Valet", sla: "Partner fleet matched · 45 sec" };
    }
    if (/water|breakfast|dinner|coffee|wine|food|dining|menu/.test(lower)) {
      return { dept: "In-Room Dining", sla: "POS ticket fired · ETA 14 min" };
    }
    return { dept: "24/7 Hybrid Concierge", sla: "Specialist assigned · < 60 sec SLA" };
  }

  function renderQueue(tickets) {
    if (!dispatchQueue || !queueCount) return;
    queueCount.textContent = `${tickets.length} Active Ticket${tickets.length === 1 ? "" : "s"}`;
    dispatchQueue.innerHTML = tickets
      .map(
        (t) => `
        <article class="ticket-card">
          <div class="ticket-card__top">
            <span class="ticket-card__meta">${escapeHtml(t.room)} &middot; ${escapeHtml(t.channel)}</span>
            <span class="ticket-card__dept">${escapeHtml(t.dept)}</span>
          </div>
          <p class="ticket-card__msg">&ldquo;${escapeHtml(t.message)}&rdquo;</p>
          <div class="ticket-card__foot">
            <span>${escapeHtml(t.sla)}</span>
            <span>Synced to PMS</span>
          </div>
        </article>
      `
      )
      .join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const liveTickets = [...initialTickets];
  renderQueue(liveTickets);

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (requestMessage) {
        requestMessage.value = btn.dataset.preset || "";
        requestMessage.focus();
      }
    });
  });

  if (dispatchForm) {
    dispatchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = requestMessage.value.trim();
      if (!msg) return;

      const classification = classifyGuestRequest(msg);
      liveTickets.unshift({
        room: requestRoom.value,
        channel: requestChannel.value,
        dept: classification.dept,
        message: msg,
        sla: classification.sla,
      });

      if (liveTickets.length > 6) liveTickets.pop();
      renderQueue(liveTickets);
      requestMessage.value = "";
    });
  }

  // 6. Service Catalog Filter
  const filterBtns = document.querySelectorAll("[data-filter]");
  const serviceCards = document.querySelectorAll(".service-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      serviceCards.forEach((card) => {
        const cats = (card.dataset.category || "").split(/\s+/);
        const visible = filter === "all" || cats.includes(filter);
        card.hidden = !visible;
      });
    });
  });

  // 7. Interactive ROI & Staffing Calculator
  const calcRooms = document.getElementById("calcRooms");
  const calcAdr = document.getElementById("calcAdr");
  const calcOccupancy = document.getElementById("calcOccupancy");
  const tierPills = document.querySelectorAll("[data-tier]");

  const calcRoomsVal = document.getElementById("calcRoomsVal");
  const calcAdrVal = document.getElementById("calcAdrVal");
  const calcOccupancyVal = document.getElementById("calcOccupancyVal");

  const calcTotalImpact = document.getElementById("calcTotalImpact");
  const calcPaybackText = document.getElementById("calcPaybackText");
  const calcTierBadge = document.getElementById("calcTierBadge");
  const calcEnergyOut = document.getElementById("calcEnergyOut");
  const calcUpsellOut = document.getElementById("calcUpsellOut");
  const calcLaborOut = document.getElementById("calcLaborOut");
  const barEnergy = document.getElementById("barEnergy");
  const barUpsell = document.getElementById("barUpsell");
  const barLabor = document.getElementById("barLabor");
  const calcHoursOut = document.getElementById("calcHoursOut");
  const calcTurnOut = document.getElementById("calcTurnOut");
  const calcCsatOut = document.getElementById("calcCsatOut");

  const TIER_CONFIG = {
    core: {
      label: "Automation Core",
      upsellRate: 0.032,
      laborPerRoomYear: 460,
      turnGain: "18% faster",
      csat: "+0.28 stars",
      costPerRoomMo: 18,
    },
    hybrid: {
      label: "Core + 24/7 Concierge",
      upsellRate: 0.048,
      laborPerRoomYear: 920,
      turnGain: "26% faster",
      csat: "+0.42 stars",
      costPerRoomMo: 29,
    },
    managed: {
      label: "Full Managed Ops",
      upsellRate: 0.062,
      laborPerRoomYear: 1380,
      turnGain: "34% faster",
      csat: "+0.56 stars",
      costPerRoomMo: 44,
    },
  };

  let activeTier = "hybrid";
  let lastCalcSnapshot = { rooms: 120, totalFormatted: "$294,800", tierLabel: "Core + 24/7 Concierge" };

  function formatUsd(num) {
    return "$" + Math.round(num).toLocaleString("en-US");
  }

  function updateCalculator() {
    if (!calcRooms || !calcAdr || !calcOccupancy) return;
    const rooms = Number(calcRooms.value);
    const adr = Number(calcAdr.value);
    const occ = Number(calcOccupancy.value) / 100;
    const cfg = TIER_CONFIG[activeTier];

    calcRoomsVal.textContent = `${rooms} rooms`;
    calcAdrVal.textContent = `$${adr} / night`;
    calcOccupancyVal.textContent = `${Math.round(occ * 100)}%`;

    // Hospitality unit economics model:
    // Energy savings: unoccupied/eco setback hours scale inversely with occupancy + base room efficiency
    const annualEnergy = rooms * (360 + (1 - occ) * 350);
    // Upsell lift: occupied room nights * ADR * contextual conversion rate
    const annualRoomRev = rooms * 365 * occ * adr;
    const annualUpsell = annualRoomRev * cfg.upsellRate;
    // Labor efficiency: front desk check-in automation + overnight concierge / housekeeping routing
    const annualLabor = rooms * cfg.laborPerRoomYear;

    const totalImpact = annualEnergy + annualUpsell + annualLabor;
    const annualPlatformCost = rooms * cfg.costPerRoomMo * 12;
    const roiMultiple = Math.max(2.1, totalImpact / annualPlatformCost);
    const paybackDays = Math.max(21, Math.round(365 / roiMultiple));
    const hoursSavedMo = Math.round(rooms * (activeTier === "core" ? 2.1 : activeTier === "hybrid" ? 3.4 : 4.7));

    calcTotalImpact.textContent = formatUsd(totalImpact);
    calcPaybackText.textContent = `Estimated ${roiMultiple.toFixed(1)}x ROI · Net payback in ~${paybackDays} days`;
    calcTierBadge.textContent = cfg.label;

    calcEnergyOut.textContent = `${formatUsd(annualEnergy)} / yr`;
    calcUpsellOut.textContent = `${formatUsd(annualUpsell)} / yr`;
    calcLaborOut.textContent = `${formatUsd(annualLabor)} / yr`;

    const maxComponent = Math.max(annualEnergy, annualUpsell, annualLabor, 1);
    barEnergy.style.width = `${Math.max(12, Math.round((annualEnergy / maxComponent) * 100))}%`;
    barUpsell.style.width = `${Math.max(12, Math.round((annualUpsell / maxComponent) * 100))}%`;
    barLabor.style.width = `${Math.max(12, Math.round((annualLabor / maxComponent) * 100))}%`;

    calcHoursOut.textContent = `${hoursSavedMo.toLocaleString("en-US")} hrs / mo`;
    calcTurnOut.textContent = cfg.turnGain;
    calcCsatOut.textContent = cfg.csat;

    lastCalcSnapshot = {
      rooms,
      totalFormatted: formatUsd(totalImpact),
      tierLabel: cfg.label,
    };
  }

  [calcRooms, calcAdr, calcOccupancy].forEach((input) => {
    if (input) input.addEventListener("input", updateCalculator);
  });

  tierPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      activeTier = pill.dataset.tier;
      tierPills.forEach((p) => p.classList.toggle("is-active", p === pill));
      updateCalculator();
    });
  });

  updateCalculator();

  // 8. Property Audit Request Modal
  const auditModal = document.getElementById("auditModal");
  const auditForm = document.getElementById("auditForm");
  const auditConfirmation = document.getElementById("auditConfirmation");
  const modalEstimateSummary = document.getElementById("modalEstimateSummary");
  const auditRoomsInput = document.getElementById("auditRooms");
  const confirmationCopy = document.getElementById("confirmationCopy");
  const confirmationBrief = document.getElementById("confirmationBrief");
  const copyBriefBtn = document.getElementById("copyBriefBtn");

  function openAuditModal() {
    if (!auditModal) return;
    if (modalEstimateSummary) {
      modalEstimateSummary.innerHTML = `Pre-loaded from your calculator: <strong>${lastCalcSnapshot.rooms} rooms</strong> (${escapeHtml(lastCalcSnapshot.tierLabel)}) &middot; Est. <strong>${lastCalcSnapshot.totalFormatted}/yr</strong> impact`;
    }
    if (auditRoomsInput) {
      auditRoomsInput.value = String(lastCalcSnapshot.rooms);
    }
    if (auditForm) auditForm.hidden = false;
    if (auditConfirmation) auditConfirmation.hidden = true;

    auditModal.hidden = false;
    auditModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    const firstInput = document.getElementById("auditHotelName");
    if (firstInput) firstInput.focus();
  }

  function closeAuditModal() {
    if (!auditModal) return;
    auditModal.hidden = true;
    auditModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-audit]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      if (trigger.tagName === "A") e.preventDefault();
      openAuditModal();
    });
  });

  ["closeAuditModal", "cancelAuditModal", "doneAuditModal"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", closeAuditModal);
  });

  if (auditModal) {
    auditModal.addEventListener("click", (e) => {
      if (e.target === auditModal) closeAuditModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && auditModal && !auditModal.hidden) {
      closeAuditModal();
    }
  });

  if (auditForm) {
    auditForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const hotel = document.getElementById("auditHotelName").value.trim();
      const contact = document.getElementById("auditContactName").value.trim();
      const email = document.getElementById("auditEmail").value.trim();
      const pms = document.getElementById("auditPms").value;
      const rooms = document.getElementById("auditRooms").value;
      const priority = document.getElementById("auditPriority").value;
      const notes = document.getElementById("auditNotes").value.trim() || "None specified";

      const refId = "VSP-" + Math.floor(100000 + Math.random() * 900000);
      const briefText = [
        `Reference ID : ${refId}`,
        `Property     : ${hotel} (${rooms} rooms)`,
        `Contact      : ${contact} <${email}>`,
        `Current PMS  : ${pms}`,
        `Scope        : ${priority}`,
        `ROI Estimate : ${lastCalcSnapshot.totalFormatted}/yr (${lastCalcSnapshot.tierLabel})`,
        `Notes        : ${notes}`,
      ].join("\n");

      confirmationCopy.textContent = `Thank you, ${contact}. Our hospitality solutions architect has generated reference ${refId} for ${hotel} and will send your PMS integration & 14-day rollout plan to ${email}.`;
      confirmationBrief.textContent = briefText;

      auditForm.hidden = true;
      auditConfirmation.hidden = false;
    });
  }

  if (copyBriefBtn && confirmationBrief) {
    copyBriefBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(confirmationBrief.textContent);
        copyBriefBtn.textContent = "Copied to Clipboard";
        setTimeout(() => {
          copyBriefBtn.textContent = "Copy Brief Summary";
        }, 2000);
      } catch {
        copyBriefBtn.textContent = "Select & Copy Above";
      }
    });
  }
})();
