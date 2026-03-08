import Icon, { ICONS } from "./Icon";

const NAV_ITEMS = [
  { id: "dashboard",    label: "Dashboard",   icon: "home"   },
  { id: "transactions", label: "Lançamentos", icon: "wallet" },
  { id: "budget",       label: "Orçamento",   icon: "budget" },
  { id: "reports",      label: "Relatórios",  icon: "chart"  },
];

export default function Sidebar({ page, setPage, currentUser, onLogout }) {
  const nav = currentUser.role === "admin"
    ? [...NAV_ITEMS, { id: "settings", label: "Membros", icon: "users" }]
    : NAV_ITEMS;

  return (
    <aside style={{
      width: 240, background: "#fff",
      borderRight: "1px solid #F1F5F9",
      display: "flex", flexDirection: "column",
      position: "fixed", top: 0, left: 0,
      height: "100vh", zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ padding: "24px 20px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, background: "#4F87FF",
            borderRadius: 10, display: "flex",
            alignItems: "center", justifyContent: "center",
          }}>
            <Icon d={ICONS.wallet} size={19} color="#fff" />
          </div>
          <span style={{ fontWeight: 800, fontSize: 16, color: "#111" }}>FinançaFamília</span>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "8px 12px" }}>
        {nav.map((item) => (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            style={{
              width: "100%", display: "flex", alignItems: "center",
              gap: 10, padding: "10px 12px", borderRadius: 10,
              border: "none", cursor: "pointer", fontFamily: "inherit",
              fontSize: 14, fontWeight: page === item.id ? 700 : 500,
              background: page === item.id ? "#EFF6FF" : "transparent",
              color: page === item.id ? "#4F87FF" : "#6B7280",
              marginBottom: 2, transition: "all .15s",
            }}
          >
            <Icon d={ICONS[item.icon]} size={17} color={page === item.id ? "#4F87FF" : "#9CA3AF"} />
            {item.label}
          </button>
        ))}
      </nav>

      {/* User */}
      <div style={{ padding: "16px 12px 20px", borderTop: "1px solid #F1F5F9" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "10px 12px", borderRadius: 10, marginBottom: 6,
          background: "#F9FAFB",
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: "#4F87FF", display: "flex",
            alignItems: "center", justifyContent: "center",
            color: "#fff", fontWeight: 800, fontSize: 14,
          }}>
            {currentUser.avatar || currentUser.name[0]}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "#111", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {currentUser.name}
            </p>
            <p style={{ margin: 0, fontSize: 11, color: "#9CA3AF" }}>
              {currentUser.role === "admin" ? "Admin" : "Membro"}
            </p>
          </div>
        </div>
        <button
          onClick={onLogout}
          style={{
            width: "100%", display: "flex", alignItems: "center",
            gap: 8, padding: "8px 12px", borderRadius: 9,
            border: "none", cursor: "pointer", fontFamily: "inherit",
            fontSize: 13, color: "#9CA3AF", background: "transparent",
          }}
        >
          <Icon d={ICONS.logout} size={15} color="#9CA3AF" />
          Sair
        </button>
      </div>
    </aside>
  );
}