# Notifications & Realtime Messaging Flow

CraftMatch uses a dual notification strategy combining **Firebase Cloud Messaging (FCM)** for background push notifications and **Supabase Realtime Pub/Sub** for active in-app state updates and messaging.

## Notification Architecture

```mermaid
sequenceDiagram
    autonumber
    participant Client as Flutter / Mobile Client (`artisansApp_frontend`)
    participant Backend as Express Backend API (`artisansApp_backend`)
    participant FCM as Firebase Cloud Messaging
    participant Realtime as Supabase Realtime Channels
    participant DB as Supabase Postgres DB

    Client->>Backend: POST /api/notifications/device-token (Register FCM Token)
    Backend->>DB: Store token in notification_devices and profiles.fcm_token
    
    Note over Backend: Event occurs (e.g. notifyWorkerNewJob, notifyJobMatched, notifyClientWorkerApplied)
    
    Backend->>DB: Insert record into notifications table
    Backend->>FCM: Send FCM Push Payload (high_importance_channel, APNs priority 10)
    FCM-->>Client: Push Notification Delivered with deep link route payload
    
    Backend->>Realtime: Broadcast payload to channel 'user-notifications:{userId}'
    Realtime-->>Client: Instant In-App Badge / Banner Update
```

## Mobile Deep-Link Route Mapping

| Notification Trigger | Mobile Deep-Link Route Payload | Recipient Role | FCM Priority |
| --- | --- | --- | --- |
| `notifyWorkerNewJob` | `worker_job_request` | Verified Artisans | High (`high_importance_channel`) |
| `notifyJobMatched` / `notifyWorkerOnTheWay` | `worker_active_booking` | Artisan | High |
| `notifyClientWorkerApplied` | `client_job_applicants` | Client (Customer) | Normal / High |
| `notifyWorkerApplicationAccepted` | `worker_active_booking` | Artisan | High |
| `notifyWorkerArrived` / `notifyJobStarted` | `client_live_tracking` | Client (Customer) | High |
| `notifyCompletionSubmitted` | `client_job_applicants` | Client (Customer) | High |
| `notifyChatMessage` | `chat_detail` | Counterparty | High |

## Supported API Endpoints

- `POST /api/notifications/device-token` (`src/routes/notifications.ts`): Registers or updates FCM device token.
- `GET /api/notifications/mine`: Fetches paginated in-app notification history for the authenticated user (`unread` count, timestamp, action URL).
- `PATCH /api/notifications/:id/read`: Marks individual notification as read.
- `POST /api/notifications/read-all`: Bulk marks all unread notifications as read.

## Owning Repositories
- **Client Handlers**: `artisansApp_frontend` ([`lib/services/notification_service.dart`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend))
- **Backend Dispatcher**: `artisansApp_backend` ([`src/routes/notifications.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/routes/notifications.ts), [`src/services/notifyService.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/notifyService.ts), [`src/services/notificationPayloads.ts`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend/src/services/notificationPayloads.ts))

