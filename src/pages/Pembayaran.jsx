import { useState } from "react";
import { T } from "../tokens";
import { Ic } from "../components/Icon";
import { Btn, Card, Modal, FIn, SB, Bdg } from "../components/UI";
import { jamaahData } from "../data/sampleData";

export const Pembayaran = () => {
  const [jamaah] = useState(jamaahData);
  const [selected, setSelected] = useState(null);
  const [showPayModal, setShowPayModal] = useState(false);
  const [payAmount, setPayAmount] = useState("");

  // Filter jamaah with outstanding
  const withOutstanding = jamaah.filter(j => j.out > 0);
  const totalOutstanding = withOutstanding.reduce((sum, j) => sum + j.out, 0);
  const totalCollected = jamaah.reduce((sum, j) => sum + j.bayar, 0);

  const formatRupiah = (num) => `Rp ${(num / 1e6).toFixed(1)} jt`;

  const PayModal = ({ j }) => (
    <Modal title="Input Pembayaran" onClose={() => { setShowPayModal(false); setPayAmount(""); }} width={440}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16, padding: "12px 14px", background: T.g50, borderRadius: 10, flexWrap: "wrap" }}>
        <div style={{
          width: 40, height: 40, borderRadius: "50%",
          background: T.em700 + "22",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 700, color: T.em700,
        }}>{j.nama.split(" ").map(x => x[0]).join("").slice(0, 2)}</div>
        <div>
          <div style={{ fontWeight: 700, color: T.ink900 }}>{j.nama}</div>
          <div style={{ fontSize: 11, color: T.g500 }}>{j.paket}</div>
        </div>
      </div>

      <div style={{ background: T.redBg, borderRadius: 8, padding: "10px 12px", marginBottom: 16 }}>
        <div style={{ fontSize: 12, color: T.g500 }}>Outstanding</div>
        <div style={{ fontSize: 18, fontWeight: 800, color: T.red }}>{formatRupiah(j.out)}</div>
      </div>

      <FIn label="Jumlah Pembayaran" value={payAmount} onChange={setPayAmount} ph="Masukkan nominal" type="number" />

      {payAmount && (
        <div style={{ marginTop: 12, padding: "12px 14px", background: T.g50, borderRadius: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, flexWrap: "wrap", gap: 4 }}>
            <span style={{ color: T.g500 }}>Outstanding Awal</span>
            <span>{formatRupiah(j.out)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginTop: 4, flexWrap: "wrap", gap: 4 }}>
            <span style={{ color: T.g500 }}>Dibayar</span>
            <span style={{ color: T.green, fontWeight: 600 }}>{formatRupiah(parseFloat(payAmount) * 1000000)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginTop: 8, paddingTop: 8, borderTop: `1px solid ${T.g200}`, flexWrap: "wrap", gap: 4 }}>
            <span style={{ fontWeight: 600 }}>Sisa Outstanding</span>
            <span style={{ fontWeight: 700, color: T.em700 }}>
              {formatRupiah(j.out - parseFloat(payAmount) * 1000000)}
            </span>
          </div>
        </div>
      )}

      <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
        <Btn label="Batal" variant="outline" onClick={() => setShowPayModal(false)} />
        <Btn label="Simpan Pembayaran" variant="primary" onClick={() => setShowPayModal(false)} full />
      </div>
    </Modal>
  );

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: T.ink900, margin: 0 }}>Pembayaran</h1>
        <p style={{ fontSize: 13, color: T.g500, margin: "4px 0 0" }}>Kelola pembayaran dan outstanding jamaah</p>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>
        <Card>
          <div style={{ fontSize: 11, fontWeight: 600, color: T.g500, textTransform: "uppercase", letterSpacing: 0.5 }}>Total Terkumpul</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: T.green, marginTop: 8 }}>{formatRupiah(totalCollected)}</div>
          <div style={{ fontSize: 12, color: T.g500, marginTop: 4 }}>dari {jamaah.length} jamaah</div>
        </Card>
        <Card>
          <div style={{ fontSize: 11, fontWeight: 600, color: T.g500, textTransform: "uppercase", letterSpacing: 0.5 }}>Total Outstanding</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: T.red, marginTop: 8 }}>{formatRupiah(totalOutstanding)}</div>
          <div style={{ fontSize: 12, color: T.g500, marginTop: 4 }}>dari {withOutstanding.length} jamaah</div>
        </Card>
        <Card>
          <div style={{ fontSize: 11, fontWeight: 600, color: T.g500, textTransform: "uppercase", letterSpacing: 0.5 }}>Lunas</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: T.em700, marginTop: 8 }}>{jamaah.filter(j => j.out === 0).length}</div>
          <div style={{ fontSize: 12, color: T.g500, marginTop: 4 }}>jamaah</div>
        </Card>
      </div>

      {/* Outstanding List */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12, color: T.ink900 }}>
          Jamaah dengan Outstanding ({withOutstanding.length})
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {withOutstanding.map(j => (
            <Card key={j.id} onClick={() => { setSelected(j); setShowPayModal(true); }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: "50%",
                    background: T.em700 + "22",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 700, color: T.em700, fontSize: 14,
                    flexShrink: 0,
                  }}>{j.nama.split(" ").map(x => x[0]).join("").slice(0, 2)}</div>
                  <div>
                    <div style={{ fontWeight: 700, color: T.ink900 }}>{j.nama}</div>
                    <div style={{ fontSize: 11, color: T.g500, marginTop: 2 }}>{j.paket} · {j.cabang}</div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 800, color: T.red, fontSize: 15 }}>{formatRupiah(j.out)}</div>
                  <SB s={j.status} />
                </div>
              </div>
            </Card>
          ))}
          {withOutstanding.length === 0 && (
            <div style={{ textAlign: "center", padding: "40px", color: T.g400 }}>
              🎉 Semua jamaah sudah lunas!
            </div>
          )}
        </div>
      </div>

      {/* Recent Payments */}
      <div>
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12, color: T.ink900 }}>Pembayaran Terakhir</div>
        <Card style={{ padding: 0 }}>
          <div className="table-wrapper">
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: T.g50 }}>
                  {["Tanggal", "Jamaah", "Jumlah", "Metode"].map((h, i) => (
                    <th key={i} style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: T.g400, fontSize: 10.5, textTransform: "uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["03 Mar 2026", "Ahmad Yani", "Rp 5 jt", "Transfer Bank"],
                  ["02 Mar 2026", "Siti Aminah", "Rp 10 jt", "Transfer Bank"],
                  ["01 Mar 2026", "Budi Santoso", "Rp 5 jt", "Cash"],
                ].map((row, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid ${T.g100}` }}>
                    {row.map((cell, j) => (
                      <td key={j} style={{ padding: "11px 14px", color: T.ink700 }}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Modal */}
      {showPayModal && selected && <PayModal j={selected} />}
    </div>
  );
};