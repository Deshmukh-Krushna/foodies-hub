import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./signup.css";

export default function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  // Handle input change
  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  // Handle form submit
  function handleSubmit(e) {
    e.preventDefault();

    const { name, email, password } = formData;

    // Basic validation
    if (!name || !email || !password) {
      setMessage("⚠️ Please fill all fields");
      return;
    }

    if (password.length < 6) {
      setMessage("⚠️ Password must be at least 6 characters");
      return;
    }

    // Simulate success
    setMessage("✅ Account created successfully!");

    // Clear form
    setFormData({
      name: "",
      email: "",
      password: ""
    });

    // Redirect after 2 sec (optional)
    setTimeout(() => {
      navigate("/");
    }, 2000);
  }

  return (
    <div className="signup container">
      <form onSubmit={handleSubmit}>
        <h1>Create Account</h1>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />

        <button type="submit">Create Account</button>

        {/* Message */}
        {message && <p className="message">{message}</p>}
      </form>
    </div>
  );
}