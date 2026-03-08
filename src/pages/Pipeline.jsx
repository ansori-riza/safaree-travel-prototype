import { useState } from "react";
import { T } from "../tokens";
import { Ic } from "../components/Icon";
import { Bdg, Btn, Card, Modal, FIn, SB } from "../components/UI";
import { jamaahData, statusPipeline, paketData } from "../data/sampleData";

export const Pipeline = () => {
  const [jamaah, setJamaah] = useState(jamaahData);
  const [selected, setSelected] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [detailTab, setDetailTab] = useState("info");

  // Group jamaah by status
  const grouped = statusPipeline.reduce((acc, s) => {
    acc[s.key] = jamaah.filter(j => j.status === s.key);
    return acc;
  }, {});

  const JamaahCard = ({ j, onClick }) => (
    <div
      onClick={onClick}
      style={{
        background: "#fff",
        borderRadius: 10,
        border: `1px solid ${T.g200}`,
        padding: "12px 13px",
        marginBottom: 8,
        cursor: "pointer",
        transition: "transform 0.15s, box-shadow 0.15s",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "none";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
        <div style={{ fontWeight: 700, fontSize: 12.5, color: T.ink900 }}>{j.nama}</div>
        <SB s={j.status} />
      </div>
      <div style={{ fontSize: 10.5, color: T.g500 }}>{j.paket}</div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
        <div style={{ fontSize: 10, color: T.g400 }}>{j.cabang}</div>
        <div style={{ fontSize: 10, fontWeight: 600, color: j.out > 0 ? T.red : T.green }}>
          {j.out > 0 ? `Outstanding Rp ${(j.out / 1e6).toFixed(0)}jt` : "✓ Lunas"}
        </div>
      </div>
    </div>
  );

  const AddLeadModal = () => {
    const [nama, setNama] = useState("");
    const [wa, setWa] = useState("");
    const [paketPil, setPaketPil] = useState("");
    const [sumber, setSumber] = useState("Walk-in");

    const handleAdd = () => {
      if (nama.trim().length < 3 || !paketPil) return;
      const newJ = {
        id: `JMH-${Date.now().toString().slice(-3)}`,
        nama: nama.trim().toUpperCase(),
        paket: paketPil,
        cabang: "Jakarta Sel.",
        status: "Lead",
        bayar: 0,
        out: 0,
        dok: 0,
        paspor: "",
      };
      setJamaah([...jamaah, newJ]);
      setShowAddModal(false);
    };

    return (
      <Modal title="Tambah Lead Baru" onClose={() => setShowAddModal(false)} width={480}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: T.g500, marginBottom: 6 }}>Sumber Lead</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {["Walk-in", "Portal Website", "Referral", "WhatsApp"].map(s => (
                <button key={s} onClick={() => setSumber(s)} style={{
                  padding: "6px 12px", borderRadius: 8,
                  border: `1.5px solid ${sumber === s ? T.em700 : T.g200}`,
                  background: sumber === s ? T.em50 : "#fff",
                  fontSize: 12, fontWeight: 600,
                  color: sumber === s ? T.em700 : T.g500,
                  cursor: "pointer",
                }}>{s}</button>
              ))}
            </div>
          </div>
          <FIn label="Nama Lengkap" value={nama} onChange={setNama} ph="SITI AMINAH" req />
          <FIn label="No. WhatsApp" value={wa} onChange={setWa} ph="08xxxxxxxxxx" />
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: T.g500, marginBottom: 4 }}>Paket Diminati <span style={{ color: T.red }}>*</span></div>
            <select value={paketPil} onChange={e => setPaketPil(e.target.value)} style={{
              width: "100%", padding: "9px 12px", borderRadius: 8,
              border: `1.5px solid ${T.g300}`, fontSize: 13, background: "#fff",
            }}>
              <option value="">— Pilih Paket —</option>
              {paketData.map(p => <option key={p.id} value={p.nama}>{p.nama} · {p.tgl}</option>)}
            </select>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <Btn label="Batal" variant="outline" onClick={() => setShowAddModal(false)} />
            <Btn label="Simpan Lead" variant="primary" onClick={handleAdd} full />
          </div>
        </div>
      </Modal>
    );
  };

  const DetailModal = ({ j }) => (
    <Modal title="Detail Jamaah" onClose={() => setSelected(null)} width={560}>
      <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 18, padding: "14px 16px", background: T.em50, borderRadius: 12, border: `1px solid ${T.em700}20`, flexWrap: "wrap" }}>
        <div style={{
          width: 50, height: 50, borderRadius: "50%",
          background: T.em700 + "22", border: `1.5px solid ${T.em700}55`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 17, fontWeight: 700, color: T.em700,
        }}>{j.nama.split(" ").map(x => x[0]).join("").slice(0, 2)}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: 16, color: T.ink900 }}>{j.nama}</div>
          <div style={{ fontSize: 11.5, color: T.g500, marginTop: 3 }}>
            {j.id} {j.paspor ? `· Paspor: ${j.paspor}` : "· ⚠ Paspor belum diisi"}
          </div>
          <div style={{ marginTop: 8, display: "flex", gap: 8, alignItems: "center" }}>
            <SB s={j.status} />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 0, marginBottom: 18, background: T.g100, borderRadius: 10, padding: 4, width: "fit-content", flexWrap: "wrap" }}>
        {[["info", "Info"], ["bayar", "Pembayaran"], ["dok", "Dokumen"]].map(([k, l]) => (
          <button key={k} onClick={() => setDetailTab(k)} style={{
            padding: "7px 16px", borderRadius: 8, border: "none", cursor: "pointer",
            background: detailTab === k ? "#fff" : "transparent",
            color: detailTab === k ? T.em700 : T.g500,
            fontWeight: 600, fontSize: 12.5,
            boxShadow: detailTab === k ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
          }}>{l}</button>
        ))}
      </div>

      {detailTab === "info" && (
        <div className="detail-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[["Paket", j.paket], ["Cabang", j.cabang], ["Status", j.status], ["Paspor", j.paspor || "—"]].map(([k, v], i) => (
            <div key={i} style={{ background: T.g50, borderRadius: 8, padding: "10px 12px" }}>
              <div style={{ fontSize: 10.5, color: T.g400, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>{k}</div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: T.ink900, marginTop: 4 }}>{v}</div>
            </div>
          ))}
        </div>
      )}

      {detailTab === "bayar" && (
        <div>
          {[["Total Bayar", `Rp ${(j.bayar / 1e6).toFixed(1)} juta`, T.green], ["Outstanding", `Rp ${(j.out / 1e6).toFixed(1)} juta`, j.out > 0 ? T.red : T.green]].map(([k, v, c], i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${T.g100}`, flexWrap: "wrap", gap: 8 }}>
              <span style={{ color: T.g500 }}>{k}</span>
              <span style={{ fontWeight: 700, color: c }}>{v}</span>
            </div>
          ))}
        </div>
      )}

      {detailTab === "dok" && (
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <div style={{ fontSize: 32, marginBottom: 10 }}>📁</div>
          <div style={{ fontWeight: 700, color: T.ink900 }}>{j.dok}/6 Dokumen Lengkap</div>
          <div style={{ fontSize: 12, color: T.g500, marginTop: 4 }}>Kelola dokumen di menu Dokumen & Visa</div>
        </div>
      )}
    </Modal>
  );

  return (
    <div>
      {/* Header */}
      <div className="header-actions" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: T.ink900, margin: 0 }}>Pipeline Jamaah</h1>
          <p style={{ fontSize: 13, color: T.g500, margin: "4px 0 0" }}>Kanban board untuk tracking status jamaah</p>
        </div>
        <Btn label="Tambah Lead" icon="+" variant="primary" onClick={() => setShowAddModal(true)} />
      </div>

      {/* Kanban Board */}
      <div className="kanban-board" style={{ display: "flex", gap: 16, overflowX: "auto", paddingBottom: 20 }}>
        {statusPipeline.map(status => (
          <div key={status.key} className="kanban-column" style={{
            minWidth: 260,
            background: T.g50,
            borderRadius: 12,
            border: `1px solid ${T.g200}`,
            flex: "1 0 260px",
          }}>
            {/* Column Header */}
            <div style={{
              padding: "14px 16px",
              borderBottom: `1px solid ${T.g200}`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{
                  width: 10, height: 10, borderRadius: "50%",
                  background: status.color,
                }} />
                <span style={{ fontWeight: 700, fontSize: 13, color: T.ink900 }}>{status.label}</span>
              </div>
              <Bdg label={grouped[status.key]?.length || 0} type="neutral" />
            </div>
            {/* Cards */}
            <div style={{ padding: 12, maxHeight: "calc(100vh - 280px)", overflowY: "auto" }}>
              {(grouped[status.key] || []).map(j => (
                <JamaahCard key={j.id} j={j} onClick={() => setSelected(j)} />
              ))}
              {(!grouped[status.key] || grouped[status.key].length === 0) && (
                <div style={{ textAlign: "center", padding: "20px 0", color: T.g400, fontSize: 12 }}>
                  Belum ada jamaah
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modals */}
      {showAddModal && <AddLeadModal />}
      {selected && <DetailModal j={selected} />}
    </div>
  );
};