import { useState } from "react";
import { T } from "../tokens";
import { Ic } from "../components/Icon";
import { Bdg, Card, Prog } from "../components/UI";
import { jamaahData, paketData } from "../data/sampleData";

export const Dashboard = () => {
  // Calculate stats
  const totalJamaah = jamaahData.length;
  const totalPaket = paketData.length;
  const totalRevenue = jamaahData.reduce((sum, j) => sum + j.bayar, 0);
  const totalOutstanding = jamaahData.reduce((sum, j) => sum + j.out, 0);
  const visaReady = jamaahData.filter(j => j.status === "Visa Terbit").length;
  const lunas = jamaahData.filter(j => j.status === "Lunas").length;

  const stats = [
    { label: "Total Jamaah", value: totalJamaah, icon: "users", color: T.blue },
    { label: "Total Paket", value: totalPaket, icon: "plane", color: T.teal },
    { label: "Revenue (jt)", value: (totalRevenue / 1000000).toFixed(0), icon: "pay", color: T.green },
    { label: "Outstanding (jt)", value: (totalOutstanding / 1000000).toFixed(0), icon: "refund", color: T.red },
  ];

  const quickStats = [
    { label: "Visa Terbit", value: visaReady, total: totalJamaah },
    { label: "Lunas", value: lunas, total: totalJamaah },
    { label: "Booking Aktif", value: 3, total: 5 },
  ];

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: T.ink900, margin: 0 }}>Dashboard</h1>
        <p style={{ fontSize: 13, color: T.g500, margin: "4px 0 0" }}>Ringkasan performa travel umrah</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
        {stats.map((stat, i) => (
          <Card key={i}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: T.g500, textTransform: "uppercase", letterSpacing: 0.5 }}>{stat.label}</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: T.ink900, marginTop: 6 }}>{stat.value}</div>
              </div>
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                background: stat.color + "15",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <Ic n={stat.icon} s={20} c={stat.color} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Two Columns */}
      <div className="two-columns" style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
        {/* Left: Paket Terbaru */}
        <Card>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16, color: T.ink900 }}>Paket Terbaru</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {paketData.map(paket => (
              <div key={paket.id} style={{
                padding: "12px 14px",
                background: T.g50,
                borderRadius: 10,
                border: `1px solid ${T.g200}`,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13, color: T.ink900 }}>{paket.nama}</div>
                    <div style={{ fontSize: 11, color: T.g500, marginTop: 2 }}>{paket.tgl}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontWeight: 700, fontSize: 13, color: T.em700 }}>
                      Rp {(paket.harga / 1000000).toFixed(0)} jt
                    </div>
                    <div style={{ fontSize: 10, color: T.g500, marginTop: 2 }}>
                      {paket.terisi}/{paket.seat} seat
                    </div>
                  </div>
                </div>
                <Prog val={paket.terisi} max={paket.seat} color={paket.terisi >= paket.seat * 0.8 ? T.amber : T.em700} />
              </div>
            ))}
          </div>
        </Card>

        {/* Right: Quick Stats */}
        <Card>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16, color: T.ink900 }}>Status Jamaah</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {quickStats.map((qs, i) => (
              <div key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 12, color: T.g500 }}>{qs.label}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: T.ink900 }}>{qs.value}/{qs.total}</span>
                </div>
                <Prog val={qs.value} max={qs.total} />
              </div>
            ))}
          </div>

          {/* Status breakdown */}
          <div style={{ marginTop: 20, paddingTop: 16, borderTop: `1px solid ${T.g200}` }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: T.g500, marginBottom: 10, textTransform: "uppercase" }}>Breakdown Status</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {["Lead", "Terdaftar", "DP Diterima", "Lunas", "Visa Terbit"].map(status => {
                const count = jamaahData.filter(j => j.status === status).length;
                if (count === 0) return null;
                return (
                  <div key={status} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Bdg label={status} type={status === "Lunas" || status === "Visa Terbit" ? "green" : status === "Lead" ? "blue" : "amber"} />
                    <span style={{ fontWeight: 700, color: T.ink700 }}>{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};