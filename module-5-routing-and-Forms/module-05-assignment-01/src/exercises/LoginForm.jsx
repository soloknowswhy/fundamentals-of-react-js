import { useState } from "react";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail.includes("@")) {
      setStatus({
        type: "error",
        message: "Please enter a valid email containing '@'.",
      });
      return;
    }

    if (password.length < 6) {
      setStatus({
        type: "error",
        message: "Password must be at least 6 characters long.",
      });
      return;
    }

    setStatus({
      type: "success",
      message: `Login successful for ${trimmedEmail}.`,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="login-email">Email</label>
        <input
          id="login-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label htmlFor="login-password">Password</label>
        <input
          id="login-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="At least 6 characters"
        />
      </div>

      <button type="submit">Log in</button>

      {status && (
        <p
          role={status.type === "error" ? "alert" : "status"}
          style={{
            color: status.type === "error" ? "#b91c1c" : "#15803d",
            fontWeight: 500,
          }}
        >
          {status.message}
        </p>
      )}
    </form>
  );
};

export default LoginForm;
