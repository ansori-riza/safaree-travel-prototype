import { useState } from "react";
import { T } from "../tokens";
import { Ic } from "../components/Icon";
import { Btn, Tbl, Card, Modal, SB, Bdg } from "../components/UI";
import { jamaahData } from "../data/sampleData";

export const Jamaah = () => {
  const [jamaah] = useState(jamaahData);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("semua");
  const [search, setSearch] = useState("");

  const filtered = jamaah.filter(j => {
    const matchFilter = filter === "semua" || j.status === filter;
    const matchSearch = j.nama.toLowerCase().includes(search.toLowerCase()) || j.id.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const formatRupiah = (num) => `Rp ${(num / 1e6).toFixed(1)} jt`;

  const columns = [
    { key: "id", label: "ID" },
    { key: "nama", label: "Nama" },
    { key: "paket", label: "Paket" },
    { key: "cabang", label: "Cabang" },
    { key: "status", label: "Status", render: (v) => <SB s={v} /> },
    { key: "bayar", label: "Dibayar", render: (v) => <span style={{ color: T.green, fontWeight: 600 }}>{formatRupiah(v)}</span> },
    { key: "out", label: "Outstanding", render: (v) => <span style={{ color: v > 0 ? T.red : T.g400, fontWeight: 600 }}>{v > 0 ? formatRupiah(v) : "—"}</span> },
  ];

  const stats = [
    { label: "Semua", key: "semua", count: jamaah.length },
    { label: "Lead", key: "Lead", count: jamaah.filter(j => j.status === "Lead").length },
    { label: "Terdaftar", key: "Terdaftar", count: jamaah.filter(j => j.status === "Terdaftar").length },
    { label: "Lunas", key: "Lunas", count: jamaah.filter(j => j.status === "Lunas").length },
    { label: "Visa Terbit", key: "Visa Terbit", count: jamaah.filter(j => j.status === "Visa Terbit").length },
  ];

  const DetailModal = ({ j }) => (
    <Modal title="Detail Jamaah" onClose={() => setSelected(null)} width={560}>
      <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 18, padding: "14px 16px", background: T.em50, borderRadius: 12, flexWrap: "wrap" }}>
        <div style={{
          width: 50, height: 50, borderRadius: "50%",
          background: T.em700 + "22", border: `1.5px solid ${T.em700}55`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 17, fontWeight: 700, color: T.em700,
        }}>{j.nama.split(" ").map(x => x[0]).join("").slice(0, 2)}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: 16, color: T.ink900 }}>{j.nama}</div>
          <div style={{ fontSize: 11.5, color: T.g500, marginTop: 3 }}>
            {j.id} · Paspor: {j.paspor || "—"}
          </div>
          <div style={{ marginTop: 8 }}>
            <SB s={j.status} />
          </div>
        </div>
      </div>

      <div className="detail-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
        {[["Paket", j.paket], ["Cabang", j.cabang], ["Paspor", j.paspor || "—"], ["Dokumen", `${j.dok}/6`]].map(([k, v], i) => (
          <div key={i} style={{ background: T.g50, borderRadius: 8, padding: "10px 12px" }}>
            <div style={{ fontSize: 10.5, color: T.g400, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>{k}</div>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: T.ink900, marginTop: 4 }}>{v}</div>
          </div>
        ))}
      </div>

      <div style={{ background: T.g50, borderRadius: 10, padding: "14px 16px" }}>
        <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 10, color: T.ink900 }}>Ringkasan Pembayaran</div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${T.g200}`, flexWrap: "wrap", gap: 4 }}>
          <span style={{ color: T.g500 }}>Total Dibayar</span>
          <span style={{ fontWeight: 700, color: T.green }}>{formatRupiah(j.bayar)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", flexWrap: "wrap", gap: 4 }}>
          <span style={{ color: T.g500 }}>Outstanding</span>
          <span style={{ fontWeight: 700, color: j.out > 0 ? T.red : T.green }}>{j.out > 0 ? formatRupiah(j.out) : "Lunas ✓"}</span>
        </div>
      </div>

      <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Btn label="Edit Data" variant="outline" onClick={() => {}} />
        <Btn label="Update Pembayaran" variant="primary" onClick={() => {}} />
      </div>
    </Modal>
  );

  return (
    <div>
      {/* Header */}
      <div className="header-actions" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: T.ink900, margin: 0 }}>Data Jamaah</h1>
          <p style={{ fontSize: 13, color: T.g500, margin: "4px 0 0" }}>Kelola semua data jamaah</p>
        </div>
        <Btn label="Export Data" icon="↓" variant="outline" onClick={() => {}} />
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 16, marginBottom: 20, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div className="filter-buttons" style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {stats.map(s => (
            <button
              key={s.key}
              onClick={() => setFilter(s.key)}
              style={{
                padding: "8px 14px",
                borderRadius: 8,
                border: `1px solid ${filter === s.key ? T.em700 : T.g200}`,
                background: filter === s.key ? T.em50 : "#fff",
                color: filter === s.key ? T.em700 : T.g500,
                fontWeight: 600, fontSize: 12,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {s.label} ({s.count})
            </button>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <input
          type="text"
          className="search-input"
          placeholder="Cari nama atau ID..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            padding: "8px 14px",
            borderRadius: 8,
            border: `1px solid ${T.g200}`,
            fontSize: 13,
            width: 220,
          }}
        />
      </div>

      {/* Table */}
      <Card style={{ padding: 0 }}>
        <div className="table-wrapper">
          <Tbl cols={columns} rows={filtered} onRow={setSelected} />
        </div>
      </Card>

      {/* Modal */}
      {selected && <DetailModal j={selected} />}
    </div>
  );
};