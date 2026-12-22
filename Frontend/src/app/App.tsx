import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "../modules/auth/store/authStore";
import { BattleProvider } from "../modules/battle/store/battleStore";
import Navbar from "../shared/components/Navbar";
import AppRoutes from "./routes";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <BattleProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: "#111318",
                color: "#f4f4f5",
                border: "1px solid #23262f",
                borderRadius: "8px",
                fontSize: "13px",
                fontFamily: "Inter, sans-serif",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.45)",
              },
              success: {
                iconTheme: {
                  primary: "#10b981",
                  secondary: "#09090b",
                },
              },
              error: {
                iconTheme: {
                  primary: "#ef4444",
                  secondary: "#09090b",
                },
              },
            }}
          />

          <Navbar />
          <main className="flex-1">
            <AppRoutes />
          </main>
        </BattleProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
