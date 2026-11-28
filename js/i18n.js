(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.RecessAirI18n = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var STRINGS = {
    en: {
      langName: "English",
      otherLang: "中文",
      appName: "RecessAir",
      tagline: "Official Hong Kong air quality, turned into a school-day outdoor plan.",
      live: "Live official data",
      sample: "Sample data",
      demo: "Demo scenario",
      updated: "Published",
      chooseSchool: "School area",
      chooseRoadside: "Commute roadside station (optional)",
      none: "None",
      illnessLabel: "I have a heart or respiratory illness (for example asthma)",
      illnessHelp: "Uses the official EPD advice column for people with existing heart or respiratory illnesses.",
      defaultAudience: "Advice follows the official EPD column for children and the elderly, because this tool is for students.",
      cityTitle: "All monitoring stations",
      general: "General stations",
      roadside: "Roadside stations",
      officialTitle: "Official EPD advice",
      officialSource: "Source: Environmental Protection Department, Recommended Precautionary Actions",
      planTitle: "Today’s school-day plan",
      commute: "Walking to and from school",
      recess: "Outdoor recess",
      pe: "PE / sports lesson",
      training: "After-school outdoor training",
      levels: {
        go: "Go ahead",
        "go-watch": "Usually fine — ease off if you have symptoms",
        reduce: "Reduce intensity and time outdoors",
        minimum: "Keep outdoor exertion to the minimum",
        avoid: "Avoid outdoor physical activity"
      },
      levelHints: {
        go: "Official advice: no response action is required.",
        "go-watch": "Official advice: normally no action, but consider reducing outdoor exertion if you have symptoms.",
        reduce: "Official advice: reduce outdoor physical exertion and time outdoors, especially near heavy traffic. Take more breaks.",
        minimum: "Official advice: reduce outdoor physical exertion and time outdoors to the minimum, especially near heavy traffic.",
        avoid: "Official advice: avoid outdoor physical exertion and avoid staying outdoors, especially near heavy traffic."
      },
      trafficNote: "Official advice highlights areas with heavy traffic. A roadside reading can be a better guide for a busy commute.",
      doctorNote: "Official advice: seek advice from a medical doctor before sport, and take more breaks.",
      compareTitle: "School area vs roadside commute",
      noStation: "Choose the monitoring station closest to your school to see today’s plan.",
      fetchError: "Could not load live AQHI data. Showing bundled sample readings instead.",
      retry: "Try live data again",
      demoTitle: "Try a sample day",
      demoHelp: "Today’s real reading may be moderate. These official-style sample days let you see how the plan changes at every AQHI band. They are clearly labelled and are not live data.",
      demoLive: "Back to live data",
      disclaimer: "RecessAir is a student project. It restates published EPD AQHI advice for school-day activities. It is not medical advice and does not replace a doctor, a parent, or your school. Health effects vary; if you are in doubt or feel unwell, seek medical advice. Data comes from the Hong Kong government’s open AQHI feed and may lag or be unavailable.",
      footerData: "AQHI data: data.gov.hk city dashboard feed, Environmental Protection Department.",
      howTitle: "How to read this",
      howBody: "Hong Kong reports air quality with the Air Quality Health Index (AQHI), from 1 to 10+. RecessAir applies the official advice for children to four parts of a school day: the walk to school, recess, PE, and after-school training.",
      worst: "Highest now",
      best: "Lowest now",
      stationTypeGeneral: "General",
      stationTypeRoadside: "Roadside",
      healthRisk: "Health risk"
    },
    zh: {
      langName: "中文",
      otherLang: "English",
      appName: "小息空氣",
      tagline: "把香港官方空氣質素健康指數，變成清楚的校園戶外安排。",
      live: "官方即時數據",
      sample: "樣本數據",
      demo: "示範情境",
      updated: "發布時間",
      chooseSchool: "學校附近監測站",
      chooseRoadside: "上學路段路邊站（可選）",
      none: "不選用",
      illnessLabel: "我有心臟病或呼吸系統疾病（例如哮喘）",
      illnessHelp: "會改用環保署「心臟病或呼吸系統疾病患者」一欄的官方建議。",
      defaultAudience: "本工具面向學生，因此預設採用環保署「兒童及長者」一欄的官方建議。",
      cityTitle: "全港監測站",
      general: "一般監測站",
      roadside: "路邊監測站",
      officialTitle: "環保署官方建議",
      officialSource: "資料來源：環境保護署《建議採取的預防措施》",
      planTitle: "今日校園戶外安排",
      commute: "步行上學／放學",
      recess: "戶外小息",
      pe: "體育課",
      training: "課後戶外訓練",
      levels: {
        go: "可以如常",
        "go-watch": "一般可如常，有症狀則減少",
        reduce: "減少強度和戶外時間",
        minimum: "盡量減少戶外體力消耗",
        avoid: "避免戶外體力活動"
      },
      levelHints: {
        go: "官方建議：可如常活動。",
        "go-watch": "官方建議：一般可如常活動，但出現症狀時應考慮減少戶外體力消耗。",
        reduce: "官方建議：減少戶外體力消耗，以及減少在戶外逗留的時間，特別在交通繁忙地方。應多作歇息。",
        minimum: "官方建議：盡量減少戶外體力消耗，以及盡量減少在戶外逗留的時間，特別在交通繁忙地方。",
        avoid: "官方建議：避免戶外體力消耗，以及避免在戶外逗留，特別在交通繁忙地方。"
      },
      trafficNote: "官方建議特別提到交通繁忙地方。若步行路線較繁忙，路邊監測站的讀數可能更參考價值。",
      doctorNote: "官方建議：參與體育活動前應諮詢醫生意見，並在活動期間多作歇息。",
      compareTitle: "學校附近與路邊上學路段比較",
      noStation: "請先選擇最接近學校的監測站，以查看今日安排。",
      fetchError: "未能載入即時空氣質素數據，已改為顯示附帶的樣本讀數。",
      retry: "重新嘗試即時數據",
      demoTitle: "試看不同空氣質素日",
      demoHelp: "今天的真實讀數可能只是「中」。這些按官方分級準備的樣本日，方便查看每一級建議如何改變。它們會清楚標示，並不是即時數據。",
      demoLive: "返回即時數據",
      disclaimer: "「小息空氣」是學生習作，只是把環保署已公布的空氣質素健康指數建議，對應到校園日常活動。本工具不是醫療建議，也不能取代醫生、家長或學校的決定。空氣污染對不同人士的影響不一；如有疑問或感到不適，應徵詢醫生意見。數據來自香港政府開放的空氣質素健康指數資料，或會延遲或未能提供。",
      footerData: "空氣質素數據：data.gov.hk 城市儀表板，環境保護署。",
      howTitle: "如何閱讀",
      howBody: "香港以空氣質素健康指數（1 至 10+）報告空氣質素。小息空氣把官方給兒童的建議，對應到校園一天的四個部分：上學路、小息、體育課和課後訓練。",
      worst: "目前最高",
      best: "目前最低",
      stationTypeGeneral: "一般",
      stationTypeRoadside: "路邊",
      healthRisk: "健康風險"
    }
  };

  function t(lang, key) {
    var parts = key.split(".");
    var node = STRINGS[lang] || STRINGS.en;
    for (var i = 0; i < parts.length; i++) {
      node = node ? node[parts[i]] : undefined;
    }
    if (node === undefined) {
      node = STRINGS.en;
      for (var j = 0; j < parts.length; j++) {
        node = node ? node[parts[j]] : undefined;
      }
    }
    return node === undefined ? key : node;
  }

  return { STRINGS: STRINGS, t: t };
});
