import { useState } from "react";
import { T } from "../tokens";
import { Ic } from "../components/Icon";
import { Btn, Card, Modal, FIn, SB } from "../components/UI";
import { jamaahData, paketData } from "../data/sampleData";

export const Booking = () => {
  const [step, setStep] = useState(1);
  const [selectedJamaah, setSelectedJamaah] = useState(null);
  const [selectedPaket, setSelectedPaket] = useState(null);
  const [selectedKamar, setSelectedKamar] = useState("Quad");
  const [dp, setDp] = useState("");
  const [done, setDone] = useState(false);
  const [jamaah] = useState(jamaahData);

  const kamarOptions = ["Quad", "Triple", "Double", "Single"];
  const harga = selectedPaket?.harga || 0;
  const kamarAdd = { Quad: 0, Triple: 2000000, Double: 4000000, Single: 8000000 };
  const totalHarga = harga + (kamarAdd[selectedKamar] || 0);

  const reset = () => {
    setStep(1);
    setSelectedJamaah(null);
    setSelectedPaket(null);
    setSelectedKamar("Quad");
    setDp("");
    setDone(false);
  };

  // Step 1: Pilih Jamaah
  const Step1 = () => (
    <div>
      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16, color: T.ink900 }}>Pilih Jamaah untuk Booking</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 400, overflowY: "auto" }}>
        {jamaah.filter(j => j.status === "Lead" || j.status === "Terdaftar").map(j => (
          <div
            key={j.id}
            onClick={() => { setSelectedJamaah(j); setStep(2); }}
            style={{
              padding: "14px 16px",
              background: "#fff",
              borderRadius: 10,
              border: `1px solid ${T.g200}`,
              cursor: "pointer",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            <div>
              <div style={{ fontWeight: 600, color: T.ink900 }}>{j.nama}</div>
              <div style={{ fontSize: 12, color: T.g500, marginTop: 2 }}>{j.id} · {j.cabang}</div>
            </div>
            <SB s={j.status} />
          </div>
        ))}
      </div>
    </div>
  );

  // Step 2: Pilih Paket
  const Step2 = () => (
    <div>
      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16, color: T.ink900 }}>Pilih Paket</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {paketData.map(p => {
          const available = p.seat - p.terisi;
          const percent = (p.terisi / p.seat) * 100;
          return (
            <div
              key={p.id}
              onClick={() => { setSelectedPaket(p); setStep(3); }}
              style={{
                padding: "16px",
                background: selectedPaket?.id === p.id ? T.em50 : "#fff",
                borderRadius: 12,
                border: `1.5px solid ${selectedPaket?.id === p.id ? T.em700 : T.g200}`,
                cursor: "pointer",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                <div>
                  <div style={{ fontWeight: 700, color: T.ink900 }}>{p.nama}</div>
                  <div style={{ fontSize: 12, color: T.g500, marginTop: 2 }}>Keberangkatan: {p.tgl}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 800, color: T.em700, fontSize: 15 }}>Rp {(p.harga / 1e6).toFixed(0)} jt</div>
                  <div style={{ fontSize: 11, color: available <= 5 ? T.red : T.green, marginTop: 2 }}>
                    {available} seat tersisa
                  </div>
                </div>
              </div>
              <div style={{ marginTop: 10, height: 4, background: T.g200, borderRadius: 99, overflow: "hidden" }}>
                <div style={{ width: `${percent}%`, height: "100%", background: percent >= 80 ? T.amber : T.em700, borderRadius: 99 }} />
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 16 }}>
        <Btn label="← Kembali" variant="ghost" onClick={() => setStep(1)} />
      </div>
    </div>
  );

  // Step 3: Pilih Kamar
  const Step3 = () => (
    <div>
      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16, color: T.ink900 }}>Pilih Tipe Kamar</div>
      <div className="kamar-options" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
        {kamarOptions.map(k => (
          <div
            key={k}
            onClick={() => setSelectedKamar(k)}
            style={{
              padding: "14px 16px",
              background: selectedKamar === k ? T.em50 : "#fff",
              borderRadius: 10,
              border: `1.5px solid ${selectedKamar === k ? T.em700 : T.g200}`,
              cursor: "pointer",
            }}
          >
            <div style={{ fontWeight: 600, color: T.ink900 }}>{k}</div>
            <div style={{ fontSize: 12, color: T.g500, marginTop: 2 }}>
              {kamarAdd[k] === 0 ? "Harga paket" : `+Rp ${(kamarAdd[k] / 1e6).toFixed(1)} jt`}
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 20, padding: "14px 16px", background: T.g50, borderRadius: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, flexWrap: "wrap", gap: 4 }}>
          <span style={{ color: T.g500 }}>Harga Paket</span>
          <span style={{ fontWeight: 600 }}>Rp {(harga / 1e6).toFixed(0)} jt</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, flexWrap: "wrap", gap: 4 }}>
          <span style={{ color: T.g500 }}>Tambahan Kamar</span>
          <span style={{ fontWeight: 600 }}>{kamarAdd[selectedKamar] === 0 ? "—" : `Rp ${(kamarAdd[selectedKamar] / 1e6).toFixed(1)} jt`}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 8, borderTop: `1px solid ${T.g200}`, flexWrap: "wrap", gap: 4 }}>
          <span style={{ fontWeight: 700 }}>Total</span>
          <span style={{ fontWeight: 800, color: T.em700, fontSize: 16 }}>Rp {(totalHarga / 1e6).toFixed(1)} jt</span>
        </div>
      </div>
      <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Btn label="← Kembali" variant="ghost" onClick={() => setStep(2)} />
        <Btn label="Lanjut →" variant="primary" onClick={() => setStep(4)} full />
      </div>
    </div>
  );

  // Step 4: Pembayaran
  const Step4 = () => (
    <div>
      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16, color: T.ink900 }}>Pembayaran DP</div>
      
      {/* Summary */}
      <div style={{ padding: "14px 16px", background: T.em50, borderRadius: 10, marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, flexWrap: "wrap" }}>
          <div style={{
            width: 40, height: 40, borderRadius: "50%",
            background: T.em700 + "22",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 700, color: T.em700,
          }}>{selectedJamaah?.nama.split(" ").map(x => x[0]).join("").slice(0, 2)}</div>
          <div>
            <div style={{ fontWeight: 700, color: T.ink900 }}>{selectedJamaah?.nama}</div>
            <div style={{ fontSize: 12, color: T.g500 }}>{selectedPaket?.nama} · {selectedKamar}</div>
          </div>
        </div>
        <div style={{ fontSize: 13, color: T.em700, fontWeight: 600 }}>
          Total: Rp {(totalHarga / 1e6).toFixed(1)} juta
        </div>
      </div>

      <FIn label="Jumlah DP" value={dp} onChange={setDp} ph="Minimal 20% dari total" type="number" />
      
      {dp && (
        <div style={{ marginTop: 12, padding: "12px 14px", background: T.g50, borderRadius: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, flexWrap: "wrap", gap: 4 }}>
            <span style={{ color: T.g500 }}>Total Bayar</span>
            <span style={{ fontWeight: 600 }}>Rp {(parseFloat(dp) / 1e6).toFixed(2)} jt</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginTop: 6, flexWrap: "wrap", gap: 4 }}>
            <span style={{ color: T.g500 }}>Sisa/Outstanding</span>
            <span style={{ fontWeight: 600, color: T.red }}>Rp {((totalHarga - parseFloat(dp)) / 1e6).toFixed(2)} jt</span>
          </div>
        </div>
      )}

      <div style={{ marginTop: 12, background: T.amberBg, border: `1px solid #FCD34D`, borderRadius: 9, padding: "10px 12px" }}>
        <div style={{ fontSize: 11.5, color: "#92400E", fontWeight: 600 }}>
          ⚠️ Setelah simpan, status booking berubah ke CONFIRMED dan seat terkunci.
        </div>
      </div>

      <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Btn label="← Kembali" variant="ghost" onClick={() => setStep(3)} />
        <Btn label="Simpan & Kunci Seat ✓" variant="primary" onClick={() => setDone(true)} full />
      </div>
    </div>
  );

  // Done State
  if (done) return (
    <div style={{ textAlign: "center", padding: "60px 20px", background: "#fff", borderRadius: 16, border: `1px solid ${T.g200}` }}>
      <div style={{
        width: 70, height: 70, borderRadius: "50%", background: T.greenBg,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 32, margin: "0 auto 20px",
        border: `2px solid #a7f3d0`,
      }}>✓</div>
      <div style={{ fontWeight: 800, fontSize: 20, color: T.green, marginBottom: 8 }}>Booking Berhasil!</div>
      <div style={{ fontSize: 14, color: T.g500, marginBottom: 6 }}>
        <strong>{selectedJamaah?.nama}</strong> — {selectedPaket?.nama} · {selectedKamar}
      </div>
      <div style={{ fontSize: 13, color: T.g400, marginBottom: 28 }}>
        Seat sudah terkunci. Status: <strong style={{ color: T.teal }}>CONFIRMED</strong>
      </div>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
        <Btn label="Booking Baru" variant="primary" onClick={reset} />
      </div>
    </div>
  );

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: T.ink900, margin: 0 }}>Booking Wizard</h1>
        <p style={{ fontSize: 13, color: T.g500, margin: "4px 0 0" }}>Proses booking jamaah step-by-step</p>
      </div>

      {/* Progress Steps */}
      <div className="booking-steps" style={{ display: "flex", gap: 0, marginBottom: 28, background: T.g100, borderRadius: 10, padding: 4, width: "fit-content", overflowX: "auto" }}>
        {[["Pilih Jamaah", 1], ["Pilih Paket", 2], ["Tipe Kamar", 3], ["Pembayaran", 4]].map(([l, s], i) => (
          <div key={s} style={{
            padding: "8px 16px",
            borderRadius: 8,
            background: step >= s ? "#fff" : "transparent",
            color: step >= s ? T.em700 : T.g400,
            fontWeight: 600, fontSize: 12,
            boxShadow: step === s ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
            display: "flex", alignItems: "center", gap: 6,
            whiteSpace: "nowrap",
          }}>
            <span style={{
              width: 18, height: 18, borderRadius: "50%",
              background: step >= s ? T.em700 : T.g300,
              color: "#fff",
              fontSize: 10, fontWeight: 700,
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}>{step > s ? "✓" : s}</span>
            <span>{l}</span>
          </div>
        ))}
      </div>

      {/* Content */}
      <Card style={{ maxWidth: 600 }}>
        {step === 1 && <Step1 />}
        {step === 2 && <Step2 />}
        {step === 3 && <Step3 />}
        {step === 4 && <Step4 />}
      </Card>
    </div>
  );
};