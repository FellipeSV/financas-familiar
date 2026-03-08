import { useState } from "react";
import { Card, Button, Input, Modal, Badge } from "../components/UI";
import Icon, { ICONS } from "../components/Icon";
import { MONTHS, CATEGORIES_INCOME, CATEGORIES_EXPENSE, CURRENT_MONTH, CURRENT_YEAR } from "../data/constants";
import { fmt, fmtDate } from "../utils/helpers";

export default function Transactions({ transactions, setTransactions, members, currentUser }) {
  const [filter,      setFilter]      = useState("all");
  const [filterMonth, setFilterMonth] = useState(CURRENT_MONTH);
  const [showModal,   setShowModal]   = useState(false);
  const [editTx,      setEditTx]      = useState(null);
  const [form, setForm] = useState({
    type: "expense", category: CATEGORIES_EXPENSE[0],
    description: "", amount: "",
    date: new Date().toISOString().split("T")[0],
    memberId: currentUser.id,
  });

  const filtered = transactions
    .filter((t) => {
      if (t.month !== filterMonth) return false;
      if (filter === "income")  return t.type === "income";
      if (filter === "expense") return t.type === "expense";
      return true;
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const openAdd = () => {
    setEditTx(null);
    setForm({ type: "expense", category: CATEGORIES_EXPENSE[0], description: "", amount: "", date: new Date().toISOString().split("T")[0], memberId: currentUser.id });
    setShowModal(true);
  };
  const openEdit = (tx) => { setEditTx(tx); setForm({ ...tx, amount: String(tx.amount) }); setShowModal(true); };

  const save = () => {
    if (!form.description || !form.amount) return;
    const date = new Date(form.date + "T12:00:00");
    const tx = { ...form, amount: parseFloat(form.amount), month: date.getMonth(), year: date.getFullYear() };
    if (editTx) setTransactions((prev) => prev.map((t) => t.id === editTx.id ? { ...tx, id: editTx.id } : t));
    else        setTransactions((prev) => [...prev, { ...tx, id: Date.now() }]);
    setShowModal(false);
  };

  const del = (id) => setTransactions((prev) => prev.filter((t) => t.id !== id));

  const totalIncome  = filtered.filter((t) => t.type === "income" ).reduce((s, t) => s + t.amount, 0);
  const totalExpense = filtered.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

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
          {[["all","Todos"],["income","Receitas"],["expense","Despesas"]].map(([v, l]) => (
            <button key={v} onClick={() => setFilter(v)} style={{
              padding: "6px 14px", borderRadius: 8, border: "none", cursor: "pointer",
              fontFamily: "inherit", fontSize: 13, fontWeight: 600,
              background: filter === v ? "#fff" : "transparent",
              color: filter === v ? "#111" : "#6B7280",
              boxShadow: filter === v ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
              transition: "all .15s",
            }}>{l}</button>
          ))}
        </div>
        <select value={filterMonth} onChange={(e) => setFilterMonth(Number(e.target.value))}
          style={{ padding: "8px 14px", border: "1.5px solid #E5E7EB", borderRadius: 9, fontSize: 13, fontFamily: "inherit", background: "#fff" }}>
          {MONTHS.map((m, i) => <option key={m} value={i}>{m} {CURRENT_YEAR}</option>)}
        </select>
        <div style={{ marginLeft: "auto", display: "flex", gap: 16, fontSize: 14 }}>
          <span style={{ color: "#34D399", fontWeight: 700 }}>+{fmt(totalIncome)}</span>
          <span style={{ color: "#EF4444", fontWeight: 700 }}>-{fmt(totalExpense)}</span>
          <span style={{ fontWeight: 800, color: totalIncome - totalExpense >= 0 ? "#4F87FF" : "#EF4444" }}>
            {fmt(totalIncome - totalExpense)}
          </span>
        </div>
      </div>

      <Card style={{ padding: 0 }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: 48, color: "#9CA3AF" }}>
            <Icon d={ICONS.wallet} size={36} color="#D1D5DB" />
            <p style={{ marginTop: 12 }}>Nenhum lançamento encontrado</p>
            <Button onClick={openAdd} size="sm">Adicionar primeiro</Button>
          </div>
        ) : (
          filtered.map((tx, i) => {
            const member = members.find((m) => m.id === tx.memberId);
            return (
              <div key={tx.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 20px", borderBottom: i < filtered.length - 1 ? "1px solid #F1F5F9" : "none" }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: tx.type === "income" ? "#D1FAE5" : "#FEE2E2", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon d={tx.type === "income" ? ICONS.arrow_up : ICONS.arrow_down} size={16} color={tx.type === "income" ? "#34D399" : "#EF4444"} />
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
                  <Button variant="ghost" size="sm" onClick={() => openEdit(tx)}><Icon d={ICONS.edit}  size={14} /></Button>
                  <Button variant="ghost" size="sm" onClick={() => del(tx.id)  }><Icon d={ICONS.trash} size={14} color="#EF4444" /></Button>
                </div>
              </div>
            );
          })
        )}
      </Card>

      {showModal && (
        <Modal title={editTx ? "Editar Lançamento" : "Novo Lançamento"} onClose={() => setShowModal(false)}>
          <div style={{ display: "flex", background: "#F1F5F9", borderRadius: 10, padding: 3, marginBottom: 18 }}>
            {[["expense","Despesa"],["income","Receita"]].map(([v, l]) => (
              <button key={v} onClick={() => setForm((f) => ({ ...f, type: v, category: v === "income" ? CATEGORIES_INCOME[0] : CATEGORIES_EXPENSE[0] }))}
                style={{ flex: 1, padding: "7px", borderRadius: 8, border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 600, background: form.type === v ? "#fff" : "transparent", color: form.type === v ? (v === "income" ? "#34D399" : "#EF4444") : "#6B7280", transition: "all .15s" }}>
                {l}
              </button>
            ))}
          </div>
          <Input label="Descrição"  value={form.description} onChange={(v) => setForm((f) => ({ ...f, description: v }))} placeholder="Ex: Supermercado" required />
          <Input label="Valor (R$)" value={form.amount}      onChange={(v) => setForm((f) => ({ ...f, amount: v }))}      type="number" placeholder="0,00" required />
          <Input label="Categoria"  value={form.category}    onChange={(v) => setForm((f) => ({ ...f, category: v }))}    options={form.type === "income" ? CATEGORIES_INCOME : CATEGORIES_EXPENSE} />
          <Input label="Data"       value={form.date}        onChange={(v) => setForm((f) => ({ ...f, date: v }))}        type="date" />
          <Input label="Membro"     value={String(form.memberId)} onChange={(v) => setForm((f) => ({ ...f, memberId: Number(v) }))} options={members.map((m) => String(m.id))} />
          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <Button variant="secondary" onClick={() => setShowModal(false)} style={{ flex: 1, justifyContent: "center" }}>Cancelar</Button>
            <Button onClick={save} style={{ flex: 1, justifyContent: "center" }}>Salvar</Button>
          </div>
        </Modal>
      )}
    </div>
  );
}