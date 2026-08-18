# Architectural Design: Multi-Day & Multi-Session Bookings

This document outlines how extended bookings (jobs spanning multiple days or requiring multiple visits) can be integrated into the current CraftMatch architecture.

---

## 1. Target Scenarios

To design this effectively, we consider two common artisan workflows:

### Scenario A: The Full-Time Project (e.g., Mason building a wall for 10 days)
* **Frequency**: Consecutive daily visits.
* **Duration**: 8 hours per day for 10 days.
* **Artisan availability**: Blocked entirely for the duration of the project.
* **Billing**: Daily rate (e.g., GH₵ 150/day) or milestones (e.g., 30% start, 40% mid, 30% completion).

### Scenario B: The Multi-Visit Project (e.g., Carpenter installing wardrobes over 5 days)
* **Visit 1 (Day 1)**: Measurement and design layout (2 hours).
* **Visit 2 (Day 3)**: Delivery of materials and carcass assembly (4 hours).
* **Visit 3 (Day 5)**: Hinge mounting, doors, and final finishing (3 hours).
* **Artisan availability**: The artisan **must be free** to take other short ASAP jobs on Days 2 and 4, or even during the evenings of work days.

---

## 2. The Architectural Challenge

The current CraftMatch system has two rigid assumptions that conflict with these scenarios:

1. **The Active Job Constraint**: 
   The database enforces a unique index `one_active_worker_job_per_worker`. While a job is `matched`, `on_the_way`, `arrived`, or `in_progress`, that worker **cannot accept any other job** in the system.
   * If a carpenter is doing a 5-day wardrobe job, and the job status remains `in_progress` for all 5 days, they are blocked from doing any other work, even when they are home sleeping or waiting for materials.

2. **One-Shot Completion & Payment**:
   The current flow is binary: Job starts → Job ends → Single payment is released. There is no concept of daily payouts, material advances, or progress check-ins.

---

## 3. Proposed Solutions to Fit the App

Both proposed solutions leverage the **existing single-day scheduled booking capability** already implemented in the app. Rather than building a new scheduler from scratch, these approaches use the single-day booking flow as a modular building block.

### Approach 1: State-Based "Pause & Resume" (Recommended for MVP)
This approach keeps the single-day scheduled job framework but adds session control to it. Instead of changing the database schema, we introduce a new state to the job lifecycle: **`paused`** (or `session_ended`).

```
      [Arrived]
          │
          ▼
    [In Progress] ◄──────┐
          │              │
    (End of Day)     (Start of Day)
          │              │
          ▼              │
       [Paused] ─────────┘
          │
      (Job Done)
          │
          ▼
   [Pending Approval]
```

#### How it works:
- When the worker finishes for the day, they click **"End Session"** in the app.
- The backend changes the job status to `paused`.
- **Constraint Bypass**: Because `paused` is not in the list of active statuses for the `one_active_worker_job_per_worker` index, the worker is immediately freed up to receive or execute other jobs.
- The next morning, the worker clicks **"Resume Session"** (putting them back into `in_progress` and locking them to this job again).
- When the entire project is finished, they click **"Submit Final Completion"**.

#### Database Changes needed:
- Add `paused` to the `job_status` enum.
- Add a `job_sessions` table to track check-in and check-out times (useful for hourly/daily billing audit trails).

```sql
CREATE TABLE job_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid REFERENCES jobs(id) ON DELETE CASCADE,
  started_at timestamptz NOT NULL DEFAULT now(),
  ended_at timestamptz,
  hours_worked numeric(5,2),
  notes text
);
```

---

### Approach 2: Parent/Child Job Hierarchy (Best for Scale)
Instead of a single job that starts and stops, we represent the engagement as a **Project** containing multiple **Jobs**.

```
       [Parent Project]
       (Total Budget, Scope)
        /        |        \
       /         |         \
  [Session 1] [Session 2] [Session 3]
  (Day 1 Job) (Day 3 Job) (Day 5 Job)
```

#### How it works:
- The client posts a project (e.g., "Wardrobe Installation - 3 sessions").
- The system creates a parent `projects` entry and schedules three child entries in the `jobs` table, each pointing to the same worker and parent project.
- Each child job has its own specific `scheduled_for` date and behaves exactly like a standard single-session scheduled job.
- The worker is only locked during the hours they are actually working on a specific child job. Once child job 1 is completed, they are free until child job 2 starts.

#### Database Changes needed:
- Create a `projects` table (holds client, worker, total budget, overall status).
- Add a `project_id` foreign key to the `jobs` table.

---

## 4. Payment & Billing Integration

For multi-day jobs, paying everything at the end is risky for the worker (who needs to buy food or materials daily), and paying everything upfront is risky for the client.

### Milestone / Daily Escrow Release
If using **Approach 1 (Pause & Resume)**:
- At the end of each session, the worker inputs their hours or daily rate.
- The system can release a portion of the escrowed funds (e.g., GH₵ 150 daily payment) upon client approval of that day's session notes.

If using **Approach 2 (Parent/Child)**:
- Each child job has its own budget segment.
- As each child job is completed and approved, that segment of the payment is released to the worker.

---

## 5. UI/UX Changes in Flutter

### Client View
- **Job Creation**: The posting wizard adds a "Duration" step if the category supports projects. The client can select:
  - *Single Session* (ASAP/Scheduled)
  - *Multi-Day Project* (e.g., 5 days consecutive)
  - *Multi-Visit Project* (allows picking multiple specific dates/times)
- **Live Status**: Shows a timeline checklist (e.g., "Day 1 Complete", "Day 2 In Progress", "Day 3 Scheduled").

### Worker View
- **Active Workspace**: Instead of a simple "Complete" button, they see:
  - **"Pause (End for Today)"**
  - **"Submit Final Completion"**
- **History & Earnings**: Shows earnings breakdown per daily session.
