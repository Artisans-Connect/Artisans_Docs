# CraftMatch Customer Booking Lifecycle

```eraser
Draft [label: "1. Customer Starts Wizard"]
Open [label: "2. Job Posted with Idempotency Key"]
Matched [label: "3. Quote Accepted (20% Escrow Deposit)"]
InProgress [label: "4. Work Active (GPS Tracking)"]
WorkDonePending [label: "5. Work Proof Uploaded"]
Completed [label: "6. Customer Approves Completion"]
Paid [label: "7. Escrow Released (90% Artisan, 10% Take Rate)"]

Draft > Open > Matched > InProgress > WorkDonePending > Completed > Paid
```
