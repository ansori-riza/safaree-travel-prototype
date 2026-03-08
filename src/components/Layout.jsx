import { useState, useEffect } from "react";
import { T } from "../tokens";
import { Ic } from "./Icon";

export const Layout = ({ children, currentPage, onNavigate }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1025);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close sidebar on navigation (mobile/tablet)
  const handleNavigate = (key) => {
    onNavigate(key);
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  const navItems = [
    { key: "dashboard", label: "Dashboard", icon: "chart" },
    { key: "pipeline", label: "Pipeline", icon: "users" },
    { key: "booking", label: "Booking", icon: "doc" },
    { key: "jamaah", label: "Jamaah", icon: "users" },
    { key: "paket", label: "Paket", icon: "plane" },
    { key: "pembayaran", label: "Pembayaran", icon: "pay" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: T.g50 }}>
      {/* Hamburger Button (mobile/tablet only) */}
      <button
        className="hamburger-btn"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle menu"
      >
        {sidebarOpen ? (
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
            <path d="M6 6L18 18M6 18L18 6" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
          </svg>
        )}
      </button>

      {/* Sidebar Overlay (mobile/tablet) */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside 
        className={`sidebar ${sidebarOpen ? 'open' : ''}`}
        style={{
          width: 220,
          background: T.sidebarBg,
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          position: "fixed",
          height: "100vh",
          left: 0,
          top: 0,
        }}
      >
        {/* Logo */}
        <div style={{
          padding: "20px 18px",
          borderBottom: `1px solid rgba(255,255,255,0.1)`,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: `linear-gradient(135deg, ${T.gold600}, ${T.gold400})`,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Ic n="plane" s={18} c="#fff" />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 16, letterSpacing: 0.5 }}>Safaree</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)" }}>Travel Umrah</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: "16px 12px" }}>
          {navItems.map(item => (
            <button
              key={item.key}
              onClick={() => handleNavigate(item.key)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 14px",
                borderRadius: 10,
                border: "none",
                background: currentPage === item.key ? T.em700 + "40" : "transparent",
                color: currentPage === item.key ? "#fff" : "rgba(255,255,255,0.6)",
                cursor: "pointer",
                marginBottom: 4,
                transition: "all 0.2s",
              }}
            >
              <Ic n={item.icon} s={18} c={currentPage === item.key ? "#fff" : "rgba(255,255,255,0.5)"} />
              <span style={{ fontWeight: 600, fontSize: 13 }}>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* User */}
        <div style={{
          padding: "16px",
          borderTop: `1px solid rgba(255,255,255,0.1)`,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%",
              background: T.em700,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 700, fontSize: 13,
            }}>RA</div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600 }}>Riza Admin</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)" }}>Jakarta Selatan</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main
        className="main-content"
        style={{
          flex: 1,
          marginLeft: 220,
          padding: "24px 32px",
          minHeight: "100vh",
        }}
      >
        {children}
      </main>
    </div>
  );
};