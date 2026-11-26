# Payment inspection map

Paths below are relative to backend/. P denotes services/transactionService.js (processPayment), V denotes services/validationService.js (validatePayment), and F denotes services/fraudScreeningService.js (screenPayment). Money conversion lives in utils/money.js.

| Rule | Lines | Inspection point |
|---|---|---|
| R1 | P14–15, V4–5 | Request shape |
| R2 | P14–15, V6–13 | Identifiers in student, device, merchant order |
| R3 | P14–15, V14–15 | Positive amount and precise paise conversion |
| R4 | P14–15, V16–25 | Required arrays and optional history/time |
| R5 | P23–28 | Registered student and merchant |
| R6 | P29–59 | Device ownership, merchant status, wallet eligibility, sufficient balance and failed result |
| R7 | P52–60 | Preserve input and debit a copied wallet on success |
| R8 | P61, F3–27 | Screen successful payments and link one alert per indicator |

| TDR cases | Implementation location |
|---|---|
| TP-01, TP-02, TP-03 | P41–68, including transaction fields and immutable wallet |
| TP-04, TP-05, TP-06 | V6–13 |
| TP-07, TP-08, TP-09 | V14–15, money.js |
| TP-10 | V4–5 |
| TP-11 | V16–18 |
| TP-12, TP-13 | P23–28 |
| TP-14, TP-15, TP-16 | P29–39, P52–59 |
| TP-17, TP-18 | P40, P52–60 |
| TP-19, TP-20 | F9–10, F22–27 |
| TP-21, TP-22, TP-23 | F11–21 |
| TP-24 | F9–27 |
| TP-25 | P52–61 |
| TP-26 | V6–15 |
| TP-27 | P33–34, P60, money.js |
| TP-28 | P1–69, V1–27, F1–28 |

Source inspection only. Students author the official tests and obtain instructor timestamp verification before execution. Transfer line references to the IR manually. Keep signatures, timestamps and observed results for the actual inspection and test run.
