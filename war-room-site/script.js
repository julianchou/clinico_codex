const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isExpanded));
    siteNav.classList.toggle("open", !isExpanded);
  });

  siteNav.addEventListener("click", event => {
    if (event.target instanceof HTMLElement && event.target.tagName === "A") {
      navToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("open");
    }
  });
}

const prototypeTabs = document.querySelectorAll(".prototype-tab");
const prototypePanels = document.querySelectorAll(".prototype-panel");

if (prototypeTabs.length && prototypePanels.length) {
  const activatePrototype = targetPanel => {
    prototypeTabs.forEach(tab => {
      const isActive = tab.dataset.panel === targetPanel;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
      if (isActive) {
        tab.focus({ preventScroll: true });
      }
    });

    prototypePanels.forEach(panel => {
      const isActive = panel.dataset.panel === targetPanel;
      panel.classList.toggle("active", isActive);
      if (isActive) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "true");
      }
    });
  };

  prototypeTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.panel;
      if (!target || tab.classList.contains("active")) return;
      activatePrototype(target);
    });

    tab.addEventListener("keydown", event => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      const target = tab.dataset.panel;
      if (!target) return;
      activatePrototype(target);
    });
  });
}

const workspaceTabs = document.querySelectorAll(".workspace-tab");
const workspacePanels = document.querySelectorAll(".workspace-panel");

if (workspaceTabs.length && workspacePanels.length) {
  const activateWorkspacePanel = targetPanel => {
    workspaceTabs.forEach(tab => {
      const isActive = tab.dataset.panel === targetPanel;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    workspacePanels.forEach(panel => {
      const isActive = panel.dataset.panel === targetPanel;
      panel.classList.toggle("active", isActive);
      if (isActive) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "true");
      }
    });
  };

  workspaceTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.panel;
      if (!target || tab.classList.contains("active")) return;
      activateWorkspacePanel(target);
    });

    tab.addEventListener("keydown", event => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      const target = tab.dataset.panel;
      if (!target) return;
      activateWorkspacePanel(target);
    });
  });
}

const scenarioButtons = document.querySelectorAll(".scenario-toggle .chip");
const scenarioNote = document.querySelector("[data-scenario-note]");
const scenarioBlocks = document.querySelectorAll("[data-scenario-block]");
const scenarioValueElements = document.querySelectorAll("[data-scenario-value]");
const scenarioTrendElements = document.querySelectorAll("[data-scenario-trend]");
const clockElement = document.querySelector("[data-clock]");

if (scenarioButtons.length) {
  const scenarioMessages = {
    today: "當前情境：今日營運 — 門市營運穩定，聚焦 VIP 追蹤與跨售。",
    campaign: "當前情境：活動高峰 — 線上線下同步促銷，需即時掌握庫存與成交。",
    support: "當前情境：售後高峰 — 工單量增加，優先確保 SLA 達成率與資源調度。"
  };

  let activeScenario = "today";

  const setScenario = scenario => {
    if (!(scenario in scenarioMessages)) {
      scenario = "today";
    }
    activeScenario = scenario;

    scenarioButtons.forEach(button => {
      const isActive = button.dataset.scenario === scenario;
      button.classList.toggle("active", isActive);
    });

    if (scenarioNote) {
      scenarioNote.textContent = scenarioMessages[scenario] ?? "";
    }

    scenarioBlocks.forEach(block => {
      const isActive = block.dataset.scenarioBlock === scenario;
      block.classList.toggle("active", isActive);
      if (isActive) {
        block.removeAttribute("hidden");
      } else {
        block.setAttribute("hidden", "true");
      }
    });

    scenarioValueElements.forEach(element => {
      const value = element.dataset[scenario];
      if (value !== undefined) {
        element.textContent = value;
      }
    });

    scenarioTrendElements.forEach(element => {
      const value = element.dataset[scenario];
      if (value !== undefined) {
        element.textContent = value;
      }
      const classKey = element.dataset[`${scenario}Class`];
      if (classKey) {
        element.classList.remove("up", "down", "stable");
        element.classList.add(classKey);
      }
    });
  };

  scenarioButtons.forEach(button => {
    button.addEventListener("click", () => {
      const scenario = button.dataset.scenario;
      if (!scenario || scenario === activeScenario) return;
      setScenario(scenario);
    });
  });

  setScenario(activeScenario);
}

const updateClock = () => {
  if (!clockElement) return;
  const now = new Date();
  const formatted = now.toLocaleString("zh-TW", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).replace(/\//g, "-");
  clockElement.textContent = formatted;
};

if (clockElement) {
  updateClock();
  setInterval(updateClock, 1000);
}
