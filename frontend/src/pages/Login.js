import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate(); // ✅ IMPORTANT

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const res = await API.post("/auth/login", {
      email,
      password,
    });

    localStorage.setItem("token", res.data.token);

    alert("Login successful");

    // 🔥 FIXED REDIRECT
    window.location.href = "/";

} catch (error) {
    alert("Login failed");
  }
};

  return (
    <div style={styles.container}>
      <h2>Login</h2>

      {/* ✅ IMPORTANT: form handles submit */}
      <form onSubmit={handleLogin} style={styles.form}>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        {/* ✅ MUST be type="submit" */}
        <button type="submit" style={styles.button}>
          Login
        </button>

      </form>
      <p>
      Don't have an account?{" "}
      <span
      style={styles.link}
      onClick={() => navigate("/register")}
      >
      Register
      </span>
      </p>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "100px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    width: "300px",
    gap: "10px",
  },
  link: {
  color: "blue",
  cursor: "pointer",
  marginTop: "10px",
  },
  input: {
    padding: "10px",
    border: "1px solid gray",
  },
  button: {
    padding: "10px",
    background: "black",
    color: "white",
    cursor: "pointer",
  },
};

export default Login;