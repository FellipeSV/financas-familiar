import { useState, useMemo } from "react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from "recharts";

// ─── ICONS ────────────────────────────────────────────────────────────────────
const Icon = ({ d, size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const Icons = {
  home: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10",
  wallet: "M21 12V7H5a2 2 0 0 1 0-4h14v4 M3 5v14a2 2 0 0 0 2 2h16v-5 M18 12a2 2 0 0 0 0 4h4v-4z",
  chart: "M18 20V10 M12 20V4 M6 20v-6",
  budget: "M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5",
  plus: "M12 5v14 M5 12h14",
  trash: "M3 6h18 M8 6V4h8v2 M19 6l-1 14H6L5 6",
  edit: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75 M9 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9",
  arrow_up: "M12 19V5 M5 12l7-7 7 7",
  arrow_down: "M12 5v14 M19 12l-7 7-7-7",
  x: "M18 6L6 18 M6 6l12 12",
  check: "M20 6L9 17l-5-5",
  alert: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z M12 9v4 M12 17h.01",
  settings: "M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
};

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const MONTHS = ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];
const CATEGORIES_INCOME = ["Salário","Freelance","Investimentos","Aluguel","Outros"];
const CATEGORIES_EXPENSE = ["Moradia","Alimentação","Transporte","Saúde","Educação","Lazer","Vestuário","Serviços","Outros"];
const COLORS = ["#4F87FF","#34D399","#F59E0B","#EF4444","#A78BFA","#FB923C","#60A5FA","#F472B6","#2DD4BF"];
const CURRENT_MONTH = new Date().getMonth();
const CURRENT_YEAR = new Date().getFullYear();

// ─── INITIAL DATA ─────────────────────────────────────────────────────────────
const INITIAL_STATE = {
  users: [{ id: 1, name: "Admin", email: "admin@familia.com", password: "1234", role: "admin", avatar: "A" }],
  members: [{ id: 1, name: "Admin", role: "admin" }],
  transactions: [
    { id: 1, type: "income", category: "Salário", description: "Salário Março", amount: 5000, date: "2026-03-05", month: 2, year: 2026, memberId: 1 },
    { id: 2, type: "expense", category: "Moradia", description: "Aluguel", amount: 1200, date: "2026-03-01", month: 2, year: 2026, memberId: 1 },
    { id: 3, type: "expense", category: "Alimentação", description: "Supermercado", amount: 650, date: "2026-03-03", month: 2, year: 2026, memberId: 1 },
    { id: 4, type: "expense", category: "Transporte", description: "Combustível", amount: 300, date: "2026-03-04", month: 2, year: 2026, memberId: 1 },
    { id: 5, type: "income", category: "Freelance", description: "Projeto Web", amount: 1500, date: "2026-03-10", month: 2, year: 2026, memberId: 1 },
    { id: 6, type: "expense", category: "Lazer", description: "Cinema + Jantar", amount: 220, date: "2026-03-07", month: 2, year: 2026, memberId: 1 },
    { id: 7, type: "expense", category: "Saúde", description: "Farmácia", amount: 180, date: "2026-03-08", month: 2, year: 2026, memberId: 1 },
    { id: 8, type: "income", category: "Salário", description: "Salário Fev", amount: 5000, date: "2026-02-05", month: 1, year: 2026, memberId: 1 },
    { id: 9, type: "expense", category: "Moradia", description: "Aluguel", amount: 1200, date: "2026-02-01", month: 1, year: 2026, memberId: 1 },
    { id: 10, type: "expense", category: "Alimentação", description: "Mercado", amount: 580, date: "2026-02-10", month: 1, year: 2026, memberId: 1 },
  ],
  budgets: [
    { id: 1, category: "Moradia", limit: 1500, month: 2, year: 2026 },
    { id: 2, category: "Alimentação", limit: 800, month: 2, year: 2026 },
    { id: 3, category: "Transporte", limit: 400, month: 2, year: 2026 },
    { id: 4, category: "Lazer", limit: 300, month: 2, year: 2026 },
    { id: 5, category: "Saúde", limit: 250, month: 2, year: 2026 },
  ],
};

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const fmt = (v) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v);
const fmtDate = (d) => new Date(d + "T12:00:00").toLocaleDateString("pt-BR");

// ─── COMPONENTS ───────────────────────────────────────────────────────────────
const Badge = ({ color, children }) => (
  <span style={{ background: color + "18", color, padding: "2px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{children}</span>
);

const Card = ({ children, style = {} }) => (
  <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #F1F5F9", ...style }}>
    {children}
  </div>
);

const Button = ({ children, onClick, variant = "primary", size = "md", icon, style = {}, disabled = false }) => {
  const base = { display: "inline-flex", alignItems: "center", gap: 6, borderRadius: 10, fontWeight: 600, cursor: disabled ? "not-allowed" : "pointer", border: "none", transition: "all .15s", fontFamily: "inherit", opacity: disabled ? 0.5 : 1 };
  const variants = {
    primary: { background: "#4F87FF", color: "#fff", padding: size === "sm" ? "6px 14px" : "10px 20px", fontSize: size === "sm" ? 13 : 14 },
    secondary: { background: "#F1F5F9", color: "#374151", padding: size === "sm" ? "6px 14px" : "10px 20px", fontSize: size === "sm" ? 13 : 14 },
    danger: { background: "#FEF2F2", color: "#EF4444", padding: size === "sm" ? "6px 14px" : "10px 20px", fontSize: size === "sm" ? 13 : 14 },
    ghost: { background: "transparent", color: "#6B7280", padding: size === "sm" ? "6px 10px" : "8px 12px", fontSize: size === "sm" ? 13 : 14 },
  };
  return (
    <button style={{ ...base, ...variants[variant], ...style }} onClick={onClick} disabled={disabled}>
      {icon && <Icon d={Icons[icon]} size={15} />} {children}
    </button>
  );
};

const Input = ({ label, value, onChange, type = "text", options, placeholder, required }) => (
  <div style={{ marginBottom: 16 }}>
    <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>{label}{required && <span style={{ color: "#EF4444" }}> *</span>}</label>
    {options ? (
      <select value={value} onChange={e => onChange(e.target.value)} style={{ width: "100%", padding: "9px 12px", border: "1.5px solid #E5E7EB", borderRadius: 9, fontSize: 14, fontFamily: "inherit", outline: "none", background: "#fff", color: "#111" }}>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    ) : (
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={{ width: "100%", padding: "9px 12px", border: "1.5px solid #E5E7EB", borderRadius: 9, fontSize: 14, fontFamily: "inherit", outline: "none", boxSizing: "border-box" }} />
    )}
  </div>
);

const Modal = ({ title, onClose, children }) => (
  <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.25)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
    <div style={{ background: "#fff", borderRadius: 18, padding: 28, width: "100%", maxWidth: 480, boxShadow: "0 20px 60px rgba(0,0,0,0.15)", maxHeight: "90vh", overflowY: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
        <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#111" }}>{title}</h3>
        <button onClick={onClose} style={{ background: "#F1F5F9", border: "none", borderRadius: 8, padding: "6px 8px", cursor: "pointer" }}>
          <Icon d={Icons.x} size={16} color="#6B7280" />
        </button>
      </div>
      {children}
    </div>
  </div>
);

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────────
const LoginPage = ({ users, onLogin }) => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const user = users.find(u => u.email === email && u.password === pass);
    if (user) { setError(""); onLogin(user); }
    else setError("E-mail ou senha incorretos.");
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #EFF6FF 0%, #F0FDF4 100%)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ width: "100%", maxWidth: 420, padding: 20 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 60, height: 60, background: "#4F87FF", borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
            <Icon d={Icons.wallet} size={28} color="#fff" />
          </div>
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "#111" }}>FinançaFamília</h1>
          <p style={{ margin: "6px 0 0", color: "#6B7280", fontSize: 15 }}>Controle financeiro para sua família</p>
        </div>
        <Card>
          <Input label="E-mail" value={email} onChange={setEmail} type="email" placeholder="admin@familia.com" required />
          <Input label="Senha" value={pass} onChange={setPass} type="password" placeholder="••••••" required />
          {error && <p style={{ color: "#EF4444", fontSize: 13, margin: "-8px 0 12px", display: "flex", alignItems: "center", gap: 5 }}><Icon d={Icons.alert} size={14} />{error}</p>}
          <Button onClick={handleLogin} style={{ width: "100%", justifyContent: "center" }}>Entrar</Button>
          <p style={{ textAlign: "center", fontSize: 13, color: "#9CA3AF", marginTop: 14, marginBottom: 0 }}>Demo: admin@familia.com / 1234</p>
        </Card>
      </div>
    </div>
  );
};

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
const Dashboard = ({ transactions, budgets, members }) => {
  const month = CURRENT_MONTH; const year = CURRENT_YEAR;
  const mt = transactions.filter(t => t.month === month && t.year === year);
  const totalIncome = mt.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = mt.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpense;

  const expByCategory = CATEGORIES_EXPENSE.map(cat => ({
    name: cat, value: mt.filter(t => t.type === "expense" && t.category === cat).reduce((s, t) => s + t.amount, 0)
  })).filter(c => c.value > 0);

  const monthlyData = Array.from({ length: 6 }, (_, i) => {
    const m = (month - 5 + i + 12) % 12;
    const y = month - 5 + i < 0 ? year - 1 : year;
    const filtered = transactions.filter(t => t.month === m && t.year === y);
    return {
      name: MONTHS[m],
      Receitas: filtered.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0),
      Despesas: filtered.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0),
    };
  });

  const recentTx = [...mt].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  const StatCard = ({ label, value, icon, color, sub }) => (
    <Card>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <p style={{ margin: "0 0 6px", fontSize: 13, color: "#6B7280", fontWeight: 500 }}>{label}</p>
          <p style={{ margin: 0, fontSize: 24, fontWeight: 800, color }}>{value}</p>
          {sub && <p style={{ margin: "4px 0 0", fontSize: 12, color: "#9CA3AF" }}>{sub}</p>}
        </div>
        <div style={{ background: color + "15", borderRadius: 12, padding: 10 }}>
          <Icon d={Icons[icon]} size={22} color={color} />
        </div>
      </div>
    </Card>
  );

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#111" }}>Dashboard</h2>
        <p style={{ margin: "4px 0 0", color: "#6B7280", fontSize: 14 }}>{MONTHS[month]} {year}</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 24 }}>
        <StatCard label="Receitas do Mês" value={fmt(totalIncome)} icon="arrow_up" color="#34D399" sub={`${mt.filter(t => t.type === "income").length} lançamentos`} />
        <StatCard label="Despesas do Mês" value={fmt(totalExpense)} icon="arrow_down" color="#EF4444" sub={`${mt.filter(t => t.type === "expense").length} lançamentos`} />
        <StatCard label="Saldo do Mês" value={fmt(balance)} icon="wallet" color={balance >= 0 ? "#4F87FF" : "#EF4444"} sub={balance >= 0 ? "Positivo ✓" : "Negativo ✗"} />
        <StatCard label="Membros" value={members.length} icon="users" color="#A78BFA" sub="na família" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        <Card>
          <h3 style={{ margin: "0 0 18px", fontSize: 15, fontWeight: 700 }}>Receitas vs Despesas (6 meses)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData} barSize={14}>
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={v => `R$${v/1000}k`} />
              <Tooltip formatter={v => fmt(v)} contentStyle={{ borderRadius: 10, border: "1px solid #E5E7EB", fontSize: 13 }} />
              <Legend iconType="circle" iconSize={8} />
              <Bar dataKey="Receitas" fill="#34D399" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Despesas" fill="#4F87FF" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 style={{ margin: "0 0 18px", fontSize: 15, fontWeight: 700 }}>Despesas por Categoria</h3>
          {expByCategory.length === 0 ? <p style={{ color: "#9CA3AF", textAlign: "center", marginTop: 60 }}>Nenhuma despesa</p> : (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={expByCategory} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value">
                  {expByCategory.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={v => fmt(v)} contentStyle={{ borderRadius: 10, border: "1px solid #E5E7EB", fontSize: 13 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 12px", marginTop: 8 }}>
            {expByCategory.map((c, i) => (
              <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS[i % COLORS.length] }} />
                <span style={{ color: "#6B7280" }}>{c.name}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700 }}>Últimas Transações</h3>
        {recentTx.length === 0 ? <p style={{ color: "#9CA3AF", textAlign: "center" }}>Nenhuma transação</p> : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {recentTx.map(tx => (
              <div key={tx.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 14px", background: "#F9FAFB", borderRadius: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: tx.type === "income" ? "#D1FAE5" : "#FEE2E2", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon d={tx.type === "income" ? Icons.arrow_up : Icons.arrow_down} size={16} color={tx.type === "income" ? "#34D399" : "#EF4444"} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: "#111" }}>{tx.description}</p>
                  <p style={{ margin: 0, fontSize: 12, color: "#9CA3AF" }}>{tx.category} · {fmtDate(tx.date)}</p>
                </div>
                <span style={{ fontWeight: 700, color: tx.type === "income" ? "#34D399" : "#EF4444", fontSize: 15 }}>
                  {tx.type === "income" ? "+" : "-"}{fmt(tx.amount)}
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

// ─── TRANSACTIONS ─────────────────────────────────────────────────────────────
const Transactions = ({ transactions, setTransactions, members, currentUser }) => {
  const [filter, setFilter] = useState("all");
  const [filterMonth, setFilterMonth] = useState(CURRENT_MONTH);
  const [showModal, setShowModal] = useState(false);
  const [editTx, setEditTx] = useState(null);
  const [form, setForm] = useState({ type: "expense", category: CATEGORIES_EXPENSE[0], description: "", amount: "", date: new Date().toISOString().split("T")[0], memberId: currentUser.id });

  const filtered = transactions.filter(t => {
    if (t.month !== filterMonth) return false;
    if (filter === "income") return t.type === "income";
    if (filter === "expense") return t.type === "expense";
    return true;
  }).sort((a, b) => new Date(b.date) - new Date(a.date));

  const openAdd = () => { setEditTx(null); setForm({ type: "expense", category: CATEGORIES_EXPENSE[0], description: "", amount: "", date: new Date().toISOString().split("T")[0], memberId: currentUser.id }); setShowModal(true); };
  const openEdit = (tx) => { setEditTx(tx); setForm({ ...tx, amount: String(tx.amount) }); setShowModal(true); };

  const save = () => {
    if (!form.description || !form.amount) return;
    const date = new Date(form.date + "T12:00:00");
    const tx = { ...form, amount: parseFloat(form.amount), month: date.getMonth(), year: date.getFullYear() };
    if (editTx) {
      setTransactions(prev => prev.map(t => t.id === editTx.id ? { ...tx, id: editTx.id } : t));
    } else {
      setTransactions(prev => [...prev, { ...tx, id: Date.now() }]);
    }
    setShowModal(false);
  };

  const del = (id) => setTransactions(prev => prev.filter(t => t.id !== id));

  const totalIncome = filtered.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = filtered.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#111" }}>Receitas & Despesas</h2>
          <p style={{ margin: "4px 0 0", color: "#6B7280", fontSize: 14 }}>{filtered.length} lançamentos</p>
        </div>
        <Button icon="plus" onClick={openAdd}>Novo Lançamento</Button>
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ display: "flex", background: "#F1F5F9", borderRadius: 10, padding: 3 }}>
          {[["all", "Todos"], ["income", "Receitas"], ["expense", "Despesas"]].map(([v, l]) => (
            <button key={v} onClick={() => setFilter(v)} style={{ padding: "6px 14px", borderRadius: 8, border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 600, background: filter === v ? "#fff" : "transparent", color: filter === v ? "#111" : "#6B7280", boxShadow: filter === v ? "0 1px 4px rgba(0,0,0,0.08)" : "none", transition: "all .15s" }}>{l}</button>
          ))}
        </div>
        <select value={filterMonth} onChange={e => setFilterMonth(Number(e.target.value))} style={{ padding: "8px 14px", border: "1.5px solid #E5E7EB", borderRadius: 9, fontSize: 13, fontFamily: "inherit", background: "#fff" }}>
          {MONTHS.map((m, i) => <option key={m} value={i}>{m} {CURRENT_YEAR}</option>)}
        </select>
        <div style={{ marginLeft: "auto", display: "flex", gap: 16, fontSize: 14 }}>
          <span style={{ color: "#34D399", fontWeight: 700 }}>+{fmt(totalIncome)}</span>
          <span style={{ color: "#EF4444", fontWeight: 700 }}>-{fmt(totalExpense)}</span>
          <span style={{ fontWeight: 800, color: totalIncome - totalExpense >= 0 ? "#4F87FF" : "#EF4444" }}>{fmt(totalIncome - totalExpense)}</span>
        </div>
      </div>

      <Card style={{ padding: 0 }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: 48, color: "#9CA3AF" }}>
            <Icon d={Icons.wallet} size={36} color="#D1D5DB" />
            <p style={{ marginTop: 12 }}>Nenhum lançamento encontrado</p>
            <Button onClick={openAdd} size="sm">Adicionar primeiro</Button>
          </div>
        ) : (
          <div>
            {filtered.map((tx, i) => {
              const member = members.find(m => m.id === tx.memberId);
              return (
                <div key={tx.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 20px", borderBottom: i < filtered.length - 1 ? "1px solid #F1F5F9" : "none" }}>
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: tx.type === "income" ? "#D1FAE5" : "#FEE2E2", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon d={tx.type === "income" ? Icons.arrow_up : Icons.arrow_down} size={16} color={tx.type === "income" ? "#34D399" : "#EF4444"} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: "#111" }}>{tx.description}</p>
                    <div style={{ display: "flex", gap: 8, marginTop: 3, flexWrap: "wrap" }}>
                      <Badge color="#4F87FF">{tx.category}</Badge>
                      {member && <span style={{ fontSize: 12, color: "#9CA3AF" }}>{member.name}</span>}
                      <span style={{ fontSize: 12, color: "#9CA3AF" }}>{fmtDate(tx.date)}</span>
                    </div>
                  </div>
                  <span style={{ fontWeight: 700, color: tx.type === "income" ? "#34D399" : "#EF4444", fontSize: 16, flexShrink: 0 }}>
                    {tx.type === "income" ? "+" : "-"}{fmt(tx.amount)}
                  </span>
                  <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
                    <Button variant="ghost" size="sm" onClick={() => openEdit(tx)}><Icon d={Icons.edit} size={14} /></Button>
                    <Button variant="ghost" size="sm" onClick={() => del(tx.id)}><Icon d={Icons.trash} size={14} color="#EF4444" /></Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {showModal && (
        <Modal title={editTx ? "Editar Lançamento" : "Novo Lançamento"} onClose={() => setShowModal(false)}>
          <div style={{ display: "flex", background: "#F1F5F9", borderRadius: 10, padding: 3, marginBottom: 18 }}>
            {[["expense", "Despesa"], ["income", "Receita"]].map(([v, l]) => (
              <button key={v} onClick={() => setForm(f => ({ ...f, type: v, category: v === "income" ? CATEGORIES_INCOME[0] : CATEGORIES_EXPENSE[0] }))} style={{ flex: 1, padding: "7px", borderRadius: 8, border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 600, background: form.type === v ? "#fff" : "transparent", color: form.type === v ? (v === "income" ? "#34D399" : "#EF4444") : "#6B7280", transition: "all .15s" }}>{l}</button>
            ))}
          </div>
          <Input label="Descrição" value={form.description} onChange={v => setForm(f => ({ ...f, description: v }))} placeholder="Ex: Supermercado" required />
          <Input label="Valor (R$)" value={form.amount} onChange={v => setForm(f => ({ ...f, amount: v }))} type="number" placeholder="0,00" required />
          <Input label="Categoria" value={form.category} onChange={v => setForm(f => ({ ...f, category: v }))} options={form.type === "income" ? CATEGORIES_INCOME : CATEGORIES_EXPENSE} />
          <Input label="Data" value={form.date} onChange={v => setForm(f => ({ ...f, date: v }))} type="date" />
          <Input label="Membro" value={form.memberId} onChange={v => setForm(f => ({ ...f, memberId: Number(v) }))} options={members.map(m => m.id)} />
          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <Button variant="secondary" onClick={() => setShowModal(false)} style={{ flex: 1, justifyContent: "center" }}>Cancelar</Button>
            <Button onClick={save} style={{ flex: 1, justifyContent: "center" }}>Salvar</Button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── BUDGET ───────────────────────────────────────────────────────────────────
const Budget = ({ transactions, budgets, setBudgets }) => {
  const month = CURRENT_MONTH; const year = CURRENT_YEAR;
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ category: CATEGORIES_EXPENSE[0], limit: "" });

  const mt = transactions.filter(t => t.month === month && t.year === year && t.type === "expense");

  const budgetData = budgets.filter(b => b.month === month && b.year === year).map(b => {
    const spent = mt.filter(t => t.category === b.category).reduce((s, t) => s + t.amount, 0);
    const pct = Math.min((spent / b.limit) * 100, 100);
    return { ...b, spent, pct };
  });

  const totalBudget = budgetData.reduce((s, b) => s + b.limit, 0);
  const totalSpent = budgetData.reduce((s, b) => s + b.spent, 0);

  const save = () => {
    if (!form.limit) return;
    const existing = budgets.find(b => b.category === form.category && b.month === month && b.year === year);
    if (existing) {
      setBudgets(prev => prev.map(b => b.id === existing.id ? { ...b, limit: parseFloat(form.limit) } : b));
    } else {
      setBudgets(prev => [...prev, { id: Date.now(), category: form.category, limit: parseFloat(form.limit), month, year }]);
    }
    setShowModal(false);
    setForm({ category: CATEGORIES_EXPENSE[0], limit: "" });
  };

  const del = (id) => setBudgets(prev => prev.filter(b => b.id !== id));

  const getColor = (pct) => pct >= 90 ? "#EF4444" : pct >= 70 ? "#F59E0B" : "#34D399";

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#111" }}>Orçamento Mensal</h2>
          <p style={{ margin: "4px 0 0", color: "#6B7280", fontSize: 14 }}>{MONTHS[month]} {year}</p>
        </div>
        <Button icon="plus" onClick={() => setShowModal(true)}>Novo Orçamento</Button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Total Orçado", value: fmt(totalBudget), color: "#4F87FF" },
          { label: "Total Gasto", value: fmt(totalSpent), color: "#EF4444" },
          { label: "Disponível", value: fmt(totalBudget - totalSpent), color: totalBudget - totalSpent >= 0 ? "#34D399" : "#EF4444" },
          { label: "Categorias", value: budgetData.length, color: "#A78BFA" },
        ].map(s => (
          <Card key={s.label}>
            <p style={{ margin: "0 0 6px", fontSize: 12, color: "#6B7280", fontWeight: 500 }}>{s.label}</p>
            <p style={{ margin: 0, fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</p>
          </Card>
        ))}
      </div>

      {budgetData.length === 0 ? (
        <Card style={{ textAlign: "center", padding: 48 }}>
          <Icon d={Icons.budget} size={36} color="#D1D5DB" />
          <p style={{ color: "#9CA3AF", marginTop: 12 }}>Nenhum orçamento definido</p>
          <Button onClick={() => setShowModal(true)} size="sm">Criar primeiro orçamento</Button>
        </Card>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
          {budgetData.map(b => (
            <Card key={b.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                <div>
                  <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#111" }}>{b.category}</p>
                  <p style={{ margin: "3px 0 0", fontSize: 12, color: "#9CA3AF" }}>{fmt(b.spent)} de {fmt(b.limit)}</p>
                </div>
                <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                  <span style={{ fontSize: 15, fontWeight: 800, color: getColor(b.pct) }}>{b.pct.toFixed(0)}%</span>
                  <button onClick={() => del(b.id)} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
                    <Icon d={Icons.trash} size={14} color="#D1D5DB" />
                  </button>
                </div>
              </div>
              <div style={{ background: "#F1F5F9", borderRadius: 99, height: 8, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${b.pct}%`, background: getColor(b.pct), borderRadius: 99, transition: "width .4s" }} />
              </div>
              {b.pct >= 90 && (
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 10, fontSize: 12, color: "#EF4444" }}>
                  <Icon d={Icons.alert} size={13} color="#EF4444" /> Limite quase atingido!
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {showModal && (
        <Modal title="Novo Orçamento" onClose={() => setShowModal(false)}>
          <Input label="Categoria" value={form.category} onChange={v => setForm(f => ({ ...f, category: v }))} options={CATEGORIES_EXPENSE} />
          <Input label="Limite mensal (R$)" value={form.limit} onChange={v => setForm(f => ({ ...f, limit: v }))} type="number" placeholder="0,00" required />
          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <Button variant="secondary" onClick={() => setShowModal(false)} style={{ flex: 1, justifyContent: "center" }}>Cancelar</Button>
            <Button onClick={save} style={{ flex: 1, justifyContent: "center" }}>Salvar</Button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── REPORTS ──────────────────────────────────────────────────────────────────
const Reports = ({ transactions, members }) => {
  const [reportMonth, setReportMonth] = useState(CURRENT_MONTH);
  const mt = transactions.filter(t => t.month === reportMonth && t.year === CURRENT_YEAR);
  const totalIncome = mt.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = mt.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  const incomeByCategory = CATEGORIES_INCOME.map(cat => ({ name: cat, value: mt.filter(t => t.type === "income" && t.category === cat).reduce((s, t) => s + t.amount, 0) })).filter(c => c.value > 0);
  const expByCategory = CATEGORIES_EXPENSE.map(cat => ({ name: cat, value: mt.filter(t => t.type === "expense" && t.category === cat).reduce((s, t) => s + t.amount, 0) })).filter(c => c.value > 0);

  const byMember = members.map(m => ({
    name: m.name,
    Receitas: mt.filter(t => t.memberId === m.id && t.type === "income").reduce((s, t) => s + t.amount, 0),
    Despesas: mt.filter(t => t.memberId === m.id && t.type === "expense").reduce((s, t) => s + t.amount, 0),
  }));

  const evolutionData = Array.from({ length: 6 }, (_, i) => {
    const m = (reportMonth - 5 + i + 12) % 12;
    const y = reportMonth - 5 + i < 0 ? CURRENT_YEAR - 1 : CURRENT_YEAR;
    const f = transactions.filter(t => t.month === m && t.year === y);
    const inc = f.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const exp = f.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    return { name: MONTHS[m], Saldo: inc - exp, Receitas: inc, Despesas: exp };
  });

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#111" }}>Relatórios & Gráficos</h2>
          <p style={{ margin: "4px 0 0", color: "#6B7280", fontSize: 14 }}>Análise financeira detalhada</p>
        </div>
        <select value={reportMonth} onChange={e => setReportMonth(Number(e.target.value))} style={{ padding: "8px 14px", border: "1.5px solid #E5E7EB", borderRadius: 9, fontSize: 13, fontFamily: "inherit", background: "#fff" }}>
          {MONTHS.map((m, i) => <option key={m} value={i}>{m}</option>)}
        </select>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700 }}>Origem das Receitas</h3>
          {incomeByCategory.length === 0 ? <p style={{ color: "#9CA3AF", textAlign: "center", padding: 20 }}>Sem dados</p> : (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={incomeByCategory} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false} style={{ fontSize: 11 }}>
                  {incomeByCategory.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip formatter={v => fmt(v)} contentStyle={{ borderRadius: 10, border: "1px solid #E5E7EB", fontSize: 13 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </Card>

        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700 }}>Distribuição de Despesas</h3>
          {expByCategory.length === 0 ? <p style={{ color: "#9CA3AF", textAlign: "center", padding: 20 }}>Sem dados</p> : (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={expByCategory} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false} style={{ fontSize: 11 }}>
                  {expByCategory.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip formatter={v => fmt(v)} contentStyle={{ borderRadius: 10, border: "1px solid #E5E7EB", fontSize: 13 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </Card>
      </div>

      <Card style={{ marginBottom: 16 }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700 }}>Evolução do Saldo (6 meses)</h3>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={evolutionData}>
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={v => `R$${v / 1000}k`} />
            <Tooltip formatter={v => fmt(v)} contentStyle={{ borderRadius: 10, border: "1px solid #E5E7EB", fontSize: 13 }} />
            <Legend iconType="circle" iconSize={8} />
            <Line type="monotone" dataKey="Receitas" stroke="#34D399" strokeWidth={2.5} dot={{ fill: "#34D399", r: 4 }} />
            <Line type="monotone" dataKey="Despesas" stroke="#EF4444" strokeWidth={2.5} dot={{ fill: "#EF4444", r: 4 }} />
            <Line type="monotone" dataKey="Saldo" stroke="#4F87FF" strokeWidth={2.5} strokeDasharray="5 4" dot={{ fill: "#4F87FF", r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700 }}>Por Membro</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={byMember} barSize={18}>
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={v => `R$${v / 1000}k`} />
              <Tooltip formatter={v => fmt(v)} contentStyle={{ borderRadius: 10, border: "1px solid #E5E7EB", fontSize: 13 }} />
              <Legend iconType="circle" iconSize={8} />
              <Bar dataKey="Receitas" fill="#34D399" radius={[5, 5, 0, 0]} />
              <Bar dataKey="Despesas" fill="#4F87FF" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700 }}>Resumo do Mês</h3>
          {[
            { label: "Total de Receitas", value: fmt(totalIncome), color: "#34D399" },
            { label: "Total de Despesas", value: fmt(totalExpense), color: "#EF4444" },
            { label: "Saldo", value: fmt(totalIncome - totalExpense), color: totalIncome - totalExpense >= 0 ? "#4F87FF" : "#EF4444" },
            { label: "Lançamentos", value: mt.length, color: "#A78BFA" },
            { label: "Média por lançamento", value: mt.length ? fmt(totalExpense / mt.filter(t => t.type === "expense").length || 0) : "R$ 0,00", color: "#6B7280" },
          ].map(row => (
            <div key={row.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #F1F5F9" }}>
              <span style={{ fontSize: 14, color: "#6B7280" }}>{row.label}</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: row.color }}>{row.value}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

// ─── SETTINGS (Admin only) ────────────────────────────────────────────────────
const Settings = ({ users, setUsers, members, setMembers, currentUser }) => {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "member" });

  const save = () => {
    if (!form.name || !form.email || !form.password) return;
    const newUser = { ...form, id: Date.now(), avatar: form.name[0].toUpperCase() };
    setUsers(prev => [...prev, newUser]);
    setMembers(prev => [...prev, { id: newUser.id, name: newUser.name, role: newUser.role }]);
    setShowModal(false);
    setForm({ name: "", email: "", password: "", role: "member" });
  };

  const delUser = (id) => {
    if (id === currentUser.id) return;
    setUsers(prev => prev.filter(u => u.id !== id));
    setMembers(prev => prev.filter(m => m.id !== id));
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#111" }}>Usuários & Membros</h2>
          <p style={{ margin: "4px 0 0", color: "#6B7280", fontSize: 14 }}>{users.length} usuários cadastrados</p>
        </div>
        <Button icon="plus" onClick={() => setShowModal(true)}>Novo Membro</Button>
      </div>

      <div style={{ display: "grid", gap: 12 }}>
        {users.map(u => (
          <Card key={u.id} style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 20px" }}>
            <div style={{ width: 44, height: 44, borderRadius: 14, background: "#4F87FF", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 18, flexShrink: 0 }}>
              {u.avatar || u.name[0]}
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontWeight: 700, fontSize: 15, color: "#111" }}>{u.name}</p>
              <p style={{ margin: "3px 0 0", fontSize: 13, color: "#9CA3AF" }}>{u.email}</p>
            </div>
            <Badge color={u.role === "admin" ? "#4F87FF" : "#A78BFA"}>{u.role === "admin" ? "Admin" : "Membro"}</Badge>
            {u.id !== currentUser.id && (
              <Button variant="danger" size="sm" icon="trash" onClick={() => delUser(u.id)}>Remover</Button>
            )}
          </Card>
        ))}
      </div>

      {showModal && (
        <Modal title="Novo Membro" onClose={() => setShowModal(false)}>
          <Input label="Nome" value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} placeholder="Nome completo" required />
          <Input label="E-mail" value={form.email} onChange={v => setForm(f => ({ ...f, email: v }))} type="email" placeholder="email@exemplo.com" required />
          <Input label="Senha" value={form.password} onChange={v => setForm(f => ({ ...f, password: v }))} type="password" placeholder="••••••" required />
          <Input label="Perfil" value={form.role} onChange={v => setForm(f => ({ ...f, role: v }))} options={["member", "admin"]} />
          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <Button variant="secondary" onClick={() => setShowModal(false)} style={{ flex: 1, justifyContent: "center" }}>Cancelar</Button>
            <Button onClick={save} style={{ flex: 1, justifyContent: "center" }}>Salvar</Button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── APP SHELL ────────────────────────────────────────────────────────────────
export default function App() {
  const [data, setData] = useState(INITIAL_STATE);
  const [currentUser, setCurrentUser] = useState(null);
  const [page, setPage] = useState("dashboard");

  const setTransactions = fn => setData(d => ({ ...d, transactions: fn(d.transactions) }));
  const setBudgets = fn => setData(d => ({ ...d, budgets: fn(d.budgets) }));
  const setUsers = fn => setData(d => ({ ...d, users: fn(d.users) }));
  const setMembers = fn => setData(d => ({ ...d, members: fn(d.members) }));

  if (!currentUser) return <LoginPage users={data.users} onLogin={setCurrentUser} />;

  const NAV = [
    { id: "dashboard", label: "Dashboard", icon: "home" },
    { id: "transactions", label: "Lançamentos", icon: "wallet" },
    { id: "budget", label: "Orçamento", icon: "budget" },
    { id: "reports", label: "Relatórios", icon: "chart" },
    ...(currentUser.role === "admin" ? [{ id: "settings", label: "Membros", icon: "users" }] : []),
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#F8FAFC", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", display: "flex" }}>
      {/* Sidebar */}
      <aside style={{ width: 240, background: "#fff", borderRight: "1px solid #F1F5F9", display: "flex", flexDirection: "column", position: "fixed", top: 0, left: 0, height: "100vh", zIndex: 100 }}>
        <div style={{ padding: "24px 20px 20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, background: "#4F87FF", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon d={Icons.wallet} size={19} color="#fff" />
            </div>
            <span style={{ fontWeight: 800, fontSize: 16, color: "#111" }}>FinançaFamília</span>
          </div>
        </div>

        <nav style={{ flex: 1, padding: "8px 12px" }}>
          {NAV.map(item => (
            <button key={item.id} onClick={() => setPage(item.id)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 14, fontWeight: page === item.id ? 700 : 500, background: page === item.id ? "#EFF6FF" : "transparent", color: page === item.id ? "#4F87FF" : "#6B7280", marginBottom: 2, transition: "all .15s" }}>
              <Icon d={Icons[item.icon]} size={17} color={page === item.id ? "#4F87FF" : "#9CA3AF"} />
              {item.label}
            </button>
          ))}
        </nav>

        <div style={{ padding: "16px 12px 20px", borderTop: "1px solid #F1F5F9" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, marginBottom: 6, background: "#F9FAFB" }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: "#4F87FF", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 14 }}>
              {currentUser.avatar || currentUser.name[0]}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "#111", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{currentUser.name}</p>
              <p style={{ margin: 0, fontSize: 11, color: "#9CA3AF" }}>{currentUser.role === "admin" ? "Admin" : "Membro"}</p>
            </div>
          </div>
          <button onClick={() => setCurrentUser(null)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 9, border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 13, color: "#9CA3AF", background: "transparent" }}>
            <Icon d={Icons.logout} size={15} color="#9CA3AF" /> Sair
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, marginLeft: 240, padding: 32, maxWidth: "calc(100vw - 240px)", boxSizing: "border-box" }}>
        {page === "dashboard" && <Dashboard transactions={data.transactions} budgets={data.budgets} members={data.members} />}
        {page === "transactions" && <Transactions transactions={data.transactions} setTransactions={setTransactions} members={data.members} currentUser={currentUser} />}
        {page === "budget" && <Budget transactions={data.transactions} budgets={data.budgets} setBudgets={setBudgets} />}
        {page === "reports" && <Reports transactions={data.transactions} members={data.members} />}
        {page === "settings" && currentUser.role === "admin" && <Settings users={data.users} setUsers={setUsers} members={data.members} setMembers={setMembers} currentUser={currentUser} />}
      </main>
    </div>
  );
}