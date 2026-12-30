import { useState } from "react";

const AuthStatus = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleToggle = () => {
    setIsLoggedIn((prev) => !prev);
  };

  return (
    <section>
      <h2>Auth Status</h2>
      <p>{isLoggedIn ? "Welcome!" : "Please sign in."}</p>
      <button type="button" onClick={handleToggle}>
        {isLoggedIn ? "Sign out" : "Sign in"}
      </button>
    </section>
  );
};

export default AuthStatus;
