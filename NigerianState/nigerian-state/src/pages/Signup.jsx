import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../utils/fetchapi";

function Signup() {
const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (
        formData.full_name.trim() === "" ||
        formData.email.trim() === "" ||
        formData.password.trim() === ""
      ) {
        setMessage("Fill all fields");
        return;
      }
        if (
        formData.password < 6
      ) {
        setMessage("Password should be greater than 6");
        return;
      }
      await api.post("/signup", formData);
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.detail || "Error registering user");
    }
  };

  return (
    <div>
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="full_name"
          onChange={(e) =>
            setFormData({ ...formData, full_name: e.target.value })
          }
        />
        <br />
        <input
          placeholder="Email"
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
        <br />
        <p>{message}</p>
        <br />
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}

export default Signup;
