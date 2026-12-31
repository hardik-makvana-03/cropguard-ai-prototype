# CropGuard AI — Interactive Hackathon Prototype

![CropGuard AI — Satellite, weather, and field-level early pest warning for India's smallholders](assets/readme_hero.jpg)

**Live Demo:** https://hardik-makvana-03.github.io/cropguard-ai-prototype/

A working, bilingual (**English / ગુજરાતી**) web prototype for **CropGuard AI**, built for hackathon & Unstop submission by **Team CropGuard AI (Junagadh Agricultural University · CAET)**.

## What Works Live
1. **Farmer Radar (`Open-Meteo` Live Weather + Explainable Risk Engine)**
   - Real-time temperature, humidity, rainfall, and wind fetched from [Open-Meteo](https://open-meteo.com/) for Gujarat clusters (*Junagadh, Keshod, Khimpadar, Kadiyavad, Amreli, Rajkot*) — falls back automatically to an offline demo snapshot when no internet is available.
   - Transparent **Hybrid AI + Agronomy Rules** scoring combining Weather/Humidity (38%), Satellite NDVI Stress (24%), Crop Growth Stage (18%), and Nearby Verified Reports (20%).
   - Live **SVG Semi-Circle Gauge**, **14-Day Pest Pressure Outlook Chart** with hover tooltips and `46 Watch` / `70 High` thresholds, and **Top Crop-Stage Pest Threats**.
   - **What-If Signal Simulator:** Drag humidity, NDVI drop, or nearby reports during your pitch demo to watch the alert flip live between `LOW RISK` → `WATCH WINDOW` → `HIGH ALERT`.
2. **Photo Scout & Quick Triage**
   - Upload any real crop leaf photo (or select built-in sample cards), tick visible symptoms, and generate an **IPM-first triage plan**.
   - Submit cases straight into the **JAU Agronomist Review Queue** (live badge count increments across tabs).
3. **IPM Action Plan & Spray Saver**
   - Interactive, crop-specific checklist (*Scout → Mechanical Traps → Biological Neem/HaNPV → Escalate Last*) with live progress bar and **Estimated Spray Cost Protected / Acre**.
4. **Vernacular SMS & WhatsApp Alert Hub**
   - Dynamically generated **Gujarati & English** WhatsApp advisory card + **160-char feature-phone SMS** synced to your selected village, crop, stage, and risk score.
   - One-click **Copy Message**, **Preview in WhatsApp**, and **Closed-Loop Field Feedback** (*Confirmed Pest / No Pest Found / Need Expert Help*) that updates village risk immediately.
5. **FPO & District Surveillance Dashboard (B2B2C)**
   - Interactive **Junagadh Pilot Focus Map** (© OpenStreetMap contributors) with clickable cluster risk pins.
   - **Human-in-the-Loop Review Queue** where agronomists approve alerts or mark false alarms — updating *Expert-Confirmed Rate* and *Pending Reviews* live.
6. **One-Click Phone View Toggle**
   - Switch between desktop **FPO Command Center** and a realistic **Farmer Mobile App** frame directly from the top header.

## How to Run
Option A — **Local Python server (recommended):**
```bash
cd cropguard-ai-prototype
python -m http.server 8090
```
Open `http://127.0.0.1:8090/` in any browser.

Option B — **Direct open:** Double-click `index.html`.

## 60-Second Hackathon Demo Script
1. **Start on Farmer Radar** → show live Junagadh weather, `Watch Window`, explainable signal breakdown, and 14-day forecast chart.
2. **Drag Humidity to ~92% & NDVI Drop to -26%** → alert escalates live to `HIGH ALERT (3–7 days)`.
3. **Toggle `ગુજરાતી`** → entire interface & WhatsApp/SMS previews switch instantly for Saurashtra smallholders.
4. **Open Photo Triage** → generate IPM triage plan → click **Submit to JAU Agronomist Queue**.
5. **Open FPO Dashboard** → click **Khimpadar** on the map, then click **Approve Alert** on the new submission → watch `Pending Reviews` drop and `Expert-Confirmed Rate` climb!
6. **Toggle `Phone View`** → show the mobile-first farmer experience.

## Prototype Honesty Note
- **Live:** Weather & 7-day forecast via Open-Meteo API, risk scoring engine, bilingual UI, persistence (`localStorage`), feedback loop, and review queue workflow.
- **Simulated for Demo:** Satellite NDVI stress values and symptom-matching triage output (no trained production CV model claimed). Map base © OpenStreetMap contributors.

## Team (JAU · CAET)
Hardik Makvana (Tech & AI Lead) · Ankit (Data & Risk Models) · Priyanka (Crop Science & IPM) · Akshi (Field Outreach & FPOs)
