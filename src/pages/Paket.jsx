import { useState } from "react";
import { T } from "../tokens";
import { Ic } from "../components/Icon";
import { Btn, Card, Modal, FIn, Prog, SB } from "../components/UI";
import { paketData, jamaahData } from "../data/sampleData";

export const Paket = () => {
  const [paket, setPaket] = useState(paketData);
  const [selected, setSelected] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const AddPaketModal = () => {
    const [nama, setNama] = useState("");
    const [tgl, setTgl] = useState("");
    const [harga, setHarga] = useState("");
    const [seat, setSeat] = useState("");

    const handleAdd = () => {
      if (!nama || !tgl || !harga || !seat) return;
      const newP = {
        id: `PKT-${Date.now().toString().slice(-3)}`,
        nama,
        tgl,
        harga: parseFloat(harga) * 1000000,
        seat: parseInt(seat),
        terisi: 0,
      };
      setPaket([...paket, newP]);
      setShowAddModal(false);
    };

    return (
      <Modal title="Tambah Paket Baru" onClose={() => setShowAddModal(false)} width={480}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <FIn label="Nama Paket" value={nama} onChange={setNama} ph="Reguler 9 Hari" req />
          <FIn label="Tanggal Keberangkatan" value={tgl} onChange={setTgl} type="date" req />
          <FIn label="Harga (juta)" value={harga} onChange={setHarga} ph="25" type="number" req />
          <FIn label="Jumlah Seat" value={seat} onChange={setSeat} ph="40" type="number" req />
          <div style={{ display: "flex", gap: 10, marginTop: 8, flexWrap: "wrap" }}>
            <Btn label="Batal" variant="outline" onClick={() => setShowAddModal(false)} />
            <Btn label="Simpan Paket" variant="primary" onClick={handleAdd} full />
          </div>
        </div>
      </Modal>
    );
  };

  const DetailModal = ({ p }) => {
    const jamaahPaket = jamaahData.filter(j => j.paket === p.nama);
    
    return (
      <Modal title="Detail Paket" onClose={() => setSelected(null)} width={600}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18, color: T.ink900 }}>{p.nama}</div>
            <div style={{ fontSize: 13, color: T.g500, marginTop: 4 }}>Keberangkatan: {p.tgl}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontWeight: 800, fontSize: 20, color: T.em700 }}>Rp {(p.harga / 1e6).toFixed(0)} jt</div>
            <div style={{ fontSize: 12, color: T.g500, marginTop: 2 }}>per jamaah</div>
          </div>
        </div>

        {/* Seat Progress */}
        <div style={{ background: T.g50, borderRadius: 10, padding: "14px 16px", marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, flexWrap: "wrap", gap: 4 }}>
            <span style={{ fontWeight: 600, color: T.ink700 }}>Kapasitas Seat</span>
            <span style={{ fontWeight: 700, color: T.ink900 }}>{p.terisi}/{p.seat}</span>
          </div>
          <Prog val={p.terisi} max={p.seat} color={p.terisi >= p.seat * 0.8 ? T.amber : T.em700} />
          <div style={{ fontSize: 12, color: T.g500, marginTop: 6 }}>
            Tersisa {p.seat - p.terisi} seat
          </div>
        </div>

        {/* Jamaah List */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 10, color: T.ink900 }}>
            Jamaah Terdaftar ({jamaahPaket.length})
          </div>
          {jamaahPaket.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 200, overflowY: "auto" }}>
              {jamaahPaket.map(j => (
                <div key={j.id} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px 12px",
                  background: T.g50,
                  borderRadius: 8,
                  flexWrap: "wrap",
                  gap: 8,
                }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13, color: T.ink900 }}>{j.nama}</div>
                    <div style={{ fontSize: 11, color: T.g500 }}>{j.id}</div>
                  </div>
                  <SB s={j.status} />
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "20px", color: T.g400, fontSize: 13 }}>
              Belum ada jamaah terdaftar
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Btn label="Edit Paket" variant="outline" onClick={() => {}} />
          <Btn label="Lihat Semua Jamaah" variant="primary" onClick={() => {}} />
        </div>
      </Modal>
    );
  };

  return (
    <div>
      {/* Header */}
      <div className="header-actions" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: T.ink900, margin: 0 }}>Daftar Paket</h1>
          <p style={{ fontSize: 13, color: T.g500, margin: "4px 0 0" }}>Kelola paket umrah dan haji</p>
        </div>
        <Btn label="Tambah Paket" icon="+" variant="primary" onClick={() => setShowAddModal(true)} />
      </div>

      {/* Paket Grid */}
      <div className="paket-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
        {paket.map(p => {
          const available = p.seat - p.terisi;
          const percent = (p.terisi / p.seat) * 100;
          return (
            <Card key={p.id} onClick={() => setSelected(p)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: T.ink900 }}>{p.nama}</div>
                  <div style={{ fontSize: 12, color: T.g500, marginTop: 2 }}>{p.tgl}</div>
                </div>
                <div style={{
                  padding: "4px 10px",
                  borderRadius: 99,
                  background: available <= 5 ? T.redBg : available <= 10 ? T.amberBg : T.greenBg,
                  color: available <= 5 ? T.red : available <= 10 ? T.amber : T.green,
                  fontSize: 11, fontWeight: 700,
                  whiteSpace: "nowrap",
                }}>
                  {available <= 5 ? "Hampir Penuh" : available <= 10 ? "Tersedia" : "Tersedia"}
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexWrap: "wrap", gap: 4 }}>
                <div style={{ fontWeight: 800, fontSize: 18, color: T.em700 }}>Rp {(p.harga / 1e6).toFixed(0)} jt</div>
                <div style={{ fontSize: 12, color: T.g500 }}>{p.terisi}/{p.seat} seat</div>
              </div>

              <Prog val={p.terisi} max={p.seat} color={percent >= 80 ? T.amber : T.em700} />
            </Card>
          );
        })}
      </div>

      {/* Modals */}
      {showAddModal && <AddPaketModal />}
      {selected && <DetailModal p={selected} />}
    </div>
  );
};