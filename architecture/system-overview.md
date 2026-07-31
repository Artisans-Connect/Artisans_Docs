# System Overview

CraftMatch is a multi-repository platform. The shared architecture should be documented here, while implementation details stay in the repo that owns the code.

## Major surfaces

| Surface | Role |
| --- | --- |
| Backend API | Owns server-side API behavior, Supabase access, auth-related enforcement, jobs, and notifications. |
| Web frontend | Owns the browser-facing customer/artisan experience implemented in the frontend repo. |
| Mobile app | Owns the Expo/React Native mobile experience and mobile device integrations. |
| Verification portal | Owns verification/admin workflows and review-facing UI. |

## Documentation boundary

This file should explain how the system fits together. For implementation details, link to the generated wiki in the owning repository.
