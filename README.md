# RecessAir / 小息空氣

A bilingual (English and Traditional Chinese) web app for Hong Kong secondary-school students. It reads the official Air Quality Health Index (AQHI) and turns it into a simple school-day plan for:

- walking to and from school
- outdoor recess
- PE / sports lessons
- after-school outdoor training

This is a student hackathon prototype for [GenHacks](https://genhacks-open.devpost.com/). It is not medical advice.

## Why this project

Hong Kong already publishes excellent official AQHI data and health advice. What students usually see is a number and a risk label. RecessAir keeps the official wording, then maps that advice onto the parts of a school day that actually change: the commute, recess, PE, and training.

It is designed for one student to finish and demo. It uses a public government API, works in a browser, and does not need an account, a paid service, or hardware.

Suggested GenHacks track: **Healthcare & Environmental**.

## What actually works today

- Live AQHI from the official data.gov.hk city-dashboard feed (`access-control-allow-origin: *`, so the browser can call it directly).
- Fallback to a bundled snapshot if the live feed is down, clearly labelled as sample data.
- Choice of any official general or roadside monitoring station, plus an optional roadside station for a busy commute.
- Advice for the official “Children and the Elderly” column by default, because the users are students.
- Optional toggle for the official “heart or respiratory illnesses” column (for example asthma).
- English / 繁體中文 switch, with a preferred station remembered in `localStorage`.
- Demo scenarios for AQHI bands 1–3, 4–6, 7, 8–10, and 10+, clearly labelled so you can show every advice level even if the real reading that day is only Moderate.
- Unit tests for AQHI parsing and official action-level mapping.

What is not included yet: a recorded demo video, a public GitHub repository, or a Devpost submission. Those need the participant’s own accounts. See `NOTES.md`.

## How to run

You only need a recent browser. Because the app loads local JSON, open it through a simple local server rather than a `file://` URL.

```bash
cd /workspace/genhacks-2026
python3 -m http.server 8000
```

Then open http://127.0.0.1:8000/

To run the tests:

```bash
cd /workspace/genhacks-2026
node --test tests/advice.test.js
```

## How the advice works

The app does not invent medical rules. It classifies the official AQHI value into the published bands and applies the Environmental Protection Department’s precautionary actions:

| AQHI | Risk | Students (children column) | Heart or respiratory illness column |
| --- | --- | --- | --- |
| 1–3 | Low | No response action required | No response action required |
| 4–6 | Moderate | No response action required | Usually no action; consider reducing exertion if symptoms appear |
| 7 | High | Reduce outdoor exertion and time outdoors, especially near heavy traffic | Same, plus seek a doctor’s advice before sport and take more breaks |
| 8–10 | Very High | Reduce outdoor exertion and time outdoors to the minimum | Same official minimum-exertion advice |
| 10+ | Serious | Avoid outdoor physical exertion and avoid staying outdoors | Same official avoid-outdoors advice |

Sources:

- Official advice (English): https://www.aqhi.gov.hk/en/health-advice/sub-health-advice.html
- Official advice (中文): https://www.aqhi.gov.hk/tc/health-advice/sub-health-advice.html
- Live data: https://dashboard.data.gov.hk/api/aqhi-individual?format=json
- Dataset page: https://data.gov.hk/en-data/dataset/hk-dpo-datagovhk2-city-dashboard-aqhi

## Tools used

- HTML, CSS, and vanilla JavaScript (no framework, no build step)
- Node.js built-in test runner
- Official Hong Kong government AQHI open data
- AI assistance was used to help write and test this prototype. The data source, official advice wording, and the running behaviour above should be taken as the source of truth.

## Disclaimer

RecessAir restates published EPD advice for school-day activities. It is not medical advice and does not replace a doctor, a parent, or a school. If you are in doubt or feel unwell, seek medical advice.
