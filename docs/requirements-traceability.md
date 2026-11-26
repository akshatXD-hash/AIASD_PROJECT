# Requirements traceability

The Architecture Design groups FR-01 through FR-06 under account and merchant services. The TDR and IR provide individual references for payment validation and fraud handling. The full Requirements Specification was not supplied. Group assignments below preserve that uncertainty.

| Source references | Implementation evidence |
|---|---|
| FR-01 through FR-06, account and merchant services | backend/services/accountService.js, backend/controllers/{student,device,wallet,merchant}.controller.js |
| FR-02, role and authentication checks | backend/middlewares/{authMiddleware,roleMiddleware}.js, frontend/src/context/AuthContext.jsx |
| FR-03, registered-device validation | backend/services/transactionService.js and backend/repositories/device.repository.js |
| FR-04, one wallet per student | backend/models/wallet.model.js and backend/services/accountService.js |
| FR-05 | Covered by the architecture's FR-01–FR-06 grouping. Individual wording awaits the Requirements Specification. |
| FR-06, merchant eligibility | backend/controllers/merchant.controller.js and backend/services/transactionService.js |
| FR-07, payment initiation | frontend/src/pages/Payment.jsx, backend/controllers/transaction.controller.js |
| FR-08, record payment and update wallet | backend/services/{transactionService,paymentProcessingService}.js |
| FR-09, access to transaction records | backend/controllers/transaction.controller.js and frontend/src/pages/Transactions.jsx |
| FR-10, screening | backend/services/fraudScreeningService.js |
| FR-11, linked alerts | backend/models/fraudAlert.model.js and backend/services/paymentProcessingService.js |
| FR-12, admin review | backend/services/alertReviewService.js and frontend/src/pages/AlertDetails.jsx |
| NFR-03, record and wallet consistency | Conditional debit, transaction, idempotency and unique indexes in the payment service and repositories |
| NFR-01 and NFR-09, cited together in architecture driver AD-05 | Backend role enforcement and separate role-specific frontend navigation. Individual wording remains unverified. |

Implementation decisions and pending fraud policies are recorded separately in implementation-decisions.md. The inspection-map.md file maps the TDR cases without assigning execution results.
