import { Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { PublicRoute } from "./components/PublicRoute";
import { Landing } from "./pages/Landing";
import { Auth } from "./pages/Auth";
import { Dashboard } from "./pages/Dashboard";
import { Devices } from "./pages/Devices";
import { Wallet } from "./pages/Wallet";
import { Payment } from "./pages/Payment";
import { Transactions } from "./pages/Transactions";
import { Profile } from "./pages/Profile";
import { AdminDashboard } from "./pages/AdminDashboard";
import { ManageMerchants } from "./pages/ManageMerchants";
import { AllTransactions } from "./pages/AllTransactions";
import { FraudAlerts } from "./pages/FraudAlerts";
import { AlertDetails } from "./pages/AlertDetails";
export default function App() {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />
      </Route>
      <Route element={<ProtectedRoute role="student" />}>
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/devices" element={<Devices />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>
      <Route element={<ProtectedRoute role="admin" />}>
        <Route element={<Layout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/merchants" element={<ManageMerchants />} />
          <Route path="/admin/transactions" element={<AllTransactions />} />
          <Route path="/admin/alerts" element={<FraudAlerts />} />
          <Route path="/admin/alerts/:id" element={<AlertDetails />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
