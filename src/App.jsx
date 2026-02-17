import React from "react";
import { NavLink, Routes, Route } from "react-router-dom";
import CustomersPage from "./features/customers/CustomersPage";
import CustomerDetail from "./features/customers/CustomerDetail";
import PaymentsPage from "./features/payments/PaymentsPage";
import PaymentDetail from "./features/payments/PaymentDetail";
import Settings from "./features/settings/Settings";
import { AuthProvider } from "./core/auth/AuthContext";

export default function App() {
  return (
    <AuthProvider>
      <div>
        <header className="topbar">
          <div className="container brand">
            <div className="logo">CP</div>
            <div>
              <div style={{ fontWeight: 800 }}>Customers & Payments Dashboard</div>
            </div>
            <nav className="nav" style={{ marginLeft: 'auto' }}>
              <NavLink to="/customers">Customers</NavLink>
              <NavLink to="/payments">Payments</NavLink>
              {/*<NavLink to="/settings">Settings</NavLink>*/}
            </nav>
          </div>
        </header>

        <main className="container" style={{ marginTop: 18 }}>
          <Routes>
            <Route path="/" element={<CustomersPage />} />
            <Route path="/customers" element={<CustomersPage />} />
            <Route path="/customers/:id" element={<CustomerDetail />} />
            <Route path="/payments" element={<PaymentsPage />} />
            <Route path="/payments/:paymentId" element={<PaymentDetail />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  );
}
