import { useState } from "react";

// ─── Shared Styles ───────────────────────────────────────────────────────────
const styles = {
  wrapper: {
    minHeight: "100vh",
    backgroundColor: "#e5e7eb",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Segoe UI', sans-serif",
  },
  phone: {
    width: 390,
    minHeight: 720,
    backgroundColor: "#f7f8fa",
    borderRadius: 24,
    boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    position: "relative",
  },
};

// ─── Screen 1: Welcome ────────────────────────────────────────────────────────
function WelcomeScreen({ onCreateAccount, onLogin }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 28px 48px" }}>
      <h1 style={{ fontSize: 28, fontWeight: 800, color: "#111", margin: "0 0 10px" }}>Welcome to PopX</h1>
      <p style={{ fontSize: 14, color: "#6b7280", margin: "0 0 32px", lineHeight: 1.6 }}>
        Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
      </p>
      <button
        onClick={onCreateAccount}
        style={{
          width: "100%", padding: "16px", backgroundColor: "#6c2bd9", color: "#fff",
          border: "none", borderRadius: 8, fontSize: 15, fontWeight: 600, cursor: "pointer",
          marginBottom: 12,
        }}
      >
        Create Account
      </button>
      <button
        onClick={onLogin}
        style={{
          width: "100%", padding: "16px", backgroundColor: "#d4b8f7", color: "#111",
          border: "none", borderRadius: 8, fontSize: 15, fontWeight: 600, cursor: "pointer",
        }}
      >
        Already Registered? Login
      </button>
    </div>
  );
}

// ─── Screen 2: Login ─────────────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const fieldStyle = {
    position: "relative",
    marginBottom: 20,
  };
  const labelStyle = {
    position: "absolute",
    top: -9,
    left: 12,
    backgroundColor: "#f7f8fa",
    padding: "0 4px",
    fontSize: 12,
    color: "#6c2bd9",
    fontWeight: 500,
  };
  const inputStyle = {
    width: "100%",
    padding: "14px 16px",
    border: "1px solid #d1d5db",
    borderRadius: 8,
    fontSize: 14,
    color: "#374151",
    backgroundColor: "#fff",
    outline: "none",
    boxSizing: "border-box",
  };

  return (
    <div style={{ padding: "48px 28px 32px" }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, color: "#111", margin: "0 0 10px", lineHeight: 1.3 }}>
        Signin to your<br />PopX account
      </h1>
      <p style={{ fontSize: 14, color: "#6b7280", margin: "0 0 36px", lineHeight: 1.6 }}>
        Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
      </p>

      <div style={fieldStyle}>
        <label style={labelStyle}>Email Address</label>
        <input
          style={inputStyle}
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div style={fieldStyle}>
        <label style={labelStyle}>Password</label>
        <input
          style={inputStyle}
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button
        onClick={onLogin}
        style={{
          width: "100%", padding: "16px", backgroundColor: "#9ca3af", color: "#fff",
          border: "none", borderRadius: 8, fontSize: 15, fontWeight: 600, cursor: "pointer",
          marginTop: 8,
        }}
      >
        Login
      </button>
    </div>
  );
}

// ─── Screen 3: Create Account ─────────────────────────────────────────────────
function CreateAccountScreen({ onSubmit }) {
  const [form, setForm] = useState({
    fullName: "", phone: "", email: "", password: "", company: "", isAgency: "yes",
  });

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const fieldStyle = { position: "relative", marginBottom: 20 };
  const labelStyle = {
    position: "absolute", top: -9, left: 12,
    backgroundColor: "#f7f8fa", padding: "0 4px",
    fontSize: 12, color: "#6c2bd9", fontWeight: 500,
  };
  const inputStyle = {
    width: "100%", padding: "14px 16px",
    border: "1px solid #d1d5db", borderRadius: 8,
    fontSize: 14, color: "#374151", backgroundColor: "#fff",
    outline: "none", boxSizing: "border-box",
  };

  const fields = [
    { key: "fullName", label: "Full Name*", placeholder: "Marry Doe" },
    { key: "phone", label: "Phone number*", placeholder: "Marry Doe" },
    { key: "email", label: "Email address*", placeholder: "Marry Doe" },
    { key: "password", label: "Password *", placeholder: "Marry Doe", type: "password" },
    { key: "company", label: "Company name", placeholder: "Marry Doe" },
  ];

  return (
    <div style={{ padding: "48px 28px 32px", display: "flex", flexDirection: "column", flex: 1 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, color: "#111", margin: "0 0 28px", lineHeight: 1.3 }}>
        Create your<br />PopX account
      </h1>

      {fields.map(({ key, label, placeholder, type }) => (
        <div key={key} style={fieldStyle}>
          <label style={labelStyle}>{label}</label>
          <input
            style={inputStyle}
            type={type || "text"}
            placeholder={placeholder}
            value={form[key]}
            onChange={update(key)}
          />
        </div>
      ))}

      <p style={{ fontSize: 14, color: "#374151", margin: "4px 0 10px", fontWeight: 500 }}>
        Are you an Agency?*
      </p>
      <div style={{ display: "flex", gap: 24, marginBottom: 32 }}>
        {["yes", "no"].map((val) => (
          <label key={val} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 14, color: "#374151" }}>
            <div
              onClick={() => setForm({ ...form, isAgency: val })}
              style={{
                width: 20, height: 20, borderRadius: "50%",
                border: `2px solid ${form.isAgency === val ? "#6c2bd9" : "#d1d5db"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer",
              }}
            >
              {form.isAgency === val && (
                <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#6c2bd9" }} />
              )}
            </div>
            {val.charAt(0).toUpperCase() + val.slice(1)}
          </label>
        ))}
      </div>

      <button
        onClick={onSubmit}
        style={{
          width: "100%", padding: "16px", backgroundColor: "#6c2bd9", color: "#fff",
          border: "none", borderRadius: 8, fontSize: 15, fontWeight: 600, cursor: "pointer",
          marginTop: "auto",
        }}
      >
        Create Account
      </button>
    </div>
  );
}

// ─── Screen 4: Account Settings ───────────────────────────────────────────────
function AccountSettingsScreen() {
  return (
    <div style={{ padding: "32px 20px" }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: "#111", margin: "0 0 20px" }}>Account Settings</h2>

      <div style={{
        backgroundColor: "#fff", borderRadius: 12, padding: "20px",
        boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
          <div style={{ position: "relative" }}>
            <div style={{
              width: 64, height: 64, borderRadius: "50%", overflow: "hidden",
              backgroundColor: "#e5e7eb",
            }}>
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face"
                alt="Profile"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{
              position: "absolute", bottom: 0, right: 0,
              width: 22, height: 22, borderRadius: "50%",
              backgroundColor: "#6c2bd9", display: "flex",
              alignItems: "center", justifyContent: "center",
            }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                <path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z"/>
                <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>
              </svg>
            </div>
          </div>
          <div>
            <p style={{ margin: 0, fontWeight: 700, fontSize: 15, color: "#111" }}>Marry Doe</p>
            <p style={{ margin: "2px 0 0", fontSize: 13, color: "#6b7280" }}>Marry@Gmail.Com</p>
          </div>
        </div>

        <p style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.6, margin: 0, borderTop: "1px dashed #e5e7eb", paddingTop: 16 }}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>

      <div style={{
        marginTop: 20, border: "1.5px dashed #d1d5db",
        borderRadius: 12, minHeight: 200,
        backgroundColor: "#f7f8fa",
      }} />
    </div>
  );
}

// ─── App Router ───────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("welcome");

  const renderScreen = () => {
    switch (screen) {
      case "welcome":
        return (
          <WelcomeScreen
            onCreateAccount={() => setScreen("register")}
            onLogin={() => setScreen("login")}
          />
        );
      case "login":
        return <LoginScreen onLogin={() => setScreen("settings")} />;
      case "register":
        return <CreateAccountScreen onSubmit={() => setScreen("settings")} />;
      case "settings":
        return <AccountSettingsScreen />;
      default:
        return null;
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.phone}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflowY: "auto" }}>
          {renderScreen()}
        </div>
      </div>
    </div>
  );
}