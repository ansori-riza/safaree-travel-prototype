import { T } from "../tokens";

// ─── BADGE ─────────────────────────────────────────────────────────────────────
export const Bdg = ({ label, type = "neutral" }) => {
  const m = {
    neutral: { bg: T.g100, c: T.g500 },
    blue: { bg: T.blueBg, c: T.blue },
    green: { bg: T.greenBg, c: T.green },
    amber: { bg: T.amberBg, c: T.amber },
    red: { bg: T.redBg, c: T.red },
    teal: { bg: T.tealBg, c: T.teal },
    gold: { bg: T.gold50, c: T.gold600 },
    purple: { bg: "#EDE9FE", c: "#5B21B6" },
  };
  const s = m[type] || m.neutral;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center",
      padding: "2px 9px", borderRadius: 99,
      fontSize: 10.5, fontWeight: 700, letterSpacing: 0.3,
      background: s.bg, color: s.c,
    }}>{label}</span>
  );
};

// ─── BUTTON ────────────────────────────────────────────────────────────────────
export const Btn = ({ label, icon, variant = "primary", size = "md", onClick, full, disabled }) => {
  const v = {
    primary: { bg: T.em700, color: "#fff", border: "none" },
    gold: { bg: T.gold600, color: "#fff", border: "none" },
    outline: { bg: "transparent", color: T.ink700, border: `1.5px solid ${T.g300}` },
    ghost: { bg: "transparent", color: T.ink400, border: `1px solid ${T.g200}` },
    danger: { bg: T.redBg, color: T.red, border: `1px solid ${T.red}30` },
    white: { bg: "#fff", color: T.em700, border: "none" },
    "portal-ghost": { bg: "transparent", color: "rgba(255,255,255,0.7)", border: "1.5px solid rgba(255,255,255,0.2)" },
  }[variant] || {};
  const sz = { sm: "5px 12px / 12px", md: "8px 16px / 13px", lg: "11px 24px / 14px" }[size].split(" / ");
  return (
    <button onClick={onClick} disabled={disabled} style={{
      ...v, padding: sz[0], fontSize: sz[1], borderRadius: 8,
      fontWeight: 600, cursor: disabled ? "not-allowed" : "pointer", display: "inline-flex",
      alignItems: "center", gap: 6, width: full ? "100%" : "auto",
      justifyContent: full ? "center" : "flex-start",
      opacity: disabled ? 0.5 : 1,
    }}>
      {icon && <span>{icon}</span>}
      {label}
    </button>
  );
};

// ─── AVATAR ────────────────────────────────────────────────────────────────────
export const Av = ({ name, size = 32 }) => {
  const ini = (name || "?").split(" ").map(x => x[0]).join("").slice(0, 2).toUpperCase();
  const cols = [T.em700, T.blue, T.gold600, "#805AD5", "#D53F8C"];
  const col = cols[(name || "A").charCodeAt(0) % cols.length];
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: col + "22", border: `1.5px solid ${col}55`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.34, fontWeight: 700, color: col, flexShrink: 0,
    }}>{ini}</div>
  );
};

// ─── TABLE ─────────────────────────────────────────────────────────────────────
export const Tbl = ({ cols, rows, onRow }) => (
  <div style={{ overflowX: "auto" }}>
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
      <thead>
        <tr style={{ background: T.g50, borderBottom: `2px solid ${T.g200}` }}>
          {cols.map((c, i) => (
            <th key={i} style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: T.g400, fontSize: 10.5, textTransform: "uppercase", letterSpacing: 0.6 }}>
              {c.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} onClick={() => onRow && onRow(row)} style={{ borderBottom: `1px solid ${T.g100}`, cursor: onRow ? "pointer" : "default" }}
            onMouseEnter={e => e.currentTarget.style.background = T.g50}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            {cols.map((c, j) => (
              <td key={j} style={{ padding: "11px 14px", color: T.ink700 }}>
                {c.render ? c.render(row[c.key], row) : row[c.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// ─── MODAL ─────────────────────────────────────────────────────────────────────
export const Modal = ({ title, onClose, children, width = 520 }) => (
  <div style={{
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)",
    display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2000,
  }} onClick={onClose}>
    <div style={{
      background: "#fff", borderRadius: 16, width, maxWidth: "92vw",
      maxHeight: "86vh", overflow: "auto",
      boxShadow: "0 20px 60px rgba(0,0,0,0.2), 0 8px 24px rgba(0,0,0,0.08)",
    }} onClick={e => e.stopPropagation()}>
      <div style={{
        padding: "18px 22px", borderBottom: `1px solid ${T.g200}`,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        position: "sticky", top: 0, background: "#fff", zIndex: 1,
      }}>
        <div style={{ fontWeight: 700, fontSize: 15, color: T.ink900 }}>{title}</div>
        <button onClick={onClose} style={{
          background: T.g100, border: "none", borderRadius: 8,
          width: 30, height: 30, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
        }}>✕</button>
      </div>
      <div style={{ padding: "20px 22px" }}>{children}</div>
    </div>
  </div>
);

// ─── PROGRESS ──────────────────────────────────────────────────────────────────
export const Prog = ({ val, max, color = T.em700 }) => (
  <div style={{ background: T.g200, borderRadius: 99, height: 5, overflow: "hidden", marginTop: 4 }}>
    <div style={{ width: `${Math.min(100, (val / max) * 100)}%`, height: "100%", background: color, borderRadius: 99, transition: "width 0.4s" }} />
  </div>
);

// ─── STATUS BADGE ──────────────────────────────────────────────────────────────
const sbMap = {
  "Lead": ["blue", "Lead"],
  "Terdaftar": ["blue", "Terdaftar"],
  "Booking Confirmed": ["teal", "Booking Confirmed"],
  "DP Diterima": ["amber", "DP Diterima"],
  "Lunas": ["green", "✓ Lunas"],
  "Dokumen Lengkap": ["teal", "Dokumen Lengkap"],
  "Visa Terbit": ["green", "✓ Visa Terbit"],
  "Berangkat": ["green", "Berangkat"],
  "Cancelled": ["red", "Cancelled"],
  "Verified": ["green", "Verified"],
  "Pending": ["amber", "Pending"],
  "CONFIRMED": ["green", "CONFIRMED"],
  "DRAFT": ["neutral", "DRAFT"],
  "DEPARTED": ["blue", "DEPARTED"],
  "COMPLETED": ["teal", "COMPLETED"],
  "OPEN": ["green", "OPEN"],
  "FULL": ["red", "FULL"],
  "CLOSED": ["neutral", "CLOSED"],
};

export const SB = ({ s }) => {
  const [t, l] = sbMap[s] || ["neutral", s];
  return <Bdg label={l} type={t} />;
};

// ─── INPUT FIELD ───────────────────────────────────────────────────────────────
export const FIn = ({ label, value, onChange, ph, type = "text", mono, req }) => (
  <div>
    <div style={{ fontSize: 11, fontWeight: 700, color: T.g500, marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>
      {label}{req && <span style={{ color: T.red }}> *</span>}
    </div>
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={ph}
      style={{
        width: "100%", padding: "9px 12px", borderRadius: 8,
        border: `1.5px solid ${T.g300}`, fontSize: 13, outline: "none",
        boxSizing: "border-box", fontFamily: mono ? "monospace" : "inherit"
      }}
      onFocus={e => e.target.style.borderColor = T.em700}
      onBlur={e => e.target.style.borderColor = T.g300}
    />
  </div>
);

// ─── CARD ──────────────────────────────────────────────────────────────────────
export const Card = ({ children, onClick, style = {} }) => (
  <div
    onClick={onClick}
    style={{
      background: "#fff",
      borderRadius: 12,
      border: `1px solid ${T.g200}`,
      padding: "16px",
      cursor: onClick ? "pointer" : "default",
      transition: "transform 0.15s, box-shadow 0.15s",
      ...style
    }}
    onMouseEnter={e => {
      if (onClick) {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)";
      }
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = "none";
      e.currentTarget.style.boxShadow = "none";
    }}
  >
    {children}
  </div>
);
