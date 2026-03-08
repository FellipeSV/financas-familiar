import Icon, { ICONS } from "./Icon";

export function Badge({ color, children }) {
  return (
    <span style={{
      background: color + "18", color,
      padding: "2px 10px", borderRadius: 20,
      fontSize: 12, fontWeight: 600,
    }}>
      {children}
    </span>
  );
}

export function Card({ children, style = {} }) {
  return (
    <div style={{
      background: "#fff", borderRadius: 16,
      padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      border: "1px solid #F1F5F9", ...style,
    }}>
      {children}
    </div>
  );
}

export function Button({ children, onClick, variant = "primary", size = "md", icon, style = {}, disabled = false }) {
  const base = {
    display: "inline-flex", alignItems: "center", gap: 6,
    borderRadius: 10, fontWeight: 600,
    cursor: disabled ? "not-allowed" : "pointer",
    border: "none", transition: "all .15s",
    fontFamily: "inherit", opacity: disabled ? 0.5 : 1,
  };
  const variants = {
    primary:   { background: "#4F87FF", color: "#fff",     padding: size === "sm" ? "6px 14px" : "10px 20px", fontSize: size === "sm" ? 13 : 14 },
    secondary: { background: "#F1F5F9", color: "#374151",  padding: size === "sm" ? "6px 14px" : "10px 20px", fontSize: size === "sm" ? 13 : 14 },
    danger:    { background: "#FEF2F2", color: "#EF4444",  padding: size === "sm" ? "6px 14px" : "10px 20px", fontSize: size === "sm" ? 13 : 14 },
    ghost:     { background: "transparent", color: "#6B7280", padding: size === "sm" ? "6px 10px" : "8px 12px", fontSize: size === "sm" ? 13 : 14 },
  };
  return (
    <button style={{ ...base, ...variants[variant], ...style }} onClick={onClick} disabled={disabled}>
      {icon && <Icon d={ICONS[icon]} size={15} />}
      {children}
    </button>
  );
}

export function Input({ label, value, onChange, type = "text", options, placeholder, required }) {
  const inputStyle = {
    width: "100%", padding: "9px 12px",
    border: "1.5px solid #E5E7EB", borderRadius: 9,
    fontSize: 14, fontFamily: "inherit",
    outline: "none", boxSizing: "border-box",
  };
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>
        {label}{required && <span style={{ color: "#EF4444" }}> *</span>}
      </label>
      {options ? (
        <select value={value} onChange={(e) => onChange(e.target.value)}
          style={{ ...inputStyle, background: "#fff", color: "#111" }}>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder} style={inputStyle} />
      )}
    </div>
  );
}

export function Modal({ title, onClose, children }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.25)",
      zIndex: 1000, display: "flex", alignItems: "center",
      justifyContent: "center", padding: 20,
    }}>
      <div style={{
        background: "#fff", borderRadius: 18, padding: 28,
        width: "100%", maxWidth: 480,
        boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
        maxHeight: "90vh", overflowY: "auto",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#111" }}>{title}</h3>
          <button onClick={onClose} style={{
            background: "#F1F5F9", border: "none",
            borderRadius: 8, padding: "6px 8px", cursor: "pointer",
          }}>
            <Icon d={ICONS.x} size={16} color="#6B7280" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}