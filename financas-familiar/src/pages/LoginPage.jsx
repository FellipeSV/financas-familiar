import { useState } from "react";
import { Card, Button, Input } from "../components/UI";
import Icon, { ICONS } from "../components/Icon";

export default function LoginPage({ users, onLogin }) {
  const [email, setEmail]   = useState("");
  const [pass,  setPass]    = useState("");
  const [error, setError]   = useState("");

  const handleLogin = () => {
    const user = users.find((u) => u.email === email && u.password === pass);
    if (user) { setError(""); onLogin(user); }
    else setError("E-mail ou senha incorretos.");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #EFF6FF 0%, #F0FDF4 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'DM Sans', sans-serif", padding: 20,
    }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{
            width: 60, height: 60, background: "#4F87FF",
            borderRadius: 18, display: "flex",
            alignItems: "center", justifyContent: "center",
            margin: "0 auto 16px",
          }}>
            <Icon d={ICONS.wallet} size={28} color="#fff" />
          </div>
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "#111" }}>FinançaFamília</h1>
          <p style={{ margin: "6px 0 0", color: "#6B7280", fontSize: 15 }}>
            Controle financeiro para sua família
          </p>
        </div>

        <Card>
          <Input label="E-mail" value={email} onChange={setEmail} type="email" placeholder="admin@familia.com" required />
          <Input label="Senha"  value={pass}  onChange={setPass}  type="password" placeholder="••••••" required />
          {error && (
            <p style={{ color: "#EF4444", fontSize: 13, margin: "-8px 0 12px", display: "flex", alignItems: "center", gap: 5 }}>
              <Icon d={ICONS.alert} size={14} /> {error}
            </p>
          )}
          <Button onClick={handleLogin} style={{ width: "100%", justifyContent: "center" }}>
            Entrar
          </Button>
          <p style={{ textAlign: "center", fontSize: 13, color: "#9CA3AF", marginTop: 14, marginBottom: 0 }}>
            Demo: admin@familia.com / 1234
          </p>
        </Card>
      </div>
    </div>
  );
}