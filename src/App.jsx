import { useState } from "react";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Pipeline } from "./pages/Pipeline";
import { Booking } from "./pages/Booking";
import { Jamaah } from "./pages/Jamaah";
import { Paket } from "./pages/Paket";
import { Pembayaran } from "./pages/Pembayaran";

export default function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />;
      case "pipeline":
        return <Pipeline />;
      case "booking":
        return <Booking />;
      case "jamaah":
        return <Jamaah />;
      case "paket":
        return <Paket />;
      case "pembayaran":
        return <Pembayaran />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}
