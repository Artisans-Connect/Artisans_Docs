# CraftMatch Third-Party Services & Open-Source Attributions (Ghana 2026)

**Effective Date:** 15 September 2026  
**Jurisdiction:** Republic of Ghana  
**Governing Laws:**  
- Data Protection Act, 2012 (Act 843) — Section 20 (Data Processors & Third-Party Transfers)  
- Copyright Act, 2005 (Act 690) — Open-Source Software Licensing Compliance  

---

## 1. Overview

CraftMatch relies on world-class cloud infrastructure, payment gateways, identity verification providers, and open-source software libraries to deliver a secure, scalable platform. This document discloses all third-party services and software attributions in compliance with Ghana's Data Protection Act 843 and open-source license agreements.

---

## 2. Infrastructure & Data Processors

The table below lists all third-party service providers acting as Data Processors for CraftMatch:

| Service Provider | Role & Function | Data Transmitted / Processed | Privacy Policy & Compliance |
|---|---|---|---|
| **Paystack Payment Limited** | BoG-Licensed Payment Service Provider (PSP) | Mobile Money numbers, transaction amounts, settlement hashes | [Paystack Privacy Policy](https://paystack.com/terms) (Act 987 Compliant) |
| **Smile ID** | Identity & Ghana Card Verification Gateway | Ghana Card PIN, live facial liveness portraits | [Smile ID Privacy](https://usesmileid.com/privacy-policy) (DPC Registered) |
| **Supabase Inc.** | Core Cloud Database & Authentication | User account metadata, job records, encrypted auth tokens | [Supabase Privacy Policy](https://supabase.com/privacy) (SOC2 Type II) |
| **Google Firebase (FCM)** | Real-Time Push Notifications | FCM device tokens, notification payloads | [Firebase Privacy](https://firebase.google.com/support/privacy) |
| **Google Maps Platform** | Geolocation, Geocoding & Address Mapping | Anonymized GPS coordinates, location queries | [Google Maps Terms](https://cloud.google.com/maps-platform/terms) |
| **Google Gemini AI** | Smart Search, Intent Parsing & Job Matching | Anonymized search queries, trade categories | [Google AI Privacy](https://policies.google.com/privacy) |

---

## 3. AI / Machine Learning Disclosure

CraftMatch utilizes **Google Gemini AI** to power natural-language trade search, automated job categorization, and smart artisan-client matching.

> [!NOTE]
> **AI Data Handling:**  
> Search queries sent to Gemini AI are anonymized. **No personal identifying information (PII), Ghana Card PINs, live selfies, or full street addresses** are ever transmitted to or processed by AI language models. AI models are not used to make binding legal or credit decisions about users.

---

## 4. Open-Source Software Attributions

CraftMatch is built using open-source software tools and libraries under permissive licenses (MIT, BSD-3-Clause, Apache 2.0).

### A. Mobile Application (Flutter / Dart)
- **Flutter Framework:** Copyright Google LLC. Licensed under the BSD 3-Clause License.
- **Provider & Riverpod:** Copyright Remi Rousselet. Licensed under the MIT License.
- **HTTP & Dio:** Copyright Dart Project Authors / Flutter Community. Licensed under the MIT/BSD Licenses.
- **Geolocator & LatLong2:** Copyright Baseflow. Licensed under the MIT License.

### B. Backend API (Node.js / Express / TypeScript)
- **Express.js:** Copyright StrongLoop, Inc. / Node.js Foundation. Licensed under the MIT License.
- **Mongoose / MongoDB:** Copyright Automattic Inc. Licensed under the MIT License.
- **JSONWebToken (JWT):** Copyright Auth0. Licensed under the MIT License.

### C. Verification Portal (React / TypeScript)
- **React.js & React DOM:** Copyright Meta Platforms, Inc. Licensed under the MIT License.
- **Vite:** Copyright Evan You & Vite Contributors. Licensed under the MIT License.
- **Tailwind CSS:** Copyright Tailwind Labs Inc. Licensed under the MIT License.

---

## 5. Map & Geolocation Data Notices

Map data provided by Google Maps Platform is subject to Google's Terms of Service and Privacy Policy. Reverse geocoding and Haversine distance calculations are processed locally within CraftMatch systems using open spatial libraries.
