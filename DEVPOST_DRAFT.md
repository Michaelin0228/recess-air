# Devpost project page draft (not submitted)

Use this as a starting draft only. Do not submit until eligibility, parental consent, a public repository, and a real demo video are ready. See `NOTES.md`.

## Project name

RecessAir / 小息空氣

## Track

Healthcare & Environmental

## Tagline / elevator pitch

Official Hong Kong air quality, turned into a clear school-day plan for walking to school, recess, PE, and after-school training.

## What it does

Hong Kong students already live with the Air Quality Health Index, but a number like “5 · Moderate” does not by itself answer the questions that come up in a school day: Can I walk the busy road to school? Should recess stay outdoors? Is PE or after-school training still a good idea?

RecessAir is a bilingual (English and Traditional Chinese) web app that:

- loads live official AQHI readings for all general and roadside monitoring stations
- lets a student pick the station nearest their school, and optionally a roadside station for a traffic-heavy commute
- applies the official Environmental Protection Department advice for children (or, with a toggle, the column for people with heart or respiratory illnesses such as asthma)
- turns that advice into a four-part school-day plan, while also showing the official wording and a link to the source
- includes clearly labelled sample days so anyone can see how the plan changes at every AQHI band, even if today’s real reading is only Moderate

It does not invent medical rules, require an account, or claim to replace a doctor, a parent, or a school.

## How I built it

This is an individual student project, built after GenHacks submissions opened. It is a static web app in HTML, CSS, and vanilla JavaScript, with no framework and no build step.

The browser fetches the official data.gov.hk AQHI city-dashboard API directly. If that request fails, the app falls back to a bundled snapshot and labels it as sample data. The advice engine is a small, tested JavaScript module that maps official AQHI bands onto the published precautionary actions, then onto four school-day activities. A preferred language, school station, commute station, and illness toggle are stored only in the browser.

## Tools and APIs

- HTML, CSS, vanilla JavaScript
- Node.js built-in test runner
- data.gov.hk / Environmental Protection Department AQHI open data
  https://dashboard.data.gov.hk/api/aqhi-individual?format=json
- Official EPD precautionary actions
  https://www.aqhi.gov.hk/en/health-advice/sub-health-advice.html
- AI assistance was used to help write and test the prototype. Official data and official advice wording were not replaced by generated medical rules.

## What I learned

Official public data is already trusted in Hong Kong; the useful work was translation into a student’s day, without over-claiming. Keeping the official wording next to the school-day plan made the app more honest and easier to explain. Roadside stations matter for commutes, and a clearly labelled demo mode matters when a live reading happens to be mild on judging day.

## Challenges

The main product challenge was not fetching the data, but refusing to invent advice. Every action level is mapped from the published EPD table. Another challenge is that a real submission still needs a public repository and a short demo video, which require the participant’s own accounts and, for a minor using Devpost, parental or guardian consent.

## Built during the hackathon

Yes. Work on this prototype started on 28 November 2026, after the official GenHacks build window opened on 1 November 2026.

## Try it

After the public repository is published, add:

- GitHub repo URL
- Live demo URL, if one is hosted
- Demo video URL (YouTube or Vimeo, embedding enabled, up to 3 minutes, showing the app actually running)
