/**
 * RecessAir advice engine.
 * Maps official Hong Kong EPD Air Quality Health Index (AQHI) bands and
 * precautionary actions onto school-day outdoor activities.
 *
 * This module does not invent medical guidance. Action levels follow the
 * wording published by the Environmental Protection Department:
 * https://www.aqhi.gov.hk/en/health-advice/sub-health-advice.html
 *
 * Audiences used here:
 * - children: official "Children and the Elderly" column (default, because
 *   the app is for secondary-school students)
 * - illness: official "People with existing heart or respiratory illnesses"
 *   column (optional toggle, e.g. asthma)
 */

(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.RecessAirAdvice = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var BANDS = [
    { id: "low", min: 1, max: 3, labelEn: "Low", labelZh: "低", riskEn: "Low", riskZh: "低" },
    { id: "moderate", min: 4, max: 6, labelEn: "Moderate", labelZh: "中", riskEn: "Moderate", riskZh: "中" },
    { id: "high", min: 7, max: 7, labelEn: "High", labelZh: "高", riskEn: "High", riskZh: "高" },
    { id: "very-high", min: 8, max: 10, labelEn: "Very High", labelZh: "甚高", riskEn: "Very High", riskZh: "甚高" },
    { id: "serious", min: 11, max: 11, labelEn: "Serious", labelZh: "嚴重", riskEn: "Serious", riskZh: "嚴重" }
  ];

  /**
   * Parse an AQHI value from the official API (1–10 or "10+").
   * "10+" is represented internally as 11.
   */
  function parseAqhi(value) {
    if (value === null || value === undefined || value === "") return null;
    if (value === "10+" || value === "11" || value === 11) return 11;
    var n = typeof value === "number" ? value : Number(String(value).trim());
    if (!Number.isFinite(n) || n < 1) return null;
    if (n > 11) return 11;
    return n;
  }

  function formatAqhi(n) {
    if (n === null || n === undefined) return "–";
    return n >= 11 ? "10+" : String(n);
  }

  function bandFor(n) {
    var value = parseAqhi(n);
    if (value === null) return null;
    for (var i = 0; i < BANDS.length; i++) {
      if (value >= BANDS[i].min && value <= BANDS[i].max) return BANDS[i];
    }
    return BANDS[BANDS.length - 1];
  }

  /**
   * Official action level for a given audience.
   * go | go-watch | reduce | minimum | avoid
   */
  function actionLevel(n, audience) {
    var value = parseAqhi(n);
    if (value === null) return null;
    var who = audience === "illness" ? "illness" : "children";

    if (who === "illness") {
      if (value <= 3) return "go";
      if (value <= 6) return "go-watch";
      if (value === 7) return "reduce";
      if (value <= 10) return "minimum";
      return "avoid";
    }

    // Children and the elderly
    if (value <= 6) return "go";
    if (value === 7) return "reduce";
    if (value <= 10) return "minimum";
    return "avoid";
  }

  function officialAdvice(n, audience) {
    var value = parseAqhi(n);
    if (value === null) return null;
    var who = audience === "illness" ? "illness" : "children";
    var key;
    if (value <= 3) key = "1-3";
    else if (value <= 6) key = "4-6";
    else if (value === 7) key = "7";
    else if (value <= 10) key = "8-10";
    else key = "10+";
    return OFFICIAL[who][key];
  }

  var OFFICIAL = {
    children: {
      "1-3": {
        en: "No response action is required.",
        zh: "可如常活動。"
      },
      "4-6": {
        en: "No response action is required.",
        zh: "可如常活動。"
      },
      "7": {
        en: "Children and the elderly are advised to reduce outdoor physical exertion, and to reduce the time of their stay outdoors, especially in areas with heavy traffic.",
        zh: "兒童及長者應減少戶外體力消耗，以及減少在戶外逗留的時間，特別在交通繁忙地方。"
      },
      "8-10": {
        en: "Children and the elderly are advised to reduce to the minimum outdoor physical exertion, and to reduce to the minimum the time of their stay outdoors, especially in areas with heavy traffic.",
        zh: "兒童及長者應盡量減少戶外體力消耗，以及盡量減少在戶外逗留的時間，特別在交通繁忙地方。"
      },
      "10+": {
        en: "Children and the elderly are advised to avoid outdoor physical exertion, and to avoid staying outdoors, especially in areas with heavy traffic.",
        zh: "兒童及長者應避免戶外體力消耗，以及避免在戶外逗留，特別在交通繁忙地方。"
      }
    },
    illness: {
      "1-3": {
        en: "No response action is required.",
        zh: "可如常活動。"
      },
      "4-6": {
        en: "No response action is normally required. Individuals who are experiencing symptoms are advised to consider reducing outdoor physical exertion.",
        zh: "一般可如常活動，但個別出現症狀的人士應考慮減少戶外體力消耗。"
      },
      "7": {
        en: "People with existing heart or respiratory illnesses are advised to reduce outdoor physical exertion, and to reduce the time of their stay outdoors, especially in areas with heavy traffic. They should also seek advice from a medical doctor before participating in sport activities and take more breaks during physical activities.",
        zh: "心臟病或呼吸系統疾病患者應減少戶外體力消耗，以及減少在戶外逗留的時間，特別在交通繁忙地方。這類人士在參與體育活動前應諮詢醫生意見，在體能活動期間應多作歇息。"
      },
      "8-10": {
        en: "People with existing heart or respiratory illnesses are advised to reduce to the minimum outdoor physical exertion, and to reduce to the minimum the time of their stay outdoors, especially in areas with heavy traffic.",
        zh: "心臟病或呼吸系統疾病患者應盡量減少戶外體力消耗，以及盡量減少在戶外逗留的時間，特別在交通繁忙地方。"
      },
      "10+": {
        en: "People with existing heart or respiratory illnesses are advised to avoid outdoor physical exertion, and to avoid staying outdoors, especially in areas with heavy traffic.",
        zh: "心臟病或呼吸系統疾病患者應避免戶外體力消耗，以及避免在戶外逗留，特別在交通繁忙地方。"
      }
    }
  };

  var ACTIVITIES = ["commute", "recess", "pe", "training"];

  /**
   * School-day activity plan derived from the official action level.
   * Copy is short guidance, not a new medical standard.
   */
  function activityPlan(n, audience) {
    var level = actionLevel(n, audience);
    if (!level) return null;
    var extraSportsNote = audience === "illness" && parseAqhi(n) === 7;
    var plan = {};
    ACTIVITIES.forEach(function (id) {
      plan[id] = {
        id: id,
        level: level,
        trafficSensitive: id === "commute",
        seeDoctorBeforeSport: extraSportsNote && (id === "pe" || id === "training")
      };
    });
    return plan;
  }

  function summarizeCity(stations) {
    if (!stations || !stations.length) return null;
    var parsed = stations
      .map(function (s) {
        return { station: s.station, aqhi: parseAqhi(s.aqhi), raw: s };
      })
      .filter(function (s) {
        return s.aqhi !== null;
      });
    if (!parsed.length) return null;
    var worst = parsed.reduce(function (a, b) {
      return b.aqhi > a.aqhi ? b : a;
    });
    var best = parsed.reduce(function (a, b) {
      return b.aqhi < a.aqhi ? b : a;
    });
    var sum = parsed.reduce(function (acc, s) {
      return acc + s.aqhi;
    }, 0);
    return {
      count: parsed.length,
      worst: worst,
      best: best,
      average: sum / parsed.length
    };
  }

  return {
    BANDS: BANDS,
    ACTIVITIES: ACTIVITIES,
    parseAqhi: parseAqhi,
    formatAqhi: formatAqhi,
    bandFor: bandFor,
    actionLevel: actionLevel,
    officialAdvice: officialAdvice,
    activityPlan: activityPlan,
    summarizeCity: summarizeCity
  };
});
