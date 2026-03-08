import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Card } from "../components/UI";
import Icon, { ICONS } from "../components/Icon";
import { MONTHS, CATEGORIES_EXPENSE, CHART_COLORS, CURRENT_MONTH, CURRENT_YEAR } from "../data/constants";
import { fmt, fmtDate } from "../utils/helpers";

function StatCard({ label, value, icon, color, sub }) {
  return (
    <Card>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <p style={{ margin: "0 0 6px", fontSize: 13, color: "#6B7280", fontWeight: 500 }}>{label}</p>
          <p style={{ margin: 0, fontSize: 24, fontWeight: 800, color }}>{value}</p>
          {sub && <p style={{ margin: "4px 0 0", fontSize: 12, color: "#9CA3AF" }}>{sub}</p>}
        </div>
        <div style={{ background: color + "15", borderRadius: 12, padding: 10 }}>
          <Icon d={ICONS[icon]} size={22} color={color} />
        </div>
      </div>
    </Card>
  );
}

export default function Dashboard({ transactions, members }) {
  const mt = transactions.filter((t) => t.month === CURRENT_MONTH && t.year === CURRENT_YEAR);
  const totalIncome  = mt.filter((t) => t.type === "income" ).reduce((s, t) => s + t.amount, 0);
  const totalExpense = mt.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpense;

  const expByCategory = CATEGORIES_EXPENSE.map((cat) => ({
    name: cat,
    value: mt.filter((t) => t.type === "expense" && t.category === cat).reduce((s, t) => s + t.amount, 0),
  })).filter((c) => c.value > 0);

  const monthlyData = Array.from({ length: 6 }, (_, i) => {
    const m = (CURRENT_MONTH - 5 + i + 12) % 12;
    const y = CURRENT_MONTH - 5 + i < 0 ? CURRENT_YEAR - 1 : CURRENT_YEAR;
    const f = transactions.filter((t) => t.month === m && t.year === y);
    return {
      name: MONTHS[m],
      Receitas: f.filter((t) => t.type === "income" ).reduce((s, t) => s + t.amount, 0),
      Despesas: f.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0),
    };
  });

  const recentTx = [...mt].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#111" }}>Dashboard</h2>
        <p style={{ margin: "4px 0 0", color: "#6B7280", fontSize: 14 }}>{MONTHS[CURRENT_MONTH]} {CURRENT_YEAR}</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 24 }}>
        <StatCard label="Receitas do Mês"  value={fmt(totalIncome)}  icon="arrow_up"   color="#34D399" sub={`${mt.filter((t) => t.type === "income").length} lançamentos`} />
        <StatCard label="Despesas do Mês"  value={fmt(totalExpense)} icon="arrow_down" color="#EF4444" sub={`${mt.filter((t) => t.type === "expense").length} lançamentos`} />
        <StatCard label="Saldo do Mês"     value={fmt(balance)}      icon="wallet"     color={balance >= 0 ? "#4F87FF" : "#EF4444"} sub={balance >= 0 ? "Positivo ✓" : "Negativo ✗"} />
        <StatCard label="Membros"          value={members.length}    icon="users"      color="#A78BFA" sub="na família" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        <Card>
          <h3 style={{ margin: "0 0 18px", fontSize: 15, fontWeight: 700 }}>Receitas vs Despesas (6 meses)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData} barSize={14}>
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `R$${v / 1000}k`} />
              <Tooltip formatter={(v) => fmt(v)} contentStyle={{ borderRadius: 10, border: "1px solid #E5E7EB", fontSize: 13 }} />
              <Legend iconType="circle" iconSize={8} />
              <Bar dataKey="Receitas" fill="#34D399" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Despesas" fill="#4F87FF" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 style={{ margin: "0 0 18px", fontSize: 15, fontWeight: 700 }}>Despesas por Categoria</h3>
          {expByCategory.length === 0 ? (
            <p style={{ color: "#9CA3AF", textAlign: "center", marginTop: 60 }}>Nenhuma despesa</p>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={expByCategory} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value">
                    {expByCategory.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={(v) => fmt(v)} contentStyle={{ borderRadius: 10, border: "1px solid #E5E7EB", fontSize: 13 }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 12px", marginTop: 8 }}>
                {expByCategory.map((c, i) => (
                  <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: CHART_COLORS[i % CHART_COLORS.length] }} />
                    <span style={{ color: "#6B7280" }}>{c.name}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </Card>
      </div>

      <Card>
        <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700 }}>Últimas Transações</h3>
        {recentTx.length === 0 ? (
          <p style={{ color: "#9CA3AF", textAlign: "center" }}>Nenhuma transação</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {recentTx.map((tx) => (
              <div key={tx.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 14px", background: "#F9FAFB", borderRadius: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: tx.type === "income" ? "#D1FAE5" : "#FEE2E2", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon d={tx.type === "income" ? ICONS.arrow_up : ICONS.arrow_down} size={16} color={tx.type === "income" ? "#34D399" : "#EF4444"} />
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
}