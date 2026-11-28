/**
 * Official EPD Air Quality Monitoring stations used by the
 * data.gov.hk city-dashboard AQHI feed.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.RecessAirStations = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var STATIONS = [
    { id: "Central/Western", en: "Central/Western", zh: "中西區", type: "general", areaEn: "Hong Kong Island", areaZh: "香港島" },
    { id: "Eastern", en: "Eastern", zh: "東區", type: "general", areaEn: "Hong Kong Island", areaZh: "香港島" },
    { id: "Southern", en: "Southern", zh: "南區", type: "general", areaEn: "Hong Kong Island", areaZh: "香港島" },
    { id: "Causeway Bay", en: "Causeway Bay", zh: "銅鑼灣", type: "roadside", areaEn: "Hong Kong Island", areaZh: "香港島" },
    { id: "Central", en: "Central", zh: "中環", type: "roadside", areaEn: "Hong Kong Island", areaZh: "香港島" },
    { id: "Kwun Tong", en: "Kwun Tong", zh: "觀塘", type: "general", areaEn: "Kowloon", areaZh: "九龍" },
    { id: "Sham Shui Po", en: "Sham Shui Po", zh: "深水埗", type: "general", areaEn: "Kowloon", areaZh: "九龍" },
    { id: "Kwai Chung", en: "Kwai Chung", zh: "葵涌", type: "general", areaEn: "New Territories", areaZh: "新界" },
    { id: "Mong Kok", en: "Mong Kok", zh: "旺角", type: "roadside", areaEn: "Kowloon", areaZh: "九龍" },
    { id: "Tseung Kwan O", en: "Tseung Kwan O", zh: "將軍澳", type: "general", areaEn: "New Territories", areaZh: "新界" },
    { id: "Tsuen Wan", en: "Tsuen Wan", zh: "荃灣", type: "general", areaEn: "New Territories", areaZh: "新界" },
    { id: "Yuen Long", en: "Yuen Long", zh: "元朗", type: "general", areaEn: "New Territories", areaZh: "新界" },
    { id: "Tuen Mun", en: "Tuen Mun", zh: "屯門", type: "general", areaEn: "New Territories", areaZh: "新界" },
    { id: "Tung Chung", en: "Tung Chung", zh: "東涌", type: "general", areaEn: "New Territories", areaZh: "新界" },
    { id: "Tai Po", en: "Tai Po", zh: "大埔", type: "general", areaEn: "New Territories", areaZh: "新界" },
    { id: "Sha Tin", en: "Sha Tin", zh: "沙田", type: "general", areaEn: "New Territories", areaZh: "新界" },
    { id: "North", en: "North", zh: "北區", type: "general", areaEn: "New Territories", areaZh: "新界" },
    { id: "Tap Mun", en: "Tap Mun", zh: "塔門", type: "general", areaEn: "New Territories", areaZh: "新界" }
  ];

  function find(id) {
    for (var i = 0; i < STATIONS.length; i++) {
      if (STATIONS[i].id === id) return STATIONS[i];
    }
    return null;
  }

  function general() {
    return STATIONS.filter(function (s) { return s.type === "general"; });
  }

  function roadside() {
    return STATIONS.filter(function (s) { return s.type === "roadside"; });
  }

  return {
    STATIONS: STATIONS,
    find: find,
    general: general,
    roadside: roadside
  };
});
