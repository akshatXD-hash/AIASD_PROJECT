# EduVault

EduVault is a simulated student wallet and merchant payment system. Students register devices, pay active merchants and inspect spending. Administrators manage merchant status, monitor payment volume and review suspicious activity.

## Run locally

Use a current Node.js LTS release with npm, and MongoDB Atlas or a local replica set. For a local development replica set, start mongod with a dedicated empty data directory, --replSet rs0 and --bind_ip localhost. Connect using mongosh and run rs.initiate() once. Wait for a primary before starting EduVault. A sample local connection string is mongodb://localhost:27017/eduvault_demo?replicaSet=rs0.

From the repository root, in PowerShell:

```powershell
cd backend
npm ci
Copy-Item .env.example .env
# Configure DATABASE_URL and JWT_SECRET before starting.
npm run dev
```

In a second terminal:

```powershell
cd frontend
npm ci
Copy-Item .env.example .env
npm run dev
```

Open http://localhost:5173. The API listens on port 5000 by default. Use npm run build in frontend to produce dist/. For a production SPA, configure the host to serve index.html for client-side routes.

## Configuration and seeds

DATABASE_URL identifies a transaction-capable database. JWT_SECRET requires at least 32 bytes of randomly generated secret material. JWT_EXPIRES_IN defaults to 3d. FRONTEND_URL is a comma-separated list of exact allowed origins. PORT and NODE_ENV select the listener and cookie mode. Production requires HTTPS. COOKIE_CROSS_SITE=true selects SameSite=None in production for deployments needing cross-site cookies. VITE_API_URL sets the frontend API base, including /api.

From backend, run node scripts/seedAdmin.js with ADMIN_EMAIL and ADMIN_PASSWORD in the local environment. ADMIN_NAME is optional. Existing admin credentials are preserved. For a dedicated development database ending in _demo, set SEED_DEMO=yes and DEMO_PASSWORD (at least 12 characters) and explicitly run node scripts/seedDemoData.js. Sign in as student1@demo.example or student2@demo.example. Demo initialization includes registered devices, simulated balances, merchants, and a referenced opening purchase that generates a high-value alert. New self-registered students begin at zero.

## Architecture and integrity

React, Vite, React Router, Tailwind, Lucide and Axios provide the interface. Express controllers validate input using Zod. Application services coordinate repositories and seven Mongoose models. A student owns one wallet, registers many devices and initiates transactions. Each transaction belongs to a merchant and can generate multiple alerts. An admin can review multiple alerts. College ID is an attribute of the student.

Signup creates the student and wallet in one transaction. Signin verifies a bcrypt password hash and sets an HttpOnly JWT cookie. On refresh, AuthContext calls getuser and receives the role and a session-bound CSRF token. The server verifies identity, role, origin and CSRF token on protected writes. Logout clears the cookie. A stolen JWT remains usable until expiration. A registered browser identifier survives refreshes but can be copied or cleared and provides no physical hardware attestation.

The pure processPayment function evaluates R1–R8 against supplied records. The database service rereads the wallet and recent history within a MongoDB transaction, checks a student-scoped payment reference, conditionally debits the active wallet and commits the record and alerts together. Money is persisted as integer paise. Input amounts permit two decimal places up to ₹1,000,000,000. A changed payload with an existing reference is a conflict. Business failures with valid parties are recorded without a debit. Device-based transaction history is outside this ER model.

A successful payment above ₹10,000 generates a high-value alert. Three earlier successful payments from the same student within the preceding five minutes generate a rapid-payment alert. Both indicators may apply. Review records the authenticated admin, outcome and timestamp. Review outcomes do not reverse wallet debits. Thresholds, successful-payment-only screening, amount limits and simulated funding are working implementation decisions pending formal confirmation.

## Wallet and review workflow

Use Node 22 or newer. In Profile, enter the account password and set a six-digit payment PIN before submitting a simulated payment. Existing users follow the same steps. Sign in as an administrator and open Merchants to display the QR for an active merchant. Students can upload a photo of that code on the payment page or select a merchant manually. Confirm the merchant, amount and registered device, then enter the PIN. PDF receipts for successful payments are available from history.

The overview shows 7, 30 or 90 days of successful spending in India time. The administrator view switches between payment volume and alert counts. Each indicator counts as one alert. Live notifications use a server-sent event stream for the current signed-in session on a single API instance. The notification list resets on reload. Transaction history and the review queue provide persistent records.

## Inspection and manual verification

1. Review the [rule and TDR line mapping](docs/inspection-map.md), compare it with the actual source, and finalize the student inspection record with the instructor.
2. Start a dedicated replica set and API, run the opt-in seeds, and check role-specific navigation, wallet display, merchant management and browser registration.
3. After the required inspection timestamp verification, manually author and run the official payment cases. Record actual results and discrepancies in the lab record.
4. Additional integration scenarios for manual verification include competing debits against one wallet, simultaneous identical payment references, a forced write failure after debit, a cross-student history request and two administrators reviewing one alert.

See the [API reference](docs/api-documentation.md), [requirements traceability](docs/requirements-traceability.md), [implementation decisions](docs/implementation-decisions.md) and [Flexio analysis](docs/reference-analysis.md). No instructor approval or payment test execution is claimed.

## Tracked project tree

```text
EduVault/
  .gitignore
  README.md
  backend/
    .env.example
    config/
      cookieConfig.js
      db.js
    controllers/
      admin.controller.js
      device.controller.js
      fraudAlert.controller.js
      logout.controller.js
      merchant.controller.js
      signin.controller.js
      signup.controller.js
      student.controller.js
      transaction.controller.js
      user.controller.js
      wallet.controller.js
    index.js
    middlewares/
      authMiddleware.js
      csrfMiddleware.js
      errorMiddleware.js
      roleMiddleware.js
    models/
      admin.model.js
      device.model.js
      fraudAlert.model.js
      merchant.model.js
      student.model.js
      transaction.model.js
      wallet.model.js
    package-lock.json
    package.json
    repositories/
      admin.repository.js
      device.repository.js
      fraudAlert.repository.js
      merchant.repository.js
      student.repository.js
      transaction.repository.js
      wallet.repository.js
    routes/
      adminRouter.js
      authRouter.js
      deviceRouter.js
      fraudAlertRouter.js
      merchantRouter.js
      studentRouter.js
      transactionRouter.js
      userRouter.js
      walletRouter.js
    scripts/
      seedAdmin.js
      seedDemoData.js
    services/
      accountService.js
      alertReviewService.js
      fraudScreeningService.js
      paymentProcessingService.js
      transactionService.js
      validationService.js
    test/
      .gitkeep
    utils/
      generateToken.js
      money.js
      pagination.js
  docs/
    api-documentation.md
    implementation-decisions.md
    inspection-map.md
    reference-analysis.md
    requirements-traceability.md
  frontend/
    .env.example
    index.html
    package-lock.json
    package.json
    postcss.config.js
    src/
      App.jsx
      components/
        FraudAlertCard.jsx
        Layout.jsx
        LoadingSpinner.jsx
        Navbar.jsx
        ProtectedRoute.jsx
        PublicRoute.jsx
        Sidebar.jsx
        StatusBadge.jsx
        TransactionTable.jsx
        WalletCard.jsx
      context/
        AuthContext.jsx
      index.css
      lib/
        utils.js
      main.jsx
      pages/
        AdminDashboard.jsx
        AlertDetails.jsx
        AllTransactions.jsx
        Auth.jsx
        Dashboard.jsx
        Devices.jsx
        FraudAlerts.jsx
        Landing.jsx
        ManageMerchants.jsx
        Payment.jsx
        Profile.jsx
        Transactions.jsx
        Wallet.jsx
      services/
        api.js
    tailwind.config.js
    vite.config.js
```
