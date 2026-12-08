import { useState } from "react";

export default function Login({ onLogin }) {
  const [tel, setTel] = useState("");

  const handleLogin = () => {
    if (!tel) return;

    const fakeUser = {
      telephone: tel,
      nom: "Utilisateur"
    };

    localStorage.setItem("user", JSON.stringify(fakeUser));
    onLogin(fakeUser);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Tantsaha Connect * Hari 2025</h2>

        <input
          placeholder="Laharana"
          value={tel}
          onChange={e => setTel(e.target.value)}
        />

        <button onClick={handleLogin}>
          Hiditra
        </button>
      </div>
    </div>
  );
}
