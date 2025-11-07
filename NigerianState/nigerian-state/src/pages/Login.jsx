import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { api } from "../utils/fetchapi";

function Login() {
  
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {

      const res = await api.post("/login", formData);
      localStorage.setItem("token", res.access_token);

      navigate("/states");
      window.location.reload();
    } catch (err) {
      alert(err.message || "Invalid credentials");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Email"
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
        />
        <br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
