import { useState } from "react";
import { Card, Button, Input, Modal, Badge } from "../components/UI";

export default function Settings({ users, setUsers, members, setMembers, currentUser }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "member" });

  const save = () => {
    if (!form.name || !form.email || !form.password) return;
    const newUser = { ...form, id: Date.now(), avatar: form.name[0].toUpperCase() };
    setUsers((prev) => [...prev, newUser]);
    setMembers((prev) => [...prev, { id: newUser.id, name: newUser.name, role: newUser.role }]);
    setShowModal(false);
    setForm({ name: "", email: "", password: "", role: "member" });
  };

  const delUser = (id) => {
    if (id === currentUser.id) return;
    setUsers((prev) => prev.filter((u) => u.id !== id));
    setMembers((prev) => prev.filter((m) => m.id !== id));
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
        {users.map((u) => (
          <Card key={u.id} style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 20px" }}>
            <div style={{ width: 44, height: 44, borderRadius: 14, background: "#4F87FF", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 18, flexShrink: 0 }}>
              {u.avatar || u.name[0]}
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontWeight: 700, fontSize: 15, color: "#111" }}>{u.name}</p>
              <p style={{ margin: "3px 0 0", fontSize: 13, color: "#9CA3AF" }}>{u.email}</p>
            </div>
            <Badge color={u.role === "admin" ? "#4F87FF" : "#A78BFA"}>
              {u.role === "admin" ? "Admin" : "Membro"}
            </Badge>
            {u.id !== currentUser.id && (
              <Button variant="danger" size="sm" icon="trash" onClick={() => delUser(u.id)}>Remover</Button>
            )}
          </Card>
        ))}
      </div>

      {showModal && (
        <Modal title="Novo Membro" onClose={() => setShowModal(false)}>
          <Input label="Nome"  value={form.name}     onChange={(v) => setForm((f) => ({ ...f, name: v }))}     placeholder="Nome completo" required />
          <Input label="E-mail" value={form.email}   onChange={(v) => setForm((f) => ({ ...f, email: v }))}    type="email" placeholder="email@exemplo.com" required />
          <Input label="Senha"  value={form.password} onChange={(v) => setForm((f) => ({ ...f, password: v }))} type="password" placeholder="••••••" required />
          <Input label="Perfil" value={form.role}    onChange={(v) => setForm((f) => ({ ...f, role: v }))}     options={["member", "admin"]} />
          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <Button variant="secondary" onClick={() => setShowModal(false)} style={{ flex: 1, justifyContent: "center" }}>Cancelar</Button>
            <Button onClick={save} style={{ flex: 1, justifyContent: "center" }}>Salvar</Button>
          </div>
        </Modal>
      )}
    </div>
  );
}