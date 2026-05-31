import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import TransactionsPage from "./pages/TransactionsPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import BudgetsPage from "./pages/BudgetsPage";
import ImportPage from "./pages/ImportPage";
import OCRPage from "./pages/OCRPage";

import {
  TransactionProvider,
} from "./context/TransactionContext";

function App() {
  return (
    <TransactionProvider>

      <BrowserRouter>

        <Routes>

          <Route
            path="/"
            element={<LandingPage />}
          />

          <Route
            path="/login"
            element={<LoginPage />}
          />

          <Route
            path="/dashboard"
            element={<DashboardPage />}
          />

          <Route
            path="/transactions"
            element={<TransactionsPage />}
          />

          <Route
            path="/analytics"
            element={<AnalyticsPage />}
          />

          <Route
            path="/budgets"
            element={<BudgetsPage />}
          />

          <Route
            path="/import"
            element={<ImportPage />}
          />

          <Route
            path="/ocr"
            element={<OCRPage />}
          />

        </Routes>

      </BrowserRouter>

    </TransactionProvider>
  );
}

export default App;