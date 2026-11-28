const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("path");
const fs = require("fs");

const Advice = require("../js/advice.js");
const Stations = require("../js/stations.js");

test("parses official AQHI values including 10+", () => {
  assert.equal(Advice.parseAqhi(4), 4);
  assert.equal(Advice.parseAqhi("7"), 7);
  assert.equal(Advice.parseAqhi("10+"), 11);
  assert.equal(Advice.formatAqhi(11), "10+");
  assert.equal(Advice.parseAqhi(""), null);
  assert.equal(Advice.parseAqhi("nope"), null);
});

test("maps values to official health-risk bands", () => {
  assert.equal(Advice.bandFor(1).id, "low");
  assert.equal(Advice.bandFor(3).id, "low");
  assert.equal(Advice.bandFor(4).id, "moderate");
  assert.equal(Advice.bandFor(6).id, "moderate");
  assert.equal(Advice.bandFor(7).id, "high");
  assert.equal(Advice.bandFor(8).id, "very-high");
  assert.equal(Advice.bandFor(10).id, "very-high");
  assert.equal(Advice.bandFor("10+").id, "serious");
});

test("children follow the official Children and the Elderly column", () => {
  assert.equal(Advice.actionLevel(6, "children"), "go");
  assert.equal(Advice.actionLevel(7, "children"), "reduce");
  assert.equal(Advice.actionLevel(9, "children"), "minimum");
  assert.equal(Advice.actionLevel("10+", "children"), "avoid");
});

test("illness toggle follows the official heart or respiratory column", () => {
  assert.equal(Advice.actionLevel(3, "illness"), "go");
  assert.equal(Advice.actionLevel(5, "illness"), "go-watch");
  assert.equal(Advice.actionLevel(7, "illness"), "reduce");
  assert.equal(Advice.actionLevel(8, "illness"), "minimum");
  assert.equal(Advice.actionLevel("10+", "illness"), "avoid");
});

test("official English and Chinese advice is quoted, not invented", () => {
  const highChildren = Advice.officialAdvice(7, "children");
  assert.match(highChildren.en, /Children and the elderly are advised to reduce outdoor physical exertion/);
  assert.match(highChildren.zh, /兒童及長者應減少戶外體力消耗/);

  const watch = Advice.officialAdvice(5, "illness");
  assert.match(watch.en, /experiencing symptoms/);
  assert.match(watch.zh, /出現症狀/);
});

test("school-day plan uses the same official action level for all activities", () => {
  const plan = Advice.activityPlan(9, "children");
  assert.equal(plan.commute.level, "minimum");
  assert.equal(plan.recess.level, "minimum");
  assert.equal(plan.pe.level, "minimum");
  assert.equal(plan.training.level, "minimum");
  assert.equal(plan.commute.trafficSensitive, true);
  assert.equal(plan.pe.seeDoctorBeforeSport, false);
});

test("illness at AQHI 7 adds the official see-a-doctor note for sport", () => {
  const plan = Advice.activityPlan(7, "illness");
  assert.equal(plan.pe.seeDoctorBeforeSport, true);
  assert.equal(plan.training.seeDoctorBeforeSport, true);
  assert.equal(plan.recess.seeDoctorBeforeSport, false);
});

test("sample snapshot covers every official station id", () => {
  const samplePath = path.join(__dirname, "../data/sample-aqhi.json");
  const sample = JSON.parse(fs.readFileSync(samplePath, "utf8"));
  const sampleIds = new Set(sample.map((row) => row.station));
  for (const station of Stations.STATIONS) {
    assert.ok(sampleIds.has(station.id), "missing station " + station.id);
  }
  assert.equal(Stations.roadside().length, 3);
});

test("city summary finds lowest and highest readings", () => {
  const summary = Advice.summarizeCity([
    { station: "Sha Tin", aqhi: 3 },
    { station: "Mong Kok", aqhi: 7 },
    { station: "Tung Chung", aqhi: "10+" }
  ]);
  assert.equal(summary.best.station, "Sha Tin");
  assert.equal(summary.worst.station, "Tung Chung");
  assert.equal(summary.worst.aqhi, 11);
});
