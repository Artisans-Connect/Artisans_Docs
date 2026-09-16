# CraftMatch Location Tracking & Geolocation Consent (Ghana 2026)

**Effective Date:** 15 September 2026  
**Jurisdiction:** Republic of Ghana  
**Governing Laws:**
- Data Protection Act, 2012 (Act 843) — Sections 17–18 (Data Minimization, Lawful Basis)
- Cybersecurity Act, 2020 (Act 1038)

---

## 1. Purpose

CraftMatch uses real-time GPS location data to provide artisan arrival estimates, live job tracking, and distance-based matching. This document explains exactly what location data is collected, when tracking is active, who can see your location, and how you can control it.

---

## 2. What Location Data We Collect

| Data Point | Description |
|---|---|
| GPS Coordinates | Latitude and longitude from your device's GPS sensor |
| Location Accuracy | Accuracy radius in metres reported by the device |
| Timestamp | The exact date and time each location update was recorded |
| Device Speed | Speed in metres/second (used for ETA calculations) |
| Address Label | Ghana Post GPS digital address or text description of job site |

We do **not** collect:
- Location data from Wi-Fi network triangulation independent of GPS
- Location history when you are not actively engaged in a job
- Precise indoor positioning (floor, room)

---

## 3. When Tracking Is Active

Location tracking is **only active during specific job phases** and is never continuous or background:

| Job Status | Artisan Tracked? | Client Tracked? |
|---|---|---|
| Browsing / searching | ❌ No | ❌ No |
| Matching / dispatching | ✅ Yes (one-time location check for distance calculation) | ❌ No |
| `on_the_way` (artisan en route) | ✅ Yes (real-time updates for ETA) | ❌ No |
| `arrived` (artisan at job site) | ✅ Yes (arrival confirmation) | ❌ No |
| `in_progress` (work being done) | ✅ Yes (safety tracking) | ❌ No |
| Job completed / cancelled | ❌ No (tracking stops immediately) | ❌ No |
| App in background / closed | ❌ No | ❌ No |

### Key Rule
**Tracking stops automatically** the moment a job is completed, cancelled, or terminated. There is no residual background tracking.

---

## 4. Who Can See Your Location

| Viewer | What They See | When |
|---|---|---|
| **Matched Client** | Artisan's real-time location on map during active job | `on_the_way` through `in_progress` only |
| **CraftMatch Support** | Job location data for safety investigations or dispute evidence | Only upon filed safety report or dispute |
| **Ghana Police Service** | Location data disclosed only with valid legal request | Only with court order or lawful police request under Act 1038 |
| **Other Users** | Nothing — your location is never visible to unrelated users | Never |
| **Third Parties** | No location data is sold, shared, or monetized | Never |

---

## 5. How Location Data Is Used

Your location data is used for the following purposes only:

1. **Distance Matching:** Calculating Haversine distance between artisan and job site to find the nearest available worker (search radii: 5km → 10km → 15km → 25km)
2. **ETA Estimates:** Providing the Client with real-time artisan arrival time
3. **Live Tracking Map:** Displaying the artisan's position on the Client's tracking screen
4. **Safety:** Logging the artisan's last known location during active jobs in case of an emergency report
5. **Cancellation Compensation:** Calculating transit compensation at GH₵ 3.00/km based on actual travel distance
6. **Location Freshness:** Confirming the artisan's location is recent (within 15 minutes) before including them in dispatch (stale locations are excluded)

---

## 6. Data Retention & Deletion

| Data Type | Retention Period | After Retention |
|---|---|---|
| Real-time GPS coordinates during active job | **90 days** after job completion | Permanently deleted |
| Job location (address label, GPS point) | **24 months** (part of job record) | Anonymized |
| Matching distance calculations | **Not stored** (computed in-memory, discarded) | N/A |
| Safety incident location logs | **3 years** (regulatory requirement) | Permanently deleted |

You can request early deletion of your location history by contacting privacy@craftmatch.com. Jobs with active disputes or safety investigations cannot be deleted until the matter is resolved.

---

## 7. Your Rights & Controls

### 7.1 Right to Disable Location
You may revoke location permissions at any time through your device settings. However:
- **Artisans:** Without location access, you cannot be matched to nearby jobs, provide live tracking to clients, or receive dispatch requests. Your account remains active but you will not receive job opportunities.
- **Clients:** Location access is optional. Disabling it means you must manually enter your address instead of auto-detecting it.

### 7.2 Right to Access
Under Section 18 of the Data Protection Act (Act 843), you have the right to request a copy of all location data CraftMatch has stored about you. Submit requests to privacy@craftmatch.com; we will respond within **28 days**.

### 7.3 Right to Erasure
You may request deletion of your location data subject to the retention requirements above. Active dispute or safety investigation data is exempt from erasure until resolution.

---

## 8. Consent

By enabling location permissions on your device and accepting a job (Artisan) or posting a job (Client), you consent to the location data collection described in this document.

**This consent is:**
- Specific to the purposes listed in Section 5
- Revocable at any time (see Section 7.1)
- Separate from general Terms of Service consent

---

## 9. Contact

For location data inquiries or to exercise your rights:
- **Email:** privacy@craftmatch.com
- **Phone:** +233 025 724 3106
- **In-App:** Settings → Help Center → Privacy & Data
