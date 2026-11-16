# Implementation decisions

The two supplied Inspection Record copies have identical SHA-256 hashes. The Architecture Design assigns centralized validation and screening to ADR-001, atomic processing to ADR-002 and authenticated review to ADR-003. The TDR defines TP-01 through TP-28. Its inspection references describe a previous implementation.

The diagram contains seven entities and six relationships. College ID is a student attribute. A payment identifies the device during validation and resolves the wallet through its student. Neither device nor wallet is a transaction foreign key. Merchant status supports eligibility checks. Student and admin passwords require private bcrypt hashes.

The implementation uses ES modules to match Flexio. Unknown parties produce no transaction. Business failures with known parties produce FAILED transactions. Successful payments alone are screened. Each payment above ₹10,000 and each payment preceded by at least three successful payments in five minutes generates one alert per applicable rule. The thresholds and failure screening policy await instructor confirmation.

Persistence uses integer paise, student-scoped idempotency and atomic updates. Wallet funding is simulated by an opt-in seed. The system handles no real funds.
