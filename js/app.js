(function () {
  "use strict";

  var Advice = window.RecessAirAdvice;
  var Stations = window.RecessAirStations;
  var I18n = window.RecessAirI18n;

  var LIVE_URL = "https://dashboard.data.gov.hk/api/aqhi-individual?format=json";
  var SAMPLE_URL = "data/sample-aqhi.json";
  var STORAGE_KEY = "recessair-v1";

  var SCENARIOS = [
    { id: "live", aqhi: null },
    { id: "low", aqhi: 2, risk: "Low" },
    { id: "moderate", aqhi: 5, risk: "Moderate" },
    { id: "high", aqhi: 7, risk: "High" },
    { id: "very-high", aqhi: 9, risk: "Very High" },
    { id: "serious", aqhi: "10+", risk: "Serious" }
  ];

  var state = {
    lang: "zh",
    school: "Sha Tin",
    roadside: "",
    illness: false,
    source: "live",
    scenario: "live",
    liveRows: [],
    sampleRows: [],
    rows: [],
    error: null
  };

  function $(id) {
    return document.getElementById(id);
  }

  function loadSettings() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        if ((navigator.language || "").toLowerCase().startsWith("en")) state.lang = "en";
        return;
      }
      var saved = JSON.parse(raw);
      if (saved.lang === "en" || saved.lang === "zh") state.lang = saved.lang;
      if (saved.school) state.school = saved.school;
      if (typeof saved.roadside === "string") state.roadside = saved.roadside;
      state.illness = Boolean(saved.illness);
    } catch (e) {
      // Ignore unreadable local settings.
    }
  }

  function saveSettings() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        lang: state.lang,
        school: state.school,
        roadside: state.roadside,
        illness: state.illness
      })
    );
  }

  function t(key) {
    return I18n.t(state.lang, key);
  }

  function audience() {
    return state.illness ? "illness" : "children";
  }

  function rowFor(id) {
    for (var i = 0; i < state.rows.length; i++) {
      if (state.rows[i].station === id) return state.rows[i];
    }
    return null;
  }

  function formatTime(iso) {
    if (!iso) return "–";
    var d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return new Intl.DateTimeFormat(state.lang === "zh" ? "zh-HK" : "en-HK", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Hong_Kong"
    }).format(d) + (state.lang === "zh" ? "（香港時間）" : " (Hong Kong Time)");
  }

  function stationLabel(meta) {
    if (!meta) return "";
    return state.lang === "zh" ? meta.zh + " · " + meta.en : meta.en + " · " + meta.zh;
  }

  function fillSelects() {
    var school = $("school-select");
    var roadside = $("roadside-select");
    school.innerHTML = "";
    roadside.innerHTML = "";

    var none = document.createElement("option");
    none.value = "";
    none.textContent = t("none");
    roadside.appendChild(none);

    Stations.STATIONS.forEach(function (s) {
      var opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = stationLabel(s) + " · " + (s.type === "roadside" ? t("stationTypeRoadside") : t("stationTypeGeneral"));
      school.appendChild(opt.cloneNode(true));
      if (s.type === "roadside") roadside.appendChild(opt);
    });

    school.value = state.school;
    roadside.value = state.roadside;
  }

  function applyChrome() {
    document.documentElement.lang = state.lang === "zh" ? "zh-HK" : "en";
    $("app-name").textContent = t("appName");
    $("tagline").textContent = t("tagline");
    $("lang-btn").textContent = t("otherLang");
    $("choose-school").textContent = t("chooseSchool");
    $("choose-roadside").textContent = t("chooseRoadside");
    $("illness-text").textContent = t("illnessLabel");
    $("illness-help").textContent = t("illnessHelp");
    $("audience-note").textContent = state.illness ? "" : t("defaultAudience");
    $("audience-note").hidden = state.illness;
    $("plan-title").textContent = t("planTitle");
    $("official-title").textContent = t("officialTitle");
    $("city-title").textContent = t("cityTitle");
    $("how-title").textContent = t("howTitle");
    $("how-body").textContent = t("howBody");
    $("demo-title").textContent = t("demoTitle");
    $("demo-help").textContent = t("demoHelp");
    $("demo-live").textContent = t("demoLive");
    $("retry-btn").textContent = t("retry");
    $("disclaimer").textContent = t("disclaimer");
    $("footer-data").textContent = t("footerData");
    $("illness-input").checked = state.illness;
    fillSelects();
    renderDemoButtons();
  }

  function renderDemoButtons() {
    var host = $("demo-buttons");
    host.innerHTML = "";
    ["low", "moderate", "high", "very-high", "serious"].forEach(function (id) {
      var band = Advice.BANDS.filter(function (b) { return b.id === id; })[0];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.scenario = id;
      btn.setAttribute("aria-pressed", state.scenario === id ? "true" : "false");
      var scene = SCENARIOS.filter(function (s) { return s.id === id; })[0];
      btn.textContent = Advice.formatAqhi(Advice.parseAqhi(scene.aqhi)) + " · " + (state.lang === "zh" ? band.labelZh : band.labelEn);
      btn.addEventListener("click", function () {
        applyScenario(id);
      });
      host.appendChild(btn);
    });
  }

  function applyScenario(id) {
    state.scenario = id;
    if (id === "live") {
      state.rows = state.liveRows.length ? state.liveRows : state.sampleRows;
      state.source = state.liveRows.length ? "live" : "sample";
    } else {
      var scene = SCENARIOS.filter(function (s) { return s.id === id; })[0];
      state.source = "demo";
      state.rows = (state.liveRows.length ? state.liveRows : state.sampleRows).map(function (row) {
        return {
          station: row.station,
          aqhi: scene.aqhi,
          health_risk: scene.risk,
          publish_date: row.publish_date,
          demo: true
        };
      });
    }
    render();
  }

  function render() {
    applyChrome();
    var schoolRow = rowFor(state.school);
    var roadsideRow = state.roadside ? rowFor(state.roadside) : null;
    var stamp = $("stamp");
    var banner = $("banner");

    if (state.error && state.source !== "demo") {
      banner.hidden = false;
      $("banner-text").textContent = t("fetchError");
    } else {
      banner.hidden = true;
    }

    if (!schoolRow) {
      stamp.dataset.band = "";
      $("badge").textContent = "";
      $("aqhi-number").textContent = "–";
      $("risk-line").textContent = t("noStation");
      $("updated-line").textContent = "";
      $("plan").innerHTML = '<p class="empty">' + escapeHtml(t("noStation")) + "</p>";
      $("official-quote").textContent = "";
      $("official-source").textContent = "";
      renderCity();
      return;
    }

    var aqhi = Advice.parseAqhi(schoolRow.aqhi);
    var band = Advice.bandFor(aqhi);
    stamp.dataset.band = band ? band.id : "";
    $("aqhi-number").textContent = Advice.formatAqhi(aqhi);
    var badgeKey = state.source === "live" ? "live" : state.source === "demo" ? "demo" : "sample";
    $("badge").className = "badge " + badgeKey;
    $("badge").textContent = t(badgeKey);
    var riskLabel = state.lang === "zh" ? band.labelZh : band.labelEn;
    var meta = Stations.find(schoolRow.station);
    $("risk-line").innerHTML =
      '<span class="risk-part">' + escapeHtml(t("healthRisk")) + "</span> · " +
      '<span class="risk-part">' + escapeHtml(riskLabel) + "</span> · " +
      '<span class="station-inline">' + escapeHtml(stationLabel(meta)) + "</span>";
    $("updated-line").textContent = t("updated") + " · " + formatTime(schoolRow.publish_date);

    var official = Advice.officialAdvice(aqhi, audience());
    $("official-quote").textContent = official ? official[state.lang === "zh" ? "zh" : "en"] : "";
    $("official-source").innerHTML =
      t("officialSource") +
      ' · <a href="https://www.aqhi.gov.hk/en/health-advice/sub-health-advice.html" rel="noopener noreferrer">EN</a> / ' +
      '<a href="https://www.aqhi.gov.hk/tc/health-advice/sub-health-advice.html" rel="noopener noreferrer">中文</a>';

    renderPlan(aqhi, roadsideRow);
    renderCity();
    renderCompare(schoolRow, roadsideRow);
  }

  function renderPlan(aqhi, roadsideRow) {
    var plan = Advice.activityPlan(aqhi, audience());
    var host = $("plan");
    host.innerHTML = "";
    Advice.ACTIVITIES.forEach(function (id) {
      var item = plan[id];
      var article = document.createElement("article");
      article.className = "activity";
      var level = item.level;
      var label = t("levels." + level);
      var hint = t("levelHints." + level);
      if (id === "commute") hint += " " + t("trafficNote");
      if (item.seeDoctorBeforeSport) hint += " " + t("doctorNote");
      if (id === "commute" && roadsideRow) {
        var rBand = Advice.bandFor(roadsideRow.aqhi);
        var rMeta = Stations.find(roadsideRow.station);
        hint +=
          " " +
          stationLabel(rMeta) +
          " AQHI " +
          Advice.formatAqhi(Advice.parseAqhi(roadsideRow.aqhi)) +
          " · " +
          (state.lang === "zh" ? rBand.labelZh : rBand.labelEn) +
          ".";
      }
      article.innerHTML =
        "<h3>" +
        escapeHtml(t(id)) +
        '</h3><div class="level ' +
        level +
        '">' +
        escapeHtml(label) +
        '</div><p class="hint">' +
        escapeHtml(hint) +
        "</p>";
      host.appendChild(article);
    });
  }

  function renderCompare(schoolRow, roadsideRow) {
    var box = $("compare");
    if (!roadsideRow) {
      box.hidden = true;
      box.innerHTML = "";
      return;
    }
    box.hidden = false;
    var schoolAqhi = Advice.parseAqhi(schoolRow.aqhi);
    var roadAqhi = Advice.parseAqhi(roadsideRow.aqhi);
    var schoolMeta = Stations.find(schoolRow.station);
    var roadMeta = Stations.find(roadsideRow.station);
    box.innerHTML =
      "<h3>" +
      escapeHtml(t("compareTitle")) +
      "</h3><p>" +
      escapeHtml(stationLabel(schoolMeta)) +
      " · " +
      Advice.formatAqhi(schoolAqhi) +
      " → " +
      escapeHtml(stationLabel(roadMeta)) +
      " · " +
      Advice.formatAqhi(roadAqhi) +
      "</p>";
  }

  function renderCity() {
    var host = $("stations");
    host.innerHTML = "";
    var summary = Advice.summarizeCity(state.rows);
    if (summary) {
      var bestMeta = Stations.find(summary.best.station) || { en: summary.best.station, zh: summary.best.station };
      var worstMeta = Stations.find(summary.worst.station) || { en: summary.worst.station, zh: summary.worst.station };
      $("city-summary").textContent =
        t("best") +
        " " +
        stationLabel(bestMeta) +
        " " +
        Advice.formatAqhi(summary.best.aqhi) +
        " · " +
        t("worst") +
        " " +
        stationLabel(worstMeta) +
        " " +
        Advice.formatAqhi(summary.worst.aqhi);
    } else {
      $("city-summary").textContent = "";
    }

    function addGroup(title, list) {
      var label = document.createElement("div");
      label.className = "group-label";
      label.textContent = title;
      host.appendChild(label);
      list.forEach(function (meta) {
        var row = rowFor(meta.id);
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "station" + (meta.id === state.school ? " is-active" : "");
        var band = row ? Advice.bandFor(row.aqhi) : null;
        btn.dataset.band = band ? band.id : "";
        btn.innerHTML =
          '<div class="name">' +
          escapeHtml(state.lang === "zh" ? meta.zh : meta.en) +
          "</div><div class='meta'>" +
          escapeHtml(state.lang === "zh" ? meta.en : meta.zh) +
          '</div><div class="aqhi">' +
          (row ? Advice.formatAqhi(Advice.parseAqhi(row.aqhi)) : "–") +
          "</div>";
        btn.addEventListener("click", function () {
          state.school = meta.id;
          saveSettings();
          render();
        });
        host.appendChild(btn);
      });
    }

    addGroup(t("general"), Stations.general());
    addGroup(t("roadside"), Stations.roadside());
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function loadSample() {
    var res = await fetch(SAMPLE_URL);
    if (!res.ok) throw new Error("sample");
    state.sampleRows = await res.json();
  }

  async function loadLive() {
    var res = await fetch(LIVE_URL, { cache: "no-store" });
    if (!res.ok) throw new Error("live");
    var data = await res.json();
    if (!Array.isArray(data) || !data.length) throw new Error("empty");
    state.liveRows = data;
    state.rows = data;
    state.source = "live";
    state.scenario = "live";
    state.error = null;
  }

  async function boot() {
    loadSettings();
    $("lang-btn").addEventListener("click", function () {
      state.lang = state.lang === "zh" ? "en" : "zh";
      saveSettings();
      render();
    });
    $("school-select").addEventListener("change", function (e) {
      state.school = e.target.value;
      saveSettings();
      render();
    });
    $("roadside-select").addEventListener("change", function (e) {
      state.roadside = e.target.value;
      saveSettings();
      render();
    });
    $("illness-input").addEventListener("change", function (e) {
      state.illness = e.target.checked;
      saveSettings();
      render();
    });
    $("retry-btn").addEventListener("click", function () {
      refreshLive();
    });
    $("demo-live").addEventListener("click", function () {
      applyScenario("live");
    });

    try {
      await loadSample();
    } catch (e) {
      state.sampleRows = [];
    }

    await refreshLive();
  }

  async function refreshLive() {
    try {
      await loadLive();
    } catch (e) {
      state.error = e;
      state.rows = state.sampleRows;
      state.source = "sample";
      state.scenario = "live";
    }
    render();
  }

  boot();
})();
