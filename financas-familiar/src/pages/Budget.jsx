import { useState } from "react";
import { Card, Button, Input, Modal } from "../components/UI";
import Icon, { ICONS } from "../components/Icon";
import { MONTHS, CATEGORIES_EXPENSE, CURRENT_MONTH, CURRENT_YEAR } from "../data/constants";
import { fmt } from "../utils/helpers";

export default function Budget({ transactions, budgets, setBudgets }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ category: CATEGORIES_EXPENSE[0], limit: "" });

  const mt = transactions.filter((t) => t.month === CURRENT_MONTH && t.year === CURRENT_YEAR && t.type === "expense");

  const budgetData = budgets
    .filter((b) => b.month === CURRENT_MONTH && b.year === CURRENT_YEAR)
    .map((b) => {
      const spent = mt.filter((t) => t.category === b.category).reduce((s, t) => s + t.amount, 0);
      return { ...b, spent, pct: Math.min((spent / b.limit) * 100, 100) };
    });

  const totalBudget = budgetData.reduce((s, b) => s + b.limit, 0);
  const totalSpent  = budgetData.reduce((s, b) => s + b.spent, 0);

  const save = () => {
    if (!form.limit) return;
    const existing = budgets.find((b) => b.category === form.category && b.month === CURRENT_MONTH && b.year === CURRENT_YEAR);
    if (existing) setBudgets((prev) => prev.map((b) => b.id === existing.id ? { ...b, limit: parseFloat(form.limit) } : b));
    else          setBudgets((prev) => [...prev, { id: Date.now(), category: form.category, limit: parseFloat(form.limit), month: CURRENT_MONTH, year: CURRENT_YEAR }]);
    setShowModal(false);
    setForm({ category: CATEGORIES_EXPENSE[0], limit: "" });
  };

  const del = (id) => setBudgets((prev) => prev.filter((b) => b.id !== id));
  const getColor = (pct) => pct >= 90 ? "#EF4444" : pct >= 70 ? "#F59E0B" : "#34D399";

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#111" }}>Orçamento Mensal</h2>
          <p style={{ margin: "4px 0 0", color: "#6B7280", fontSize: 14 }}>{MONTHS[CURRENT_MONTH]} {CURRENT_YEAR}</p>
        </div>
        <Button icon="plus" onClick={() => setShowModal(true)}>Novo Orçamento</Button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Total Orçado",  value: fmt(totalBudget), color: "#4F87FF" },
          { label: "Total Gasto",   value: fmt(totalSpent),  color: "#EF4444" },
          { label: "Disponível",    value: fmt(totalBudget - totalSpent), color: totalBudget - totalSpent >= 0 ? "#34D399" : "#EF4444" },
          { label: "Categorias",    value: budgetData.length, color: "#A78BFA" },
        ].map((s) => (
          <Card key={s.label}>
            <p style={{ margin: "0 0 6px", fontSize: 12, color: "#6B7280", fontWeight: 500 }}>{s.label}</p>
            <p style={{ margin: 0, fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</p>
          </Card>
        ))}
      </div>

      {budgetData.length === 0 ? (
        <Card style={{ textAlign: "center", padding: 48 }}>
          <Icon d={ICONS.budget} size={36} color="#D1D5DB" />
          <p style={{ color: "#9CA3AF", marginTop: 12 }}>Nenhum orçamento definido</p>
          <Button onClick={() => setShowModal(true)} size="sm">Criar primeiro orçamento</Button>
        </Card>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
          {budgetData.map((b) => (
            <Card key={b.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                <div>
                  <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#111" }}>{b.category}</p>
                  <p style={{ margin: "3px 0 0", fontSize: 12, color: "#9CA3AF" }}>{fmt(b.spent)} de {fmt(b.limit)}</p>
                </div>
                <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                  <span style={{ fontSize: 15, fontWeight: 800, color: getColor(b.pct) }}>{b.pct.toFixed(0)}%</span>
                  <button onClick={() => del(b.id)} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
                    <Icon d={ICONS.trash} size={14} color="#D1D5DB" />
                  </button>
                </div>
              </div>
              <div style={{ background: "#F1F5F9", borderRadius: 99, height: 8, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${b.pct}%`, background: getColor(b.pct), borderRadius: 99, transition: "width .4s" }} />
              </div>
              {b.pct >= 90 && (
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 10, fontSize: 12, color: "#EF4444" }}>
                  <Icon d={ICONS.alert} size={13} color="#EF4444" /> Limite quase atingido!
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {showModal && (
        <Modal title="Novo Orçamento" onClose={() => setShowModal(false)}>
          <Input label="Categoria"          value={form.category} onChange={(v) => setForm((f) => ({ ...f, category: v }))} options={CATEGORIES_EXPENSE} />
          <Input label="Limite mensal (R$)" value={form.limit}    onChange={(v) => setForm((f) => ({ ...f, limit: v }))}    type="number" placeholder="0,00" required />
          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <Button variant="secondary" onClick={() => setShowModal(false)} style={{ flex: 1, justifyContent: "center" }}>Cancelar</Button>
            <Button onClick={save} style={{ flex: 1, justifyContent: "center" }}>Salvar</Button>
          </div>
        </Modal>
      )}
    </div>
  );
}