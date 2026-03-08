import { useState } from "react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from "recharts";
import { Card } from "../components/UI";
import { MONTHS, CATEGORIES_INCOME, CATEGORIES_EXPENSE, CHART_COLORS, CURRENT_MONTH, CURRENT_YEAR } from "../data/constants";
import { fmt } from "../utils/helpers";

export default function Reports({ transactions, members }) {
  const [reportMonth, setReportMonth] = useState(CURRENT_MONTH);

  const mt = transactions.filter((t) => t.month === reportMonth && t.year === CURRENT_YEAR);
  const totalIncome  = mt.filter((t) => t.type === "income" ).reduce((s, t) => s + t.amount, 0);
  const totalExpense = mt.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  const incomeByCategory = CATEGORIES_INCOME .map((cat) => ({ name: cat, value: mt.filter((t) => t.type === "income"  && t.category === cat).reduce((s, t) => s + t.amount, 0) })).filter((c) => c.value > 0);
  const expByCategory    = CATEGORIES_EXPENSE.map((cat) => ({ name: cat, value: mt.filter((t) => t.type === "expense" && t.category === cat).reduce((s, t) => s + t.amount, 0) })).filter((c) => c.value > 0);

  const byMember = members.map((m) => ({
    name: m.name,
    Receitas: mt.filter((t) => t.memberId === m.id && t.type === "income" ).reduce((s, t) => s + t.amount, 0),
    Despesas: mt.filter((t) => t.memberId === m.id && t.type === "expense").reduce((s, t) => s + t.amount, 0),
  }));

  const evolutionData = Array.from({ length: 6 }, (_, i) => {
    const m = (reportMonth - 5 + i + 12) % 12;
    const y = reportMonth - 5 + i < 0 ? CURRENT_YEAR - 1 : CURRENT_YEAR;
    const f = transactions.filter((t) => t.month === m && t.year === y);
    const inc = f.filter((t) => t.type === "income" ).reduce((s, t) => s + t.amount, 0);
    const exp = f.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    return { name: MONTHS[m], Saldo: inc - exp, Receitas: inc, Despesas: exp };
  });

  const PieSection = ({ title, data }) => (
    <Card>
      <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700 }}>{title}</h3>
      {data.length === 0 ? (
        <p style={{ color: "#9CA3AF", textAlign: "center", padding: 20 }}>Sem dados</p>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" outerRadius={80} dataKey="value"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              labelLine={false} style={{ fontSize: 11 }}>
              {data.map((_, i) => <Cell key={i} fill={CHART_COLORS[i]} />)}
            </Pie>
            <Tooltip formatter={(v) => fmt(v)} contentStyle={{ borderRadius: 10, border: "1px solid #E5E7EB", fontSize: 13 }} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </Card>
  );

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#111" }}>Relatórios & Gráficos</h2>
          <p style={{ margin: "4px 0 0", color: "#6B7280", fontSize: 14 }}>Análise financeira detalhada</p>
        </div>
        <select value={reportMonth} onChange={(e) => setReportMonth(Number(e.target.value))}
          style={{ padding: "8px 14px", border: "1.5px solid #E5E7EB", borderRadius: 9, fontSize: 13, fontFamily: "inherit", background: "#fff" }}>
          {MONTHS.map((m, i) => <option key={m} value={i}>{m}</option>)}
        </select>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <PieSection title="Origem das Receitas"      data={incomeByCategory} />
        <PieSection title="Distribuição de Despesas" data={expByCategory}    />
      </div>

      <Card style={{ marginBottom: 16 }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700 }}>Evolução do Saldo (6 meses)</h3>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={evolutionData}>
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `R$${v / 1000}k`} />
            <Tooltip formatter={(v) => fmt(v)} contentStyle={{ borderRadius: 10, border: "1px solid #E5E7EB", fontSize: 13 }} />
            <Legend iconType="circle" iconSize={8} />
            <Line type="monotone" dataKey="Receitas" stroke="#34D399" strokeWidth={2.5} dot={{ fill: "#34D399", r: 4 }} />
            <Line type="monotone" dataKey="Despesas" stroke="#EF4444" strokeWidth={2.5} dot={{ fill: "#EF4444", r: 4 }} />
            <Line type="monotone" dataKey="Saldo"    stroke="#4F87FF" strokeWidth={2.5} strokeDasharray="5 4" dot={{ fill: "#4F87FF", r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700 }}>Por Membro</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={byMember} barSize={18}>
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `R$${v / 1000}k`} />
              <Tooltip formatter={(v) => fmt(v)} contentStyle={{ borderRadius: 10, border: "1px solid #E5E7EB", fontSize: 13 }} />
              <Legend iconType="circle" iconSize={8} />
              <Bar dataKey="Receitas" fill="#34D399" radius={[5, 5, 0, 0]} />
              <Bar dataKey="Despesas" fill="#4F87FF" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700 }}>Resumo do Mês</h3>
          {[
            { label: "Total de Receitas", value: fmt(totalIncome),  color: "#34D399" },
            { label: "Total de Despesas", value: fmt(totalExpense), color: "#EF4444" },
            { label: "Saldo",             value: fmt(totalIncome - totalExpense), color: totalIncome - totalExpense >= 0 ? "#4F87FF" : "#EF4444" },
            { label: "Lançamentos",       value: mt.length, color: "#A78BFA" },
          ].map((row) => (
            <div key={row.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #F1F5F9" }}>
              <span style={{ fontSize: 14, color: "#6B7280" }}>{row.label}</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: row.color }}>{row.value}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}